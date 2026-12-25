// 《佛所行赞》第 11 章，「讲成故事」：国王拿出半个国家，王子一个比方一个比方地回答他；国王上山是来送东西的，下山前反过来开口求一样东西。
// 王子只画一团光。比方里反复出现的是同一个人（fellow）：举火把、抓蛇、爬树、做梦的都是他。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const TALK = { cx: 196, cy: 168, z: 1.3, out: 0, crown: 0, tear: 0, nod: 0.02, stones: 1, up: 0, stand: 0, palms: 0, gone: 0, bright: 1 };
const START = {
  eve: TALK, night: TALK, part: TALK,
  feast: { cx: 200, cy: 150, z: 1 }, ruin: { cx: 200, cy: 150, z: 1, lift: 0 },
  three: { cx: 200, cy: 150, z: 1, x: 40 },
  leave: { cx: 180, cy: 150, z: 1.1, x: 210 },
  storm: { cx: 200, cy: 150, z: 0.95 },
  conj: { cx: 200, cy: 150, z: 1.1, gone: 0 },
  feed: { cx: 200, cy: 160, z: 1.3, h: 0.3 },
  delta: { cx: 200, cy: 150, z: 1 },
  gold: { cx: 200, cy: 150, z: 0.95 },
  sedan: { cx: 200, cy: 150, z: 1.1, x: 90 },
  seat: { cx: 200, cy: 150, z: 1 },
  empty: { cx: 200, cy: 150, z: 1 },
  poison: { cx: 200, cy: 160, z: 1.1, reach: 0 },
  plough: { cx: 200, cy: 150, z: 1, x: 80 },
  drunk: { cx: 200, cy: 150, z: 1.2 },
  borrow: { cx: 200, cy: 150, z: 1.1, ask: 0 },
  torch: { cx: 140, cy: 150, z: 1.2, x: 70, burn: 0 },
  snake: { cx: 200, cy: 160, z: 1.2, reach: 0 },
  dog: { cx: 200, cy: 170, z: 1.2, x: 40 },
  birds: { cx: 200, cy: 150, z: 1, fall: 0 },
  trap: { cx: 180, cy: 150, z: 0.95, x: 60 },
  fruit: { cx: 200, cy: 170, z: 1, up: 0 }, fell: { cx: 200, cy: 150, z: 1.1 },
  dream: { cx: 200, cy: 150, z: 1 },
  coals: { cx: 190, cy: 160, z: 1.2, x: 90 },
  brothers: { cx: 200, cy: 150, z: 1 },
  clans: { cx: 200, cy: 150, z: 1, fall: 0 },
  deer: { cx: 200, cy: 150, z: 1, x: 90 },
  moth: { cx: 200, cy: 150, z: 1.2, in: 0 },
  fish: { cx: 200, cy: 150, z: 1.1, x: 40 },
  rain: { cx: 200, cy: 150, z: 1.1, x: 40 },
  fever: { cx: 200, cy: 160, z: 1.2 },
  cold: { cx: 200, cy: 150, z: 1.1 }, hot: { cx: 200, cy: 150, z: 1.4 },
  pair: { cx: 200, cy: 150, z: 1 },
  pole: { cx: 200, cy: 130, z: 1, x: 170 },
  awake: { cx: 200, cy: 150, z: 1.1, near: 0 },
  room: { cx: 200, cy: 150, z: 0.8 },
  letgo: { cx: 200, cy: 160, z: 1.1, go: 0 },
  rich: { cx: 200, cy: 150, z: 1 },
  arrow: { cx: 200, cy: 150, z: 1, x: 120 },
  ages: { cx: 200, cy: 150, z: 1.1 },
  hunt: { cx: 200, cy: 150, z: 0.95, draw: 0 }, shot: { cx: 200, cy: 150, z: 1, fly: 0 },
  goat: { cx: 200, cy: 150, z: 1 }, goat2: { cx: 240, cy: 180, z: 1.6 },
  bird: { cx: 200, cy: 150, z: 1, x: 40 },
  down: { cx: 200, cy: 160, z: 0.9, l: 0 },
};
export const BEATS = chain(START, [
  ['国王等着一个回答', 'eve', 7, { cx: 196, cy: 156, z: 1.1 }],
  ['先说的却是朋友', 'eve', 6, { bright: 1.35, cx: 236, cy: 180, z: 1.8 }],
  ['家门口坐满了朋友', 'feast', 7, { cx: 206, cy: 160, z: 1.22 }],
  ['卷起袖子帮他抬房梁', 'ruin', 7, { lift: 1, cx: 206, cy: 168, z: 1.45 }],
  ['我看清了老和死的可怕', 'three', 7, { x: 92, cx: 210, cy: 162, z: 1.2 }],
  ['离家的时候，亲人满脸是泪', 'leave', 7, { x: 330, cx: 196, cy: 162, z: 1.35 }],
  ['毒蛇，天上劈下来的雷', 'storm', 7, { cx: 200, cy: 160, z: 1.15 }],
  ['变戏法的人摊开手', 'conj', 8, { gone: 1, cx: 204, cy: 158, z: 2.3 }],
  ['河水日日夜夜流进大海', 'delta', 7, { cx: 200, cy: 168, z: 1.12 }],
  ['天神为曼陀多王降下金子的雨', 'gold', 8, { cx: 204, cy: 164, z: 1.5 }],
  ['有一天还是要还', 'borrow', 7, { ask: 1, cx: 214, cy: 170, z: 1.6 }],
  ['天慢慢暗下来', 'night', 6, { cx: 200, cy: 146, z: 0.9 }],
  ['举着一把草扎的火把走夜路', 'torch', 8, { x: 190, burn: 1, cx: 200, cy: 152, z: 1.6 }],
  ['他走过一条饿狗身边', 'dog', 6, { x: 96, cx: 190, cy: 180, z: 1.45 }],
  ['夜里他梦见自己坐在酒席上', 'dream', 8, { cx: 196, cy: 168, z: 1.4 }],
  ['自己的手一直按在王冠上', 'night', 6, { crown: 1, nod: 0.12, cx: 138, cy: 160, z: 2.5 }],
  ['水里有一块饵', 'fish', 6, { x: 168, cx: 200, cy: 156, z: 1.6 }],
  ['人就不吃饭、不穿衣了吗', 'night', 5, { nod: 0, out: 0.8, cx: 190, cy: 172, z: 1.6 }],
  ['一个人跑到屋檐下', 'rain', 7, { x: 214, cx: 214, cy: 164, z: 1.4 }],
  ['一个发高烧的人', 'fever', 7, { cx: 200, cy: 180, z: 1.6 }],
  ['在冷天是舒服的', 'cold', 7, { cx: 200, cy: 166, z: 1.4 }],
  ['衣服还是那件衣服', 'hot', 6, { cx: 196, cy: 168, z: 1.6 }],
  ['然后，他说到了国王', 'night', 5, { nod: -0.12, cx: 150, cy: 166, z: 2 }],
  ['国王并不是天天在笑', 'pair', 7, { cx: 204, cy: 166, z: 1.3 }],
  ['一根挑担子的扁担', 'pole', 8, { x: 196, cx: 202, cy: 154, z: 0.96 }],
  ['听着门外的脚步声', 'awake', 8, { near: 1, cx: 206, cy: 164, z: 1.4 }],
  ['打下了整片大地', 'room', 7, { cx: 214, cy: 128, z: 1.9 }],
  ['睡不着的夜，频婆娑罗王也有过', 'night', 6, { nod: 0.26, cx: 142, cy: 164, z: 2.3 }],
  ['守住你的誓愿吧', 'night', 7, { nod: 0.04, bright: 1.3, cx: 200, cy: 166, z: 1.2 }],
  ['一条咬人的蛇，好不容易放走了', 'letgo', 7, { go: 1, cx: 196, cy: 176, z: 1.45 }],
  ['可怜的是住在大富贵里', 'rich', 7, { cx: 210, cy: 168, z: 1.35 }],
  ['国王想起自己刚才掉的眼泪', 'night', 6, { tear: 1, nod: 0.06, cx: 136, cy: 158, z: 2.9 }],
  ['我被轮回之箭射中', 'arrow', 8, { x: 244, cx: 168, cy: 168, z: 1.25 }],
  ['石板前面还摆着国王的三块石头', 'night', 7, { cx: 206, cy: 208, z: 2.6 }],
  ['有的老人还很轻浮', 'ages', 6, { cx: 204, cy: 172, z: 1.55 }],
  ['死神像一个凶恶的猎人', 'hunt', 8, { draw: 1, cx: 200, cy: 148, z: 1.08 }],
  ['箭飞出来的时候', 'shot', 6, { fly: 1, cx: 216, cy: 176, z: 1.35 }],
  ['柱子上拴着一只羊', 'goat', 7, { cx: 214, cy: 172, z: 1.35 }],
  ['靠让别人受苦换来的快乐', 'goat2', 7, { cx: 268, cy: 196, z: 2.3 }],
  ['星星都出来了', 'part', 6, { up: 1, cx: 200, cy: 142, z: 0.95 }],
  ['像一只鸟穿过雨飞出去', 'bird', 7, { x: 230, cx: 210, cy: 140, z: 1.25 }],
  ['国王站了起来', 'part', 6, { up: 1, stand: 1, palms: 1, cx: 190, cy: 172, z: 1.6 }],
  ['现在，他开口要一样东西', 'part', 7, { nod: 0.34, bright: 1.35, cx: 200, cy: 168, z: 2 }],
  ['他拿起那只钵', 'down', 9, { l: 1, cx: 240, cy: 172, z: 1.15 }],
  ['三块石头，他留在了山上', 'part', 8, { gone: 1, up: 1, stand: 1, palms: 0, nod: 0, cx: 178, cy: 206, z: 2.1 }],
]);

/** 本章的配角 */
const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const CAST = {
  fellow: P('#a26a44', '#241b20', '#efe2c4', '#cdbd98', '#c25b3a', { top: '#7f9f4a', gown: 0 }), // 比方里的那个人
  warm: P('#a26a44', '#241b20', '#7a4a5a', '#5f3646', '#e0b060', { top: '#8f5468', wrap: '#6d4252', band: '#e0b060' }), // 他穿着厚衣服
  indra: P('#c98f4e', '#3a2418', '#f7ecd0', '#d9c79a', '#e0a040', { top: '#e9b85a', crown: 1, garland: 1 }),
  mandhatri: P('#a56b45', '#241a22', '#7d3f63', '#5f2c4a', '#f0b451', { top: '#94507a', crown: 1 }),
  nahusha: P('#96603c', '#241a22', '#a8543a', '#823d2a', '#f0b451', { top: '#c2643f', crown: 1, beard: '#241a22' }),
  juggler: P('#94603d', '#1d1722', '#8a62a8', '#6c4a88', '#f4cf7d', { top: '#c2413c', turban: '#3a979c', gown: 0 }),
  demon: P('#6d7f8a', '#1d1722', '#7a2f3a', '#5a2028', '#f0b451', { top: null, gown: 0, crown: 1, far: '#566570' }),
  demon2: P('#8a6d7f', '#1d1722', '#2f5a6a', '#22444f', '#f0b451', { top: null, gown: 0, crown: 1, far: '#6d5464' }),
  richman: P('#a8714a', '#3a2c2c', '#c94a68', '#a23753', '#f4cf7d', { top: '#e0a040', crown: 1, garland: 1 }),
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, oil, tree, cam, u1, curve, shape, flat, siddhartha, blossom, bush, rock, bowl, townhouse, mansion, throne, couch, dusky } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const LODHRA = ['#fbeec2', '#ead08e'], NIGHTB = ['#8c88b0', '#6f6b98'];
  /** 远处的小房子 */
  const tiny = (x, y, w, h, i = 0) => { box(x, y - h, w, h, ['#fbeed2', '#f3d3a8', '#efe0bd', '#f2c4a4'][i % 4]); box(x + w * 0.72, y - h, w * 0.28, h, 'rgba(120,70,50,.22)'); poly([[x - 1.5, y - h], [x + w * 0.2, y - h - w * 0.3], [x + w * 0.8, y - h - w * 0.3], [x + w + 1.5, y - h]], ['#c4633f', '#b9763f', '#a8543a'][i % 3]); box(x + w * 0.3, y - h * 0.62, w * 0.2, h * 0.36, '#8a5a4a'); };
  const cloudbank = (y, a, now, c = '#fffaf0') => fade(a, () => { for (let n = 0; n < 13; n++) { const x = -520 + n * 108 + Math.sin(now * 0.25 + n * 2) * 9; oval(x, y + (n % 3) * 7, 78, 17, c); oval(x + 26, y - 11 + (n % 2) * 4, 42, 13, c); } });
  /** 般荼婆山的山顶：两边是空的，底下是平原和城 */
  const summit = (v, now, kind = 'day', { cloud = 0, wind = 0 } = {}) => {
    const nt = kind === 'night', du = kind === 'dusk' || nt; S.sky(kind, v, now, { sun: nt ? [352, 40, 13] : du ? [92, 118, 20] : [330, 22, 17], hills: nt ? ['#2a3166', '#2c2f5c'] : du ? ['#8a5a80', '#7a5470'] : ['#9ab4bc', '#8fb09a'], snow: 1, y: 184 });
    lens(v, 0.4, () => { flat(190, nt ? '#2c3a5e' : du ? '#8d6a6c' : '#a9c58c'); for (let n = 0; n < 12; n++) poly([[-420 + n * 90, 196], [-352 + n * 90, 196], [-372 + n * 96, 214], [-452 + n * 96, 214]], nt ? ['#33446a', '#2f3f62', '#384a6e'][n % 3] : du ? ['#a07a68', '#96705f', '#b08a6a'][n % 3] : ['#c6d48e', '#94b87a', '#e0d490'][n % 3]); curve(nt ? '#4a5f9a' : du ? '#e8a88a' : '#7fc0cc', 7, () => { g.moveTo(-500, 222); g.bezierCurveTo(-120, 196, 60, 232, 240, 204); g.bezierCurveTo(400, 184, 620, 214, 1000, 196); }); for (let n = 0; n < 11; n++) { const h = 7 + RN[n + 60] * 7, x = 20 + n * 14, y = 206 + (n % 2) * 3; if (nt) { box(x, y - h, 11, h, '#46446e'); box(x + 4, y - h * 0.7, 3, 3.4, n % 3 ? '#ffcf82' : '#2a2c52'); } else tiny(x, y, 11, h, n); } });
    lens(v, 0.7, () => cloudbank(224, nt ? 0.28 : du ? 0.5 : 0.85, now, nt ? '#7a80b4' : du ? '#f0b89c' : '#fffaf0'));
    lens(v, 1, () => {
      const [c, d, e] = nt ? ['#4a466c', '#3a375a', '#4a5676'] : du ? ['#8a6a60', '#74554f', '#9a8a62'] : ['#b3a08a', '#978472', '#a9bf7c'];
      shape(d, () => { g.moveTo(-92, 240); g.quadraticCurveTo(-70, 226, -30, 226); g.lineTo(470, 226); g.quadraticCurveTo(520, 228, 540, 246); g.lineTo(660, 520); g.lineTo(760, 1100); g.lineTo(-420, 1100); g.lineTo(-230, 520); });
      shape(e, () => { g.moveTo(-92, 240); g.quadraticCurveTo(-70, 224, -30, 224); g.lineTo(470, 224); g.quadraticCurveTo(520, 226, 540, 246); g.quadraticCurveTo(480, 262, 380, 256); g.quadraticCurveTo(220, 270, 80, 258); g.quadraticCurveTo(-40, 262, -92, 240); });
      for (let n = 0; n < 9; n++) poly([[-120 + n * 74, 284 + (n % 3) * 16], [-70 + n * 74, 276 + (n % 2) * 14], [-52 + n * 74, 330], [-108 + n * 74, 350]], c);
      blossom(-46, 232, 0.95, now + wind * Math.sin(now * 3), ...(nt ? NIGHTB : LODHRA)); blossom(424, 234, 1.3, now + wind * Math.sin(now * 2.6), ...(nt ? NIGHTB : LODHRA)); blossom(492, 238, 0.9, now, ...(nt ? NIGHTB : LODHRA)); rock(370, 236, 0.8, nt ? '#5a5678' : undefined, nt ? '#454262' : undefined); bush(20, 234, 0.7, nt ? '#34506a' : du ? '#7a7a52' : '#7fa66a');
      for (let n = 0; n < 16; n++) { const x = -40 + RN[n + 14] * 520, y = 234 + RN[n + 94] * 18; limb([[x, y], [x + 3 + wind * 3, y - 6]], nt ? '#5a6a8a' : du ? '#7a7a4c' : '#7f9f56', 1.8); }
      if (cloud > 0.02) { glow(262, 186, 120, 0.5 * cloud, '255,250,232'); fade(cloud * 0.85, () => { for (let n = 0; n < 7; n++) oval(196 + n * 23 + Math.sin(now * 0.4 + n) * 5, 226 + (n % 2) * 7, 32, 9, '#fffdf4'); }); }
    });
  };
  const slab = () => { shape('#4b5766', () => { g.moveTo(82, 236); g.quadraticCurveTo(78, 212, 96, 208); g.quadraticCurveTo(122, 202, 143, 208); g.quadraticCurveTo(150, 222, 143, 237); }); shape('#647286', () => { g.moveTo(86, 214); g.quadraticCurveTo(100, 202, 124, 203); g.quadraticCurveTo(143, 205, 144, 211); g.quadraticCurveTo(116, 217, 86, 214); }); };
  const stones = (a) => { const T = [['#e9dcb8', 176], ['#e0a84a', 190], ['#d9646c', 204]]; for (const [c, x] of T) { const y = lerp(214, 233, a); oval(x, y + 3, 7, 2, 'rgba(60,50,40,.3)'); oval(x, y, 6.2, 5, c); oval(x - 1.6, y - 1.6, 2.4, 1.6, '#fff6de'); } };
  /** 王子坐着的地方：一垫草，一只空钵 */
  const him = (now, bright = 1, y = 192, on = 1) => { S.grass(262, 238, 0.95); if (on > 0.02) { siddhartha(262, y, now, { r: 13, bright, cool: 1, a: on }); bowl(306, 240, 0.8, 0); } };
  /** 云上的地 */
  const heights = (v, now) => { S.sky('dawn', v, now, { hills: null, sun: [300, 60, 26] }); lens(v, 0.6, () => cloudbank(222, 0.7, now, '#fbd9c0')); lens(v, 1, () => { cloudbank(246, 1, now); box(-1600, 256, 3600, 900, '#fffaf0'); }); };

  /** 山坡：x 处的高度 */
  const hill = (x) => (x < 270 ? 100 + (270 - x) * 0.56 : 100 + (x - 270) * 0.66) + Math.sin(x * 0.06) * 3;
  const mountain = (v, now) => {
    S.sky('night', v, now, { hills: ['#2a3166', '#2c2f5c'], y: 214, sun: [90, 40, 13] });
    lens(v, 1, () => { 
      const q = [[-1500, 1100]]; for (let x = -1100; x <= 1500; x += 20) q.push([x, hill(x)]); q.push([1500, 1100]); poly(q, '#3b4a70');
      const r = [[-1500, 1100]]; for (let x = -1100; x <= 1500; x += 20) r.push([x, hill(x) + 46 + Math.sin(x * 0.03) * 12]); r.push([1500, 1100]); poly(r, '#303c60');
      for (const [x, dy, k, f] of [[-160, 0, 0.95, 1], [-84, 2, 0.8, 0], [-10, 0, 0.9, 1], [150, 1, 0.62, 1], [352, 2, 0.74, 1], [420, 2, 0.95, 0], [500, 2, 1, 1], [208, 1, 0.42, 1]]) f ? blossom(x, hill(x) + 5 + dy, k, now, ...NIGHTB) : tree(x, hill(x) + 5 + dy, k, '#2f5a66', '#26485a');
      for (let n = 0; n < 5; n++) rock(-120 + n * 120, hill(-120 + n * 120) + 44, 0.7 + RN[n] * 0.5, '#5a5678', '#454262'); });
  };

  const kingSits = (p, now) => {
    const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], up = p.stand, w = Math.sin(now * 1.7) * 2;
    let h1 = mix([19, -38], [8, -40], up), h2 = mix([14, -35], [-4, -40], up); h1 = mix(h1, [34, -56 - w], p.out); h1 = mix(h1, [15, -91 + p.nod * 10], p.crown); h1 = mix(h1, [20, -64], p.palms); h2 = mix(h2, [18, -61], p.palms);
    person('bimbisara', lerp(122, 150, up), 235, { sit: 1 - up, seat: 27, lean: 0.06 + 0.1 * p.palms, nod: p.nod, h1, h2, breath: Math.sin(now * 1.3) * (0.6 + p.tear * 0.8) });
    if (p.tear > 0.05) for (let n = 0; n < 2; n++) { const u = n ? u1(now * 0.24) : 0; oval(129 + n + p.nod * 6, 157 + u * u * 34, 1.6, 2.5, `rgba(206,238,255,${p.tear * (1 - u * u)})`); }
  };
  const talk = (kind) => ({ now, p }) => {
    const v = cam(p, now); summit(v, now, kind); if (kind === 'night' && p.up > 0.02) lens(v, 0.12, () => { glow(150, 52, 26, 0.8 * p.up, '230,240,255'); oval(150, 52, 2.6, 2.6, '#ffffff'); limb([[142, 52], [158, 52]], 'rgba(255,255,255,.7)', 0.9); limb([[150, 44], [150, 60]], 'rgba(255,255,255,.7)', 0.9); });
    lens(v, 1, () => { slab(); if (p.stones > 0.02) stones(p.stones); him(now, p.bright, 192 - 26 * p.up, p.gone > 0.01 ? 0 : 1); if (p.gone < 0.01) kingSits(p, now); });
  };

  // ── 小场面共用的东西 ──
  const fellow = (x, y, o = {}) => person('fellow', x, y, o);
  const cow = (x, y, k, now, c = '#f7f0e2', d = '#d8ccb6') => put(x, y, k, () => { for (const [u, q] of [[-20, d], [15, d], [-15, c], [21, c]]) { limb([[u, -26], [u, -2]], q, 6.4); limb([[u, -1], [u + 2, -1]], '#6a5a52', 4.6); } oval(0, -35, 30, 15, c); limb([[-29, -40], [-35, -18 + Math.sin(now * 2 + x) * 2]], d, 3); const h = Math.sin(now * 0.9 + x) * 1.5; poly([[14, -44], [30, -54 + h], [36, -40 + h], [24, -28]], c); oval(35, -47 + h, 10, 8, c); oval(42, -43 + h, 5, 4.6, '#e3b9a6'); limb([[27, -50 + h], [20, -51 + h]], d, 4); curve('#8a6a4a', 3, () => { g.moveTo(30, -53 + h); g.quadraticCurveTo(24, -61 + h, 31, -66 + h); }); curve('#8a6a4a', 3, () => { g.moveTo(37, -54 + h); g.quadraticCurveTo(45, -60 + h, 40, -66 + h); }); });
  /** 眼镜蛇：up 0 贴地 → 1 抬起头；头朝左 face -1 */
  const cobra = (x, y, k, now, up = 1, face = 1) => put(x, y, k, () => { const w = Math.sin(now * 2.2) * 3; for (const [c, q] of [['#2f5a3f', 9], ['#6fae5a', 4]]) curve(c, q, () => { g.moveTo(-62, 0); g.bezierCurveTo(-46, -12, -34, 8, -18, -2); g.bezierCurveTo(-2, -12, 14, 6, 16, -6); g.quadraticCurveTo(18 + w, lerp(-8, -30, up), 14 + w, lerp(-8, -48, up)); }); const hx = 14 + w, hy = lerp(-8, -48, up); if (up > 0.3) { oval(hx, hy + 5, 11 * up, 14 * up, '#2f5a3f'); oval(hx + 1, hy + 6, 6 * up, 10 * up, '#e9d27a'); } oval(hx + 6, hy - 6, 9, 6, '#2f5a3f'); oval(hx + 9, hy - 7.6, 1.5, 1.5, '#ffd84a'); const t = 0.5 + 0.5 * Math.sin(now * 7); limb([[hx + 14, hy - 5], [hx + 20 + t * 4, hy - 5]], '#e0465a', 1.4); }, 0, face);
  const flyer = (x, y, k, now, c = '#3a3448', f = 1) => put(x, y, k, () => { const w = Math.sin(now * 9 + x) * 9; shape(c, () => { g.moveTo(-14, 0); g.quadraticCurveTo(0, -7, 13, -2); g.lineTo(18, 0); g.lineTo(12, 3); g.quadraticCurveTo(-2, 7, -14, 0); }); poly([[-5, -2], [6, -2], [-6, -14 - w]], c); poly([[-4, 0], [5, 0], [-9, -8 - w * 0.8]], '#5a5268'); poly([[-12, -1], [-24, -5], [-23, 4]], c); }, 0, f);
  const house = (x, y, w, h, lit = 0, nt = 0) => { box(x, y - h, w, h, nt ? '#5d5688' : '#f0dcb4'); box(x + w * 0.8, y - h, w * 0.2, h, nt ? '#4a4472' : '#d9c092'); poly([[x - 16, y - h + 4], [x + w * 0.2, y - h - 36], [x + w * 0.8, y - h - 36], [x + w + 16, y - h + 4]], nt ? '#4b355e' : '#b88a4e'); for (let n = 0; n < 6; n++) limb([[x - 6 + n * (w + 12) / 5.4, y - h], [x + w * 0.24 + n * w * 0.1, y - h - 32]], nt ? '#3a294a' : '#9a7038', 2); if (lit) glow(x + w * 0.4, y - h * 0.4, 80, 0.7 * lit); };
  const jar = (x, y, k, c = '#c07a45', full = 1) => put(x, y, k, () => { shape(c, () => { g.moveTo(-8, -28); g.quadraticCurveTo(-20, -14, -9, 0); g.lineTo(9, 0); g.quadraticCurveTo(20, -14, 8, -28); }); limb([[-9, -29], [9, -29]], '#e0a868', 4); if (full) oval(0, -30, 7, 2, '#6a3a4a'); });
  const field = (v, now, time = 'night', c) => { S.wild(v, now, { time, ground: c }); };
  const tuft = (x, y, k, c = '#46688a') => { for (let n = 0; n < 7; n++) limb([[x + n * 3 * k, y], [x + (n * 3 + (n - 3) * 2.4) * k, y - (14 + (n % 3) * 5) * k]], c, 2.6); };
  const coin = (x, y, k = 1) => { oval(x, y, 5.6 * k, 4.4 * k, '#c98a2c'); oval(x, y - 1 * k, 5 * k, 3.7 * k, '#f7cf58'); };

  return {
    eve: talk('dusk'), night: talk('night'), part: talk('night'),
    /** 日子正好的时候，朋友坐满了门口 */
    feast({ now, p }) {
      const v = cam(p, now); field(v, now, 'day'); lens(v, 1, () => { house(120, 232, 150, 92); box(172, 172, 36, 60, '#7a4a42'); cow(20, 236, 1, now); cow(-54, 234, 0.95, now, '#d9a878', '#b98858'); cow(76, 230, 0.8, now, '#e9d5b6', '#c9b08c');
        fellow(196, 238, { h1: [34, -62 + Math.sin(now * 2) * 3], h2: [28, -44] }); jar(224, 185, 0.6);
        const F = [['man2', 264, -1], ['merchant', 306, -1], ['man', 344, -1], ['farmer', 130, 1], ['driver', 94, 1]]; F.forEach(([w, x, f], n) => person(w, x, 246, { k: 0.95, face: f, sit: 1, seat: 10, legs: 'cross', h1: [23, -40 - Math.max(0, Math.sin(now * 2.2 + n)) * 13], nod: Math.sin(now * 2 + n) * 0.06 })); for (let n = 0; n < 5; n++) bowl(160 + n * 26, 258 + (n % 2) * 4, 0.6, 1); });
    },
    /** 屋顶塌了，只来了一个人 */
    ruin({ now, p }) {
      const v = cam(p, now); field(v, now, 'pale'); lens(v, 1, () => { box(120, 176, 54, 56, '#e0cda4'); poly([[174, 176], [186, 190], [196, 196], [204, 232], [174, 232]], '#d2bd92'); box(262, 188, 30, 44, '#d2bd92'); for (let n = 0; n < 8; n++) limb([[196 + n * 9, 238 - (n % 2) * 5], [226 + n * 8, 228 + (n % 3) * 4]], n % 2 ? '#b88a4e' : '#9a7038', 5); for (let n = 0; n < 5; n++) limb([[118 + n * 10, 178], [104 + n * 12, 152 + (n % 2) * 8]], '#9a7038', 3.4); limb([[20, 236], [20, 208]], '#8a5a34', 4); limb([[20, 210], [44, 236]], '#c9a06a', 2);
        const y = lerp(222, 170, p.lift); limb([[136, y + 4], [288, y - 4]], '#8a5a34', 10); limb([[136, y + 1], [288, y - 7]], '#b07a48', 3); const hh = y - 242; fellow(160, 242, { lean: 0.42 * (1 - p.lift), h1: [16, hh + 6], h2: [6, hh + 7] }); person('driver2', 268, 242, { face: -1, lean: 0.42 * (1 - p.lift), h1: [16, hh + 2], h2: [6, hh + 1] }); });
    },
    /** 老、病、死 */
    three({ now, p, B }) {
      const v = cam(p, now); field(v, now, 'pale'); lens(v, 1, () => { person('oldman', 196, 240, { face: -1, lean: 0.42, nod: 0.2, h1: [26, -42] }); limb([[170, 242], [170, 190]], '#8a5a34', 3.4); person('sickman', 254, 240, { face: -1, sit: 1, seat: 9, lean: 0.24, nod: 0.36, breath: Math.sin(now * 2.6) * 1.4 }); person('woman2', 280, 240, { face: -1, k: 0.96, lean: 0.2, h1: [22, -46] }); S.bier(392, 242, 0.9, 74); for (const [w, x] of [['mourner', 326], ['mourner2', 462]]) person(w, x, 243, { face: -1, h1: [2, -70], nod: 0.24 }); siddhartha(p.x, 182, now, { r: 13, bright: 0.8 }); });
    },
    /** 离家的那天 */
    leave({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.7 }); lens(v, 1, () => { person('king', 60, 236, { nod: 0.36, h1: [15, -72], h2: [8, -44] }); person('gotami', 116, 238, { nod: 0.3, h1: [28, -56], h2: [22, -50] }); person('yasodhara', 176, 240, { sit: 1, seat: 12, lean: 0.24, nod: 0.3, h1: [36, -36], h2: [15, -44] }); for (let n = 0; n < 3; n++) { const u = u1(now * 0.3 + n / 3); oval([84, 140, 206][n], [140, 140, 180][n] + u * 34, 1.6, 2.5, `rgba(206,238,255,${1 - u})`); } siddhartha(p.x, 180, now, { r: 13 }); });
    },
    /** 蛇、雷、风里的火 */
    storm({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dark', ground: '#2a2444', sun: [2600, -900, 1] }); const f = Math.max(0, Math.sin(now * 1.9)) ** 14; lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-240 + n * 110 + Math.sin(now * 0.3 + n) * 8, 6 + (n % 3) * 10, 84, 24, n % 2 ? '#2c2448' : '#362c56'); const a = 0.7 + 0.3 * f; curve(`rgba(255,250,214,${a})`, 4, () => { g.moveTo(286, 24); for (const [x, y] of [[268, 66], [288, 74], [262, 122], [280, 128], [256, 196]]) g.lineTo(x, y); }); limb([[288, 74], [316, 104], [308, 128]], `rgba(255,250,214,${a * 0.7})`, 2.4); glow(270, 110, 130, 0.7 * a, '220,224,255'); });
      lens(v, 1, () => { glow(350, 210, 110, 0.55, '255,140,70'); put(338, 240, 1, () => { g.transform(1, 0, -0.3, 1, 0, 0); for (const [q, c] of [[1, '#e8602c'], [0.66, '#f59a3a'], [0.36, '#ffe19a']]) for (let n = 0; n < 6; n++) { const x = -40 + n * 24, h = (44 + RN[n] * 40) * q * (0.86 + 0.14 * Math.sin(now * 7 + n * 2)); shape(c, () => { g.moveTo(x - 17 * q, 0); g.quadraticCurveTo(x - 15 * q, -h * 0.5, x + Math.sin(now * 5 + n) * 3, -h); g.quadraticCurveTo(x + 15 * q, -h * 0.45, x + 17 * q, 0); }); } }); for (let n = 0; n < 7; n++) { const u = u1(now * 0.7 + n / 7); oval(330 - u * 160 + n * 9, 190 - u * 70 + Math.sin(now * 3 + n) * 6, 2, 2, `rgba(255,190,100,${1 - u})`); } cobra(96, 244, 1.25, now, 1); siddhartha(206, 188, now, { r: 13, bright: 0.85, cool: 1 }); });
      g.fillStyle = `rgba(230,232,255,${0.16 * f})`; g.fillRect(-1400, -800, 3200, 1900);
    },
    /** 变戏法 */
    conj({ now, p }) {
      const v = cam(p, now); S.street(v, now, { deck: 0 }); lens(v, 1, () => { const a = 1 - ramp(p.gone, 0.72, 0.9); box(186, 214, 60, 6, '#a8693c', 2); for (const x of [192, 240]) limb([[x, 219], [x, 240]], '#8a4a2a', 4); person('juggler', 164, 240, { h1: [44, -66], h2: [-14, -70], nod: 0.06 }); fellow(272, 242, { face: -1, lean: 0.1 + 0.14 * p.gone, h1: [lerp(16, 50, p.gone), -62], nod: 0.14 }); limb([[199, 176], [220, 176]], '#94603d', 5); if (a > 0.02) { glow(210, 168, 34, 0.9 * a, '255,226,120'); fade(a, () => { for (let n = 0; n < 9; n++) coin(200 + (n % 4) * 6.6 + (n > 3 ? 3 : 0) + (n > 6 ? 3 : 0), 172 - (n > 3 ? 5 : 0) - (n > 6 ? 5 : 0)); }); } else for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + now * 0.4; oval(210 + Math.cos(t) * 13, 162 + Math.sin(t) * 9, 1.5, 1.5, 'rgba(255,236,170,.9)'); } });
    },
    /** 往火里添柴 */
    feed({ now, p }) {
      const v = cam(p, now); field(v, now, 'night'); lens(v, 1, () => { for (let n = 0; n < 6; n++) limb([[214 + n * 9, 240], [268 - n * 7, 232 - n * 2]], n % 2 ? '#6a4632' : '#8a5a3c', 7); blaze(242, 238, 46 + 60 * p.h, 40 + 116 * p.h, now, 1); for (let n = 0; n < 10; n++) { const u = u1(now * 0.5 + n / 10); oval(242 + Math.sin(now * 2 + n * 2) * 26, 190 - u * 150, 2, 2, `rgba(255,200,110,${1 - u})`); } const q = Math.sin(now * 2.6); fellow(140, 242, { lean: 0.22 + q * 0.08, h1: [46, -50 + q * 6], h2: [36, -44 + q * 6], step: null }); limb([[166, 202 + q * 6], [214, 190 + q * 6]], '#8a5a3c', 6.4); for (let n = 0; n < 4; n++) limb([[66, 240 - n * 7], [112, 240 - n * 7]], n % 2 ? '#6a4632' : '#8a5a3c', 7); for (let n = 0; n < 6; n++) { const u = u1(now * 0.6 + n / 6), x = 380 - u * 130, y = 170 + n * 11; limb([[x + 26, y], [x, y - 2]], `rgba(220,232,255,${0.5 * Math.sin(Math.PI * u)})`, 2.4); } });
    },
    /** 河都流进海里 */
    delta({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { hills: null, sun: [250, 96, 22] }); lens(v, 1, () => { flat(120, '#3f6f96'); for (let n = 0; n < 40; n++) { const x = -500 + u1(RN[n] + now * 0.01) * 1400, y = 126 + RN[n + 40] * 60; limb([[x, y], [x + 18 + y * 0.1, y]], 'rgba(255,220,190,.4)', 1.8); }
        shape('#a89a68', () => { g.moveTo(-1500, 1000); g.lineTo(-1500, 176); g.bezierCurveTo(-300, 170, -60, 196, 60, 186); g.bezierCurveTo(180, 178, 260, 200, 380, 188); g.bezierCurveTo(560, 176, 900, 190, 1900, 178); g.lineTo(1900, 1000); });
        for (const [x0, x1, w] of [[-120, 40, 20], [60, 130, 26], [230, 214, 34], [420, 300, 26], [600, 390, 20]]) { curve('#4f86a8', w, () => { g.moveTo(x0, 420); g.bezierCurveTo(x0 + 46, 330, x1 - 44, 270, x1, 178); }); for (let n = 0; n < 4; n++) { const u = u1(now * 0.22 + n / 4), t = 1 - u, bx = t * t * t * x0 + 3 * t * t * u * (x0 + 46) + 3 * t * u * u * (x1 - 44) + u * u * u * x1, by = t * t * t * 420 + 3 * t * t * u * 330 + 3 * t * u * u * 270 + u * u * u * 178; oval(bx, by, w * 0.26, 2.4, 'rgba(255,226,200,.75)'); } } for (const [x, y] of [[-40, 236], [92, 262], [168, 226], [330, 240], [350, 288], [480, 232]]) tree(x, y, 0.5, '#6f8f5a', '#5a7a4a'); });
    },
    /** 金子的雨，和天上那半个座位 */
    gold({ now, p }) {
      const v = cam(p, now); heights(v, now); lens(v, 1, () => { box(130, 200, 150, 46, '#e0a040', 5); box(120, 236, 170, 16, '#c98a3c', 4); shape('#9a3034', () => { g.moveTo(138, 202); g.lineTo(138, 132); g.quadraticCurveTo(205, 96, 272, 132); g.lineTo(272, 202); }); curve('#f4cf7d', 5, () => { g.moveTo(138, 202); g.lineTo(138, 132); g.quadraticCurveTo(205, 96, 272, 132); g.lineTo(272, 202); }); limb([[205, 118], [205, 200]], '#f4cf7d', 2.4); person('indra', 240, 226, { sit: 1, seat: 28, h1: [18, -40], nod: 0.02 }); person('mandhatri', 166, 226, { sit: 1, seat: 28, nod: 0.08, lean: 0.14, h1: [30, -30], h2: [16, -36] }); for (let n = 0; n < 34; n++) { const u = u1(RN[n] + now * (0.2 + RN[n + 9] * 0.12)), x = -140 + RN[n + 70] * 680; coin(x, -60 + u * 310, 0.9); } cloudbank(262, 0.9, now); });
    },
    /** 大仙人抬的轿子；坐在里面的人掉下来了 */
    sedan({ s, now, p, B }) {
      const v = cam(p, now); heights(v, now); const go = moving(p, B, 'x'), f = ramp(s, 4.6, 7.2), x = p.x; lens(v, 1, () => { person('asita', x - 106, 246, { step: go ? now * 4 : null, h1: [6, -66], nod: 0.24, lean: 0.1 }); person('ascetic2', x + 108, 246, { step: go ? now * 4 + 2 : null, h1: [6, -66], nod: 0.24, lean: 0.1 }); S.palanquin(x, 248, 1.06, now, () => { if (f < 0.05) person('nahusha', -8, 2, { k: 0.76, sit: 1, seat: 12, h1: [28, -52 - Math.sin(now * 5) * 4], h2: [14, -26], nod: -0.1 }); }); cloudbank(262, 0.9, now); if (f > 0.05) put(x + 58 + f * 14, 176 + f * f * 200, 0.9, () => person('nahusha', 0, 40, { k: 0.9, h1: [22, -98], h2: [-18, -94], lean: 0.2 }), 0.25 + f * 1.1); cloudbank(268, f > 0.05 ? 1 : 0, now); });
    },
    /** 天上的宝座，换了一个又一个 */
    seat({ now, p }) {
      const v = cam(p, now); heights(v, now); const T = now / 2.1, n = Math.floor(T) % 4, u = u1(T), h = Math.sin(Math.PI * cl(u * 1.15)); lens(v, 1, () => { throne(206, 246, 1.25); glow(206, 160, 110, 0.6, '255,240,190'); const who = ['mandhatri', 'indra', 'nahusha', 'indra'][n]; if (u < 0.8) person(who, 198, 246 - 27 + (1 - cl(h * 3)) * -8, { sit: 1, seat: 28, k: 1.05, nod: 0.02, h1: [18, -42] }); for (const [w, x, f] of [['mandhatri', 84, 1], ['nahusha', 322, -1]]) person(w, x, 250, { face: f, nod: 0.2, h1: [22, -58] }); cloudbank(264, 0.9, now); });
    },
    /** 山下王宫里，他自己的宝座空着 */
    empty({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { S.parasol(170, 232, 150, 1.1, now); throne(206, 232, 1.2); person('guard', 96, 236, { h1: [16, -56] }); limb([[112, 238], [112, 140]], '#d8b777', 3); person('guard', 316, 236, { face: -1, h1: [16, -56] }); limb([[300, 238], [300, 140]], '#d8b777', 3); });
    },
    /** 老修行人和一碗毒药 */
    poison({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.8, time: 'dusk' }); lens(v, 1, () => { S.leafhut(96, 236, 1.5); S.grass(192, 244, 0.9); person('ascetic2', 192, 240, { sit: 1, seat: 10, legs: 'cross', lean: 0.1 + 0.26 * p.reach, nod: 0.12, h1: [lerp(16, 42, p.reach), lerp(-20, -26, p.reach)], h2: [12, -18] }); glow(256, 220, 56, 0.8, '214,130,240'); bowl(256, 242, 1.3, 0); oval(256, 227.6, 14, 3.6, '#8a4aa8'); for (let n = 0; n < 5; n++) { const u = u1(now * 0.26 + n / 5); curve(`rgba(200,140,230,${0.6 * Math.sin(Math.PI * u)})`, 2.6, () => { const y = 222 - u * 60, x = 250 + n * 3; g.moveTo(x, y); g.quadraticCurveTo(x + 7, y - 8, x, y - 16); }); } });
    },
    /** 犁地的人，和树下的人 */
    plough({ now, p }) {
      const v = cam(p, now); field(v, now, 'day', '#b98f5e'); lens(v, 1, () => { for (let n = 0; n < 6; n++) limb([[-1500, 246 + n * 13], [1900, 246 + n * 13]], '#9f7748', 3); oval(326, 238, 90, 12, '#8fb274'); const x = p.x; cow(x + 82, 242, 1, now, '#e9d5b6', '#c9b08c'); limb([[x + 24, 230], [x + 66, 204]], '#8a5a34', 5); limb([[x + 24, 242], [x + 18, 196]], '#8a5a34', 5); poly([[x + 16, 240], [x + 34, 250], [x + 22, 236]], '#6a5a52'); fellow(x - 6, 244, { lean: 0.52, nod: 0.2, step: now * 3, h1: [25, -48], h2: [22, -46] }); for (let n = 0; n < 3; n++) { const u = u1(now * 0.6 + n / 3); oval(x + 26 + n * 2, 160 + u * 44, 1.6, 2.4, `rgba(200,232,246,${1 - u})`); } tree(344, 240, 1.35, '#5d9a62', '#4a8252'); S.grass(306, 246, 0.7); person('ascetic3', 306, 242, { face: -1, sit: 1, seat: 10, legs: 'cross', h1: [12, -18], h2: [8, -18], breath: Math.sin(now) * 0.8 }); });
    },
    /** 醉了 */
    drunk({ now, p }) {
      const v = cam(p, now); S.street(v, now, { time: 'night', deck: 0 }); lens(v, 1, () => { const w = Math.sin(now * 1.7); fellow(200 + w * 10, 242, { lean: w * 0.22, nod: -w * 0.24, h1: [30, -70 + w * 8], h2: [-20, -56 - w * 6], step: now * 2 }); jar(233 + w * 14, 188 + w * 5, 0.62); put(290, 240, 0.9, () => jar(0, 0, 1, '#a8693c', 0), 1.5); oval(322, 243, 26, 4, '#7a3a52'); box(98, 232, 40, 6, '#8a5a34'); limb([[104, 236], [92, 214]], '#8a5a34', 4); limb([[132, 236], [146, 218]], '#8a5a34', 4); S.lampstand(356, 240, 0.9, now, 1); for (const x of [262, 250, 274]) coin(x, 246); });
    },
    /** 借来的东西，主人来要了 */
    borrow({ now, p }) {
      const v = cam(p, now); field(v, now, 'dusk'); lens(v, 1, () => { house(40, 232, 130, 96, 0.7); box(96, 160, 40, 72, '#ffcf82'); const q = Math.sin(now * 2) * 2 * p.ask; fellow(196, 242, { face: 1, lean: -0.08 * p.ask, h1: [23, -52], h2: [20, -40], nod: 0.16 }); put(224 + q, 214, 1, () => { box(-22, -26, 44, 28, '#a8693c', 3); box(-22, -26, 44, 9, '#c98a3c', 3); limb([[-22, -16], [22, -16]], '#f0b451', 2.4); oval(0, -14, 3.6, 4.4, '#f4cf7d'); for (let n = 0; n < 6; n++) coin(-15 + n * 6, -28 - (n % 2) * 3); }); person('merchant', lerp(360, 292, p.ask), 242, { face: -1, step: moving({ ask: p.ask }, { p: { ask: 1 } }, 'ask', 0.03) ? now * 5 : null, h1: [lerp(16, 42, p.ask), lerp(-42, -46, p.ask)], h2: [10, -46] }); });
    },
    /** 草火把 */
    torch({ now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'late' }); lens(v, 1, () => { poly([[-1500, 240], [1900, 240], [1900, 260], [-1500, 260]], '#3a4a72'); const go = moving(p, B, 'x'), L = lerp(62, 15, p.burn), hx = p.x + 27, hy = 242 - 62; glow(hx + 8, hy - L, 130, 0.5, '255,190,110'); blaze(hx + L * 0.12, hy - L + 8, 25, 44, now, 1); fellow(p.x, 246, { step: go ? now * 5 : null, h1: [27, -65], nod: p.burn > 0.8 ? 0.12 : 0, h2: p.burn > 0.8 ? [10, -46] : undefined }); for (let n = -2; n <= 2; n++) limb([[hx + n * 1.6, hy + 14], [hx + n * 3 + L * 0.12, hy - L]], n % 2 ? '#d8b45a' : '#b8923f', 3.4); limb([[hx - 4, hy - 2], [hx + 6, hy - 3]], '#8a6a34', 2.6); oval(hx, hy, 5, 4.4, '#a26a44');  for (let n = 0; n < 7; n++) { const u = u1(now * 0.8 + n / 7); oval(hx - u * 40 + Math.sin(now * 3 + n) * 6, hy - L - 10 - u * 40, 1.8, 1.8, `rgba(255,200,110,${1 - u})`); } });
    },
    /** 草丛里发亮的东西 */
    snake({ now, p }) {
      const v = cam(p, now); field(v, now, 'night'); lens(v, 1, () => { glow(262, 222, 54, 0.8, '190,240,140'); cobra(268, 244, 1.05, now, ramp(p.reach, 0.5, 1), -1); fellow(166, 244, { lean: 0.66 * p.reach, nod: 0.12, h1: [lerp(10, 58, p.reach), lerp(-40, -26, p.reach)], h2: [-6, -46] }); for (const x of [222, 250, 290, 318]) tuft(x, 256, 1, '#4f7a80'); });
    },
    /** 啃骨头的饿狗 */
    dog({ now, p, B }) {
      const v = cam(p, now); S.street(v, now, { time: 'night', deck: 0 }); lens(v, 1, () => { fellow(p.x, 242, { step: moving(p, B, 'x') ? now * 5 : null, nod: 0.24 }); const c = '#b08a62', d = '#8a6a48', q = Math.sin(now * 5) * 2; put(232, 246, 1.05, () => { limb([[-44, -9], [-60, -14 + Math.sin(now * 3) * 3]], d, 5); shape(c, () => { g.moveTo(-50, 0); g.quadraticCurveTo(-54, -26, -30, -26); g.quadraticCurveTo(-6, -22, 14, -32); g.quadraticCurveTo(26, -20, 20, 0); }); for (let n = 0; n < 5; n++) curve(d, 1.8, () => { g.moveTo(-24 + n * 7, -24 + Math.abs(n - 2)); g.quadraticCurveTo(-20 + n * 7, -14, -25 + n * 7, -7); }); limb([[-34, -2], [-16, -2]], c, 7); limb([[16, -4], [44, -2]], c, 7); limb([[14, -26], [28, -32 + q]], c, 13); oval(33, -34 + q, 11, 9, c); poly([[38, -40 + q], [54, -27 + q], [50, -22 + q], [34, -26 + q]], c); oval(53, -26 + q, 2.6, 2.2, '#2a2024'); poly([[28, -40 + q], [22, -26 + q], [31, -30 + q]], d); oval(38, -36 + q, 1.5, 1.6, '#2a2024'); limb([[42, -12 + q], [70, -16 + q]], '#f6f0e2', 6); for (const [x, y] of [[41, -15], [41, -9], [71, -19], [71, -13]]) oval(x, y + q, 3.8, 3.6, '#f6f0e2'); limb([[40, -2], [52, -10 + q]], c, 6); }); });
    },
    /** 一块肉，所有的鸟 */
    birds({ now, p }) {
      const v = cam(p, now); field(v, now, 'pale'); lens(v, 1, () => { person('man2', 66, 242, { h1: [lerp(-10, 36, p.fall), -70] }); const x = lerp(104, 226, p.fall), y = 170 + p.fall * p.fall * 66 - Math.sin(Math.PI * p.fall) * 60; put(x, y, 1.2, () => { shape('#b8433a', () => { g.moveTo(-14, 2); g.quadraticCurveTo(-14, -11, 2, -11); g.quadraticCurveTo(17, -9, 14, 3); g.quadraticCurveTo(0, 9, -14, 2); }); limb([[-8, -4], [6, -5]], '#f2b8a8', 2.4); }, p.fall * 6); for (let n = 0; n < 11; n++) { const t = (n / 11) * Math.PI, d = lerp(230, 34 + (n % 3) * 17, ramp(p.fall, 0.4, 1)) + Math.sin(now * 2 + n) * 8, bx = 226 + Math.cos(t) * d * 1.3, by = 222 - Math.sin(t) * d * 0.95; flyer(bx, by, 1.15 - (n % 3) * 0.16, now + n, n % 2 ? '#3a3448' : '#5a4038', bx > 226 ? -1 : 1); } });
    },
    /** 亮着灯的漂亮房子，门后有人 */
    trap({ now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'late' }); lens(v, 1, () => { poly([[-1500, 240], [1900, 240], [1900, 258], [-1500, 258]], '#3a4a72'); glow(300, 160, 170, 0.6); box(226, 96, 160, 140, '#8a6a9a'); box(236, 106, 74, 128, '#ffd690'); S.arch(346, 190, 17, 58, '#ffcf82'); S.vault(218, 394, 98, 28, '#a8484a', '#7a3038'); for (let n = 0; n < 8; n++) { limb([[232 + n * 21, 98], [232 + n * 21, 106]], '#f0b451', 1.4); oval(232 + n * 21, 110, 4, 5, '#ffe19a'); } box(310, 106, 9, 128, '#5a3f66'); person('guard', 336, 236, { face: -1, k: 0.98, h1: [12, -76], rim: 0 }); put(324, 160, 1, () => { poly([[-3, 0], [3, 0], [2, -26], [0, -31], [-2, -26]], '#e9eef0'); limb([[-6, 0], [6, 0]], '#f0b451', 3); }); box(319, 106, 2, 128, '#7a5a8a'); lens({ cx: 200, cy: 138, z: 1 }, 1, () => {}); box(226, 232, 100, 7, '#6d4a7a'); fellow(p.x, 246, { step: moving(p, B, 'x') ? now * 5 : null, h1: [22, -62], nod: -0.08 }); S.lampstand(216, 242, 0.8, now, 1); });
    },
    /** 树梢上的果子 */
    fruit({ now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { hills: ['#a9bcb8', '#94ae98'], y: 214 }); lens(v, 1, () => { flat(236, '#8fb274'); const w = Math.sin(now * 1.3) * 2 * p.up; for (const [x, y, r] of [[120, 118, 44], [290, 124, 46], [170, 72, 44], [248, 78, 40]]) oval(x + w, y, r * 1.2, r, '#4a8252'); shape('#7d5a42', () => { g.moveTo(176, 240); g.quadraticCurveTo(192, 160, 196, 90); g.quadraticCurveTo(204, 40, 234 + w, 6); g.quadraticCurveTo(212, 50, 212, 92); g.quadraticCurveTo(214, 170, 236, 240); }); limb([[202, 120], [150, 92]], '#7d5a42', 7); limb([[206, 100], [262, 84]], '#7d5a42', 6); limb([[208, 66], [262 + w, 34]], '#7d5a42', 3.4); limb([[232 + w, 8], [254 + w * 2, -6]], '#7d5a42', 2.4); for (const [x, y, r] of [[106, 100, 24], [306, 104, 26], [150, 50, 22], [278 + w, 38, 14]]) oval(x + w, y, r * 1.25, r, '#5d9a62'); const fx = 258 + w * 2, fy = 8 + Math.sin(now * 2); glow(fx, fy, 34, 0.7, '255,170,130'); oval(fx, fy, 8.4, 8.8, '#d9382f'); oval(fx - 2.6, fy - 3, 2.4, 2.2, '#ffb09a'); limb([[fx, fy - 8], [fx - 2, fy - 14]], '#5d9a62', 2); const u = p.up, y = lerp(236, 116, u), x = lerp(212, 220, u); fellow(x, y, { k: 0.86, lean: 0.12, nod: -0.24, h1: [lerp(8, 34, u), -98 - Math.sin(now * 2) * 2], h2: [lerp(-14, 2, u), -88], step: u < 0.97 ? now * 5 : 0.7 }); });
    },
    /** 掉下来了 */
    fell({ now, p }) {
      const v = cam(p, now); field(v, now, 'pale'); lens(v, 1, () => { shape('#7d5a42', () => { g.moveTo(256, 240); g.quadraticCurveTo(272, 130, 270, -200); g.lineTo(312, -200); g.quadraticCurveTo(308, 150, 330, 240); }); limb([[272, 90], [244, 78]], '#7d5a42', 8); poly([[246, 72], [236, 76], [242, 84]], '#e0c090'); limb([[128, 246], [222, 236]], '#7d5a42', 6); for (let n = 0; n < 5; n++) oval(140 + n * 18, 240 - (n % 2) * 6, 12, 8, '#5d9a62'); fellow(176, 246, { sit: 1, seat: 9, lean: 0.3, nod: 0.34, h1: [30, -12], h2: [22, -16] }); oval(238, 242, 8.4, 8, '#d9382f'); oval(235, 239, 2.2, 2, '#ffb09a'); for (let n = 0; n < 8; n++) { const u = u1(now * 0.16 + n / 8); put(130 + RN[n] * 130 + Math.sin(now + n) * 8, 40 + u * 200, 1, () => oval(0, 0, 5, 2.4, '#7fb06a'), now + n); } });
    },
    /** 梦里的酒席，醒来的屋子 */
    dream({ s, now, p }) {
      const v = cam(p, now), wake = ramp(s, 4.2, 5.2); if (wake < 0.5) { S.palace(v, now, { time: 'dusk' }); lens(v, 1, () => { fellow(150, 236, { sit: 1, seat: 26, h1: [38, -52 - Math.max(0, Math.sin(now * 3)) * 14], h2: [30, -42], nod: 0.04 }); person('lady3', 300, 238, { face: -1, h1: [34, -58], h2: [28, -52] }); person('lady2', 76, 238, { h1: [26, -70], h2: [20, -66] }); box(170, 200, 104, 9, '#c98a3c', 3); for (const x of [178, 266]) limb([[x, 208], [x, 240]], '#8a4a2a', 5); for (let n = 0; n < 5; n++) { bowl(186 + n * 18, 201, 0.7, 1); oval(186 + n * 18, 192, 7, 4, ['#e8736a', '#f3b84a', '#93bd78', '#e9a53f', '#d9647a'][n]); } jar(266, 201, 0.7); }); g.fillStyle = `rgba(255,236,214,${0.16 + 0.05 * Math.sin(now)})`; g.fillRect(-1400, -800, 3200, 1900); for (let n = 0; n < 10; n++) glow(-60 + n * 58, 268 + (n % 2) * 10, 46, 0.7, '255,238,220'); } else { S.wash(['#0f1230', '#1d2146']); lens(v, 1, () => { box(-1600, -400, 3600, 632, '#262a52'); for (let n = -10; n < 16; n++) limb([[n * 60, -200], [n * 60, 232]], '#2f3462', 3); flat(230, '#1c1f40'); box(272, 84, 56, 60, '#4a5a9a'); oval(308, 104, 9, 9, '#f3eedb'); limb([[300, 84], [300, 144]], '#262a52', 4); box(82, 226, 150, 9, '#5a4a5e', 3); fellow(150, 236, { sit: 1, seat: 14, nod: 0.3, h1: [13, -28], h2: [10, -26] }); bowl(262, 242, 0.9, 0); }); dusky(0.35); }
    },
    /** 炭火坑 */
    coals({ now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'late', ground: '#8a94b8' }); lens(v, 1, () => { glow(258, 232, 130, 0.9, '255,120,60'); oval(258, 246, 74, 15, '#2a1a24'); for (let n = 0; n < 26; n++) { const t = RN[n] * TAU, r = Math.sqrt(RN[n + 30]); oval(258 + Math.cos(t) * r * 62, 246 + Math.sin(t) * r * 10, 9, 5, ['#e8502c', '#f58a3a', '#c23a28', '#ffb85a'][n % 4]); glow(258 + Math.cos(t) * r * 62, 244 + Math.sin(t) * r * 10, 9, n % 5 ? 0 : 0.5 + 0.4 * Math.sin(now * 3 + n)); } fellow(p.x, 246, { step: moving(p, B, 'x') ? now * 4 : null, lean: 0.1, nod: 0.14, h1: [34, -46 + Math.sin(now * 2) * 2], h2: [30, -40] }); for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 0.1); oval(-100 + RN[n + 50] * 600 + Math.sin(now + n) * 8, -20 + u * 270, 2, 2, 'rgba(240,244,255,.8)'); } });
    },
    /** 两兄弟：一样的人，一样的棒子；最后只剩两根棒子 */
    brothers({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 2.6, 4.4), end = ramp(s, 5, 6.4); S.wild(v, now, { time: t > 0.5 ? 'dark' : 'dusk', ground: '#7a5a52' }); lens(v, 1, () => { const club = (x, y, r) => put(x, y, 1, () => { limb([[0, 10], [0, -40]], '#8a5a34', 6); oval(0, -48, 12, 15, '#d8a045'); limb([[-9, -52], [9, -52]], '#a8693c', 2.4); }, r); if (end < 0.5) {  const d = lerp(46, 62, t); person('demon', 200 - d, 242, { k: 1.12, face: t > 0.5 ? 1 : 1, h1: t > 0.3 ? [16, -96] : [28, -74], h2: t > 0.3 ? undefined : [-10, -44], lean: 0.18 * t }); person('demon2', 200 + d, 242, { k: 1.12, face: -1, h1: t > 0.3 ? [16, -96] : [28, -74], lean: 0.18 * t }); if (t > 0.3) { club(200 - d + 18, 134, 0.5); club(200 + d - 18, 134, -0.5); } } if (t <= 0.3) { club(98, 230, -0.2); club(302, 230, 0.2); } if (end >= 0.5) { club(118, 240, 1.45); club(284, 243, -1.5); poly([[196, 238], [197, 226], [203, 231], [208, 223], [213, 231], [219, 226], [220, 238]], '#f4cf7d'); } }); const dk = 1 - Math.abs(end * 2 - 1); if (dk > 0.01) { g.fillStyle = `rgba(10,6,22,${dk})`; g.fillRect(-1400, -800, 3200, 1900); }
    },
    /** 一个个家族的旗倒下去，中间是一块木砧 */
    clans({ s, now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dusk', ground: '#8a6456' }); lens(v, 1, () => { [['#c2413c', 60], ['#3a979c', 118], ['#e9a53f', 286], ['#8a62a8', 344], ['#5b86b4', 14], ['#6f9f5a', 392]].forEach(([c, x], n) => { const q = ramp(s, 0.5 + n * 0.7, 1.7 + n * 0.7); put(x, 236 + (n % 2) * 6, 1, () => S.banner(0, 0, 118, c, now, 1 - q * 0.3), (x < 200 ? -1 : 1) * q * 1.12); }); shape('#8a5a3c', () => { g.moveTo(160, 206); g.quadraticCurveTo(156, 236, 150, 250); g.lineTo(250, 250); g.quadraticCurveTo(244, 236, 240, 206); }); oval(200, 206, 40, 10, '#c9a078'); for (const [a, b, c, d] of [[176, 202, 196, 209], [198, 200, 224, 207], [184, 211, 212, 204]]) limb([[a, b], [c, d]], '#8a5a3c', 2); for (const [x, y, r] of [[118, 250, -0.3], [276, 252, 0.4], [320, 246, -0.2]]) put(x, y, 1, () => { poly([[-13, 0], [-13, -12], [-6, -6], [0, -16], [6, -6], [13, -12], [13, 0]], '#f0c45a'); oval(0, -3, 2.4, 2.4, '#c2413c'); }, r); });
    },
    /** 鹿听见歌声 */
    deer({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.4, time: 'dawn' }); lens(v, 1, () => { S.deer(p.x, 244, 1.35, now, 1, 0); person('hunter', 336, 242, { face: -1, sit: 1, seat: 20, h1: [30, -44 + Math.sin(now * 5) * 3], h2: [20, -36], nod: 0.1 }); rock(338, 244, 1.2); S.harp(304, 216, 0.9, -1); limb([[362, 244], [352, 150]], '#8a5a34', 3); S.heldBow(374, 200, 92, 1); shape('#5d8f62', () => { g.moveTo(268, 250); g.quadraticCurveTo(262, 214, 284, 216); g.quadraticCurveTo(296, 206, 306, 222); g.quadraticCurveTo(326, 224, 320, 250); }); for (let n = 0; n < 6; n++) { const u = u1(now * 0.2 + n / 6), x = 300 - u * 110, y = 176 - Math.sin(u * 6 + n) * 9; oval(x, y, 3, 2.6, `rgba(255,240,190,${Math.sin(Math.PI * u)})`); curve(`rgba(255,240,190,${0.7 * Math.sin(Math.PI * u)})`, 1.8, () => { g.moveTo(x + 4, y); g.quadraticCurveTo(x + 12, y - 7, x + 20, y); }); } });
    },
    /** 飞蛾和灯 */
    moth({ now, p }) {
      const v = cam(p, now); S.wash(['#141030', '#251a42', '#3a2648']); lens(v, 1, () => { box(-1500, 208, 3400, 700, '#3f2a44'); limb([[-1500, 208], [1900, 208]], '#5f4058', 4); put(210, 206, 2.5, () => oil(0, 0, 1, now, 1)); const u = p.in, t = now * 1.7, d = lerp(120, 30, u), x = 226 + Math.cos(t) * d, y = 150 + Math.sin(t * 1.4) * d * 0.5, f = Math.sin(now * 22); put(x, y, 1.1, () => { for (const q of [-1, 1]) { shape(q < 0 ? '#d9c4a0' : '#efe0c0', () => { g.moveTo(0, -2); g.quadraticCurveTo(q * 16, -18 - f * 5, q * 21, -3 - f * 4); g.quadraticCurveTo(q * 10, 5, 0, 3); }); oval(q * 13, -7 - f * 3, 2.6, 2.6, '#a8693c'); } oval(0, 0, 2.6, 8, '#8a5a3c'); limb([[-1, -7], [-5, -14]], '#8a5a3c', 1.2); limb([[1, -7], [5, -14]], '#8a5a3c', 1.2); }, Math.sin(t) * 0.5); });
    },
    /** 鱼和饵 */
    fish({ now, p }) {
      const v = cam(p, now); S.wash(['#bfe0d8', '#5fa9b4', '#2f6f8c', '#1f4a68'], -60, 280); lens(v, 1, () => { box(-1600, -900, 3600, 936, '#d9ead8'); limb([[-1600, 36], [1900, 36]], '#f4fbf0', 3); for (let n = 0; n < 5; n++) poly([[20 + n * 100, 38], [48 + n * 100, 38], [0 + n * 100, 330], [-46 + n * 100, 330]], 'rgba(230,250,240,.08)'); for (let n = 0; n < 14; n++) { const x = -300 + n * 62; curve('#3f8a6a', 6, () => { g.moveTo(x, 330); g.quadraticCurveTo(x + Math.sin(now + n) * 12, 290, x + 6, 250 - RN[n] * 26); }); } const hx = 244, hy = 158 + Math.sin(now * 1.4) * 3; limb([[hx, -300], [hx, hy - 12]], '#f4fbf0', 1.4); curve('#e6ecee', 3.6, () => { g.moveTo(hx, hy - 12); g.lineTo(hx, hy + 8); g.quadraticCurveTo(hx - 2, hy + 22, hx - 14, hy + 12); }); oval(hx - 10, hy + 8, 9, 6.4, '#e8736a'); const x = p.x, y = hy + 10; put(x, y, 1.25, () => { const w = Math.sin(now * 7) * 6; poly([[-34, 0], [-56, -14 + w], [-52, 0], [-56, 14 + w]], '#d9822f'); shape('#f0a040', () => { g.moveTo(-38, 0); g.quadraticCurveTo(-8, -28, 30, -6); g.lineTo(38, -4); g.lineTo(30, 1); g.lineTo(38, 7); g.quadraticCurveTo(-4, 26, -38, 0); }); poly([[-8, -16], [6, -28], [12, -13]], '#d9822f'); for (let n = 0; n < 3; n++) curve('#d9822f', 1.8, () => { g.moveTo(-14 + n * 11, -9); g.quadraticCurveTo(-8 + n * 11, 0, -14 + n * 11, 9); }); oval(24, -6, 3.4, 3.4, '#fffdf0'); oval(25, -6, 1.7, 1.7, '#2a2024'); }); for (let n = 0; n < 6; n++) { const u = u1(now * 0.3 + n / 6); oval(x + 40 + Math.sin(now * 2 + n) * 5, y - 10 - u * 110, 2 + n % 3, 2 + n % 3, `rgba(236,250,246,${0.7 * (1 - u)})`); } });
    },
    /** 下雨，屋檐 */
    rain({ now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dark', ground: '#4a5a6a', sun: [2600, -900, 1] }); lens(v, 1, () => { house(188, 236, 170, 108, 0.6, 1); box(256, 160, 44, 76, '#ffcf82'); limb([[176, 238], [176, 128]], '#5a4468', 5); jar(320, 238, 0.95); bowl(346, 240, 0.8, 1); const go = moving(p, B, 'x', 3); fellow(p.x, 246, { step: go ? now * 9 : null, lean: go ? 0.3 : 0.04, h1: go ? [14, -98] : [18, -50 + Math.sin(now * 6) * 2], h2: go ? [2, -98] : [14, -44], nod: go ? 0.2 : -0.1 }); for (let n = 0; n < 70; n++) { const u = u1(RN[n] + now * 1.4), x = -260 + RN[n + 80] * 900, y = -80 + u * 340; if (x > 170 && x < 376 && y > 96) continue; limb([[x, y], [x - 4, y + 15]], 'rgba(190,212,240,.6)', 1.6); } });
    },
    /** 发烧的人 */
    fever({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0, drapes: 0 }); lens(v, 1, () => { couch(180, 240, 1.2); S.sleeper('fellow', 184, 205, 1.1, now); limb([[132, 190], [150, 184]], '#bfe4ee', 8); limb([[134, 187], [148, 182]], '#e8f8fa', 2.6); for (let n = 0; n < 4; n++) { const u = u1(now * 0.4 + n / 4); curve(`rgba(255,150,110,${0.7 * Math.sin(Math.PI * u)})`, 2.4, () => { const x = 128 + n * 9, y = 176 - u * 30; g.moveTo(x, y); g.quadraticCurveTo(x + 5, y - 6, x, y - 12); }); } person('woman', 82, 242, { lean: 0.32, nod: 0.2, h1: [48, -52], h2: [24, -40] }); box(274, 214, 44, 26, '#a8693c', 3); bowl(296, 214, 1, 0); oval(296, 203, 12, 3, '#9fd8e4'); S.lampstand(346, 240, 1, now, 1); });
    },
    /** 厚衣服：冷天 */
    cold({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'late', ground: '#c9d2ea' }); lens(v, 1, () => { for (const x of [40, 336]) { limb([[x, 240], [x, 150]], '#5a4a5e', 8); for (const [a, b] of [[-26, 130], [24, 124], [-14, 108], [12, 98]]) limb([[x, 168], [x + a, b]], '#5a4a5e', 4); } person('warm', 176, 246, { h1: [12, -52], h2: [10, -48], breath: Math.sin(now) }); person('man', 250, 246, { face: -1, lean: 0.14 + Math.sin(now * 26) * 0.012, nod: 0.24, h1: [9, -52], h2: [8, -46] }); for (let n = 0; n < 40; n++) { const u = u1(RN[n] + now * 0.09); oval(-160 + RN[n + 50] * 720 + Math.sin(now + n) * 9, -60 + u * 320, 2.4, 2.4, 'rgba(250,252,255,.9)'); } });
    },
    /** 同一件厚衣服：热天 */
    hot({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [250, 34, 34], ground: '#e0c07a' }); lens(v, 1, () => { person('warm', 176, 246, { nod: 0.26, lean: 0.12, h1: [15, -90], h2: [-6, -44], breath: Math.sin(now * 3.4) * 1.8 }); person('man', 262, 246, { face: -1, h1: [22, -64 + Math.sin(now * 5) * 5] }); put(238, 180 + Math.sin(now * 5) * 5, 1, () => shape('#5d9a52', () => { g.moveTo(3, 4); g.quadraticCurveTo(-16, -6, -4, -26); g.quadraticCurveTo(14, -16, 3, 4); }), Math.sin(now * 5) * 0.2); for (let n = 0; n < 4; n++) { const u = u1(now * 0.7 + n / 4); oval(196 + (n % 2) * 6, 152 + u * 44, 2, 3, `rgba(190,232,250,${1 - u})`); } for (let n = 0; n < 8; n++) curve('rgba(255,246,214,.45)', 2.4, () => { const x = -20 + n * 60, y = 232 - u1(now * 0.3 + n * 0.3) * 40; g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 9, x, y - 18); }); });
    },
    /** 国王和仆人 */
    pair({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { throne(106, 234, 1.1); person('mandhatri', 99, 210, { sit: 1, seat: 24, nod: 0.5, lean: 0.18, h1: [17, -56], h2: [18, -30] }); person('page', 268, 242, { face: 1, nod: -0.22, lean: -0.05, h1: [24, -62 + Math.sin(now * 6) * 3], h2: [-10, -50] }); limb([[252, 242], [288, 172]], '#8a5a34', 3.4); for (let n = -2; n <= 2; n++) limb([[253, 236], [248 + n * 5, 252]], '#d8b45a', 3); person('child', 322, 244, { k: 0.7, face: -1, h1: [18, -84 - Math.abs(Math.sin(now * 5)) * 8], h2: [-14, -84], nod: -0.14 }); });
    },
    /** 国王像一根扁担 */
    pole({ now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { const x = p.x, go = moving(p, B, 'x', 0.6), b = Math.sin(now * (go ? 6 : 2)) * (go ? 3 : 1.2), y = 158; person('mandhatri', x, 250, { lean: 0.3, nod: 0.34, step: go ? now * 4 : 0.5, h1: [24, -86], h2: [-12, -82] }); curve('#8a5a34', 8, () => { g.moveTo(x - 138, y + 26 + b); g.quadraticCurveTo(x + 8, y - 22, x + 152, y + 26 + b); }); curve('#c98a4a', 2.6, () => { g.moveTo(x - 138, y + 23 + b); g.quadraticCurveTo(x + 8, y - 25, x + 152, y + 23 + b); });
        for (const [s, k] of [[-134, 0], [148, 1]]) { const X = x + s, Y = y + 74 + b; for (const u of [-38, 38]) limb([[X, y + 26 + b], [X + u, Y]], '#d8b777', 2.2); shape('#a8743c', () => { g.moveTo(X - 46, Y); g.quadraticCurveTo(X - 36, Y + 22, X, Y + 22); g.quadraticCurveTo(X + 36, Y + 22, X + 46, Y); }); if (k === 0) { for (let n = 0; n < 5; n++) tiny(X - 40 + n * 16, Y, 15, 15 + (n % 2) * 9, n); mansion(X, Y, 0.3); } else { shape('#a4c386', () => { g.moveTo(X - 44, Y); g.quadraticCurveTo(X, Y - 26, X + 44, Y); }); for (let n = 0; n < 4; n++) limb([[X - 30 + n * 16, Y - 4], [X - 22 + n * 13, Y - 14]], '#e6d792', 5); tree(X - 14, Y - 9, 0.34, '#5d9a62', '#4a8252'); tree(X + 18, Y - 8, 0.28, '#5d9a62', '#4a8252'); S.mini(X + 4, Y - 10, 0.5, 2); } } });
    },
    /** 半夜门外的脚步 */
    awake({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0 }); lens(v, 1, () => { box(274, 84, 70, 148, '#ffbe72'); glow(309, 170, 110, 0.6); poly([[274, 232], [344, 232], [290, 300], [150, 300]], 'rgba(255,200,130,.28)'); const x = lerp(362, 306, p.near); g.save(); g.beginPath(); g.rect(274, 84, 70, 148); g.clip(); oval(x, 132, 12, 14, '#2a1a34'); shape('#2a1a34', () => { g.moveTo(x - 22, 236); g.quadraticCurveTo(x - 24, 152, x, 146); g.quadraticCurveTo(x + 24, 152, x + 22, 236); }); g.restore(); limb([[272, 234], [272, 82], [346, 82], [346, 234]], '#5d4880', 7); couch(132, 238, 1.2, '#7a5a8a', '#5a3f6e'); person('mandhatri', 128, 226, { sit: 1, seat: 30, lean: 0.1, nod: -0.02, h1: [26, -40], h2: [20, -36], breath: Math.sin(now * 2.4) * 1.4 }); }); dusky(0.3);
    },
    /** 大王宫里只亮着一间 */
    room({ now, p }) {
      const v = cam(p, now); S.sky('late', v, now, { sun: [70, 30, 14], hills: ['#232c60', '#20264f'], snow: 1 }); lens(v, 0.7, () => { flat(206, '#23294f'); for (let n = -9; n < 17; n++) townhouse(n * 52, 216, 46, 34 + RN[n + 60] * 26, n + 12, { night: 1 }); }); lens(v, 1, () => { flat(232, '#2f3460'); mansion(58, 234, 1.05, { night: 1 }); mansion(350, 234, 1.05, { night: 1 }); mansion(204, 234, 1.5, { night: 1, floors: 3 }); glow(204, 136, 60, 0.9); S.arch(204, 142, 13, 38, '#ffd48a'); person('mandhatri', 201, 141, { k: 0.26, nod: 0.24 }); });
    },
    /** 蛇放走了；旁边是被捆着的人 */
    letgo({ now, p }) {
      const v = cam(p, now); field(v, now, 'dawn'); lens(v, 1, () => { cobra(lerp(214, 296, p.go), 250, 1, now, 0.1); for (const x of [330, 352, 376]) tuft(x, 256, 1.1, '#6f9a58'); fellow(168, 246, { h1: [lerp(30, 14, p.go), lerp(-40, -50, p.go)], h2: [lerp(20, -10, p.go), -48], lean: lerp(0.16, -0.06, p.go), nod: 0.1 }); limb([[62, 246], [62, 128]], '#8a5a34', 8); person('man', 74, 246, { h1: [-4, -46], h2: [-8, -46], nod: 0.36 }); for (let n = 0; n < 4; n++) limb([[56, 178 + n * 12], [88, 182 + n * 12]], '#e0c48a', 3.4); });
    },
    /** 金子堆里口渴的人，墙外是那团光 */
    rich({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk' }); lens(v, 1, () => { for (let n = 0; n < 40; n++) { const r = Math.floor(n / 10); coin(56 + (n % 10) * 13 + r * 5, 246 - r * 7, 1.15); } box(180, 220, 40, 26, '#a8693c', 3); limb([[180, 230], [220, 230]], '#f0b451', 2.4); for (const x of [26, 236]) jar(x, 248, 1, '#c98a3c', 0); put(268, 246, 1, () => jar(0, 0, 0.9, '#c98a3c', 0), 1.5); person('richman', 126, 226, { sit: 1, seat: 14, nod: -0.36, h1: [21, -72], h2: [15, -66] }); put(156, 146, 0.72, () => jar(0, 14, 1, '#e0a040', 0), -2.0); siddhartha(326, 190, now, { r: 13, bright: 1.2, cool: 1 }); bowl(330, 218, 0.85, 1); });
    },
    /** 从箭底下逃出来 */
    arrow({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = -40 + n * 42; put(x, 246 + (n % 2) * 8, 1, () => { limb([[0, 0], [-26, -52]], '#d8c4a0', 3); poly([[-26, -52], [-36, -58], [-32, -68], [-22, -60]], '#c2413c'); }, (RN[n] - 0.5) * 0.4); } for (let n = 0; n < 6; n++) { const x = lerp(20, p.x - 24, n / 6); glow(x, 236, 14, 0.4); } fade(0.8, () => { for (const [x, k] of [[-150, 1.5], [-70, 1.2]]) tree(x, 240, k, '#3a3454', '#2c2844'); }); siddhartha(p.x, 184, now, { r: 13, bright: 1.25, cool: 1 }); });
    },
    /** 轻浮的老人，沉稳的年轻人 */
    ages({ now, p }) {
      const v = cam(p, now); S.street(v, now, { deck: 0.6 }); lens(v, 1, () => { const q = Math.sin(now * 4); person('oldman', 150, 246 - Math.abs(q) * 7, { lean: q * 0.14, h1: [24, -86 + q * 8], h2: [-22, -82 - q * 8], step: now * 4 }); S.drum(98, 246, 1.05); S.grass(262, 250, 0.9); person('ascetic3', 262, 246, { face: -1, sit: 1, seat: 10, legs: 'cross', h1: [13, -18], h2: [9, -18], breath: Math.sin(now) * 0.7 }); });
    },
    /** 死神是个猎人：一个大黑影 */
    hunt({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.4, time: 'night' }); lens(v, 1, () => { const d = p.draw; fade(0.94, () => { put(74, 252, 1.9, () => { shape('#120c22', () => { g.moveTo(-24, 0); g.quadraticCurveTo(-28, -50, -8, -78); g.quadraticCurveTo(-6, -100, 6, -100); g.quadraticCurveTo(18, -98, 14, -80); g.quadraticCurveTo(28, -54, 22, 0); }); limb([[4, -70], [44, -64]], '#120c22', 9); limb([[0, -70], [lerp(26, 6, d), -64]], '#120c22', 8); }); }); S.heldBow(160, 130, 120, 0); const sx = lerp(152, 98, d); limb([[150, 70], [sx, 130], [150, 190]], '#e8dcc2', 1.4); limb([[sx, 130], [sx + 74, 130]], '#e8dcc2', 3); poly([[sx + 74, 125], [sx + 86, 130], [sx + 74, 135]], '#e0607a'); S.deer(300, 250, 1.15, now, -1, 0); S.deer(356, 256, 0.62, now + 1, -1, 1); S.deer(400, 246, 1, now + 2, 1, 1); }); dusky(0.35);
    },
    /** 箭飞出来，大鹿小鹿都在跑 */
    shot({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.4, time: 'night' }); lens(v, 1, () => { [[250, 246, 1.2], [320, 252, 0.66], [180, 252, 0.95]].forEach(([x, y, k], n) => S.deer(x + p.fly * 36 + Math.sin(now * 3 + n) * 4, y - Math.abs(Math.sin(now * 6 + n)) * 11, k, now, 1, 0)); for (let n = 0; n < 6; n++) { const u = u1(now * 0.55 + n / 6); put(-30 + u * 520, 112 + n * 17 + u * 24, 1, () => { limb([[-32, 0], [10, 0]], '#e8dcc2', 2.6); poly([[10, -5], [21, 0], [10, 5]], '#e0607a'); limb([[-36, -5], [-29, 0], [-36, 5]], '#e0607a', 2.2); }, 0.06); } }); dusky(0.3);
    },
    goat: goatScene(0), goat2: goatScene(1),
    /** 鸟从雨里穿过去 */
    bird({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { hills: ['#6a5a86', '#5a5070'], sun: [340, 120, 24] }); lens(v, 0.8, () => { for (let n = 0; n < 9; n++) oval(-200 + n * 84 + Math.sin(now * 0.3 + n) * 7, 26 + (n % 3) * 9, 70, 24, n % 2 ? '#5f5a86' : '#716a96'); }); lens(v, 1, () => { for (let n = 0; n < 60; n++) { const u = u1(RN[n] + now * 0.9), x = -260 + RN[n + 80] * 520; limb([[x, 46 + u * 230], [x - 5, 60 + u * 230]], 'rgba(200,214,244,.55)', 1.7); } glow(p.x + 10, 142, 70, 0.5, '255,240,210'); flyer(p.x, 144 + Math.sin(now * 1.6) * 6, 2.1, now * 0.6, '#fdf6e6'); });
    },
    /** 他下山去了；国王在山顶看着 */
    down({ now, p }) {
      const v = cam(p, now); mountain(v, now); lens(v, 1, () => { person('bimbisara', 262, hill(262) + 7, { k: 0.62, h1: [18, -58], h2: [16, -56], nod: 0.14 }); const x = lerp(300, 386, p.l), y = hill(x) - 14; siddhartha(x, y, now, { r: lerp(9, 4, p.l), bright: lerp(1, 0.5, p.l), cool: 1 });  bowl(x + 2, y + lerp(17, 10, p.l), lerp(0.5, 0.25, p.l), 0); blossom(372, hill(372) + 14, 0.7, now, ...NIGHTB); });
    },
  };

  /** 祭坛边拴着的羊；near 1 光停在它旁边 */
  function goatScene(near) {
    return ({ now, p }) => {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.6 }); lens(v, 1, () => { for (let n = 0; n < 3; n++) box(96 + n * 9, 230 - n * 11, 96 - n * 18, 12, ['#b5674a', '#c67a56', '#d68e64'][n]); blaze(144, 208, 46, 62, now, 1); if (!near) { person('priest', 58, 240, { h1: [40, -54 + Math.sin(now * 1.6) * 3], h2: [34, -46], lean: 0.1 }); person('brahmin', 18, 240, { h1: [18, -58], h2: [16, -56], nod: 0.1 }); person('brahmin', 350, 240, { face: -1, h1: [18, -58], h2: [16, -56], nod: 0.1 }); }
        limb([[296, 246], [296, 148]], '#8a5a34', 9); limb([[288, 150], [304, 150]], '#d8a045', 4); const h = Math.sin(now * 1.3) * 3; curve('#e0c48a', 3, () => { g.moveTo(296, 200); g.quadraticCurveTo(276, 226, 262, 208 + h * 0.3); });
        put(236, 246, 1.05, () => { const c = '#f6efe2', d = '#d6c8b0'; for (const [u, q] of [[-17, d], [13, d], [-13, c], [18, c]]) { limb([[u, -20], [u, -2]], q, 4.6); limb([[u, -1], [u + 2, -1]], '#5a4a44', 3.6); } oval(0, -27, 24, 12, c); limb([[-22, -32], [-29, -38]], c, 4); limb([[17, -31], [25, -46 + h]], c, 9); oval(30, -50 + h, 9, 6.4, c); poly([[34, -52 + h], [44, -45 + h], [37, -42 + h], [29, -44 + h]], c); limb([[35, -41 + h], [34, -33 + h]], d, 3); limb([[23, -51 + h], [15, -47 + h]], d, 3.6); curve('#8a7258', 3.2, () => { g.moveTo(27, -55 + h); g.quadraticCurveTo(22, -68 + h, 10, -66 + h); }); oval(33, -51 + h, 1.4, 1.5, '#2a2024'); limb([[20, -35], [27, -39 + h * 0.4]], '#c2413c', 3); }); if (near) { siddhartha(334, 200, now, { r: 13, bright: 1.2, cool: 1 }); } });
    };
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
