// 《但以理书》第 3 章，「讲成故事」的写法：三个朋友在金像前面站着不跪，被扔进炉子；王坐在外面数人，数出来是四个。
// 人是平涂的（people.js），长相在 bible-stage.js；火里的第四位只画成光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { HALL, babylonStage } from './babylon-stage.js';

const MORE = {
  satrap: { ...FOLK.wiseman, top: '#b8433a', cloth: '#b8433a', shade: '#92322c', sash: '#f0b451', turban: '#e6d2a4', beard: '#2a1c1a', hair: '#2a1c1a' },
  governor: { ...FOLK.wiseman, top: '#2f7f7a', cloth: '#2f7f7a', shade: '#22625e', sash: '#e8cf9a', turban: '#c98a3c', beard: '#4a3024', hair: '#4a3024' },
  judge: { ...FOLK.wiseman, top: '#d9c08a', cloth: '#d9c08a', shade: '#b89c66', sash: '#7a3f5f', turban: '#7a3f5f', beard: '#cfc6b4', hair: '#cfc6b4' },
  herald: { ...FOLK.man, top: '#f1e6cc', cloth: '#f1e6cc', shade: '#cfc09c', sash: '#b8433a', turban: '#b8433a' },
  scribe: { ...FOLK.wiseman, top: '#e6d6b4', cloth: '#e6d6b4', shade: '#c4b088', sash: '#2f7f7a', turban: '#d8cfb8' },
  player: { ...FOLK.servant, top: '#c9704a', cloth: '#c9704a', shade: '#a35434', sash: '#f0c46a', gown: 1 },
  player2: { ...FOLK.servant, top: '#5a7fa0', cloth: '#5a7fa0', shade: '#446480', sash: '#f0c46a', gown: 1 },
};
const THREE = ['friend1', 'friend2', 'friend3'];

const START = {
  plain: { cx: 200, cy: 120, z: 0.62, bow: 0, day: 0, dusk: 0, night: 0, shadow: 1, three: 0, walk: 0 },
  base: { cx: 200, cy: 130, z: 0.8, call: 0 },
  stand: { cx: 200, cy: 140, z: 0.85, bow: 0, shade: 0, peek: 0, wind: 0 },
  oven: { cx: 200, cy: 110, z: 0.7, heat: 0.25, feed: 0, haul: 0, burst: 0, fall: 0, spark: 0 },
  band: { cx: 200, cy: 130, z: 1.05, play: 0 },
  king: { cx: 210, cy: 130, z: 0.8, up: 0, lean: 0, nod: 0, point: 0, fan: 1, chal: 1, tell: 0, fr: 0, ang: 0 },
  home: { cx: 200, cy: 120, z: 0.85 },
  bind: { cx: 200, cy: 130, z: 0.9, rope: 0, tug: 0 },
  door: { cx: 240, cy: 110, z: 0.66, up: 0, point: 0, kx: 0, out: 0, crowd: 0, call: 0, touch: 0, heat: 1, order: 0 },
  inside: { cx: 200, cy: 130, z: 0.85, hand: 0, walk: 0, light: 0.8 },
  gate: { cx: 200, cy: 120, z: 0.8, ride: 0 },
  desk: { cx: 200, cy: 130, z: 0.85, say: 0 },
};
export const BEATS = chain(START, [
  ['天刚亮', 'plain', 7, { cx: 200, cy: 112, z: 0.95 }],
  ['高六十肘', 'base', 8, { cx: 204, cy: -540, z: 0.95 }],
  ['最高的人也够不到它的膝盖', 'base', 7, { cx: 130, cy: 158, z: 1.25 }],
  ['人群里站着沙得拉', 'stand', 7, { cx: 200, cy: 148, z: 1.25 }],
  ['像的影子很长', 'stand', 6, { cx: 190, cy: 196, z: 1.75, shade: 1 }],
  ['传令官走上高台', 'base', 7, { cx: 270, cy: 118, z: 1.1, call: 1 }],
  ['凡是不俯伏敬拜的', 'base', 6, { cx: 322, cy: 92, z: 2.1, call: 1 }],
  ['炉子就在平原那一头', 'oven', 6, { cx: 215, cy: 140, z: 0.95 }],
  ['三个朋友站着没动', 'stand', 6, { cx: 196, cy: 152, z: 1.95, shade: 1 }],
  ['号角响了', 'band', 5, { cx: 118, cy: 142, z: 1.9, play: 1 }],
  ['头一排的总督跪了下去', 'plain', 8, { cx: 215, cy: 190, z: 1.35, bow: 1, day: 1, shadow: 0.7 }],
  ['还站着的，有三个', 'plain', 6, { cx: 262, cy: 236, z: 2.7, bow: 1, day: 1, three: 1 }],
  ['沙得拉的衣角', 'stand', 7, { cx: 200, cy: 150, z: 1.05, bow: 1, wind: 1, shade: 0.5 }],
  ['几个迦勒底人的额头', 'stand', 7, { cx: 292, cy: 208, z: 2.2, bow: 1, peek: 1 }],
  ['他们就到了王面前', 'king', 6, { cx: 200, cy: 140, z: 0.95 }],
  ['从头背了一遍', 'king', 6, { cx: 262, cy: 130, z: 1.5, nod: 1, tell: 0.5 }],
  ['有几个犹大人', 'king', 6, { cx: 150, cy: 150, z: 1.75, tell: 1 }],
  ['王不点头了', 'king', 5, { cx: 318, cy: 108, z: 2.5, nod: 0, tell: 0.4 }],
  ['叫人把三个人带来', 'king', 6, { cx: 190, cy: 136, z: 0.9, up: 1, point: 1, chal: 0, tell: 0 }],
  ['他认得这三张脸', 'king', 6, { cx: 108, cy: 140, z: 1.7, fr: 1, up: 0, point: 0 }],
  ['是故意的吗', 'king', 6, { cx: 280, cy: 118, z: 1.55, point: 1 }],
  ['乐手就在旁边', 'band', 6, { cx: 250, cy: 150, z: 1.55, play: 0 }],
  ['把你们从我手里救出去呢', 'king', 7, { cx: 250, cy: 126, z: 1.8, lean: 1, point: 0, fr: 1, chal: 0 }],
  ['膝盖一弯', 'home', 6, { cx: 200, cy: 150, z: 1.25 }],
  ['三个人的膝盖都是直的', 'king', 6, { cx: 100, cy: 200, z: 2.1, lean: 0.4, fr: 1, chal: 0 }],
  ['这件事我们没有必要回答你', 'king', 6, { cx: 172, cy: 132, z: 1.15, lean: 0 }],
  ['扇子停在了半空', 'king', 5, { cx: 384, cy: 84, z: 1.9, fan: 0 }],
  ['他就会把我们从烧着火的炉子里救出来', 'king', 7, { cx: 104, cy: 142, z: 2.15, fan: 0 }],
  ['一根木柴烧断了', 'oven', 5, { cx: 222, cy: 196, z: 2.5, spark: 1 }],
  ['即使不是这样', 'king', 7, { cx: 206, cy: 128, z: 0.95, fan: 0, fr: 1, chal: 0 }],
  ['王的脸变了', 'king', 6, { cx: 312, cy: 96, z: 1.75, up: 1, ang: 1, fan: 0 }],
  ['比平常烧得热七倍', 'oven', 8, { cx: 215, cy: 128, z: 1.05, heat: 0.8, feed: 1 }],
  ['拿来了绳子', 'bind', 7, { cx: 200, cy: 150, z: 1.3, rope: 1 }],
  ['沙得拉想动一动手指', 'bind', 6, { cx: 202, cy: 182, z: 3, rope: 1, tug: 1 }],
  ['把他们往炉子顶上拉', 'oven', 8, { cx: 110, cy: 88, z: 1.15, heat: 1, haul: 1 }],
  ['火扑了出来', 'oven', 6, { cx: 170, cy: 60, z: 1.25, heat: 1, haul: 1, burst: 1 }],
  ['就落进了烧着火的炉子里', 'oven', 6, { cx: 210, cy: 50, z: 1.7, heat: 1, haul: 1, burst: 1, fall: 1 }],
  ['外面的人什么也看不见了', 'oven', 6, { cx: 200, cy: 96, z: 0.75, fall: 2 }],
  ['事情办完了', 'door', 6, { cx: 400, cy: 122, z: 1.45 }],
  ['火里有什么在动', 'door', 6, { cx: 92, cy: 150, z: 1.55 }],
  ['他一下子站了起来', 'door', 6, { cx: 392, cy: 104, z: 1.65, up: 1 }],
  ['一个，两个，三个', 'door', 7, { cx: 250, cy: 116, z: 0.88, point: 1 }],
  ['我看见四个人', 'inside', 8, { cx: 200, cy: 136, z: 1.05, walk: 1 }],
  ['五个手指都能动', 'inside', 6, { cx: 172, cy: 150, z: 2.5, hand: 1 }],
  ['一直和他们在一起', 'inside', 7, { cx: 252, cy: 134, z: 1.45, light: 1, hand: 0 }],
  ['一直走到炉子的门口', 'door', 7, { cx: 220, cy: 134, z: 1.1, up: 1, kx: 1, point: 0 }],
  ['现在他对着火喊', 'door', 6, { cx: 196, cy: 140, z: 1.6, call: 1 }],
  ['三个人从火里走了出来', 'door', 7, { cx: 170, cy: 142, z: 1.3, call: 0, out: 1, heat: 0.7 }],
  ['全围了上来', 'door', 7, { cx: 196, cy: 130, z: 0.95, crowd: 1, heat: 0.45 }],
  ['摸了摸亚伯尼歌的头发', 'door', 6, { cx: 92, cy: 132, z: 2.15, touch: 1 }],
  ['闻了闻', 'door', 6, { cx: 186, cy: 150, z: 2.35, touch: 2 }],
  ['过了一会儿才开口', 'door', 6, { cx: 222, cy: 132, z: 1.55, touch: 0 }],
  ['救了倚靠他的仆人', 'inside', 6, { cx: 215, cy: 120, z: 0.8, walk: 1, light: 1 }],
  ['然后他又下了一道命令', 'door', 6, { cx: 240, cy: 118, z: 0.95, order: 1, crowd: 1, out: 1, up: 1, kx: 1, heat: 0.3 }],
  ['影子已经倒向另一边了', 'plain', 8, { cx: 240, cy: 150, z: 1.2, day: 1, dusk: 1, shadow: -1, walk: 1, bow: -1 }],
  ['骑马的人带着王的信', 'gate', 8, { cx: 215, cy: 140, z: 1.1, ride: 1 }],
  ['他要讲一件自己的事', 'desk', 7, { cx: 225, cy: 142, z: 1.05 }],
  ['我乐意把它们说出来', 'desk', 6, { cx: 146, cy: 206, z: 2.2, say: 1 }],
  ['造过那么高的金像的人', 'plain', 8, { cx: 200, cy: 100, z: 0.8, night: 1, bow: -1, shadow: 0, day: 1 }],
]);

const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(t)))).join(',')})`; };
const wrap = (x) => ((x % 1) + 1) % 1;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, flat, sky, wash, palm, house } = S;
  const teeth = (x0, x1, y, c, w = 10) => { for (let x = x0; x < x1 - w * 0.5; x += w * 1.7) { box(x, y - w * 0.6, w, w * 0.6 + 1, c); box(x + w * 0.25, y - w * 1.1, w * 0.5, w * 0.6, c); } };
  /** 金像，底在 (x, y)，k = 1 时高 900。细长，两手合在胸前，没有五官 */
  const statue = (x, y, k, dark = 0) => put(x, y, k, () => {
    const A = mix('#f0bd4a', '#5b5a86', dark), B = mix('#c98d2c', '#3d3c66', dark), H = mix('#ffe6a0', '#a9b4e0', dark), stone = mix('#b89672', '#3a3860', dark), stone2 = mix('#977655', '#2d2b4e', dark);
    box(-86, -46, 172, 46, stone); box(34, -46, 52, 46, stone2); box(-68, -84, 136, 38, stone); box(26, -84, 42, 38, stone2);
    poly([[-44, -84], [-33, -560], [33, -560], [44, -84]], A); poly([[10, -84], [8, -560], [33, -560], [44, -84]], B);
    for (let n = 0; n < 9; n++) { const v = -96 - n * 50, w = 44 - n * 1.2; limb([[-w + 2, v], [w - 2, v]], n % 2 ? H : B, n % 2 ? 4 : 7); } for (let n = -4; n < 5; n++) limb([[n * 9.4, -100], [n * 9.6, -86]], B, 4);
    poly([[-33, -556], [-50, -690], [-34, -706], [34, -706], [50, -690], [33, -556]], A); poly([[8, -556], [12, -706], [34, -706], [50, -690], [33, -556]], B); box(-34, -572, 68, 16, H);
    limb([[-44, -688], [-46, -628], [-4, -612]], H, 17); limb([[44, -688], [46, -628], [6, -606]], B, 17); limb([[-44, -688], [-46, -628], [-6, -612]], A, 12);
    box(-10, -730, 20, 30, B); oval(-14, -742, 15, 30, B); oval(14, -742, 15, 30, B); oval(0, -748, 21, 28, A); poly([[-18, -742], [18, -742], [15, -686], [-15, -686]], B); for (let n = 0; n < 4; n++) limb([[-13, -732 + n * 13], [13, -732 + n * 13]], A, 3);
    poly([[-24, -764], [24, -764], [18, -850], [-18, -850]], A); poly([[6, -764], [24, -764], [18, -850], [5, -850]], B); limb([[-24, -768], [24, -768]], H, 7); limb([[-20, -812], [20, -812]], H, 4); oval(0, -853, 18, 7, H);
    limb([[-36, -120], [-27, -540]], H, 4);
  });
  /** 远处很小的一个人；b 0 站着 1 伏在地上 */
  const mini = (x, y, k, c, b = 0, sk = '#8a5a3c') => { const h = lerp(17, 5.5, b) * k, w = lerp(3.2, 7, b) * k; poly([[x - w, y], [x - w * lerp(0.62, 0.8, b), y - h], [x + w * lerp(0.62, 0.3, b), y - h], [x + w, y]], c); oval(x - lerp(0, 8, b) * k, y - lerp(20, 3.4, b) * k, 2.7 * k, 3 * k, sk); };
  /** 一条火舌，不带光晕 */
  const tongue = (x, y, w, h, t, a = 1) => fade(a, () => { for (const [q, c] of [[1, '#e2521f'], [0.66, '#f58a2e'], [0.34, '#ffd070']]) { const sw = Math.sin(t * 2.3) * w * 0.16, hh = h * q * (0.88 + 0.12 * Math.sin(t * 5.1)); g.beginPath(); g.moveTo(x - (w / 2) * q, y); g.bezierCurveTo(x - w * 0.62 * q, y - hh * 0.45, x - w * 0.02 + sw, y - hh * 0.55, x + sw * 1.5, y - hh); g.bezierCurveTo(x + w * 0.22 * q + sw, y - hh * 0.6, x + w * 0.62 * q, y - hh * 0.4, x + (w / 2) * q, y); g.closePath(); g.fillStyle = c; g.fill(); } });
  const CLOTH = ['#b8433a', '#2f7f7a', '#d9c08a', '#7a5a8a', '#c98a3c', '#6f8f5a', '#8a6a4a', '#4f6f9a'];
  /** 砖炉子，底在 (x, y)，高约 172；顶上开口，前面一个门。heat 0–1.2 */
  const kiln = (x, y, k, now, heat, inner) => {
    const hot = mix('#e2562a', '#ffe9b0', heat * 0.95), fl = 0.9 + 0.1 * Math.sin(now * 7);
    glow(x, y - 176 * k, (70 + 150 * heat) * k, (0.2 + 0.55 * Math.min(1, heat)) * fl, '255,150,70');
    blaze(x, y - 164 * k, 96 * k, (14 + 78 * heat) * k * fl, now); blaze(x - 26 * k, y - 164 * k, 44 * k, (8 + 48 * heat) * k, now + 2); blaze(x + 28 * k, y - 164 * k, 44 * k, (8 + 52 * heat) * k, now + 4);
    put(x, y, k, () => {
      const c = mix('#9a5a40', '#c0603a', heat * 0.6), d = mix('#77432f', '#94452b', heat * 0.6);
      poly([[-98, 0], [-84, -112], [-60, -168], [60, -168], [84, -112], [98, 0]], c); poly([[48, 0], [44, -112], [32, -168], [60, -168], [84, -112], [98, 0]], d);
      for (let r = 0; r < 12; r++) { const v = -10 - r * 13.4, w = 96 - r * 1.4 - Math.max(0, r - 8) * 7; for (let n = -5; n < 6; n++) { const u = n * 18 + (r % 2) * 9; if (Math.abs(u) + 13 < w) box(u, v, 13, 2, 'rgba(60,26,20,.32)'); } } box(-66, -174, 132, 11, d, 3); limb([[-62, -172], [62, -172]], hot, 2.4);
      // 门
      const arch = (o) => { g.beginPath(); g.moveTo(-31 - o, 1); g.lineTo(-31 - o, -52); g.arc(0, -52, 31 + o, Math.PI, 0); g.lineTo(31 + o, 1); g.closePath(); }; arch(8); g.fillStyle = '#5c3024'; g.fill(); arch(0); g.fillStyle = hot; g.fill();
      g.save(); arch(0); g.clip(); glow(0, -20, 60, 0.8, '255,240,190'); if (inner) { box(-40, -90, 80, 92, '#d9541f'); for (let n = 0; n < 5; n++) tongue(-26 + n * 13, 4, 26, 66 + RN[n] * 14, now + n * 1.7, 0.75); inner(); for (let n = 0; n < 4; n++) tongue(-22 + n * 15, 5, 17, 13 + RN[n + 3] * 6, now + n * 2.1, 0.95); } else for (let n = 0; n < 5; n++) blaze(-26 + n * 13, 2, 22, 18 + 30 * Math.min(1, heat) + RN[n] * 10, now + n * 1.7, 0.9); g.restore();
    });
    glow(x, y - 30 * k, (60 + 60 * heat) * k, 0.55 * fl, '255,170,90');
    for (let n = 0; n < 9; n++) { const u = wrap(now * 0.09 + n / 9); oval(x + Math.sin(u * 5 + n) * 12 * k + u * 46 * k, y - (190 + 60 * heat + u * 130) * k, (9 + u * 26) * k, (7 + u * 17) * k, `rgba(74,50,56,${0.42 * (1 - u)})`); }
  };
  /** 伏在地上的人。b 0 站 → 1 额头贴地；look 1 抬起头来看 */
  const bowed = (w, x, y, k, face, b, look = 0) => person(w, x, y, { k, face, sit: b * 0.99, seat: 9, lean: lerp(0, lerp(1.32, 1.0, look), b), nod: lerp(0, lerp(0.32, -0.5, look), b), legs: b > 0.5 ? 'cross' : 'front', h1: b > 0.35 ? [lerp(20, 47, b), lerp(-40, -3, b)] : null, h2: b > 0.35 ? [lerp(16, 42, b), lerp(-40, -2, b)] : null });
  /** 王的高台和布篷：左边是台阶 */
  const dais = (x, now) => {
    for (const u of [-66, 128]) limb([[x + u, 206], [x + u, 12]], '#8a5a34', 6); poly([[x - 92, 26], [x - 70, -16], [x + 134, -16], [x + 154, 26]], '#7a2f4a'); for (let n = 0; n < 8; n++) { const u = x - 92 + n * 30.75, q = Math.sin(now * 1.6 + n) * 1.5; poly([[u, 26], [u + 30.75, 26], [u + 15.4, 42 + q]], n % 2 ? '#7a2f4a' : '#e0a040'); } limb([[x - 92, 26], [x + 154, 26]], '#f4cf7d', 3);
    for (let n = 0; n < 3; n++) box(x - 96 + n * 18, 226 - n * 10, 700, 12, ['#b08a6c', '#c49e7a', '#d2ad86'][n]); box(x - 54, 204, 220, 3, '#e6c59a');
  };
  const throne = (x, y) => { box(x + 12, y - 92, 14, 92, '#a87a2c', 3); poly([[x + 10, y - 92], [x + 19, y - 110], [x + 28, y - 92]], '#e0a040'); box(x - 20, y - 28, 42, 9, '#e0a040', 2); box(x - 18, y - 19, 7, 19, '#a87a2c'); box(x + 6, y - 88, 7, 60, '#a8433f', 2); limb([[x - 17, y - 46], [x + 14, y - 48]], '#e0a040', 5); limb([[x - 16, y - 46], [x - 16, y - 28]], '#a87a2c', 4); box(x - 26, y - 5, 50, 6, '#8a5a3a', 2); };
  const fan = (x, y, now, on) => { const r = on * Math.sin(now * 1.8) * 0.24 - 0.35; person('servant', x, y, { k: 0.96, face: -1, h1: [22, -76], h2: [16, -58], nod: -0.05 }); put(x - 20, y - 66, 1, () => { limb([[0, 26], [0, -58]], '#8a5a34', 3); for (let n = -3; n < 4; n++) put(0, -56, 1, () => { oval(0, -24, 6, 23, n % 2 ? '#f4ecd8' : '#2f8f8a'); oval(0, -40, 4, 6, '#e0a040'); }, n * 0.27); oval(0, -56, 7, 7, '#e0a040'); }, r); };
  const roped = (w, x, y, q, rope, wig = 0) => { const k = q.k ?? 1, f = q.face ?? 1; person(w, x, y, { ...q, h1: rope > 0.4 ? [9 + wig, -47] : q.h1, h2: rope > 0.4 ? [3, -46] : q.h2 }); if (rope > 0.02) put(x, y, k, () => { for (let n = 0; n < 5; n++) { const t = ramp(rope, 0.12 + n * 0.15, 0.27 + n * 0.15); if (t > 0.01) limb([[-13, -80 + n * 8], [lerp(-13, 13, t), -78 + n * 8]], n % 2 ? '#d9b878' : '#c4a060', 3); } const t = ramp(rope, 0.8, 1); if (t > 0.01) for (let n = 0; n < 3; n++) limb([[1 + n * 3.4, -52], [1 + n * 3.4 + 2 * t, -44]], '#d9b878', 2.4); }, (q.lean ?? 0), f); };
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };

  /** 平原全景：像在中间，官员一排排，右边远处是炉子。bow -1 是人都走了 */
  const plain = ({ now, p }) => {
    const v = cam(p, now), nt = p.night; sky('dawn', v, now, { sun: p.shadow > 0 && p.day < 0.5 ? [60, 150, 15] : null, hills: ['#a98a92', '#96787a'], y: 190 }); if (p.day > 0.01) fade(p.day, () => sky('day', v, now, { hills: ['#9a94a4', '#a08a80'], y: 190 })); if (p.dusk > 0.01) fade(p.dusk, () => sky('dusk', v, now, { sun: [340, 132, 16], hills: ['#7a5a72', '#6d4d62'], y: 190 })); if (nt > 0.01) fade(nt, () => sky('night', v, now, { sun: [310, 10, 12], hills: ['#2a2a50', '#232346'], y: 190 }));
    lens(v, 1, () => {
      const G = (a, b) => (nt > 0.01 ? mix(a, b, nt) : a); flat(212, G(p.dusk > 0.5 ? '#b98258' : '#d3aa70', '#2b2950')); for (let n = 0; n < 40; n++) oval(-500 + n * 38, 226 + RN[n] * 110, 16, 2, G('#bd9159', '#232147'));
      // 影子
      const sd = p.shadow; if (Math.abs(sd) > 0.02) poly([[190, 214], [210, 214], [210 + sd * 118, 262 + Math.abs(sd) * 14], [186 + sd * 118, 268 + Math.abs(sd) * 14]], 'rgba(92,52,48,.36)');
      if (!(nt > 0.5)) glow(200, 90, 170, 0.35 * (1 - nt), '255,214,120'); statue(200, 218, 0.225, nt); if (nt < 0.5) { const tw = 0.5 + 0.5 * Math.sin(now * 1.7); glow(192, 34, 26 + 12 * tw, 0.8, '255,246,206'); }
      if (nt < 0.5) kiln(486, 226, 0.36, now, 0.3); else { put(486, 226, 0.36, () => poly([[-98, 0], [-84, -112], [-60, -168], [60, -168], [84, -112], [98, 0]], '#1f1d3e')); }
      if (p.bow >= 0) for (let r = 0; r < 8; r++) {
        const y = 230 + r * 11, k = 0.72 + r * 0.075, b = ramp(p.bow, r * 0.09, r * 0.09 + 0.3);
        for (let n = -13; n < 14; n++) { const x = 200 + n * 18 * k + (r % 2) * 8 + RN[r * 27 + n + 13] * 3; if (Math.abs(n) < 1 && r < 7) continue; if (r === 4 && n >= 2 && n <= 5) continue; mini(x, y, k, CLOTH[(n * 3 + r * 5 + 60) % 8], cl(b * (0.96 + 0.04 * RN[n + 20]))); }
        if (r === 4) THREE.forEach((w, n) => { const c = FOLK[w], x = 200 + (2.4 + n) * 18 * k; if (n === 0 && p.three > 0.01) glow(x + 18, y - 8, 46, 0.3 * p.three, '255,244,210'); mini(x, y, k * 1.06, c.cloth, 0, c.skin); });
      }
      if (p.walk > 0.01) THREE.forEach((w, n) => { const x = lerp(120, 270, p.walk) - n * 22; person(w, x, 262 + n * 2, { k: 0.5, step: p.walk < 0.97 ? now * 5 + n : null }); });
    });
  };

  const SETS = {
    plain,
    /** 像的脚下：人很小，镜头可以一直抬到像的头顶；右边有传令官的台子 */
    base({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#9a94a4', '#a08a80'], y: 196 });
      lens(v, 1, () => {
        flat(222, '#d3aa70'); for (let n = 0; n < 30; n++) oval(-500 + n * 46, 236 + RN[n] * 60, 18, 2.4, '#bd9159'); glow(200, -500, 300, 0.4, '255,226,150'); poly([[110, 232], [290, 232], [90, 330], [-170, 330]], 'rgba(92,52,48,.25)'); statue(200, 232, 1);
        // 台子和传令官
        box(286, 196, 96, 40, '#a8744a', 2); box(286, 196, 96, 7, '#c99a62', 2); for (let n = 0; n < 2; n++) box(382 + n * 14, 210 + n * 13, 16, 26 - n * 13, '#8f6040'); limb([[372, 196], [372, 66]], '#8a5a34', 3); poly([[372, 66], [372, 96], [334 + Math.sin(now * 2) * 3, 82]], '#2f4f9f');
        const c = p.call; person('herald', 330, 196, { face: -1, nod: -0.12 * c, lean: -0.05 * c, h1: c > 0.1 ? [lerp(10, 27, c), lerp(-44, -100 + Math.sin(now * 3) * 4, c)] : null, h2: c > 0.1 ? [lerp(0, 30, c), -66] : null, breath: Math.sin(now * 3) * c });
        [['satrap', 8, 250], ['governor', 58, 246], ['judge', 104, 252], ['man2', 150, 248], ['satrap', -46, 250], ['judge', -98, 248], ['governor', 236, 254], ['man2', 430, 250], ['satrap', 476, 248], ['governor', -150, 252]].forEach(([w, x, y], n) => { const up = 1 - p.call; person(w, x, y, { k: 0.92, face: x < 200 ? 1 : -1, nod: lerp(-0.08, -0.42, up), breath: Math.sin(now * 1.4 + n) * 0.6, h1: n % 3 === 1 && up > 0.5 ? [14, -98] : null }); });
      });
    },
    /** 三个朋友站在人群里 */
    stand({ now, p }) {
      const v = cam(p, now), b = p.bow; sky('day', v, now, { hills: ['#9a94a4', '#a08a80'], y: 180 });
      lens(v, 0.6, () => { statue(-20, 214, 0.62); });
      lens(v, 1, () => {
        flat(204, '#d3aa70'); for (let n = 0; n < 30; n++) oval(-500 + n * 46, 216 + RN[n] * 70, 18, 2.4, '#bd9159');
        for (let r = 0; r < 2; r++) for (let n = -8; n < 12; n++) mini(n * 38 + r * 17 + 10, 208 + r * 7, 1.35 + r * 0.2, CLOTH[(n * 3 + r + 40) % 8], b);
        if (p.shade > 0.01) fade(p.shade, () => poly([[-260, 214], [-200, 210], [lerp(-100, 268, p.shade), 236], [lerp(-120, 258, p.shade), 256], [-260, 244]], 'rgba(92,52,48,.34)'));
        const W = [['satrap', -60], ['judge', 4], ['governor', 66], ['man2', 340], ['satrap', 398], ['judge', -122], ['governor', 456]]; W.forEach(([w, x], n) => bowed(w, x, 234 + (n % 2) * 4, 0.95, -1, ramp(b, 0.05 * n, 0.4 + 0.08 * n)));
        THREE.forEach((w, n) => { const x = 146 + n * 54, wd = p.wind; oval(x, 249, 24, 4, 'rgba(92,52,48,.3)'); person(w, x, 248, { k: 1.04, face: -1, nod: b > 0.5 ? 0.02 : -0.2 + n * 0.03, breath: Math.sin(now * 1.5 + n) * 0.6 }); if (n === 0 && wd > 0.01) { const q = Math.sin(now * 5) * 4; poly([[x + 7, 214], [x + 12 + 22 * wd, 222 + q], [x + 10 + 26 * wd, 236 + q], [x + 8, 243]], '#617f42'); } });
        // 趴在地上偷看的迦勒底人
        bowed('magician', 330, 258, 1, -1, ramp(b, 0.1, 0.5), p.peek); bowed('wiseman', 384, 262, 1.02, -1, ramp(b, 0.2, 0.6), p.peek * (0.5 + 0.5 * Math.sin(now * 0.9)));
        for (const [w, x, n] of [['satrap', 40, 1], ['governor', -40, 2], ['judge', 452, 3]]) bowed(w, x, 274, 1.1, -1, ramp(b, 0.1 * n, 0.3 + 0.12 * n));
      });
    },
    /** 炉子：左边有一条坡道通到顶上 */
    oven({ s: s0, now, p, B }) {
      const v = cam(p, now), h = p.heat, s = B.p.fall > 1.5 ? 99 : s0; /* 2 = 他们已经在里面了 */ sky(p.haul || p.feed ? 'fire' : 'day', v, now, { hills: ['#8a6a72', '#7a5a5c'], y: 190 });
      lens(v, 1, () => {
        flat(224, h > 0.6 ? '#a8683f' : '#c79a64'); for (let n = 0; n < 24; n++) oval(-400 + n * 44, 236 + RN[n] * 50, 16, 2.4, 'rgba(90,50,36,.25)');
        // 坡道
        const top = [156, 62], rx = (u) => lerp(-190, top[0], u), ry = (u) => lerp(232, top[1], u);
        kiln(226, 234, 1, now, h + 0.25 * p.burst * (0.6 + 0.4 * Math.sin(now * 9)));
        poly([[-210, 236], [top[0] - 14, top[1]], [top[0] + 16, top[1]], [top[0] + 2, 120], [138, 236]], '#8a5440'); limb([[-206, 234], [top[0] - 14, top[1]], [top[0] + 14, top[1]]], '#c98a5c', 5); for (let n = 1; n < 9; n++) limb([[rx(n / 9) - 6, ry(n / 9) + 16], [rx(n / 9) + 22 + n, ry(n / 9) + 16]], 'rgba(60,26,20,.3)', 3);
        if (p.burst > 0.01) { const a = p.burst * (1 - 0.6 * ramp(s, 2, 5) * (p.fall > 0.5 ? 1 : 0)); for (let n = 0; n < 5; n++) tongue(116 + n * 17, 82 - n * 5, 34, (50 + RN[n] * 60) * a + 2, now + n * 1.9, 0.92); tongue(76, 106, 30, 46 * a + 2, now + 3, 0.9);
          for (const [u, r] of [[0.5, -0.4], [0.62, -0.7], [0.3, -0.5]]) limb([[rx(u) - 20, ry(u) - 1 + 9], [rx(u) + 34, ry(u) - 25 + r]], '#e8cf9a', 2.6); }
        // 掉进去的三个人：越过炉口就看不见了
        if (p.fall > 0.01) { g.save(); g.beginPath(); g.rect(-900, -700, 2200, 764); g.clip(); THREE.forEach((w, n) => { const t = cl((s - 0.5 - n * 0.55) / 1.5); if (t < 1) put(lerp(144 - n * 24, 216 + n * 10, t), lerp(62 + n * 16, 176, t * t) - Math.sin(Math.PI * Math.min(1, t * 1.3)) * 22, 0.72, () => roped(w, 0, 0, {}, 1), t * 0.8); }); g.restore(); }
        // 门口的柴堆和添柴的人
        for (let n = 0; n < 9; n++) { limb([[318 + (n % 3) * 9 - n, 236 - Math.floor(n / 3) * 8], [364 + (n % 3) * 6 - n, 236 - Math.floor(n / 3) * 8]], n % 2 ? '#7a4e2e' : '#94633c', 7); oval(364 + (n % 3) * 6 - n, 236 - Math.floor(n / 3) * 8, 3.4, 3.4, '#d9a86c'); }
        if (p.feed > 0.01) for (let n = 0; n < 3; n++) { const u = wrap(now * 0.16 + n / 3), go = u < 0.5, x = go ? lerp(430, 288, u * 2) : lerp(288, 430, u * 2 - 1); person(n % 2 ? 'servant' : 'soldier', x, 246 + n * 5, { k: 0.86, face: go ? -1 : 1, step: now * 6 + n, lean: go ? 0.18 : 0.05, h1: go ? [24, -56] : null, h2: go ? [18, -54] : null }); if (go) for (let q = 0; q < 3; q++) limb([[x - 34, 246 + n * 5 - 52 - q * 5], [x + 2, 246 + n * 5 - 48 - q * 5]], q % 2 ? '#7a4e2e' : '#94633c', 5); }
        if (p.burst > 0.01) glow(150, 44, 150, 0.5 * p.burst, '255,170,90');
        // 拉三个人上去
        if (p.haul > 0.01 && p.fall < 0.01) { const u0 = lerp(0.28, 0.92, p.haul), gone = ramp(p.burst, 0.08, 0.4); THREE.forEach((w, n) => { const u = u0 - n * 0.13; roped(w, rx(u) + 4, ry(u) + 1, { k: 0.72, lean: 0.12, step: p.haul < 0.97 ? now * 4 + n : null, nod: 0.05 }, 1); });
          if (gone < 0.95) fade(1 - gone, () => { [-0.07, 0.06, 0.2].forEach((o, n) => { const u = lerp(0.28, 0.92, p.haul) - 0.4 * (n === 0) + (n ? o - 0.13 * n : 0); person('soldier', rx(u) + (n ? 14 : 0), ry(u) + 1, { k: 0.78, lean: 0.2, step: now * 4 + n * 2, h1: [28, -62], h2: [24, -56] }); }); }); }
        if (p.spark > 0.01) for (let n = 0; n < 22; n++) { const u = wrap(now * 0.5 + n / 22); oval(226 + (RN[n] - 0.5) * 60 * (0.4 + u), 214 - u * 96, 1.6 * (1 - u) + 0.4, 1.6 * (1 - u) + 0.4, `rgba(255,232,160,${1 - u})`); }
      });
    },
    /** 乐手一排 */
    band({ now, p }) {
      const v = cam(p, now), pl = p.play, w = pl * Math.sin(now * 5) * 2; sky('day', v, now, { hills: ['#9a94a4', '#a08a80'], y: 180 });
      lens(v, 0.6, () => { statue(420, 230, 0.7); });
      lens(v, 1, () => {
        flat(214, '#d3aa70'); for (let r = 0; r < 2; r++) for (let n = -8; n < 14; n++) mini(n * 40 + r * 18, 220 + r * 7, 1.3, CLOTH[(n * 3 + r + 40) % 8], 0); box(-1500, 236, 3400, 90, '#a8433f'); box(-1500, 236, 3400, 5, '#e0a040');
        person('player', 92, 246, { k: 1.05, nod: -0.16 * pl, h1: [27, pl > 0.5 ? -92 : -56], h2: [17, pl > 0.5 ? -90 : -50] }); put(92, 246, 1.05, () => { const y = lerp(-54, -96, pl); g.beginPath(); g.moveTo(14, y); g.quadraticCurveTo(38, y + 4 + w * 0.4, 58, y - 26); g.lineTo(70, y - 17); g.quadraticCurveTo(44, y + 17, 14, y + 4); g.closePath(); g.fillStyle = '#f0dcae'; g.fill(); limb([[56, y - 27], [71, y - 16]], '#c98a3c', 4); limb([[30, y + 1], [31, y + 8]], '#c98a3c', 3); });
        person('player2', 178, 246, { k: 1, nod: 0.05, h1: [26, pl > 0.5 ? -80 : -56], h2: [22, pl > 0.5 ? -74 : -52] }); put(178, 246, 1, () => { const y = pl > 0.5 ? -92 : -62; limb([[14, y], [44, y + 20 + w * 0.5]], '#7a4e2e', 3.4); limb([[14, y], [40, y + 26 + w * 0.5]], '#94633c', 3.4); });
        person('player', 262, 246, { k: 1.02, nod: 0.18, h1: [28, -58 + w], h2: [22, -76 - w] }); put(262, 246, 1.02, () => { limb([[17, -46], [14, -88]], '#c98a3c', 5); limb([[42, -46], [48, -88]], '#c98a3c', 5); limb([[10, -88], [52, -88]], '#e0a040', 5); box(12, -52, 34, 16, '#8a5a34', 5); for (let n = 0; n < 5; n++) limb([[20 + n * 5, -50], [20 + n * 5.6, -86]], '#fbf5e6', 1); });
        person('player2', 348, 246, { k: 1.04, nod: 0.1, h1: [30, -70 - w], h2: [26, -56 + w] }); put(348, 246, 1.04, () => { limb([[10, -34], [50, -34]], '#8a5a34', 6); limb([[12, -34], [22, -104], [44, -112]], '#c98a3c', 6); for (let n = 0; n < 7; n++) limb([[17 + n * 5, -36], [19 + n * 4 + (n > 0 ? 1 : 0), -96 - n * 2]], '#fbf5e6', 1); });
        person('player', 22, 246, { k: 1, face: 1, h1: [22, -58 + w * 2], h2: [17, -52 - w * 2] }); put(22, 246, 1, () => { oval(18, -46, 15, 6, '#e6d2a4'); box(3, -46, 30, 16, '#b8433a', 4); oval(18, -47, 15, 5, '#f4ecd8'); });
      });
    },
    /** 王的高台：来的人站在左边 */
    king({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { hills: ['#9a94a4', '#a08a80'], y: 184 }); if (p.ang > 0.01) fade(p.ang * 0.55, () => wash(['#5a1f2c', '#a8432f', '#e08a4a']));
      lens(v, 0.6, () => { statue(-70, 216, 0.6); kiln(80, 210, 0.42, now, 0.35); });
      lens(v, 1, () => {
        flat(220, '#cfa268'); for (let n = 0; n < 24; n++) oval(-500 + n * 46, 238 + RN[n] * 50, 18, 2.4, '#b98a55'); dais(300, now);
        person('governor', 472, 206, { k: 0.95, face: -1, nod: 0.05 }); throne(324, 206); fan(404, 206, now, p.fan);
        const up = p.up, ln = p.lean; person('nebuchadnezzar', lerp(324, 312, up), 206, { k: 1.05, face: -1, sit: 1 - up, seat: 28, lean: 0.4 * ln + 0.06 * p.ang, nod: p.nod * (0.12 + 0.12 * Math.sin(now * 2.2)) - 0.1 * ln, h1: p.point > 0.05 ? (up > 0.5 ? [lerp(10, 42, p.point), lerp(-42, -78, p.point)] : [lerp(17, 34, p.point), lerp(-38, -60, p.point)]) : p.ang > 0.5 ? [22 + Math.sin(now * 20) * 0.5, -58] : up > 0.5 ? null : [20, -46], h2: up > 0.5 ? null : [16, -45], breath: Math.sin(now * (p.ang > 0.5 ? 4 : 1.4)) * (0.6 + p.ang) });
        person('soldier', 214, 236, { k: 1, face: -1 }); limb([[200, 238], [200, 112]], '#8a5a34', 3); poly([[200, 98], [205, 113], [195, 113]], '#e8d8b0');
        if (p.chal > 0.01) { const o = (1 - p.chal) * -330; [['magician', 154, 0], ['wiseman', 104, 1], ['magician', 54, 2]].forEach(([w, x, n]) => { const xx = x + o, st = gait('c' + n, xx), t = p.tell * (n === 1 ? 0.6 : 1); person(w, xx, 244 + n * 3, { k: 1, step: st, face: st !== null && p.chal < 0.99 ? -1 : 1, lean: 0.24 - 0.1 * t, nod: 0.12, h1: n === 0 && t > 0.05 ? [lerp(20, -20, ramp(t, 0.5, 1)), -58] : [20, -52 + (n === 1 ? Math.sin(now * 2.4) * 3 * t : 0)], h2: [16, -48] }); }); }
        if (p.fr > 0.01) THREE.forEach((w, n) => { const x = lerp(-240, 146, p.fr) - n * 46; person(w, x, 246 + n * 2, { k: 1.04, step: gait('f' + n, x), nod: B.at.startsWith('三个人的') ? (n === 1 ? 0.02 : 0.08) : -0.04, breath: Math.sin(now * 1.4 + n) * 0.6 }); });
      });
    },
    /** 想起家里：傍晚，屋里点着灯，桌上有饭 */
    home({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6d4d62', '#5a3f58'], y: 188 });
      lens(v, 0.7, () => { for (let n = -4; n < 9; n++) house(n * 92 - 30, 222, 0.9 + RN[n + 9] * 0.3, n % 2 ? 0.5 : 0, '#a87a6a', '#8c6058'); });
      lens(v, 1, () => { flat(224, '#8a5f4c'); house(200, 236, 2.3, 0.95, '#d0a078', '#ad7f5c'); palm(62, 238, 1, now); palm(336, 240, 0.85, now + 2); poly([[176, 236], [220, 236], [262, 292], [130, 292]], 'rgba(255,206,130,.4)'); box(172, 208, 50, 5, '#7a4e2e', 2); box(176, 212, 4, 23, '#7a4e2e'); box(214, 212, 4, 23, '#7a4e2e'); oval(186, 205, 8, 3.4, '#c98a45'); oval(204, 205, 7, 4, '#a85a34'); for (let n = 0; n < 3; n++) { const u = wrap(now * 0.25 + n / 3); oval(204 + Math.sin(u * 6) * 3, 200 - u * 22, 2 + u * 3, 2 + u * 3, `rgba(255,244,226,${0.4 * (1 - u)})`); } for (const x of [246, 262, 278]) { box(x, 230, 11, 5, '#6a4632', 2); limb([[x + 1, 230], [x + 6, 226], [x + 10, 230]], '#94633c', 2); } });
    },
    /** 捆人 */
    bind({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { hills: null }); lens(v, 0.6, () => kiln(330, 226, 0.95, now, 0.9));
      lens(v, 1, () => { flat(222, '#9a5f3c'); glow(330, 200, 260, 0.35, '255,170,90');
        THREE.forEach((w, n) => { const x = 206 - n * 78 + (n === 0 ? 0 : -8) + (n === 2 ? 236 + 78 : 0); const r = ramp(p.rope, n * 0.1, 0.8 + n * 0.1); roped(w, x, 246, { k: 1.06, nod: n === 0 ? 0.3 * p.tug : 0.04, breath: Math.sin(now * 1.8 + n) * 0.7 }, r, n === 0 ? p.tug * Math.sin(now * 9) * 0.9 : 0); });
        const pull = Math.sin(now * 3) * 3; person('soldier', 268, 250, { k: 1.12, face: -1, lean: -0.1, h1: [30 + pull, -64], h2: [24 + pull, -56] }); limb([[220, 176], [268 - 33 - pull, 250 - 72]], '#d9b878', 3); person('soldier', 66, 252, { k: 1.12, face: 1, lean: -0.1, h1: [30 - pull, -64], h2: [24 - pull, -56] }); limb([[66 + 33 - pull, 180], [110, 178]], '#d9b878', 3); person('soldier', 402, 250, { k: 1.1, face: -1, h1: [24, -60] });
      });
    },
    /** 炉门这一边：王坐在右边台上看着，后来走下来 */
    door({ now, p }) {
      const v = cam(p, now); sky(p.crowd > 0.5 ? 'dusk' : 'fire', v, now, { hills: ['#8a5a5c', '#7a4a4c'], y: 190 });
      lens(v, 1, () => {
        flat(224, '#a8704a'); for (let n = 0; n < 26; n++) oval(-500 + n * 46, 240 + RN[n] * 50, 18, 2.4, 'rgba(90,46,34,.28)');
        kiln(84, 238, 1.5, now, p.heat, p.out > 0.02 ? null : () => { for (let n = 0; n < 4; n++) { const x = -21 + n * 11.5 + Math.sin(now * 0.8 + n * 1.6) * 3; if (n === 3) { g.save(); g.translate(20, -28); g.scale(0.42, 1.25); glow(0, 0, 30, 1, '255,252,232'); glow(0, 0, 24, 1, '255,255,246'); glow(0, 0, 18, 1, '255,255,250'); g.restore(); } else person(THREE[n], x, 0, { k: 0.5, step: now * 2.4 + n, face: Math.cos(now * 0.8 + n * 1.6) > 0 ? 1 : -1 }); } });
        dais(424, now); throne(446, 206); person('servant', 520, 206, { k: 0.96, face: -1 }); person('governor', 560, 206, { k: 0.95, face: -1, nod: 0.1 }); if (p.crowd < 0.5) { person('satrap', 494, 206, { k: 0.95, face: -1, nod: -0.05 + 0.1 * Math.sin(now) }); }
        // 围上来的官
        const c = p.crowd; if (c > 0.01) { [['satrap', 296, 250, -1], ['judge', 336, 246, -1], ['governor', 372, 252, -1], ['judge', -58, 250, 1], ['governor', -96, 254, 1], ['man2', 410, 256, -1]].forEach(([w, x, y, f], n) => { const xx = x + (1 - c) * 260 * -f; person(w, xx, y, { k: 0.98, face: f, step: gait('o' + n, xx), lean: 0.1, nod: 0.06 }); }); }
        // 三个人走出来：沙得拉在最右
        const o = p.out; if (o > 0.02) THREE.slice().reverse().forEach((w, m) => { const n = 2 - m, x = lerp(84, [172, 116, 62][n], ramp(o, 0.05 + n * 0.1, 0.75 + n * 0.1)), y = lerp(238, 250, ramp(o, 0.1, 0.8)); person(w, x, y, { k: lerp(0.86, 1.02, ramp(o, 0, 0.6)), step: gait('t' + n, x), h1: n === 0 && p.touch > 1.2 ? [30, -62] : null, breath: Math.sin(now * 1.4 + n) * 0.6 }); });
        const t1 = p.touch > 0.4 && p.touch < 1.6 ? 1 : 0; if (c > 0.3) person('man2', lerp(-20, 26, c), 254, { k: 1, step: null, lean: 0.12, h1: t1 ? [27, -108 + Math.sin(now * 2) * 2] : [16, -52], h2: [12, -48] }); if (p.touch > 1.02) { const q = ramp(p.touch, 1.1, 2); person('satrap', lerp(270, 240, q), 254, { k: 1, face: -1, lean: 0.52 * q, nod: 0.1, h1: [36, -48], h2: [28, -42] }); }
        // 王
        const w = p.kx, kx = lerp(lerp(446, 432, p.up), 226, w), ky = kx > 372 ? 206 : lerp(248, 206, ramp(kx, 322, 372)), sit = 1 - p.up, away = p.touch > 1 ? ramp(p.touch, 1, 2) * 74 : 0;
        const od = p.order; person('nebuchadnezzar', kx + away + (p.out > 0.02 ? 10 * p.out : 0), ky, { k: 1.05, face: od > 0.5 ? 1 : -1, sit, seat: 28, step: gait('nk', kx), nod: sit ? 0.06 : -0.02, lean: p.call * 0.16, h1: od > 0.05 ? [lerp(10, 24, od), lerp(-42, -104, od)] : p.point > 0.05 ? [lerp(12, 42, p.point), lerp(-42, -76 + Math.sin(now * 2.6) * 2.4, p.point)] : p.call > 0.05 ? [lerp(12, 34, p.call), lerp(-42, -94, p.call)] : sit > 0.5 ? [20, -46] : null, h2: p.call > 0.05 ? [lerp(0, 26, p.call), lerp(-42, -88, p.call)] : null, breath: Math.sin(now * (p.up > 0.5 ? 3 : 1.3)) * 0.8 });
      });
    },
    /** 火里面 */
    inside({ now, p }) {
      const v = cam(p, now); wash(['#3a0f1c', '#7a1f1e', '#b83a22', '#e0702c']);
      lens(v, 0.5, () => { for (let n = 0; n < 12; n++) tongue(-300 + n * 92, 240, 104, 170 + RN[n] * 90, now * 0.7 + n, 0.55); });
      lens(v, 1, () => {
        box(-1500, 236, 3400, 500, '#a8321f'); for (let n = 0; n < 46; n++) oval(-420 + n * 28, 240 + RN[n] * 46, 13, 5, ['#e0602c', '#6d2420', '#f5a040'][n % 3]);
        const w = Math.sin(now * 0.55) * 12 * p.walk, dir = Math.cos(now * 0.55) > 0 ? 1 : -1, st = p.walk && p.hand < 0.4 ? now * 3 : null;
        // 第四位：只有光
        const fx = 292 + w * 0.6, a = p.light; g.save(); g.translate(fx, 182); g.scale(0.55, 1.25); glow(0, 0, 130, 0.95 * a, '255,250,225'); glow(0, 0, 70, a, '255,255,246'); glow(0, 0, 46, a, '255,255,250'); g.restore(); glow(fx, 180, 190, 0.45 * a, '255,240,190'); for (let n = 0; n < 12; n++) { const u = wrap(now * 0.14 + n / 12); oval(fx + (RN[n] - 0.5) * 70, 236 - u * 130, 1.8, 1.8, `rgba(255,255,240,${Math.sin(Math.PI * u) * a})`); }
        THREE.forEach((q, n) => { const x = [164, 100, 226][n] + w, hd = n === 0 ? p.hand : 0; person(q, x, 246 + n * 2, { k: 1.06, face: hd > 0.4 ? 1 : n === 2 && p.hand < 0.4 && p.light > 0.95 ? 1 : dir, step: st === null ? null : st + n * 1.3, nod: hd * 0.16, h1: hd > 0.05 ? [lerp(8, 28, hd), lerp(-42, -76, hd)] : null, rim: 0.5, rimC: '255,236,180' }); if (hd > 0.5) { const hx = x + 28 * 1.06, hy = 246 - 76 * 1.06; for (let k = 0; k < 5; k++) { const t = -2.35 + k * 0.42 + Math.sin(now * 3 + k * 0.9) * 0.1, r = k === 4 ? 7 : 9.6; limb([[hx, hy], [hx + Math.cos(t) * r, hy + Math.sin(t) * r]], FOLK.friend1.skin, 2.3); } } });
        // 掉在地上烧断的绳子
        for (const [x, y] of [[132, 254], [196, 258], [70, 256]]) limb([[x, y], [x + 8, y - 3], [x + 15, y + 1], [x + 22, y - 2]], '#4a2320', 2.6);
        for (let n = 0; n < 7; n++) tongue(-60 + n * 86, 288, 62, 44 + RN[n + 4] * 22, now + n * 2, 0.92);
        for (let n = 0; n < 24; n++) { const u = wrap(now * 0.2 + RN[n]); oval(-40 + RN[n + 30] * 480, 250 - u * 260, 1.5, 1.5, `rgba(255,236,170,${1 - u})`); }
      });
    },
    /** 巴比伦的城门：送信的人骑马出来 */
    gate({ now, p }) {
      const v = cam(p, now); Y.city(v, now, { kind: 'dawn', sun: [60, 90, 15] });
      lens(v, 1, () => {
        const ride = (x, y, k, f, n) => put(x, y - Math.abs(Math.sin(now * 7 + n)) * 4 * k, k, () => { const t = now * 9 + n; for (const [u, q, c] of [[-24, 0, '#8a5a3c'], [20, 2.4, '#8a5a3c'], [-18, 1, '#a8704a'], [26, 3.2, '#a8704a']]) limb([[u, -34], [u + Math.sin(t + q) * 7, -18], [u + Math.sin(t + q) * 15, -2 - Math.max(0, Math.cos(t + q)) * 6]], c, 6); oval(0, -42, 34, 14, '#a8704a'); poly([[14, -52], [34, -78], [45, -74], [34, -36]], '#a8704a'); limb([[38, -76], [55, -63]], '#a8704a', 12); limb([[32, -82], [18, -56]], '#3a2420', 6); limb([[-32, -46], [-46, -40], [-56, -34 + Math.sin(t) * 4]], '#3a2420', 6); limb([[52, -64], [16, -62]], '#e8cf9a', 1.8); person('herald', -2, -36, { k: 0.86, sit: 1, seat: 14, lean: 0.22, h1: [24, -34], h2: [18, -32] }); box(-20, -66, 15, 13, '#7a4e2e', 2); limb([[-16, -66], [2, -92]], '#7a4e2e', 2); }, 0, f);
        const r = p.ride; ride(lerp(200, 300, r) + Math.sin(now) * 3, 256, lerp(0.6, 0.95, r), 1, 0); ride(lerp(200, 104, r), 262, lerp(0.6, 0.95, r), -1, 2); if (r > 0.4) ride(lerp(120, 480, r), 246, 0.7, 1, 4); S.dust(264, now, 0.2 * r);
      });
    },
    /** 夜里的大殿：王口述，抄写的人压泥版 */
    desk({ now, p }) {
      const v = cam(p, now); Y.hall(v, now, { night: 1 });
      lens(v, 1, () => {
        person('nebuchadnezzar', HALL.seat, HALL.dais, { k: 1.04, face: -1, sit: 1, seat: HALL.sitH, nod: 0.04, h1: [30, -62 + Math.sin(now * 1.6) * 4], h2: [16, -45], breath: Math.sin(now * 1.3) * 0.7 });
        const h = Math.sin(now * 5) * 1.6; person('scribe', 128, 262, { k: 1.02, sit: 1, seat: 8, legs: 'cross', lean: 0.2, nod: 0.3, h1: [30 + h, -25], h2: [24, -16] }); put(18, 16, 1, () => { poly([[122, 236], [152, 230], [156, 214], [127, 219]], '#d39a6a'); poly([[122, 236], [152, 230], [153, 234], [123, 240]], '#9a6844'); for (let r = 0; r < 4; r++) for (let n = 0; n < 6; n++) { const x = 130 + n * 4 - r * 0.6, y = 221.6 + r * 3.2 - n * 0.75; poly([[x, y], [x + 2.2, y - 0.6], [x + 0.8, y + 1.8]], '#7a4a30'); } limb([[141 + h, 219], [146 + h, 208]], '#e8cf9a', 2.2); }); S.oil(84, 266, 1, now); for (let n = 0; n < 4; n++) box(46 - n * 2, 262 - n * 7, 26, 6, n % 2 ? '#c98f62' : '#b07a50', 2);
      });
    },
  };
  return SETS;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
