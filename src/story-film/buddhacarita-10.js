// 《佛所行赞》第 10 章，「讲成故事」：频婆娑罗王看见一个该当大王的人在街上讨饭，追上山去，把一半国土拿出来劝他；话说完了，那个人没有动。
// 王子只画一团光。人物、街、城、林子在 buddhacarita-stage.js；山顶、王舍城和各个小场面写在这里。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const TALK = { cx: 196, cy: 168, z: 1.3, out: 0, pt: 0, chest: 0, draw: 0, tear: 0, nod: 0.02, stones: 0, wind: 0 };
const START = {
  river: { cx: 200, cy: 150, z: 0.85, x: 40, near: 0 },
  town: { cx: 200, cy: 130, z: 0.8, l: 0, king: 0 },
  street: { cx: 220, cy: 150, z: 1, x: 90, stop: 0, follow: 0, up: 0, bow: 0 },
  look: { cx: 230, cy: 160, z: 1.2, x: 60, shy: 0 },
  tower: { cx: 200, cy: 150, z: 0.9, tell: 0, order: 0, x: 280 },
  alms: { cx: 200, cy: 160, z: 1.1, x: 60, give: 0 },
  spring: { cx: 210, cy: 150, z: 1 },
  slope: { cx: 180, cy: 170, z: 0.9, l: 0, spy: 0, sun: 0 },
  climb: { cx: 60, cy: 190, z: 1.3, u: 0 },
  summit: { cx: 200, cy: 140, z: 0.8, kx: -40, sit: 0, palms: 0, cloud: 1 },
  talk: TALK, talkB: { ...TALK, stones: 1 }, eve: { ...TALK, stones: 1 },
  land: { cx: 200, cy: 150, z: 0.85, line: 0 },
  army: { cx: 180, cy: 150, z: 0.9, go: 0 },
  trio: { cx: 200, cy: 150, z: 1, drop: 0 },
  ages: { cx: 60, cy: 160, z: 1.3 },
  ride: { cx: 200, cy: 150, z: 1, out: 0 },
  arrows: { cx: 210, cy: 150, z: 1, fly: 0 },
  altar: { cx: 200, cy: 150, z: 1, fire: 0.3 },
  heaven: { cx: 200, cy: 150, z: 0.9, up: 0 },
  seers: { cx: 200, cy: 150, z: 1, near: 0 },
  kailas: { cx: 200, cy: 140, z: 1 },
};
export const BEATS = chain(START, [
  ['恒河的浪很大', 'river', 7, { x: 210, cx: 205, cy: 172, z: 1.25 }],
  ['他是释迦族的王子悉达多', 'river', 7, { x: 262, near: 1, cx: 262, cy: 176, z: 1.9 }],
  ['都城叫王舍城', 'town', 7, { cx: 200, cy: 140, z: 0.95 }],
  ['他从城门走进去', 'town', 6, { l: 1, cx: 204, cy: 206, z: 1.9 }],
  ['一个人正往另一头走', 'street', 6, { x: 160, stop: 1, cx: 224, cy: 168, z: 1.35 }],
  ['坐着的人一下子跳了起来', 'street', 6, { x: 178, up: 1, follow: 1, cx: 320, cy: 172, z: 1.8 }],
  ['有人合起手掌', 'street', 6, { x: 196, bow: 1, cx: 200, cy: 152, z: 0.9 }],
  ['低头看了看自己的衣服', 'look', 6, { x: 150, shy: 1, cx: 276, cy: 172, z: 1.9 }],
  ['看他走路的，眼睛就跟着他走', 'look', 7, { x: 330, cx: 250, cy: 160, z: 1.1 }],
  ['却是讨饭人的衣服', 'look', 6, { x: 352, cx: 356, cy: 184, z: 2.4 }],
  ['国王在楼阁上往下看', 'tower', 7, { cx: 206, cy: 150, z: 1.02 }],
  ['有人告诉他，那是释迦族国王的儿子', 'tower', 7, { tell: 1, cx: 130, cy: 112, z: 2.2 }],
  ['国王又往下看了一眼', 'tower', 6, { tell: 0, x: 300, cx: 294, cy: 232, z: 2 }],
  ['去弄清楚他往哪里去', 'tower', 5, { order: 1, x: 330, cx: 150, cy: 124, z: 1.7 }],
  ['跟着他并不难', 'alms', 6, { x: 130, cx: 110, cy: 172, z: 1.35 }],
  ['有人往他钵里放了一勺饭', 'alms', 6, { x: 206, give: 1, cx: 232, cy: 172, z: 2 }],
  ['他找到山里一处没有人的泉水', 'spring', 7, { cx: 214, cy: 172, z: 1.4 }],
  ['满山的树正开着花', 'slope', 7, { l: 0.8, cx: 190, cy: 160, z: 1 }],
  ['跟来的人躲在树后面', 'slope', 7, { l: 1, spy: 1, sun: 1, cx: 222, cy: 128, z: 1.6 }],
  ['国王马上动身', 'town', 6, { l: 2, king: 1, cx: 214, cy: 214, z: 1.8 }],
  ['步子又大又快', 'climb', 7, { u: 0.62, cx: 128, cy: 172, z: 1.75 }],
  ['快到山顶，他站住了', 'summit', 7, { kx: 34, cx: 170, cy: 156, z: 1.12 }],
  ['国王放轻脚步走过去', 'summit', 6, { kx: 168, palms: 1, cloud: 0.4, cx: 214, cy: 176, z: 1.7 }],
  ['青黑色，像大象的耳朵', 'summit', 6, { kx: 126, sit: 1, palms: 0, cloud: 0.2, cx: 130, cy: 194, z: 2.2 }],
  ['没有宝座，也没有人撑伞', 'summit', 6, { cloud: 0, cx: 200, cy: 146, z: 0.82 }],
  ['国王先开口', 'talk', 6, { out: 1, cx: 170, cy: 176, z: 1.7 }],
  ['为什么不按顺序来', 'talk', 7, { out: 0.7, cx: 208, cy: 174, z: 1.55 }],
  ['国王看着地上那只空了的钵', 'talk', 6, { out: 0, nod: 0.3, cx: 288, cy: 212, z: 2.8 }],
  ['他也许是爱父亲', 'talk', 5, { nod: 0.16, cx: 138, cy: 160, z: 2.6 }],
  ['国王抬起手，指给他看', 'land', 8, { line: 1, cx: 200, cy: 160, z: 1.1 }],
  ['他们认识还不到半天', 'talk', 5, { nod: 0, pt: 0.4, cx: 196, cy: 168, z: 1.15 }],
  ['那就让我做你的帮手', 'army', 8, { go: 1, cx: 226, cy: 160, z: 1.02 }],
  ['捡起三块小石头', 'talk', 6, { pt: 0, stones: 1, nod: 0.22, cx: 176, cy: 202, z: 2.4 }],
  ['古印度人说，人这一辈子要三样东西', 'trio', 8, { cx: 200, cy: 158, z: 1.2 }],
  ['只留下正法，把那两块扔掉', 'trio', 7, { drop: 1, cx: 192, cy: 164, z: 1.35 }],
  ['拉得开弓的手臂', 'talkB', 6, { stones: 1, nod: 0, draw: 1, cx: 150, cy: 168, z: 1.9 }],
  ['说到这里，他的声音变了', 'talkB', 7, { draw: 0, tear: 1, nod: 0.12, cx: 134, cy: 156, z: 2.9 }],
  ['他说，他不是贪图什么', 'talkB', 6, { chest: 1, cx: 186, cy: 170, z: 1.45 }],
  ['欲乐属于年轻人', 'ages', 6, { cx: 74, cy: 172, z: 1.7 }],
  ['人的一辈子像一条路', 'ages', 9, { cx: 214, cy: 156, z: 0.86 }],
  ['老了，心自己就静了', 'ages', 6, { cx: 352, cy: 176, z: 1.9 }],
  ['箭正对着你飞过来', 'arrows', 7, { fly: 1, cx: 190, cy: 164, z: 1.4 }],
  ['太阳偏西了', 'eve', 6, { stones: 1, tear: 0, cx: 200, cy: 142, z: 0.86 }],
  ['那就去举行祭祀吧', 'altar', 7, { fire: 1, cx: 200, cy: 168, z: 1.35 }],
  ['连天神的王因陀罗', 'heaven', 7, { up: 1, cx: 200, cy: 142, z: 1.15 }],
  ['从前的国王们戴着满头宝石', 'seers', 6, { near: 1, cx: 212, cy: 174, z: 1.5 }],
  ['国王说完了', 'eve', 6, { stones: 1, nod: 0.08, cx: 160, cy: 176, z: 1.9 }],
  ['那个人一动也不动', 'kailas', 7, { cx: 200, cy: 160, z: 1.3 }],
  ['风从山顶上吹过去', 'eve', 8, { stones: 1, wind: 1, nod: 0, cx: 196, cy: 158, z: 1.05 }],
]);

/** 本章的配角 */
const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const CAST = {
  dandy: P('#a8714a', '#241b20', '#e0466a', '#b52f52', '#f3d04a', { top: '#36b0a4', turban: '#f3d04a', garland: 1 }),
  indra: P('#c98f4e', '#3a2418', '#f7ecd0', '#d9c79a', '#e0a040', { top: '#e9b85a', crown: 1, garland: 1 }),
  oldking: P('#a56b45', '#4a3a3c', '#7d3f63', '#5f2c4a', '#f0b451', { top: '#94507a', crown: 1, garland: 1 }),
  oldking2: P('#96603c', '#241a22', '#2f6b6a', '#224f4f', '#f0b451', { top: '#3f8a86', crown: 1 }),
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, oil, tree, cam, u1, curve, shape, flat, siddhartha, blossom, bush, rock, bowl, crowd, townhouse, mansion, kanthaka, harp, dusky } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const LODHRA = ['#fbeec2', '#ead08e'];
  /** 远处的小房子 */
  const tiny = (x, y, w, h, i = 0) => { box(x, y - h, w, h, ['#fbeed2', '#f3d3a8', '#efe0bd', '#f2c4a4'][i % 4]); box(x + w * 0.72, y - h, w * 0.28, h, 'rgba(120,70,50,.22)'); poly([[x - 1.5, y - h], [x + w * 0.2, y - h - w * 0.3], [x + w * 0.8, y - h - w * 0.3], [x + w + 1.5, y - h]], ['#c4633f', '#b9763f', '#a8543a'][i % 3]); box(x + w * 0.3, y - h * 0.62, w * 0.2, h * 0.36, '#8a5a4a'); };
  /** 街边站着看的人，在大人后面一点 */
  const folk = (now, o) => { for (let n = 0; n < 15; n++) S.mini(-230 + n * 60 + RN[n + o] * 26, 231, 1.7 + RN[n + o + 20] * 0.35, n + o + 1); };
  /** 手里那只钵：托在光的前面 */
  const held = (x, y, now, k = 0.8, full = 0, r = 12) => { siddhartha(x, y, now, { r, cool: 1 }); bowl(x + 4, y + 25, k, full); };
  const cloudbank = (y, a, now, c = '#fffaf0') => fade(a, () => { for (let n = 0; n < 13; n++) { const x = -520 + n * 108 + Math.sin(now * 0.25 + n * 2) * 9; oval(x, y + (n % 3) * 7, 78, 17, c); oval(x + 26, y - 11 + (n % 2) * 4, 42, 13, c); } });
  /** 五座山围着的王舍城，远看 */
  const five = (v, now, d, base, k, cs, city = 1) => lens(v, d, () => {
    for (const [x, h, w, c] of [[-150, 84, 150, 0], [10, 112, 130, 1], [205, 96, 140, 0], [386, 122, 140, 1], [560, 88, 150, 0]]) { shape(cs[c], () => { g.moveTo(x - w * k, base); g.bezierCurveTo(x - w * 0.5 * k, base - h * 0.3 * k, x - w * 0.3 * k, base - h * k, x, base - h * k); g.bezierCurveTo(x + w * 0.34 * k, base - h * k, x + w * 0.5 * k, base - h * 0.24 * k, x + w * k, base); }); for (let n = 0; n < 7; n++) oval(x + (RN[n + 9] - 0.5) * w * 0.9 * k, base - (0.1 + RN[n + 19] * 0.34) * h * k, 9 * k, 6 * k, cs[2]); }
    if (city) { for (let n = 0; n < 11; n++) tiny(62 + n * 26, base + 6, 23, 18 + RN[n + 60] * 14, n); mansion(200, base + 8, 0.5); }
  });
  /** 般荼婆山的山顶：两边是空的，底下是平原和城 */
  const summit = (v, now, kind = 'day', { cloud = 0, wind = 0 } = {}) => {
    const du = kind === 'dusk'; S.sky(kind, v, now, { sun: du ? [92, 118, 20] : [330, 22, 17], hills: du ? ['#8a5a80', '#7a5470'] : ['#9ab4bc', '#8fb09a'], snow: 1, y: 184 });
    lens(v, 0.4, () => { flat(190, du ? '#8d6a6c' : '#a9c58c'); for (let n = 0; n < 12; n++) poly([[-420 + n * 90, 196], [-352 + n * 90, 196], [-372 + n * 96, 214], [-452 + n * 96, 214]], du ? ['#a07a68', '#96705f', '#b08a6a'][n % 3] : ['#c6d48e', '#94b87a', '#e0d490'][n % 3]); curve(du ? '#e8a88a' : '#7fc0cc', 7, () => { g.moveTo(-500, 222); g.bezierCurveTo(-120, 196, 60, 232, 240, 204); g.bezierCurveTo(400, 184, 620, 214, 1000, 196); }); for (let n = 0; n < 11; n++) tiny(20 + n * 14, 206 + (n % 2) * 3, 11, 7 + RN[n + 60] * 7, n); });
    lens(v, 0.7, () => cloudbank(224, du ? 0.5 : 0.85, now, du ? '#f0b89c' : '#fffaf0'));
    lens(v, 1, () => {
      const [c, d, e] = du ? ['#8a6a60', '#74554f', '#9a8a62'] : ['#b3a08a', '#978472', '#a9bf7c'];
      shape(d, () => { g.moveTo(-92, 240); g.quadraticCurveTo(-70, 226, -30, 226); g.lineTo(470, 226); g.quadraticCurveTo(520, 228, 540, 246); g.lineTo(660, 520); g.lineTo(760, 1100); g.lineTo(-420, 1100); g.lineTo(-230, 520); });
      shape(e, () => { g.moveTo(-92, 240); g.quadraticCurveTo(-70, 224, -30, 224); g.lineTo(470, 224); g.quadraticCurveTo(520, 226, 540, 246); g.quadraticCurveTo(480, 262, 380, 256); g.quadraticCurveTo(220, 270, 80, 258); g.quadraticCurveTo(-40, 262, -92, 240); });
      for (let n = 0; n < 9; n++) poly([[-120 + n * 74, 284 + (n % 3) * 16], [-70 + n * 74, 276 + (n % 2) * 14], [-52 + n * 74, 330], [-108 + n * 74, 350]], c);
      blossom(-46, 232, 0.95, now + wind * Math.sin(now * 3), ...LODHRA); blossom(424, 234, 1.3, now + wind * Math.sin(now * 2.6), ...LODHRA); blossom(492, 238, 0.9, now, ...LODHRA); rock(370, 236, 0.8); bush(20, 234, 0.7, du ? '#7a7a52' : '#7fa66a');
      for (let n = 0; n < 16; n++) { const x = -40 + RN[n + 14] * 520, y = 234 + RN[n + 94] * 18; limb([[x, y], [x + 3 + wind * 3, y - 6]], du ? '#7a7a4c' : '#7f9f56', 1.8); }
      if (cloud > 0.02) { glow(262, 186, 120, 0.5 * cloud, '255,250,232'); fade(cloud * 0.85, () => { for (let n = 0; n < 7; n++) oval(196 + n * 23 + Math.sin(now * 0.4 + n) * 5, 226 + (n % 2) * 7, 32, 9, '#fffdf4'); }); }
    });
  };
  const slab = () => { shape('#4b5766', () => { g.moveTo(82, 236); g.quadraticCurveTo(78, 212, 96, 208); g.quadraticCurveTo(122, 202, 143, 208); g.quadraticCurveTo(150, 222, 143, 237); }); shape('#647286', () => { g.moveTo(86, 214); g.quadraticCurveTo(100, 202, 124, 203); g.quadraticCurveTo(143, 205, 144, 211); g.quadraticCurveTo(116, 217, 86, 214); }); };
  const stones = (a) => { const T = [['#e9dcb8', 176], ['#e0a84a', 190], ['#d9646c', 204]]; for (const [c, x] of T) { const y = lerp(214, 233, a); oval(x, y + 3, 7, 2, 'rgba(60,50,40,.3)'); oval(x, y, 6.2, 5, c); oval(x - 1.6, y - 1.6, 2.4, 1.6, '#fff6de'); } };
  /** 王子坐着的地方：一垫草，一只空钵 */
  const him = (now, bright = 1) => { S.grass(262, 238, 0.95); siddhartha(262, 192, now, { r: 13, bright, cool: 1 }); bowl(306, 240, 0.8, 0); };
  /** 国王坐在石板上说话 */
  const kingSits = (p, now) => {
    const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)], w = Math.sin(now * 1.7) * 2.4;
    let h1 = [19, -38], h2 = [14, -35]; h1 = mix(h1, [40, -55 - w], p.out); h1 = mix(h1, [38, -76], p.pt); h1 = mix(h1, [10, -54], p.chest); h1 = mix(h1, [42, -62], p.draw); h2 = mix(h2, [-2, -62], p.draw); h1 = mix(h1, [50, -8], p.stones * ramp(p.nod, 0.12, 0.22)); 
    person('bimbisara', 122, 234, { sit: 1, seat: 27, lean: 0.06 + 0.05 * p.out + 0.62 * p.stones * ramp(p.nod, 0.12, 0.22), nod: p.nod, h1, h2, breath: Math.sin(now * 1.3) * (0.6 + p.tear * 0.8) });
    if (p.draw > 0.3) fade((p.draw - 0.3) * 1.4, () => { S.heldBow(122 + 45, 234 - 62, 92, 0); limb([[158, 127], [120, 172], [158, 217]], '#fbf5e6', 1.2); });
    if (p.tear > 0.05) for (let n = 0; n < 2; n++) { const u = u1(now * 0.26 + n * 0.5); oval(128 + n * 3 + p.nod * 6, 156 + u * u * 34, 1.6, 2.5, `rgba(206,238,255,${p.tear * (1 - u * u)})`); }
  };
  const talk = (kind) => ({ now, p }) => {
    const v = cam(p, now); summit(v, now, kind, { wind: p.wind });
    lens(v, 1, () => { slab(); if (p.stones > 0.02) stones(p.stones); him(now); kingSits(p, now);
      if (p.wind > 0.02) for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * (0.1 + RN[n + 9] * 0.08)); put(-60 + u * 560, 96 + RN[n + 30] * 120 + Math.sin(now * 1.6 + n) * 9, 1, () => oval(0, 0, 3.6, 1.8, `rgba(255,240,196,${p.wind * Math.sin(Math.PI * u)})`), now + n); } });
  };
  /** 山坡：x 处的高度 */
  const hill = (x) => (x < 270 ? 100 + (270 - x) * 0.56 : 100 + (x - 270) * 0.66) + Math.sin(x * 0.06) * 3;
  const mountain = (v, now, { sun = 0 } = {}) => {
    S.sky('pale', v, now, { hills: ['#a9bcb8', '#94ae98'], snow: 0, y: 214 });
    lens(v, 1, () => { if (sun) { glow(270, 84, 200, 0.9 * sun, '255,222,140'); }
      const q = [[-1500, 1100]]; for (let x = -1100; x <= 1500; x += 20) q.push([x, hill(x)]); q.push([1500, 1100]); poly(q, '#8fb074');
      const r = [[-1500, 1100]]; for (let x = -1100; x <= 1500; x += 20) r.push([x, hill(x) + 46 + Math.sin(x * 0.03) * 12]); r.push([1500, 1100]); poly(r, '#7d9f66');
      for (const [x, dy, k, f] of [[-160, 0, 0.95, 1], [-84, 2, 0.8, 0], [-10, 0, 0.9, 1], [150, 1, 0.62, 1], [352, 2, 0.74, 1], [420, 2, 0.95, 0], [500, 2, 1, 1], [208, 1, 0.42, 1]]) f ? blossom(x, hill(x) + 5 + dy, k, now, ...LODHRA) : tree(x, hill(x) + 5 + dy, k, '#5d9a68', '#4a8256');
      for (let n = 0; n < 5; n++) rock(-120 + n * 120, hill(-120 + n * 120) + 44, 0.7 + RN[n] * 0.5); });
  };
  const peacock = (x, y, k, now) => put(x, y, k, () => { const w = Math.sin(now * 0.8) * 0.05; for (let n = 0; n < 9; n++) { const t = -2.86 + n * 0.19 + w, ex = -8 + Math.cos(t) * 46, ey = -16 + Math.sin(t) * 38; limb([[-8, -16], [ex, ey]], '#3f8f6a', 6); oval(ex, ey, 5, 5, '#2f7a5a'); oval(ex, ey, 2.7, 2.7, '#2a5fb0'); } for (const u of [-2, 4]) limb([[u, -8], [u, 0]], '#8a6a4a', 1.8); oval(0, -15, 12, 8, '#2f6fae'); limb([[8, -18], [14, -36]], '#2f6fae', 6); oval(15, -38, 4.6, 4.4, '#2f6fae'); limb([[18, -38], [23, -37]], '#e0b060', 2); for (const u of [-2, 1, 4]) limb([[14, -42], [14 + u, -49]], '#2f8a7a', 1.2); });
  /** 云上的地 */
  const heights = (v, now) => { S.sky('dawn', v, now, { hills: null, sun: [300, 60, 26] }); lens(v, 0.6, () => cloudbank(222, 0.7, now, '#fbd9c0')); lens(v, 1, () => { cloudbank(246, 1, now); box(-1600, 256, 3600, 900, '#fffaf0'); }); };

  return {
    /** 过恒河 */
    river({ now, p, B }) {
      const v = cam(p, now); S.sky('dawn', v, now, { hills: ['#a68aa0', '#8a8f86'], sun: [300, 118, 20], y: 192 });
      lens(v, 0.6, () => { flat(196, '#9aa678'); for (let n = -5; n < 12; n++) tree(n * 92 + RN[n + 12] * 40, 202, 0.42, '#6f9f74', '#5a8862'); });
      lens(v, 1, () => { S.river(208, 900, now); for (let n = 0; n < 60; n++) { const x = -420 + u1(RN[n] + now * 0.016) * 1240, y = 214 + RN[n + 50] * 130; limb([[x, y], [x + 22, y]], 'rgba(236,250,240,.55)', 1.8); }
        const x = p.x, y = 232 + Math.sin(now * 1.5) * 3; put(x, y, 1, () => { person('man2', -40, -4, { k: 0.95, face: 1, lean: 0.16, h1: [26, -56 + Math.sin(now * 1.8) * 5], h2: [22, -36 + Math.sin(now * 1.8) * 5] }); limb([[-24, -84], [-2, 34]], '#8a5a34', 3.4); siddhartha(30, -36, now, { r: 13, cool: 1 }); shape('#8a5a34', () => { g.moveTo(-76, -12); g.quadraticCurveTo(-60, 15, -30, 15); g.lineTo(42, 15); g.quadraticCurveTo(70, 13, 84, -16); g.quadraticCurveTo(40, 0, 0, 0); g.quadraticCurveTo(-46, 0, -76, -12); }); limb([[-74, -10], [-40, 0], [38, 0], [82, -14]], '#d8a868', 3); }, Math.sin(now * 1.2) * 0.03);
        for (let r = 0; r < 4; r++) curve(r % 2 ? 'rgba(236,250,240,.75)' : 'rgba(58,134,150,.8)', r % 2 ? 2.4 : 6, () => { for (let q = -600; q <= 1000; q += 20) { const yy = 246 + r * 11 + Math.sin(q * 0.05 + now * 1.8 + r) * 4.6; q === -600 ? g.moveTo(q, yy) : g.lineTo(q, yy); } }); });
    },
    /** 王舍城；l 0 在城外 → 1 走到门口 → 2 不在；king 国王带着几个人出城 */
    town({ now, p, B }) {
      const v = cam(p, now); S.sky('day', v, now, { hills: null, sun: [70, 26, 17] }); five(v, now, 0.5, 214, 1.05, ['#8fb58a', '#7aa67c', '#669068']);
      lens(v, 1, () => { S.wall(-1500, 1900, 238, 36); S.gate(204, 240, 0.72, { open: 0.95 }); flat(238, '#a9c27c'); poly([[180, 238], [228, 238], [330, 540], [70, 540]], '#ecd2a0');
        for (const [x, k] of [[-80, 1.1], [30, 0.8], [470, 1.1]]) tree(x, 252, k, '#5d9a62', '#4a8252');
        oval(352, 262, 56, 11, '#cdb894'); oval(352, 261, 48, 8, '#7fc4c8'); for (let n = 0; n < 9; n++) { const u = u1(now * 0.18 + n / 9); oval(322 + RN[n] * 62 + Math.sin(now + n) * 5, 254 - u * 62, 8 + u * 12, 6 + u * 9, `rgba(255,255,250,${0.42 * Math.sin(Math.PI * u)})`); }
        if (p.l < 1.05 && !B.p.king) { const t = cl(p.l), x = lerp(176, 205, t), y = lerp(266, 222, t); siddhartha(x, y, now, { r: lerp(9, 7.4, t), cool: 1 }); bowl(x + 2, y + 15, 0.42, 0); }
        if (p.king > 0.02) { const t = p.king, go = t < 0.98; for (const [who, o, dx] of [['guard', 0.3, -20], ['page', 0.22, 22], ['bimbisara', 0, 2]]) { const q = cl(t - o + 0.1, 0, 1); person(who, 204 + dx + q * 14, lerp(238, 262, q), { k: 0.5 + 0.06 * q, step: go ? now * 7 + o * 9 : null }); } } });
    },
    /** 大路上：迎面走来的人站住，坐着的人跳起来 */
    street({ now, p, B }) {
      const v = cam(p, now); S.street(v, now, { deck: 0, far: () => folk(now, 0) });
      lens(v, 1, () => { const wk = moving(p, B, 'stop', 0.03), bw = p.bow;
        box(338, 214, 46, 7, '#a8693c', 2); for (const u of [344, 378]) limb([[u, 220], [u, 240]], '#8a4a2a', 4);
        person('merchant', lerp(362, 350, p.up), 240, { face: -1, sit: 1 - p.up, seat: 27, h1: p.up > 0.5 ? [lerp(16, 20, bw), lerp(-56, -62, bw)] : undefined, h2: bw > 0.3 ? [17, -61] : undefined, nod: 0.2 * bw });
        person('woman2', 394, 238, { face: -1, k: 0.96, h1: [15, -58], h2: [13, -56], nod: 0.24 * bw });
        person('man2', lerp(400, 276, p.stop), 243, { face: -1, step: wk ? now * 6 : null, lean: 0.03 + 0.24 * bw, nod: 0.2 * bw, h1: bw > 0.2 ? [22, -60] : undefined, h2: bw > 0.2 ? [19, -58] : undefined });
        const f = p.follow, w2 = moving(p, B, 'follow', 0.03) || (moving(p, B, 'x', 1.5) && f > 0.5); for (const [who, x, o] of [['man', 104, 0], ['woman', 66, 2], ['farmer', 28, 4]]) person(who, x - (1 - f) * 26 + (p.x - 178) * 0.8 * f, 240, { step: w2 ? now * 5 + o : null, h1: bw > 0.2 ? [17, -61] : undefined, h2: bw > 0.2 ? [15, -59] : undefined, nod: 0.16 * bw });
        held(p.x, 178, now); });
    },
    /** 花衣服的人和闲聊的人，看着他走过去 */
    look({ now, p, B }) {
      const v = cam(p, now); S.street(v, now, { deck: 0, shift: 210, far: () => folk(now, 7) }); const to = (x) => (p.x > x ? 1 : -1);
      lens(v, 1, () => { person('dandy', 252, 238, { face: to(252), nod: 0.42 * p.shy * (p.x < 230 ? 1 : 0.2), lean: 0.04, h1: [9, -44], h2: [-9, -47] }); person('man', 300, 236, { face: to(300), h1: [12, -50] }); person('merchant', 334, 238, { face: to(334) }); person('lady5', 60, 238, { face: to(60), h1: [16, -58], h2: [14, -56] }); person('child', 108, 240, { k: 0.66, face: to(108), h1: [18, -72] });
        held(p.x, 186, now, 0.86, 0, 13); person('oldman', 432, 240, { face: -1, h1: [17, -60], h2: [15, -58], nod: 0.2, lean: 0.16 }); });
    },
    /** 外宫的楼阁，下面是街 */
    tower({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { hills: null, sun: [330, 24, 17] }); five(v, now, 0.4, 214, 1, ['#a0c09a', '#8cb28c', '#7aa27c'], 0);
      lens(v, 0.75, () => { flat(214, '#e2c090'); for (let n = 4; n < 16; n++) townhouse(n * 60 - 30, 222, 56, 62 + RN[n + 20] * 30, n); });
      lens(v, 1, () => { flat(226, '#e6c491'); box(-1500, -200, 1740, 432, '#f6e2ba'); box(212, -200, 28, 432, '#dfc392'); box(-1500, 164, 1740, 8, '#c4633f'); box(-1500, 22, 1740, 9, '#c4633f'); for (let x = -300; x < 236; x += 22) oval(x, 26.5, 3.2, 3.2, '#f0b451'); for (const x of [-120, -20, 60, 190]) S.arch(x, 228, 17, 50, '#8a5a4a'); for (const x of [-90, 12]) S.arch(x, 140, 17, 52, '#8a5a4a');
        S.balcony(130, 150, 1.05, 52, () => { person('guard', -28, 2, { k: 0.66, h1: p.tell > 0.05 ? [lerp(8, 28, p.tell), lerp(-40, -58, p.tell) - Math.sin(now * 2) * 2 * p.tell] : undefined }); person('bimbisara', 14, 2, { k: 0.7, face: p.tell > 0.5 ? -1 : 1, nod: 0.16 * (1 - p.tell) * (1 - p.order), lean: 0.08, h1: p.order > 0.05 ? [lerp(16, 40, p.order), lerp(-52, -64, p.order)] : [19, -44] }); }, { drape: '#2f6b8f' });
        crowd(206, 640, 240, 15, 0.92, now, { rows: 1 }); siddhartha(p.x, 226, now, { r: 9.5, cool: 1 }); bowl(p.x + 3, 245, 0.55, 0); crowd(150, 278, 262, 5, 1, now, { rows: 1, o: 11 }); crowd(336, 660, 264, 10, 1, now, { rows: 1, o: 30 }); });
    },
    /** 挨家讨饭；后面跟着国王的人 */
    alms({ now, p, B }) {
      const v = cam(p, now); S.street(v, now, { deck: 0, shift: 480 });
      lens(v, 1, () => { box(236, 40, 150, 194, '#f0c79a'); box(352, 40, 34, 194, '#d2a273'); S.vault(230, 392, 42, 20, '#c4633f', '#8f4530'); S.arch(296, 234, 33, 124, '#6d4a48'); box(256, 232, 80, 7, '#c9a06a', 2);
        const w = moving(p, B, 'x', 1.5); person('guard', p.x - 116, 242, { step: w ? now * 5 : null, lean: 0.08, nod: 0.05 });
        person('woman', 292, 236, { face: -1, lean: 0.1 * p.give, nod: 0.14, h1: [lerp(18, 44, p.give), lerp(-48, -52, p.give)], h2: [16, -42] }); put(292 - 12, 193, 0.8, () => { shape('#c9803a', () => { g.moveTo(-17, -12); g.quadraticCurveTo(-14, 5, 0, 5); g.quadraticCurveTo(14, 5, 17, -12); }); oval(0, -12, 17, 4.4, '#fffaf0'); }); if (p.give > 0.1) { const hx = 292 - lerp(18, 44, p.give), hy = 236 + lerp(-48, -52, p.give); limb([[hx, hy], [hx - 17, hy + 3]], '#8a5a34', 3); oval(hx - 19, hy + 1, 6, 3.6, '#fffaf0'); }
        held(p.x, 172, now, 0.9, p.give > 0.7 ? 1 : 0, 13); });
    },
    /** 山间的泉水 */
    spring({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.4 });
      lens(v, 1, () => { rock(324, 236, 3); rock(368, 240, 2.4); rock(286, 238, 1.3); for (let n = 0; n < 4; n++) curve(n % 2 ? '#e4f6f4' : '#8fd0d6', 6 - n, () => { g.moveTo(312 + n * 3, 178); g.quadraticCurveTo(298 + n * 3, 196, 296 + n * 3 + Math.sin(now * 5 + n) * 1.4, 246); }); S.pond(284, 256, 62, 9, now); S.grass(196, 240, 0.95); siddhartha(196, 196, now, { r: 13, cool: 1 }); bowl(230, 242, 0.85, 1); S.deer(84, 240, 1, now, 1, 1); });
    },
    /** 般荼婆山 */
    slope({ now, p, B }) {
      const v = cam(p, now); mountain(v, now, { sun: p.sun });
      lens(v, 1, () => { const x = lerp(-40, 270, p.l), y = hill(x) - 22; if (p.sun > 0.1) for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.05; limb([[270 + Math.cos(t) * 34, 78 + Math.sin(t) * 34], [270 + Math.cos(t) * (48 + (n % 2) * 8), 78 + Math.sin(t) * (48 + (n % 2) * 8)]], `rgba(255,240,190,${0.6 * p.sun})`, 3); } siddhartha(x, y, now, { r: 11, bright: 1 + 0.5 * p.sun, cool: 1 });
        peacock(84, hill(84) + 12, 0.8, now); peacock(398, hill(398) + 16, 0.7, now + 2);
        if (p.spy > 0.02) { person('guard', 134, hill(134) + 6, { k: 0.56, nod: -0.24, lean: 0.12, h1: [16, -58] }); blossom(150, hill(150) + 9, 0.62, now, ...LODHRA); } });
    },
    /** 国王上山 */
    climb({ now, p, B }) {
      const v = cam(p, now); mountain(v, now); lens(v, 1, () => { const at = (u) => { const x = lerp(-60, 240, u); return [x, hill(x) + 8]; }, go = moving(p, B, 'u', 0.01); glow(270, 78, 60, 0.8); const [x, y] = at(p.u); for (const [who, o] of [['page', 0.42], ['guard', 0.32]]) { const [a, b] = at(p.u * (1 - o)); person(who, a, b, { k: 0.56, lean: 0.24, step: now * 4 + o * 20 }); } person('bimbisara', x, y, { k: 0.7, lean: 0.14, nod: -0.06, step: go ? now * 6 : now * 3 }); });
    },
    /** 山顶：国王走上来，坐下 */
    summit({ now, p, B }) {
      const v = cam(p, now); summit(v, now, 'day', { cloud: p.cloud });
      lens(v, 1, () => { slab(); him(now); const go = moving(p, B, 'kx') && B.p.sit < 0.5, w = p.palms; person('bimbisara', lerp(p.kx, p.kx - 4, p.sit), 234 , { face: B.p.sit && p.kx > 130 ? -1 : 1, sit: p.sit, seat: 27, step: go ? now * 5 : null, h1: p.sit > 0.5 ? [19, -38] : w > 0.05 ? [lerp(8, 20, w), lerp(-40, -62, w)] : undefined, h2: p.sit > 0.5 ? [14, -35] : w > 0.05 ? [lerp(4, 18, w), lerp(-40, -60, w)] : undefined, nod: 0.18 * w }); });
    },
    talk: talk('day'), talkB: talk('day'), eve: talk('dusk'),
    /** 山下的国土，中间划一道 */
    land({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { snow: 1, hills: ['#9ab4bc', '#86ac90'], sun: [330, 22, 17], y: 128 });
      lens(v, 0.8, () => { flat(130, '#a4c386'); for (let r = 0; r < 6; r++) for (let n = -9; n < 12; n++) { const y0 = 136 + r * r * 4 + r * 8, y1 = 136 + (r + 1) * (r + 1) * 4 + (r + 1) * 8 - 2, k0 = 0.42 + r * 0.13, k1 = 0.42 + (r + 1) * 0.13, x = n * 78; poly([[200 + x * k0, y0], [200 + (x + 72) * k0, y0], [200 + (x + 72) * k1, y1], [200 + x * k1, y1]], ['#c9d58c', '#94bb7a', '#e6d792', '#86b074', '#b8cc80'][(n * 3 + r * 2 + 60) % 5]); }
        curve('#6fb6c4', 15, () => { g.moveTo(-600, 236); g.bezierCurveTo(-160, 246, -30, 190, 70, 176); g.bezierCurveTo(170, 160, 120, 142, 60, 132); }); curve('#a9dcdc', 3, () => { g.moveTo(-600, 234); g.bezierCurveTo(-160, 243, -30, 187, 70, 173); });
        for (let n = 0; n < 8; n++) tiny(236 + n * 21, 178 + (n % 2) * 6, 18, 14 + RN[n + 60] * 11, n); mansion(314, 184, 0.42); for (let n = 0; n < 6; n++) tiny(-30 + n * 19, 160, 13, 9 + RN[n] * 4, n + 3); for (const [x, y] of [[20, 222], [400, 214], [430, 226], [150, 226], [-60, 206], [470, 190]]) tree(x, y, 0.36, '#5d9a62', '#4a8252');
        // 他的手划过去的那一道
        const t = p.line, y = lerp(130, 292, t); if (t > 0.02) { limb([[200, 130], [204, y]], 'rgba(255,240,180,.55)', 13); limb([[200, 130], [204, y]], '#fff6d0', 4.4); glow(204, y, 34, 0.9); } });
      lens(v, 1.25, () => { const t = p.line, x = 218, y = lerp(158, 236, t); limb([[430, 420], [x + 62, y + 58]], '#3f86ab', 44); limb([[x + 74, y + 72], [x + 54, y + 50]], '#f4cf7d', 32); limb([[x + 58, y + 54], [x + 40, y + 36]], '#a26a44', 20); for (let n = 0; n < 3; n++) limb([[x + 22 + n * 5, y + 29 + n * 5], [x + 30 + n * 5, y + 34 + n * 4]], '#8a5636', 8); put(x + 34, y + 27, 1, () => oval(0, 0, 17, 12, '#a26a44'), 0.75); limb([[x + 26, y + 20], [x + 12, y + 9], [x, y]], '#a26a44', 7.4); limb([[x + 40, y + 18], [x + 34, y + 6]], '#a26a44', 7); });
    },
    /** 你在前面，我跟着 */
    army({ now, p }) {
      const v = cam(p, now), t = p.go; S.sky('dusk', v, now, { hills: ['#8a5a80', '#7a5470'], sun: [330, 130, 22] });
      lens(v, 1, () => { flat(222, '#b08a5e'); for (let r = 0; r < 4; r++) for (let n = 0; n < 22; n++) S.soldier(346 + n * 17 + t * 26 + (r % 2) * 8, 228 + r * 11 + Math.sin(now * 3 + n + r) * 0.8, 2.4, r % 2 ? '#4a4a72' : '#5a4a6a', '#6d5046'); for (let n = 0; n < 4; n++) S.banner(372 + n * 70 + t * 26, 232, 88, '#6a4a7a', now, -1);
        const a = lerp(-60, 108, t), run = 1; kanthaka(a - 6, 244, 1, now + 1, { go: run, pace: 8, c: '#9a6a44', d: '#7a5236', rein: 1, rider: () => person('bimbisara', -6, 24, { k: 0.86, sit: 1, seat: 24, lean: 0.16, h1: [24, -42], h2: [18, -38] }) });
        kanthaka(a + 122, 246, 1.06, now, { go: run, pace: 8, rider: () => siddhartha(0, -26, now, { r: 13, bright: 1.3, cool: 1 }) });
        for (let n = 0; n < 5; n++) { const u = u1(now * 0.5 + n / 5), x = lerp(a + 140, 420, u), y = 146 - Math.sin(Math.PI * u) * 52 + u * 58, r = Math.atan2(-Math.cos(Math.PI * u) * 160 + 58, 420 - a - 140); if (t > 0.5) put(x, y, 1, () => { limb([[-22, 0], [8, 0]], '#fff0c8', 2); poly([[8, -4], [17, 0], [8, 4]], '#f4cf7d'); limb([[-24, -4], [-19, 0], [-24, 4]], '#c2413c', 2); }, r); }
        for (let n = 0; n < 9; n++) { const u = u1(now * 0.8 + n / 9); oval(a - 40 - u * 60 + (n % 2) * 110, 246 - u * 12, 7 + u * 10, 4 + u * 6, `rgba(232,200,150,${0.5 * (1 - u)})`); } });
    },
    /** 三块石头，三样东西 */
    trio({ now, p }) {
      const v = cam(p, now), d = p.drop; S.sky('pale', v, now, { hills: ['#a9bcb8', '#94ae98'], y: 190 });
      lens(v, 1, () => { flat(218, '#9a8874'); shape('#7d8492', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 232); g.lineTo(20, 226); g.quadraticCurveTo(60, 212, 200, 210); g.quadraticCurveTo(340, 212, 384, 226); g.lineTo(1900, 232); g.lineTo(1900, 900); }); shape('#98a0ac', () => { g.moveTo(40, 224); g.quadraticCurveTo(200, 206, 364, 224); g.quadraticCurveTo(200, 242, 40, 224); });
        const T = [[96, '#e9dcb8', '#c9b78c'], [200, '#e0a84a', '#bd8630'], [304, '#d9646c', '#b34650']];
        T.forEach(([x, c, e], n) => { const f = n ? d : 0, X = x + f * (n === 1 ? 90 : 130), Y = 214 + f * f * 170, a = 1 - cl(f * 1.6); oval(X, Y + 9, 32, 5, `rgba(50,50,60,${0.3 * (1 - f)})`); put(X, Y - 6, 1, () => { oval(0, 0, 29, 19, e); oval(-2, -3, 26, 15.5, c); oval(-10, -9, 8, 4, '#fff6de'); }, f * 3);
          fade(a, () => { if (n === 0) { oil(X - 1, 172, 1.7, now, 1); } else if (n === 1) { for (const [u, w] of [[-20, 0], [20, 0], [0, -20]]) { oval(X + u, 178 + w, 17, 15, '#d8b98a'); limb([[X + u - 6, 164 + w], [X + u + 6, 164 + w]], '#a8693c', 4); } for (let q = 0; q < 6; q++) oval(X - 26 + q * 10, 190, 5, 3, '#f7cf58'); } else { harp(X - 6, 186, 1.25); S.lotus(X + 32, 188, 1.1); S.lotus(X - 38, 188, 0.9, '#f3b84a', '#fbe0a0'); } }); }); });
    },
    /** 一条路上的一辈子 */
    ages({ now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { hills: ['#a9bcb8', '#94ae98'], y: 200, snow: 1 }); lens(v, 0.6, () => { flat(206, '#a9c58c'); for (let n = -5; n < 12; n++) tree(n * 96 + 30, 212, 0.44, '#7fae78', '#6a9a66'); });
      lens(v, 1, () => { flat(222, '#9cbf7c'); poly([[-1500, 236], [1900, 236], [1900, 258], [-1500, 258]], '#ecd2a0');
        blossom(22, 232, 1.05, now); for (let n = 0; n < 9; n++) { const u = u1(now * 0.12 + n / 9); oval(18 + RN[n] * 110 + Math.sin(now + n) * 6, 140 + u * 92, 3, 1.8, '#f7b7c0'); } box(62, 218, 34, 16, '#c98a5a', 3); person('youth', 82, 240, { sit: 1, seat: 24, h1: [30, -44 + Math.sin(now * 5) * 3], h2: [22, -38], nod: 0.06 + Math.sin(now * 2) * 0.04 }); harp(106, 212, 0.9); person('lady3', 142, 240, { face: -1, h1: [18, -70 - Math.sin(now * 2) * 5], h2: [-14, -64 + Math.sin(now * 2) * 5] });
        for (const [x, y] of [[232, 240], [262, 240], [247, 218], [292, 242]]) { oval(x, y - 12, 17, 14, '#d8b98a'); oval(x + 5, y - 10, 11, 11, '#c9a676'); limb([[x - 6, y - 26], [x + 6, y - 26]], '#a8693c', 4); } person('midman', 204, 242, { lean: 0.16, nod: 0.18, h1: [31, -52 + Math.sin(now * 2.4) * 5], h2: [14, -42] });
        tree(384, 236, 1.5, '#6f9a62', '#5a8452'); S.grass(350, 244, 0.8); person('elderman', 350, 240, { face: -1, sit: 1, seat: 10, legs: 'cross', h1: [13, -18], h2: [9, -18], nod: 0.1, breath: Math.sin(now * 0.9) * 0.8 }); });
    },
    /** 骑马冲进荒野；out 走出来了 */
    ride({ now, p }) {
      const v = cam(p, now), o = p.out; S.sky(o > 0.5 ? 'dawn' : 'dusk', v, now, { hills: o > 0.5 ? ['#a68aa0', '#8a8f86'] : ['#7a4a6a', '#5f3c52'], y: 204 }); const sh = now * 190 * (1 - ramp(o, 0, 0.4));
      lens(v, 1, () => { flat(222, o > 0.5 ? '#9cb87a' : '#8a5e4c');
        if (o <= 0.5) { for (let n = 0; n < 16; n++) { const x = u1((n * 97 - now * 190) / 1500) * 1500 - 520, k = 0.8 + RN[n] * 0.8; for (let q = 0; q < 6; q++) limb([[x, 232], [x + (q - 2.5) * 11 * k, 232 - (24 + RN[q + n] * 20) * k]], '#4a2f3a', 3); } } else { for (let n = 0; n < 8; n++) { const x = -420 + n * 60; for (let q = 0; q < 5; q++) limb([[x, 232], [x + (q - 2) * 11, 232 - 26 - RN[q + n] * 18]], '#6a4a4a', 3); } S.river(252, 40, now); tree(330, 238, 1.2, '#6f9a62', '#5a8452'); bush(280, 238, 0.8, '#7fa66a', 1); }
        if (o <= 0.5) { kanthaka(196, 246, 1.05, now, { go: 1, pace: 13, c: '#8a5236', d: '#6a3c28', rider: () => person('youth', -6, 24, { k: 0.86, sit: 1, seat: 24, lean: 0.5, nod: -0.1, h1: [32, -34], h2: [28, -30] }) }); for (let n = 0; n < 9; n++) { const u = u1(now * 1.2 + n / 9); oval(140 - u * 120, 246 - u * 14, 8 + u * 12, 4 + u * 7, `rgba(214,160,120,${0.5 * (1 - u)})`); } }
        else { kanthaka(236, 246, 1.05, now, { nod: 1, c: '#8a5236', d: '#6a3c28', rein: 0 }); person('youth', 156, 246, { lean: 0.26, nod: 0.24, h1: [15, -30], h2: [11, -28], breath: Math.sin(now * 2.6) * 2.2 }); } });
    },
    /** 爱神的花箭 */
    arrows({ now, p }) {
      const v = cam(p, now); S.garden(v, now, { pondAt: null, hall: 0, time: 'dusk' });
      lens(v, 1, () => { box(108, 216, 44, 20, '#c98a5a', 3); person('youth', 130, 240, { sit: 1, seat: 27, lean: -0.1 * p.fly, nod: -0.1, h1: [lerp(18, 34, p.fly), lerp(-36, -74, p.fly)], h2: [lerp(14, 26, p.fly), lerp(-34, -58, p.fly)] });
        for (let n = 0; n < 8; n++) { const u = u1(now * 0.34 + n / 8), x = lerp(500, 160, u), y = lerp(8 + (n % 4) * 34, 168 + (n % 4) * 12, u); put(x, y, 1.15, () => { limb([[24, 0], [-12, 0]], '#7a9a4a', 2.6); poly([[-12, -5], [-23, 0], [-12, 5]], '#f7e0a0'); for (const [a, b] of [[24, 0], [18, -4], [18, 4]]) oval(a, b, 5, 4.4, n % 2 ? '#f2788c' : '#f3a83a'); oval(20, 0, 2.6, 2.6, '#fff0c0'); }, -Math.atan2(lerp(160, 60, (n % 4) / 3), 340)); } });
    },
    /** 祭坛 */
    altar({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.6 });
      lens(v, 1, () => { for (let n = 0; n < 3; n++) box(150 + n * 9, 228 - n * 11, 100 - n * 18, 12, ['#b5674a', '#c67a56', '#d68e64'][n]); blaze(200, 206, 52, 42 + 40 * p.fire, now, 1); for (let n = 0; n < 6; n++) { const u = u1(now * 0.14 + n / 6); oval(200 + Math.sin(now * 0.8 + n) * 12 * u, 130 - u * 120, 9 + u * 16, 8 + u * 12, `rgba(245,226,210,${0.3 * Math.sin(Math.PI * u)})`); }
        person('priest', 116, 238, { lean: 0.14, h1: [42, -52 + Math.sin(now * 1.6) * 3], h2: [36, -46] }); limb([[156, 186], [176, 188]], '#8a5a34', 3.4); oval(178, 188, 6, 3.4, '#f7cf58'); person('brahmin', 288, 238, { face: -1, lean: 0.1, h1: [40, -56 - Math.sin(now * 1.6) * 3], h2: [34, -50] }); person('brahmin', 64, 238, { h1: [18, -58], h2: [16, -56], nod: 0.12 }); person('oldking', 340, 240, { face: -1, h1: [19, -60], h2: [17, -58], nod: 0.16 }); });
    },
    /** 天上：因陀罗的白象；从前的国王和大仙人 */
    heaven({ now, p }) {
      const v = cam(p, now); heights(v, now);
      lens(v, 1, () => { const x = lerp(20, 200, p.up), y = lerp(290, 226, p.up) + Math.sin(now * 1.4) * 1.5; glow(x, y - 90, 130, 0.7, '255,240,190'); put(x, y, 1.35, () => { person('indra', -8, -44, { k: 0.72, sit: 1, seat: 20, h1: [24, -46], h2: [16, -34] }); S.tusker(0, 0, 1, '#fdfaf2'); }); cloudbank(250, 1, now); });
    },
    /** 从前的国王和大仙人，站在同一片云上 */
    seers({ now, p }) {
      const v = cam(p, now); heights(v, now);
      lens(v, 1, () => { const a = p.near; glow(210, 170, 180, 0.6, '255,240,190'); for (const [who, x, f] of [['oldking', 120, 1], ['oldking2', 164, 1], ['asita', 258, -1], ['ascetic2', 302, -1]]) { person(who, x + f * (a - 1) * 30, 246, { face: f, h1: [17, -58], h2: [15, -56], nod: 0.1 }); if (f > 0) { const hx = x + (a - 1) * 30 + 5; glow(hx, 138, 30, 0.5 + 0.2 * Math.sin(now * 2 + x), '255,236,170'); for (let n = 0; n < 3; n++) oval(hx - 6 + n * 6, 139 - (n === 1 ? 7 : 1), 2.4, 2.4, ['#7fe0f0', '#fff6c8', '#ff9a90'][n]); } } cloudbank(258, 0.9, now); });
    },
    /** 凯拉萨山 */
    kailas({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { hills: null, sun: [70, 120, 18] });
      lens(v, 0.5, () => { for (const [x, h] of [[-160, 100], [-20, 90], [420, 104], [560, 86]]) { poly([[x - 130, 250], [x, 250 - h], [x + 130, 250]], '#7f6688'); poly([[x - 32, 250 - h * 0.76], [x, 250 - h], [x + 32, 250 - h * 0.76], [x + 6, 250 - h * 0.68]], '#f7dcd0'); } });
      lens(v, 0.8, () => { poly([[30, 260], [136, 72], [176, 44], [214, 38], [262, 74], [372, 260]], '#8f7aa8'); poly([[214, 38], [262, 74], [372, 260], [232, 260]], '#735f90'); poly([[92, 150], [136, 72], [176, 44], [214, 38], [262, 74], [306, 148], [270, 128], [244, 152], [214, 120], [186, 156], [156, 124], [128, 156]], '#fff4ea'); poly([[214, 38], [262, 74], [306, 148], [270, 128], [244, 152], [220, 126]], '#f3cfc4'); for (const [c, y, w] of [['#c98a9a', 176, 96], ['#e0a878', 198, 112], ['#7fa0b8', 220, 128]]) limb([[202 - w, y + 8], [202 - w * 0.4, y - 4], [202, y + 5], [202 + w * 0.5, y - 5], [202 + w, y + 9]], c, 7); });
      lens(v, 1, () => { cloudbank(254, 0.8, now, '#f7c9b0'); box(-1600, 268, 3600, 900, '#e8a88f'); for (let n = 0; n < 8; n++) { const u = u1(now * 0.22 + n / 8), y = 90 + RN[n] * 120; limb([[-160 + u * 720, y], [-110 + u * 720, y - 3]], `rgba(255,246,236,${0.6 * Math.sin(Math.PI * u)})`, 2.2); } });
    },
  };
};
Object.assign(CAST, {
  youth: P('#a8714a', '#1f1820', '#e9a53f', '#c4842a', '#c2413c', { top: '#d9713f', gown: 0 }),
  midman: P('#a8714a', '#3a2c2c', '#c98a4a', '#a56c34', '#7a2f3a', { top: '#b5663f', gown: 0, beard: '#3a2c2c' }),
  elderman: P('#a8714a', '#eeeae2', '#efe0bf', '#d3bf95', '#c98a4a', { top: null, gown: 0, beard: 1 }),
});

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
