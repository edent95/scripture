// 《民数记》第 22 章，「讲成故事」的写法：人人说巴兰看得见别人看不见的东西；路上有使者拿着刀，母驴看见了，他没有看见。
// 上帝只用上面来的光；耶和华的使者只画成站在路上的一道光，和一道刀一样的亮，不画人形。演到巴兰眼里时光不在，演到母驴眼里时光才在（p.light）。
// 镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK（balaam、balak），这里只加两位长老、两个仆人和首领。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  moabite: { ...FOLK.elder, top: '#b07a5a', cloth: '#b07a5a', shade: '#8c5c42', wrap: '#e8d2ae', band: '#8c5c42', sash: '#5a3a2a' },
  midianite: { ...FOLK.man2, top: '#4f7a6a', cloth: '#4f7a6a', shade: '#3a5d50', wrap: '#e0d8b8', band: '#3a5d50', sash: '#e0b060' },
  prince: { ...FOLK.man, top: '#8c3f5a', cloth: '#8c3f5a', shade: '#6b2d44', sash: '#f0b451', turban: '#e6c27a', edge: '#f4cf7d' },
  prince2: { ...FOLK.brother2, top: '#3f6a8c', cloth: '#3f6a8c', shade: '#2e5070', sash: '#f0b451', turban: '#e8dcc0', edge: '#f4cf7d' },
  boy1: { ...FOLK.servant, top: '#c9a878', cloth: '#c9a878', shade: '#a58656', sash: '#5f5a8f' }, boy2: { ...FOLK.servant, top: '#8fa07a', cloth: '#8fa07a', shade: '#6e7f5a', sash: '#5a3a2a' },
};
const V = { cx: 200, cy: 150, z: 1 };
const WAY = { ...V, x: 150, light: 0, turn: 0, hit: 0, ears: 0, sway: 0 };
const LANE = { ...V, x: 120, light: 0, press: 0, hit: 0, sore: 0, ears: 0 };
const GAP = { ...V, light: 0, lie: 0, hit: 0, off: 0, talk: 0, raise: 0, turn: 0, bow: 0 };
const START = {
  mount: { ...V, z: 0.8, count: 0 }, field: { ...V, z: 0.9, eat: 0 }, hall: { ...V, z: 1, back: 0, gold: 0 }, hall2: { ...V, z: 1, back: 1, gold: 0 },
  camels: { ...V, z: 0.8 }, gate: { ...V, open: 0, no: 0, many: 0, go: 0 }, gateBye: { ...V, open: 1, no: 0.4, many: 0, go: 0 }, gate2: { ...V, open: 0, no: 0, many: 1, go: 0 },
  room: { ...V, z: 1.1, beam: 0, up: 0 }, room2: { ...V, z: 1.3, beam: 0, up: 0 }, saddle: { ...V, z: 1.2, pull: 0 },
  way: WAY, lane: LANE, gap: GAP, gapTalk: { ...GAP, lie: 1, off: 1 }, past: { ...V, z: 0.9 }, gapLast: { ...GAP, lie: 1, off: 1, raise: 1 }, gapSee: { ...GAP, lie: 1, off: 1 }, gapBow: { ...GAP, lie: 1, off: 1, light: 1, turn: 1, bow: 1 },
  lead: { ...V, z: 1 }, border: { ...V, z: 0.9, open: 0 }, feast: { ...V, z: 1 }, height: { ...V, z: 0.8, mist: 1 },
};
export const BEATS = chain(START, [
  ['巴勒站在山上，往下数帐篷', 'mount', 7, { cx: 250, cy: 156, z: 1.5, count: 1 }],
  ['帐篷从河边一直铺到山脚下', 'mount', 7, { cx: 150, cy: 158, z: 0.9, count: 0.4 }],
  ['从前打败摩押的，正是亚摩利人', 'mount', 6, { cx: 280, cy: 142, z: 1.9, count: 0 }],
  ['他们去找邻居米甸的长老', 'field', 7, { cx: 150, cy: 160, z: 1.2 }],
  ['山坡上就有一头牛', 'field', 7, { cx: 286, cy: 200, z: 1.7, eat: 1 }],
  ['打，是打不过的', 'hall', 6, { cx: 256, cy: 158, z: 1.5 }],
  ['那个人叫巴兰，住在很远的大河边', 'gate', 7, { cx: 300, cy: 160, z: 1.25 }],
  ['由长老们骑着骆驼送过去', 'camels', 7, { cx: 200, cy: 166, z: 1 }],
  ['替我咒诅这族人，因为他们比我强', 'gate', 7, { cx: 180, cy: 160, z: 1.15 }],
  ['他们解开布包', 'gate', 7, { cx: 214, cy: 196, z: 2, open: 1 }],
  ['巴兰看了一眼，没有伸手', 'gate', 8, { cx: 270, cy: 154, z: 1.6, no: 1 }],
  ['夜里，上帝来了，问他', 'room', 7, { cx: 200, cy: 150, z: 1.05, beam: 1 }],
  ['巴兰把来的是谁', 'room', 6, { cx: 220, cy: 172, z: 1.7, beam: 0.6, up: 0.6 }],
  ['你不可跟他们去，不可咒诅那族人', 'room', 7, { cx: 214, cy: 150, z: 1.25, beam: 1, up: 0.2 }],
  ['后面半句，那族人是蒙福的', 'gateBye', 7, { cx: 200, cy: 160, z: 1.15, no: 1 }],
  ['长老们回到巴勒那里', 'hall2', 7, { cx: 200, cy: 160, z: 1.15 }],
  ['不肯来？巴勒又派了一批人去', 'hall2', 7, { cx: 260, cy: 172, z: 1.5, back: 0, gold: 1 }],
  ['他们替巴勒传话', 'gate2', 7, { cx: 180, cy: 158, z: 0.98, open: 1 }],
  ['巴兰的回答很硬', 'gate2', 7, { cx: 268, cy: 152, z: 1.6, no: 1 }],
  ['他没有叫他们走', 'gate2', 6, { cx: 236, cy: 176, z: 1.75, no: 0 }],
  ['他还想听见什么呢', 'room2', 6, { cx: 226, cy: 176, z: 2 }],
  ['你就起身跟他们去；但是', 'room2', 7, { cx: 204, cy: 150, z: 1.15, beam: 1, up: 0.5 }],
  ['天一亮，巴兰就起来了', 'saddle', 8, { cx: 210, cy: 172, z: 1.6, pull: 1 }],
  ['首领们骑着骆驼走在前头', 'way', 7, { cx: 260, cy: 164, z: 0.85, x: 160 }],
  ['昨夜准他去，今天却发怒', 'way', 7, { cx: 200, cy: 130, z: 0.95 }],
  ['就是天使，站在路上', 'way', 7, { cx: 330, cy: 170, z: 1.5, light: 1 }],
  ['巴兰往前看。路是空的', 'way', 6, { cx: 210, cy: 150, z: 1.35, light: 0, x: 176 }],
  ['母驴看见了。它的耳朵', 'way', 6, { cx: 244, cy: 182, z: 2.1, light: 1, ears: 1 }],
  ['它一转头，「离开大路', 'way', 6, { cx: 230, cy: 166, z: 1.25, turn: 1, sway: 1, x: 196, light: 0.7 }],
  ['首领们都回过头来看', 'way', 7, { cx: 250, cy: 166, z: 1.15, hit: 1, turn: 0, sway: 0, light: 0, ears: 0.2 }],
  ['再往前是葡萄园', 'lane', 7, { cx: 190, cy: 160, z: 1, x: 130 }],
  ['使者站在路中间，刀没有收', 'lane', 6, { cx: 270, cy: 164, z: 1.4, light: 1, ears: 1, x: 150 }],
  ['母驴没有地方可以拐', 'lane', 7, { cx: 214, cy: 184, z: 1.85, press: 1, x: 200 }],
  ['巴兰疼得叫了一声', 'lane', 6, { cx: 214, cy: 160, z: 1.35, hit: 1, light: 0, press: 0.6 }],
  ['他看得见自己擦破的脚', 'lane', 7, { cx: 212, cy: 196, z: 2.1, hit: 0, sore: 1, light: 0, ears: 0.8 }],
  ['第三次，使者站在一个更窄的地方', 'gap', 7, { cx: 216, cy: 150, z: 0.95, light: 1 }],
  ['母驴停住了。它往前看了看', 'gap', 7, { cx: 180, cy: 180, z: 1.6, lie: 1 }],
  ['远近闻名的巴兰，骑着', 'gap', 7, { cx: 130, cy: 174, z: 1.4, light: 0 }],
  ['「巴兰发了怒，用手杖打驴', 'gap', 6, { cx: 160, cy: 180, z: 1.7, hit: 1 }],
  ['耶和华叫母驴开了口', 'gapTalk', 6, { cx: 190, cy: 196, z: 2.5, talk: 0.4 }],
  ['我对你做了什么，」它对巴兰说', 'gapTalk', 7, { cx: 206, cy: 180, z: 1.75, talk: 1 }],
  ['跟驴吵起来了', 'gapTalk', 6, { cx: 226, cy: 164, z: 1.6, talk: 0, raise: 0.6 }],
  ['因为你耍弄我', 'gapTalk', 6, { cx: 236, cy: 150, z: 1.9, raise: 1 }],
  ['刀是有的。就在他背后', 'gapTalk', 8, { cx: 256, cy: 160, z: 1.2, light: 1 }],
  ['我不是你的母驴吗', 'gapTalk', 7, { cx: 200, cy: 192, z: 2.1, light: 0, talk: 1, raise: 0.5 }],
  ['下雨的夜路，它驮他走过', 'past', 8, { cx: 210, cy: 170, z: 1.25 }],
  ['我平常这样对待过你吗', 'gapLast', 6, { cx: 190, cy: 196, z: 2.4, talk: 1 }],
  ['巴兰举着手杖，张了张嘴', 'gapLast', 7, { cx: 224, cy: 160, z: 1.7, talk: 0, raise: 0 }],
  ['耶和华打开了巴兰的眼睛', 'gapSee', 6, { cx: 250, cy: 156, z: 1.45, light: 0.5, turn: 1 }],
  ['光就站在路上。它一直', 'gapSee', 8, { cx: 262, cy: 156, z: 1.1, light: 1 }],
  ['手杖掉在地上。巴兰', 'gapSee', 7, { cx: 236, cy: 180, z: 1.55, bow: 1 }],
  ['你为什么打你的母驴这三次', 'gapBow', 7, { cx: 250, cy: 150, z: 1.05 }],
  ['它要是没有躲开我', 'gapBow', 7, { cx: 290, cy: 164, z: 1.7 }],
  ['他打了它三次，它救了他三次', 'gapBow', 7, { cx: 196, cy: 206, z: 2.3, light: 0.8 }],
  ['使者没有叫他回去', 'gapBow', 7, { cx: 230, cy: 156, z: 1.25, light: 1, bow: 0.5 }],
  ['巴兰爬起来，把鞍子扶正', 'lead', 8, { cx: 200, cy: 170, z: 1.35 }],
  ['巴勒亲自到边界来接他', 'border', 7, { cx: 230, cy: 160, z: 1.1, open: 1 }],
  ['看，我到你这里来了', 'border', 7, { cx: 156, cy: 156, z: 1.6, open: 0.3 }],
  ['巴勒好像只听见了前半句', 'feast', 7, { cx: 200, cy: 164, z: 1.2 }],
  ['他带巴兰上了巴力的高处', 'height', 7, { cx: 230, cy: 150, z: 1.05, mist: 1 }],
  ['山下有雾。雾散开了一角', 'height', 7, { cx: 130, cy: 176, z: 1.4, mist: 0.35 }],
  ['巴勒站在他背后，搓着手', 'height', 8, { cx: 266, cy: 150, z: 1.75, mist: 0.35 }],
]);

const mix = (a, b, t) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), q = h(b); return `#${h(a).map((v, i) => Math.round(lerp(v, q[i], cl(t))).toString(16).padStart(2, '0')).join('')}`; };
const fr = (x) => ((x % 1) + 1) % 1;

const sets = (K) => {
  const S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, tent, rock, bush, camel, oil, blaze, staff, wash, house, wheat, rain, palm } = S, { g } = K;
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
  const presence = (x, y, a, now, dir = -1, len = 1) => { if (a <= 0.01) return; const w = 1 + 0.04 * Math.sin(now * 1.7); glow(x, y - 70, 210, 0.55 * a, '255,236,180'); g.save(); g.translate(x, y - 66); g.scale(0.36 * w, 1.05); glow(0, 0, 118, 0.95 * a, '255,248,222'); glow(0, 0, 70, 0.9 * a, '255,255,246'); g.restore(); g.save(); g.translate(x, y); g.scale(1, 0.2); glow(0, 0, 90, 0.7 * a, '255,240,190'); g.restore();
    for (let n = 0; n < 14; n++) { const u = fr(RN[n] + now * 0.07); oval(x + (RN[n + 20] - 0.5) * 66, y - u * 150, 1.5, 1.5, `rgba(255,250,224,${0.8 * a * Math.sin(Math.PI * u)})`); }
    const s = 0.8 + 0.2 * Math.sin(now * 2.6); fade(a, () => put(x + dir * 12 * len, y - 74, len, () => { glow(28, 0, 44, 0.55 * s, '255,255,240'); poly([[-4, -4.6], [62, -3.8], [82, 0], [62, 3.8], [-4, 4.6]], '#c99a4a'); poly([[-4, -3.6], [61, -2.9], [78, 0], [61, 2.9], [-4, 3.6]], '#fffdf2'); limb([[0, 0], [66, 0]], `rgba(190,150,80,${0.6 + 0.3 * s})`, 1.2); limb([[-6, -13], [-6, 13]], '#d99a3e', 5); limb([[-8, 0], [-24, 0]], '#a8713f', 5); oval(-26, 0, 4.4, 4.4, '#e9b44c'); }, dir * -0.12, dir)); };
  const crags = (pts, c, d) => { poly(pts, c); if (d) poly(d[0], d[1]); };
  /** 山下平原上的一大片帐篷，越远越小 */
  const camp = (now, y = 224, x1 = 230, lit = 0) => { for (let r = 0; r < 7; r++) { const k = 0.1 + r * 0.032, step = 160 * k + 6; for (let x = -620 + (r % 2) * step * 0.5, i = 0; x < x1 + r * 6; x += step, i++) tent(x + RN[(r * 31 + i) % 300] * 5, y + r * r * 1.5 + r * 3, k, lit, ['#5b4450', '#6e4a4c', '#4c4058'][(i + r) % 3], '#3d3038'); } };
  const pinnacle = (c, d, x = 190) => { poly([[x - 60, 440], [x - 14, 320], [x + 10, 262], [x + 30, 244], [x + 200, 238], [1900, 230], [1900, 1100], [x - 120, 1100]], c); poly([[x - 60, 440], [x - 14, 320], [x + 10, 262], [x + 30, 244], [x + 26, 280], [x + 10, 350], [x - 6, 440]], d); };

  const mount = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [90, 140, 15], hills: ['#8c5068', '#704058'], y: 196 }); lens(v, 0.6, () => { flat(208, '#a8705a'); poly([[-900, 214], [60, 210], [170, 214], [400, 210], [400, 216], [170, 221], [60, 217], [-900, 222]], '#d9a08a'); camp(now, 226, 330); }); lens(v, 1, () => { pinnacle('#7d4a48', '#5c343c'); const c = p.count, w = Math.sin(now * 2.2); person('balak', 268, 242, { face: -1, lean: 0.06, nod: 0.05, h1: [lerp(10, 36 + w * 3, c), lerp(-42, -64 + w * 5, c)], h2: c > 0.5 ? undefined : [12, -46], breath: Math.sin(now * 2) * 0.8 }); person('prince', 344, 240, { face: -1, nod: 0.1 }); }); };

  /** 牛，头朝左，低头舔草 */
  const ox = (x, y, k, now) => put(x, y, k, () => { const c = '#8a4f34', d = '#6b3a28', t = Math.sin(now * 2.4); for (const u of [-26, 24]) limb([[u + 5, -34], [u + 5, -2]], d, 7); limb([[40, -52], [48, -34], [46, -14 + t * 2]], d, 3); oval(0, -46, 40, 19, c); for (const u of [-26, 24]) limb([[u, -34], [u, -2]], c, 7.6); poly([[-22, -60], [-44, -46], [-56, -22], [-42, -18], [-20, -34]], c); put(-50, -20 + t * 1.5, 1, () => { limb([[2, 0], [-10, 11]], c, 13); oval(-12, 12, 7, 5.6, '#d9b8a0', -0.7); limb([[4, -8], [-2, -18], [6, -24]], '#efe2c4', 3.4); limb([[8, -4], [17, -8]], d, 4.6); oval(-4, -1, 1.5, 1.7, '#1d1518'); limb([[-13, 16], [-17 - t * 3, 20], [-22 - t * 4, 17]], '#d9707a', 3); }); });
  const field = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 14], hills: ['#8fa07a', '#7a8f62'] }); lens(v, 1, () => { flat(218, '#8fa65c'); const bare = p.eat; oval(lerp(300, 270, bare), 258, 60 + bare * 60, 11 + bare * 4, '#c9a878'); for (let n = 0; n < 380; n++) { const x = -330 + (n * 37) % 1070, y = 226 + RN[n] * 66, u = Math.hypot((x - lerp(300, 270, bare)) / (60 + bare * 60), (y - 258) / (12 + bare * 4)); if (u < 1) continue; const w = Math.sin(now * 1.6 + x * 0.05) * 2; limb([[x, y], [x + w, y - 9 - RN[(n + 60) % 500] * 6]], n % 2 ? '#6f8f42' : '#a9be6a', 2); } ox(lerp(330, 300, bare), 256, 1, now); for (const [w, x, f, o] of [['moabite', 70, 1, { h1: [28, -62 + Math.sin(now * 2.4) * 4] }], ['prince', 34, 1, {}], ['midianite', 140, -1, { nod: 0.12 }], ['elder', 178, -1, { h1: [12, -78] }]]) person(w, x, 254, { face: f, ...o }); }); };

  const hall = ({ now, p }) => { const v = cam(p, now); wash(['#5a3a3c', '#8a5a48'], -60, 240); lens(v, 0.8, () => { box(60, 60, 74, 90, '#e8a878'); poly([[60, 150], [60, 126], [90, 118], [134, 130], [134, 150]], '#8c5a5c'); limb([[97, 60], [97, 150]], '#4a2e30', 5); for (const x of [-150, 6, 180, 366, 520]) { box(x, 20, 22, 220, '#7a4a42'); box(x - 5, 20, 32, 9, '#e0b060'); } }); lens(v, 1, () => { flat(236, '#a8765a'); for (let n = 0; n < 14; n++) limb([[-420 + n * 80, 236], [-520 + n * 96, 330]], 'rgba(90,50,44,.3)', 2); poly([[250, 252], [258, 238], [386, 238], [398, 252]], '#8c5444'); box(318, 170, 36, 68, '#6b3440', 4); limb([[318, 172], [354, 172]], '#f0b451', 4); box(300, 212, 40, 28, '#7a3f4a', 3); const gd = p.gold; person('balak', 314, 240, { face: -1, sit: 1, seat: 28, lean: lerp(0.02, 0.12, p.back), nod: gd > 0.5 ? 0 : 0.28, h1: gd > 0.5 ? [36, -72] : [22, -70], h2: [18, -44] });
      if (p.back > 0.3) { person('moabite', 160, 252, { nod: 0.25, h1: [22, -52] }); person('midianite', 118, 252, { nod: 0.3 }); } else if (gd > 0.02) { for (const [w, x] of [['prince', 150], ['prince2', 112], ['moabite', 74], ['midianite', 36]]) person(w, x, 252, { nod: 0.05 }); }
      if (gd > 0.02) { const o = cl(gd * 1.3); put(222, 254, 1, () => { glow(0, -28, 74 * o, 0.7 * o); poly([[-28, -24], [28, -24], [28, -24 - 24 * o], [-28, -24 - 24 * o]], '#6b4030'); for (let n = 0; n < 26; n++) oval(-23 + (n * 11) % 47, -23 - RN[n] * 9 * o, 4, 3, n % 3 ? '#f0b84a' : '#e6e6e0'); box(-28, -24, 56, 24, '#8a5538', 2); limb([[-28, -14], [28, -14]], '#e0b060', 3); box(-4, -20, 8, 9, '#e0b060', 1); }); } }); };

  const camels = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [310, 126, 15], hills: ['#c08a80', '#a87468'] }); lens(v, 1, () => { flat(224, '#d6a878'); for (let n = 0; n < 24; n++) { const x = -500 + fr(RN[n] - now * 0.025) * 1400; limb([[x, 232 + RN[n + 50] * 60], [x + 18, 232 + RN[n + 50] * 60]], 'rgba(120,70,40,.25)', 2); } for (const [x, w] of [[90, 'midianite'], [208, 'moabite'], [326, 'prince']]) { camel(x, 256, 1.05, now + x, { go: 1 }); poly([[x - 24, 188], [x + 18, 188], [x + 22, 212], [x - 28, 212]], x === 208 ? '#4f7a6a' : '#b8433a'); person(w, x - 4, 190 + 8, { sit: 1, seat: 30, h1: [24, -44] }); limb([[x + 20, 154], [x + 60, 170]], '#7a4c2c', 1.4); } S.dust(258, now, 0.14); }); };

  const gate = ({ now, p }) => { const v = cam(p, now), m = p.many; sky(m > 0.5 ? 'dusk' : 'day', v, now, { sun: [70, m > 0.5 ? 140 : 56, 14], hills: m > 0.5 ? ['#8c5068', '#704058'] : ['#9aa88a', '#84946e'] }); lens(v, 0.7, () => { flat(212, m > 0.5 ? '#a8745a' : '#c2b078'); poly([[-900, 216], [900, 214], [900, 230], [-900, 232]], m > 0.5 ? '#d08a78' : '#6fb0c4'); for (let n = 0; n < 9; n++) limb([[-300 + n * 90 + fr(now * 0.05) * 60, 222], [-280 + n * 90 + fr(now * 0.05) * 60, 222]], 'rgba(255,255,255,.4)', 1.6); palm(20, 216, 0.55, now); palm(-60, 216, 0.7, now + 2); }); lens(v, 1, () => { flat(236, m > 0.5 ? '#a87458' : '#d6b07a'); grit(238); box(286, 90, 260, 158, '#d8bd92'); box(278, 82, 276, 12, '#b99b70'); box(292, 146, 44, 102, '#4a352c', 3); box(430, 120, 24, 26, '#4a352c', 2); limb([[372, 248], [372, 200]], '#7a5030', 4); jenny(404, 252, 1.2, now, { face: -1, saddle: 0, head: 0.4 + 0.25 * Math.sin(now * 1.7), ears: 0.3 }); poly([[352, 256], [360, 244], [392, 244], [398, 256]], '#d8b45a');
      const bye = p.go; if (m > 0.5) for (const [w, x] of [['moabite', -14], ['man2', 20], ['prince2', 54]]) person(w, x, 252, { nod: 0.05 }); const A = m > 0.5 ? ['prince', 'prince2'] : ['moabite', 'midianite']; person(A[1], 100, 252, { nod: 0.1 }); person(A[0], 150, 254, { lean: 0.1 + p.open * 0.16, nod: 0.15, h1: [30, lerp(-56, -36, p.open)], h2: [27, lerp(-54, -34, p.open)] }); void bye;
      const o = p.open; put(200, 256, 1, () => { if (o > 0.05) { glow(0, -8, 40 * o, 0.7 * o); poly([[-32 * o - 8, 0], [-18 - 8 * o, -5], [18 + 8 * o, -5], [32 * o + 8, 0], [0, 4]], '#a8433f'); for (let n = 0; n < (m > 0.5 ? 26 : 12); n++) oval(-16 + (n * 7) % 33, -5 - RN[n + 4] * (m > 0.5 ? 14 : 6) * o, 4, 3, n % 3 ? '#f0b84a' : '#e6e6e0'); } if (o < 0.95) fade(1 - o, () => { oval(0, -10, 13, 11, '#a8433f'); limb([[-4, -20], [4, -20]], '#e0b060', 3); }); });
      const no = p.no; person('balaam', 268, 252, { face: -1, nod: lerp(0.2 * o, -0.06, no), h1: [lerp(8, 34, no), lerp(-42, -76, no)], h2: undefined, breath: Math.sin(now * 1.6) * 0.7 }); }); };

  const room = ({ now, p }) => { const v = cam(p, now); wash(['#17162c', '#2c2844'], -60, 240); lens(v, 0.9, () => { box(300, 70, 50, 56, '#2a3a6a'); for (let n = 0; n < 8; n++) oval(304 + RN[n] * 42, 74 + RN[n + 9] * 46, 1, 1, '#f1ecd8'); limb([[325, 70], [325, 126]], '#1d1a30', 3); }); lens(v, 1, () => { flat(236, '#3f3450'); oil(112, 240, 1.3, now, 1 - p.beam * 0.5); box(90, 238, 44, 14, '#5a4048', 2); above(214, 226, p.beam, now); poly([[158, 254], [164, 240], [290, 240], [300, 254]], '#6f5a7a'); limb([[162, 247], [296, 247]], '#c9a878', 2); person('balaam', 214, 250, { face: 1, sit: 1, seat: 14, lean: 0.08, nod: lerp(0.28, -0.3, Math.max(p.beam * 0.9, p.up * 0.6)), h1: [lerp(22, 30, p.up), lerp(-26, -52, p.up)], h2: [18, -22], breath: Math.sin(now * 1.5) * 0.8 }); limb([[330, 252], [352, 150]], '#7a4c2c', 3.4); }); };

  const saddleUp = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [90, 150, 14], hills: ['#a8788a', '#8c6274'] }); lens(v, 1, () => { flat(222, '#b98a6e'); grit(228); box(310, 90, 260, 158, '#c4a07c'); box(302, 82, 276, 12, '#a38262'); jenny(214, 254, 1.45, now, { ears: 0.25, head: 0.1 + Math.sin(now * 1.2) * 0.06 }); const u = p.pull * (0.5 + 0.5 * Math.sin(now * 2.4)); person('balaam', 178, 262, { lean: 0.26 - u * 0.16, nod: 0.3, h1: [32 - u * 5, -36 - u * 9], h2: [29 - u * 5, -40 - u * 9] }); limb([[210 - u * 5, 226 - u * 9], [214, 222]], '#5a3a2a', 3); person('boy1', 78, 252, { h1: [16, -40] }); }); };

  const way = ({ now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [140, 24, 14], hills: ['#b5a07a', '#a08a62'] }); const go = p.light < 0.5 && !p.hit ? 1 : 0, t = p.turn, x = p.x + t * 14, y = lerp(262, 240, t);
    lens(v, 1, () => { flat(214, '#c9a85a'); wheat(-460, 940, 222, 22, now); wheat(-460, 940, 232, 25, now + 1); if (t < 0.25) wheat(-460, 940, 243, 24, now + 2); poly([[-1500, 248], [1900, 248], [1900, 282], [-1500, 282]], '#e2c490'); limb([[-1500, 248], [1900, 248]], '#c2a26c', 2); for (let n = 0; n < 24; n++) { const q = -420 + RN[n] * 1100; limb([[q, 254 + RN[n + 40] * 24], [q + 14, 254 + RN[n + 40] * 24]], 'rgba(120,80,50,.24)', 1.8); } box(-1500, 282, 3400, 800, '#b8984e');
      for (const [cx, w] of [[470, 'prince'], [572, 'prince2']]) { const back = p.hit > 0.3 || t > 0.5; camel(cx, 262, 0.95, now + cx, { go: back ? 0 : 1 }); poly([[cx - 22, 200], [cx + 16, 200], [cx + 20, 222], [cx - 25, 222]], '#8c3f5a'); person(w, cx - 4, 208, { face: back ? -1 : 1, sit: 1, seat: 30 }); }
      person('boy2', x - 104, 264, { step: go ? now * 5 : null, h1: t > 0.5 ? [26, -76] : undefined }); person('boy1', x - 70, 262, { step: go ? now * 5 + 2 : null }); presence(340, 266, p.light, now); riding(x, y, now, { go: go || t > 0.1 ? 1 : 0, ears: p.ears, hit: p.hit > 0.4 ? p.hit : 0, sway: p.sway, head: -0.15 * p.ears });
      if (t >= 0.25) { wheat(-460, x - 60, 243, 24, now + 2); wheat(x - 60, x + 66, 248, 9, now + 2); wheat(x + 66, 940, 243, 24, now + 2); } wheat(-460, 940, 304, 26, now + 3); }); };

  const vine = (x, y, k, n) => put(x, y, k, () => { limb([[0, 6], [2, -20]], '#6b452c', 3.4); for (const [u, w, r] of [[-14, -18, 11], [12, -20, 12], [0, -30, 12]]) oval(u, w, r, r * 0.8, (n + u) % 2 ? '#5f8a4a' : '#4c743c'); for (let q = 0; q < 5; q++) oval(6 + (q % 3) * 4, -12 + Math.floor(q / 2) * 4, 2.6, 2.6, '#6a3f7a'); });
  const stones = (x0, x1, y0, rows, h, a = '#b09a80', b = '#9c866e') => { box(x0, y0, x1 - x0, rows * h, '#7d6a58'); for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 12 - 12, i = 0; x < x1; x += 30, i++) box(x + 1, y0 + r * h + 1, 28, h - 2, RN[(i * 7 + r * 13) % 400] > 0.5 ? a : b, 3); };
  const lane = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 14], hills: ['#9aa07a', '#7f8a62'] }); const go = p.light < 0.3 && !p.hit && p.sore < 0.3 ? 1 : 0; lens(v, 1, () => { flat(180, '#8a9a5a'); for (let n = 0; n < 26; n++) vine(-500 + n * 42, 178, 0.9, n); stones(-900, 1300, 176, 4, 17); poly([[-1500, 244], [1900, 244], [1900, 300], [-1500, 300]], '#d9b888'); limb([[-1500, 245], [1900, 245]], 'rgba(70,44,34,.4)', 4); grit(248); presence(340, 268, p.light, now); person('boy1', p.x - 96, 266, { step: go ? now * 5 : null }); const y = lerp(266, 255, p.press); riding(p.x, y, now, { go: go || (p.press > 0.3 && p.press < 1.01 && !p.hit && p.sore < 0.3) ? 1 : 0, ears: p.ears, hit: p.hit > 0.4 ? p.hit : 0, sore: p.sore, head: p.light > 0.4 ? 0.1 : 0.25 * p.sore });
      if (p.press > 0.3 && p.sore < 0.3 && !p.hit) for (let n = 0; n < 12; n++) { const u = fr(now * 1.2 + n / 12); oval(p.x + 8 - u * 26 + RN[n] * 18, 224 - Math.sin(u * 3) * 12 + u * 14, 2, 1.6, '#efe0c4'); } if (p.sore > 0.3) { glow(p.x + 20, 230, 11, 0.4 * p.sore, '255,150,120'); }
      stones(-900, 1300, 284, 3, 17, '#a38c72', '#8c7660'); }); };

  const gap = ({ now, p }) => { const v = cam(p, now), L = p.light; wash(['#7ab0c8', '#e8e0c0'], -80, 220); lens(v, 0.6, () => { poly([[-1500, 1100], [-1500, -400], [60, -300], [120, -40], [150, 90], [170, 240], [170, 1100]], '#8a6a5c'); poly([[1900, 1100], [1900, -400], [460, -300], [420, -20], [380, 80], [360, 240], [360, 1100]], '#7a5a50'); poly([[150, 1100], [160, 230], [370, 230], [380, 1100]], '#cdaa80'); }); lens(v, 1, () => { poly([[-1500, 1100], [-1500, -500], [-60, -300], [-10, -60], [14, 60], [4, 150], [28, 236], [-1500, 240]], '#6b4e48'); poly([[-60, -300], [-10, -60], [14, 60], [4, 150], [28, 236], [-30, 238], [-40, 120], [-30, 20], [-80, -120]], '#7f5f56'); poly([[1900, 1100], [1900, -500], [500, -300], [440, -80], [404, 40], [416, 140], [392, 236], [1900, 240]], '#5c423e'); poly([[500, -300], [440, -80], [404, 40], [416, 140], [392, 236], [430, 238], [450, 130], [440, 40], [490, -100]], '#74564c'); flat(236, '#c49e76'); grit(238); rock(24, 250, 1, '#7f5f56', '#6b4e48'); rock(404, 252, 1.2, '#74564c', '#5c423e');
      presence(326, 262, L, now, -1, 0.55); const off = p.off > 0.5, sad = p.lie > 0.5; person('boy2', 26, 262, { nod: sad ? 0.45 : 0.05 }); person('boy1', 62, 264, { nod: sad ? 0.5 : 0.05, h2: sad ? [10, -52] : undefined });
      if (!off) riding(150, 264, now, { lie: p.lie, hit: p.hit > 0.4 ? p.hit : 0, ears: L > 0.3 ? 1 : 0.3, head: L > 0.3 ? -0.15 : 0.2, go: 0 }); else { jenny(150, 264, 1.3, now, { lie: p.lie, talk: p.talk, ears: 0.4 + 0.5 * p.talk, head: p.bow > 0.5 ? 0.35 : -0.35 });
        const b = p.bow, tn = p.turn > 0.5, r = p.raise, w = Math.sin(now * 5) * r; if (b > 0.03) { limb([[196, 280], [262, 276]], '#7a4c2c', 3.4); person('balaam', 238, 266, { face: 1, sit: 1, seat: lerp(24, 11, b), lean: lerp(0.3, 1.22, b), nod: lerp(0.1, 0.25, b), h1: [lerp(26, 46, b), lerp(-34, -4, b)], h2: [lerp(24, 42, b), lerp(-34, -3, b)] }); } else { const hx = lerp(18, 20, r), hy = lerp(-50, -104, r) + w * 3, an = lerp(-1.5, -2.2, r) + w * 0.12, f = tn ? 1 : -1; put(246, 264, 1, () => limb([[hx - Math.cos(an) * 26 * (1 - r * 0.6), hy - Math.sin(an) * 48 * (1 - r * 0.8)], [hx + Math.cos(an) * 46, hy + Math.sin(an) * 46]], '#7a4c2c', 3.4), 0, f); person('balaam', 246, 264, { face: f, lean: r * 0.12 - (tn ? 0.08 : 0), nod: tn ? -0.05 : 0.22, h1: [hx, hy], h2: r > 0.3 ? [32, -58 + w * 4] : undefined }); } } }); };

  const past = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { hills: ['#2a2f58', '#222648'], y: 190 }); lens(v, 1, () => { poly([[-1500, 200], [1900, 196], [1900, 1100], [-1500, 1100]], '#2f4a70'); for (let n = 0; n < 26; n++) { const x = -400 + fr(RN[n] + now * 0.02) * 1200, y = 206 + RN[n + 30] * 24; limb([[x, y], [x + 26, y]], 'rgba(170,200,226,.3)', 1.8); } riding(200, 268 + Math.sin(now * 1.6) * 1.5, now, { k: 1.4, ears: 0.1, head: -0.25, go: 1, nod: 0.3 }); poly([[-1500, 236], [100, 236], [160, 232 + Math.sin(now * 2) * 2], [240, 233 - Math.sin(now * 2) * 2], [300, 236], [1900, 236], [1900, 1100], [-1500, 1100]], 'rgba(52,84,122,.94)'); for (let n = 0; n < 20; n++) { const x = -300 + fr(RN[n + 7] + now * 0.03) * 1000, y = 246 + RN[n + 50] * 60; limb([[x, y], [x + 34, y]], 'rgba(190,214,236,.32)', 2); } for (const d of [0, 14, 28]) limb([[150 - d, 238 + d * 0.3], [128 - d * 1.6, 243 + d * 0.4]], 'rgba(214,230,244,.55)', 2); }); rain(now, 0.34); };

  const lead = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [310, 140, 16], hills: ['#8c5068', '#704058'] }); lens(v, 1, () => { flat(222, '#b07a5a'); for (let n = 0; n < 24; n++) { const x = -500 + fr(RN[n] - now * 0.022) * 1400; limb([[x, 230 + RN[n + 50] * 60], [x + 18, 230 + RN[n + 50] * 60]], 'rgba(90,44,40,.28)', 2); } jenny(158, 256, 1.3, now, { go: 1, ears: 0.2, head: 0.1 }); const s = now * 4.6; person('balaam', 256, 256, { step: s, nod: 0.24, h2: [-20, -54] }); g.beginPath(); g.moveTo(236, 202); g.quadraticCurveTo(220, 212, 206, 194); g.strokeStyle = '#8c4f7a'; g.lineWidth = 2; g.stroke(); person('boy1', 78, 256, { step: s + 1 }); person('boy2', 44, 258, { step: s + 2.4 }); }); };

  const border = ({ now, p }) => { const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 14], hills: ['#b5a07a', '#a08a62'] }); lens(v, 1, () => { flat(224, '#d6b07c'); stones(384, 1200, 60, 11, 17, '#cbb088', '#b99b74'); for (let n = 0; n < 14; n++) box(384 + n * 34, 44, 20, 18, '#b99b74'); box(430, 130, 60, 118, '#4a352c', 3); grit(230); jenny(48, 256, 1.25, now, { ears: 0.2 }); person('balaam', 130, 256, { nod: 0.08, h1: [lerp(24, 14, p.open), lerp(-60, -46, p.open)] }); const w = Math.sin(now * 2.6) * 4 * p.open; person('balak', 246, 256, { face: -1, lean: 0.05, h1: [lerp(16, 36, p.open), -66 + w], h2: [lerp(4, 24, p.open), lerp(-42, -76, p.open) - w] }); for (const [x, wh] of [[310, 'prince'], [346, 'prince2'], [380, 'moabite']]) person(wh, x, 254, { face: -1 }); }); };

  const feast = ({ now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6f3f62', '#573252'] }); lens(v, 1, () => { flat(222, '#7d4f4a'); blaze(-20, 236, 50, 60, now); poly([[90, 60], [330, 50], [380, 86], [40, 92]], '#8c3f5a'); limb([[60, 90], [60, 250]], '#7a4c2c', 5); limb([[362, 86], [362, 250]], '#7a4c2c', 5); for (const x of [130, 210, 290]) { limb([[x, 88], [x, 104]], '#5a3a2a', 1.6); oil(x, 116, 0.8, now + x); } person('balak', 286, 250, { face: -1, sit: 1, seat: 14, nod: -0.1, h1: [28, -84 + Math.sin(now * 2) * 4], h2: [20, -40] }); box(252, 156 + Math.sin(now * 2) * 4, 9, 11, '#e0b060', 2); person('balaam', 124, 250, { sit: 1, seat: 14, nod: 0.36, h1: [18, -24], h2: [14, -22] }); poly([[156, 240], [164, 228], [246, 228], [254, 240]], '#8a5a3c'); box(160, 240, 90, 10, '#6b4030', 2); for (const [x, c] of [[176, '#e0b060'], [204, '#c2713f'], [232, '#e0b060']]) { oval(x, 228, 11, 4, c); oval(x, 224, 8, 5, '#8c4a30'); } person('prince', 344, 254, { face: -1, k: 0.96, h1: [18, -66] }); }); };

  const height = ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: [60, 130, 14], hills: ['#b08a9a', '#957086'], y: 190 }); lens(v, 0.7, () => { flat(204, '#b99a80'); camp(now, 226, 250); for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) { const m = p.mist, x = -420 + n * 62 + Math.sin(now * 0.3 + n) * 8, open = cl((Math.abs(x - 110) - 60 + r * 8) / 60), a = m > 0.95 ? 0.92 : lerp(open * 0.9, 0.92, cl((m - 0.35) / 0.6)); oval(x, 222 + r * 24, 66, 21, `rgba(244,230,224,${a * 0.72})`); } }); lens(v, 1, () => { pinnacle('#8c6458', '#6b4848', 196); put(368, 240, 1, () => { box(-12, -74, 24, 74, '#8f7a6e', 3); box(-17, -80, 34, 10, '#a89286', 2); }); person('balaam', 252, 243, { face: -1, nod: 0.12, h1: [12, -46], breath: Math.sin(now * 1.5) * 0.7 }); const r = Math.sin(now * 5) * 3; person('balak', 308, 242, { face: -1, lean: 0.16, h1: [20 + r, -52], h2: [22 - r, -49] }); }); };

  return { mount, field, hall, hall2: hall, camels, gate, gateBye: gate, gate2: gate, room, room2: room, saddle: saddleUp, way, lane, gap, gapTalk: gap, past, gapLast: gap, gapSee: gap, gapBow: gap, lead, border, feast, height };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
