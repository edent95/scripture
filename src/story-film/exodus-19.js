// 《出埃及记》第 19 章，「讲成故事」的写法：一个人在一座山和一大群百姓之间上上下下；第三天早上，整座山都在动。
// 山、营地、山路、山顶在 sinai-stage.js；人物长相在 bible-stage.js。全章山在右边，营地与百姓在左边；上帝只有云、火、光。
import { TAU, cl, lerp, ramp, makeFilm, seeded } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const MID = { cx: 200, cy: 150, z: 1.1 };
const FOOT = { cx: 190, cy: 150, z: 1.05, walk: 0, talk: 0, voice: 0, go: 0, hide: 0 };
const TOP = { cx: 200, cy: 150, z: 1.1, bow: 0, light: 0.7, talk: 0, kneel: 0 };
const FLOCK = { cx: 210, cy: 150, z: 1.1, bare: 0 };
const CAMP = { cx: 200, cy: 150, z: 1, up: 1, arms: 0, moses: 1, look: 0 };
const START = {
  arrive: { cx: 190, cy: 150, z: 1.1, look: 0 }, flock: FLOCK, flockFire: FLOCK, flockBare: { ...FLOCK, bare: 1 },
  camp: { ...CAMP, up: 0 }, campAll: { ...CAMP, moses: 0 },
  up1: { ...MID }, down1: { ...MID }, up2: { ...MID }, down3: { ...MID },
  top: TOP, topAgain: { ...TOP, light: 0.9 }, topCloud: { ...TOP, light: 0.6 }, topFire: { ...TOP, light: 0.8 },
  eagle: { cx: 200, cy: 140, z: 1.05 }, sea: { cx: 60, cy: 200, z: 1.35, open: 0 }, king: { cx: 200, cy: 160, z: 1.15, open: 0 }, bricks: { cx: 200, cy: 165, z: 1.15 },
  ring: { cx: 200, cy: 170, z: 1.15, tell: 0 }, grumble: { cx: 200, cy: 165, z: 1.15 },
  line: { cx: 210, cy: 160, z: 1.05, set: 0, goat: 0 }, horn: { cx: 200, cy: 150, z: 1.15 },
  wash: { cx: 200, cy: 170, z: 1, wind: 0.2, reach: 0, pull: 0, m: 0 }, eve: { cx: 200, cy: 160, z: 1.1 },
  over: { cx: 200, cy: 190, z: 1.3, lit: 0 }, come: { cx: 190, cy: 160, z: 1.1, c: 0.25 },
  quake: { cx: 200, cy: 160, z: 1.05 }, foot: FOOT, footGo: FOOT, footBack: { ...FOOT, go: 1 },
};
export const BEATS = chain(START, [
  ['队伍最前面的人停了下来', 'arrive', 6, { z: 0.92, cx: 160, cy: 156 }],
  ['前面没有路了', 'arrive', 6, { z: 0.74, cx: 320, cy: 108 }],
  ['他认得这座山', 'arrive', 6, { z: 2.1, cx: 236, cy: 168, look: 1 }],
  ['从前他替岳父放羊', 'flock', 8, { z: 0.95, cy: 146 }],
  ['现在他身后的人', 'arrive', 7, { z: 0.78, cx: 40, cy: 158 }],
  ['帐篷一顶一顶支起来', 'camp', 7, { up: 1, z: 0.86, cy: 150 }],
  ['摩西没有坐下', 'camp', 6, { z: 1.9, cx: 128, cy: 208, look: 1 }],
  ['他一个人往山上走', 'up1', 8, { z: 1.15 }],
  ['耶和华从山上叫他', 'top', 7, { z: 0.95, cy: 142 }],
  ['我怎样把你们驮在鹰的翅膀上', 'eagle', 6, { z: 0.8 }],
  ['大鸟张开翅膀', 'eagle', 8, { z: 1.75, cx: 206, cy: 128 }],
  ['他想起海边那一夜', 'sea', 8, { open: 1, z: 1.02, cx: 190, cy: 190 }],
  ['你们如果真的听我的话', 'topAgain', 6, { z: 1.9, cx: 168, cy: 178, bow: 0.3 }],
  ['国王自己收着的宝物', 'king', 7, { open: 1, z: 1.7, cx: 216, cy: 180 }],
  ['在埃及的太阳底下和泥做砖', 'bricks', 7, { z: 0.95, cy: 156 }],
  ['作祭司的国度', 'over', 7, { lit: 1, z: 0.9, cx: 200, cy: 150 }],
  ['摩西把每一句都记住', 'down1', 7, { z: 1.2 }],
  ['他叫来了长老', 'ring', 5, { z: 0.95, cy: 160 }],
  ['摩西把听到的话都摆在他们面前', 'ring', 6, { tell: 1, z: 1.7, cx: 214, cy: 178 }],
  ['火里的木柴响了一下', 'ring', 5, { z: 2.3, cx: 146, cy: 226, tell: 0 }],
  ['话从这一圈人传出去', 'campAll', 6, { z: 1.3, cx: 170, cy: 204 }],
  ['我们都照着做', 'campAll', 5, { arms: 1, z: 1.7, cx: 210, cy: 236 }],
  ['声音撞到山上', 'campAll', 6, { z: 0.74, cx: 230, cy: 126 }],
  ['摩西听过这些人喊渴', 'grumble', 7, { z: 1.25, cx: 190 }],
  ['又上山去了', 'up2', 7, { z: 1.4 }],
  ['我要在厚厚的云里到你这里来', 'come', 8, { c: 1, z: 0.84, cx: 214, cy: 126 }],
  ['永远信他。', 'topCloud', 6, { bow: 1, z: 2.1, cx: 166, cy: 182 }],
  ['预备两天', 'topCloud', 6, { bow: 0.4, kneel: 1, z: 1.3, cx: 214, cy: 160, light: 1 }],
  ['从前看见火的', 'flockFire', 6, { z: 1.4, cx: 236, cy: 178 }],
  ['可是中间要有一条线', 'line', 7, { set: 1, z: 0.86, cx: 220, cy: 144 }],
  ['碰了的，必须处死', 'line', 6, { goat: 1, z: 1.7, cx: 196, cy: 206 }],
  ['等公羊角拖长声吹响的时候', 'horn', 7, { z: 1.6, cx: 216, cy: 156 }],
  ['他自己也被叫住过', 'flockBare', 6, { z: 2.2, cx: 196, cy: 212 }],
  ['整个营地都忙了起来', 'wash', 6, { z: 0.78, cx: 230, cy: 154 }],
  ['水一下子就黄了', 'wash', 6, { z: 2.4, cx: 84, cy: 222 }],
  ['绳子从这顶帐篷拉到那顶帐篷', 'wash', 7, { wind: 1, z: 1.3, cx: 200, cy: 168 }],
  ['男人们搬来石头', 'wash', 7, { reach: 1, pull: 1, wind: 0.4, z: 1.75, cx: 402, cy: 196 }],
  ['摩西一路走，一路说', 'wash', 7, { m: 1, z: 1.15, cx: 240, cy: 170 }],
  ['衣服都干了', 'eve', 6, { z: 2.3, cx: 128, cy: 214 }],
  ['对着它。明天', 'eve', 7, { z: 0.88, cx: 220, cy: 142 }],
  ['天刚亮，雷就响了', 'quake', 6, { z: 0.82, cx: 210, cy: 138 }],
  ['那角声是从山上来的', 'quake', 6, { z: 1.5, cx: 250, cy: 70 }],
  ['水盆里的水一圈一圈地抖', 'quake', 6, { z: 2.3, cx: 116, cy: 216 }],
  ['他走到最前面', 'foot', 7, { walk: 1, z: 1.25, cx: 150, cy: 176 }],
  ['他们在山脚下站住了', 'foot', 6, { z: 1.9, cx: 236, cy: 206 }],
  ['西奈山整座冒烟', 'foot', 7, { z: 0.74, cx: 220, cy: 122 }],
  ['像窑里的烟', 'foot', 6, { z: 1.3, cx: 300, cy: 58 }],
  ['地上的小石子在跳', 'foot', 6, { hide: 1, z: 2.4, cx: 138, cy: 216 }],
  ['角声越来越响', 'foot', 6, { talk: 1, z: 1.8, cx: 214, cy: 194 }],
  ['上帝就出声回答他', 'foot', 7, { voice: 1, z: 0.86, cx: 220, cy: 134 }],
  ['耶和华降到山顶', 'footGo', 5, { z: 1.6, cx: 256, cy: 160 }],
  ['摩西跨过那条石头线', 'footGo', 9, { go: 1, z: 1.3, cx: 290, cy: 176 }],
  ['他到了山顶', 'topFire', 7, { z: 0.95, cy: 142 }],
  ['又要下去', 'topFire', 6, { bow: 0.7, z: 2, cx: 170, cy: 182 }],
  ['百姓不能上西奈山', 'topFire', 6, { bow: 0, talk: 1, z: 1.5, cx: 196, cy: 166 }],
  ['然后你要上来', 'topFire', 6, { talk: 0, light: 1, z: 1.1, cx: 232, cy: 138 }],
  ['摩西又走上那条路', 'down3', 7, { z: 1.25 }],
  ['石头线后面', 'footBack', 7, { go: 0, z: 1.5, cx: 190, cy: 184 }],
  ['所有的人都听着', 'footBack', 7, { voice: 1, z: 0.8, cx: 210, cy: 128 }],
]);

const F = FOLK, MORE = {
  scar: F.man,
  elder2: { ...F.elder, cloth: '#6f7f8f', top: '#6f7f8f', shade: '#54626f', wrap: '#cfd4d2', band: '#54626f' },
  elder3: { ...F.elder, cloth: '#9c6f52', top: '#9c6f52', shade: '#79533c', wrap: '#e6d2ae', band: '#79533c' },
  king: { ...F.elder, hair: '#3a2a22', beard: '#3a2a22', wrap: undefined, crown: 1, cloth: '#6a3f7a', top: '#6a3f7a', shade: '#4f2d5c', sash: '#f0b451', edge: '#f4cf7d' },
};
// 每一次上山、下山：从哪走到哪、什么天色
const WALKS = { up1: { a: 0.02, b: 0.34, o: { tone: 'day', cloud: 0.8, light: 0.4 } }, down1: { a: 0.5, b: 0.16, o: { tone: 'day', cloud: 0.8 } }, up2: { a: 0.24, b: 0.56, o: { tone: 'dusk', cloud: 1, light: 0.5 } }, down3: { a: 0.6, b: 0.16, o: { tone: 'storm', cloud: 1, fire: 1, smoke: 1, flash: 1, shake: 1 } } };

/** 荆棘的枝子：从根上散开，每枝有弯、有小叉、有叶子。只算一次，火再大它也不变 */
const TWIGS = (() => { const r = seeded(83), out = []; for (let n = 0; n < 15; n++) { const t = -Math.PI * (0.1 + (0.8 * (n + 0.5)) / 15) + (r() - 0.5) * 0.12, l = 44 + r() * 26 + 16 * Math.sin(-t), b = (r() - 0.5) * 16, at = (u) => [Math.cos(t) * l * u + b * Math.sin(Math.PI * u), Math.sin(t) * l * u]; const side = []; for (let m = 0; m < 3; m++) { const u = 0.45 + m * 0.2, [x, y] = at(u), q = t + (m % 2 ? 0.8 : -0.8); side.push([[x, y], [x + Math.cos(q) * (13 - m * 2), y + Math.sin(q) * (13 - m * 2)], q]); } out.push({ p: [at(0), at(0.35), at(0.7), at(1)], side, t }); } return out; })();
const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, tent, sheep, blaze, bush, dust, rock, jar } = S, C = Z.SINAI;
  /** 一条火舌 */
  const tongue = (x, y, w, h, now, c) => { if (h < 1) return; const q = Math.sin(now * 5 + x * 0.7) * w * 0.24, t = h * (0.86 + 0.14 * Math.sin(now * 7 + x)); g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w * 0.6, y - t * 0.45, x + q, y - t); g.quadraticCurveTo(x + w * 0.62, y - t * 0.4, x + w / 2, y); g.quadraticCurveTo(x, y + w * 0.22, x - w / 2, y); g.closePath(); g.fillStyle = c; g.fill(); };
  /** 烧着的荆棘，根在 (x, y)。fire 火多大；say 声音在的时候火光更亮。枝叶画在火里面，一直是绿的 */
  const thorn = (x, y, k, now, fire = 1, say = 0) => {
    const pulse = 1 + 0.06 * Math.sin(now * 2.1); glow(x, y - 44 * k, (150 + 60 * say) * k * pulse, (0.5 + 0.3 * say) * fire, '255,184,96'); if (say > 0.02) glow(x, y - 56 * k, 96 * k * pulse, 0.6 * say * fire, '255,246,214');
    put(x, y, k, () => {
      oval(0, 1, 40, 5, 'rgba(60,34,30,.3)');
      if (fire > 0.02) { for (const [u, w, h] of [[-50, 18, 52], [-36, 26, 92], [-18, 32, 128], [4, 36, 154], [25, 32, 122], [42, 25, 88], [54, 17, 48]]) tongue(u, 2, w, h * fire, now, '#e8622c'); for (const [u, w, h] of [[-38, 20, 66], [-20, 27, 100], [2, 32, 124], [22, 27, 98], [38, 19, 62]]) tongue(u, 2, w, h * fire, now + 1, '#f7a03c'); for (const [u, w, h] of [[-22, 20, 62], [0, 26, 88], [20, 20, 64]]) tongue(u, 2, w, h * fire, now + 2, '#ffe09a'); }
      for (const { p, side } of TWIGS) { limb(p, '#4a2c26', 2.8); for (const [a, b] of side) limb([a, b], '#4a2c26', 1.6); }
      for (const { p, side, t } of TWIGS) { for (const [, b, q] of side) oval(b[0], b[1], 3.9, 2.1, '#4f8a4a', q); const e = p[3]; oval(e[0], e[1], 4.4, 2.4, '#6aa85a', t);  }
      if (fire > 0.02) for (const [u, w, h] of [[-36, 11, 40], [-14, 13, 58], [10, 13, 52], [32, 11, 38]]) fade(0.72, () => tongue(u, 3, w, h * fire, now + 3, '#ffd07a'));
      if (fire > 0.4) for (let n = 0; n < 12; n++) { const u = (((RN[n] + now * 0.32) % 1) + 1) % 1; oval((RN[n + 20] - 0.5) * 80 + Math.sin(now * 2 + n) * 4, -80 - u * 96, 1.5, 1.5, `rgba(255,214,130,${0.85 * Math.sin(Math.PI * u)})`); }
    });
  };
  const hills = (t) => [C[t].shade, C[t].face];
  /** 洗衣盆：水黄了多少、抖不抖 */
  const basin = (x, y, k, now, mud = 0, shake = 0) => put(x, y, k, () => { poly([[-28, -14], [28, -14], [22, 2], [-22, 2]], '#8a5f45'); oval(0, -14, 28, 7, '#6d4835'); const c = [lerp(120, 206, mud), lerp(178, 160, mud), lerp(192, 88, mud)].map(Math.round); oval(0, -14, 24, 5.4, `rgb(${c})`); for (let n = 0; n < 3; n++) { const w = 7 + n * 6 + (shake ? Math.sin(now * 22 + n * 2) * 1.6 : Math.sin(now * 2 + n)); limb([[-w, -14 + n * 0.8], [-w * 0.4, -15.6 + n], [w * 0.4, -12.8 + n * 0.6], [w, -14.4]], 'rgba(255,250,230,.55)', 1.2); } });
  /** 晾着的长袍：挂在 (x, y)，风把它吹鼓 */
  const robe = (x, y, now, w, c, d, i) => { const q = Math.sin(now * 2.4 + i * 1.3) * 5 * w, b = 10 * w; g.beginPath(); g.moveTo(x - 13, y); g.lineTo(x + 13, y); g.quadraticCurveTo(x + 18 + b, y + 24, x + 15 + b * 0.7 + q, y + 52); g.lineTo(x - 13 + b * 0.7 + q, y + 54); g.quadraticCurveTo(x - 12 + b, y + 24, x - 13, y); g.fillStyle = c; g.fill(); poly([[x - 13, y], [x - 4, y], [x - 2 + b * 0.7 + q, y + 53], [x - 13 + b * 0.7 + q, y + 54]], d); limb([[x - 12 + b * 0.7 + q, y + 50], [x + 14 + b * 0.7 + q, y + 48]], '#e8cf9a', 1.8); };
  /** 鹰，头朝右，翅膀张开；小鹰趴在背上 */
  const eagle = (x, y, k, now) => { const f = Math.sin(now * 1.3) * 5; put(x, y, k, () => {
    poly([[14, -5], [-6, -46 - f], [-44, -82 - f], [-86, -92 - f], [-70, -70 - f], [-84, -66 - f], [-58, -48 - f], [-66, -40 - f], [-38, -24], [-20, 2]], '#6d4632'); poly([[-24, -3], [-62, -13], [-70, -2], [-60, 0], [-68, 9], [-24, 6]], '#5a3828');
    oval(0, 0, 34, 11, '#8a5a3c'); oval(33, -7, 11, 9, '#d9b27a'); poly([[41, -11], [54, -5], [43, 0]], '#e0a040'); oval(37, -9, 1.7, 1.7, '#2a1c1a');
    oval(-1, -15, 11, 8.6, '#d8c3a0'); oval(9, -24, 6.4, 6, '#ead9b8'); poly([[14, -26], [20, -23], [14, -21]], '#e0a040'); limb([[-8, -16], [0, -12]], '#b89c74', 3);
    poly([[18, 0], [16, 26 + f], [-10, 58 + f], [-54, 82 + f], [-40, 60 + f], [-60, 62 + f], [-38, 42 + f], [-50, 36 + f], [-26, 18], [-18, 2]], '#a26d48'); limb([[12, 6], [-8, 40 + f], [-40, 68 + f]], '#7d5036', 2.4); }, -0.06 + Math.sin(now * 0.6) * 0.03); };
  const walkSet = ({ a, b, o }) => ({ s, now, p, B }) => { const t = Z.trailAt(lerp(a, b, cl(s / (B?.dur ?? 7)))), down = b < a, near = cl((p.z - 0.9) * 1.6), v = { cx: lerp(200, t.x, near * 0.7), cy: lerp(138, t.y - 40 * t.k, near * 0.62), z: p.z * lerp(1.16, 1, cl(s / 3)) }; Z.trail(v, now, o); lens(v, 1, () => { person('mosesold', t.x, t.y + 2, { k: t.k * 0.92, face: down ? -t.face : t.face, step: now * 5, lean: down ? 0.04 : 0.16, h1: [22, -52] }); const f = down ? -t.face : t.face; limb([[t.x + f * 21 * t.k, t.y - 58 * t.k], [t.x + f * 25 * t.k, t.y + 3]], '#8a5a34', 3 * t.k); }); };
  const summitSet = (o) => ({ now, p }) => { const v = cam(p, now); Z.summit(v, now, { ...o, light: p.light }); lens(v, 1, () => person('mosesold', 150, 240, { sit: p.kneel, seat: 17, nod: lerp(-0.14, 0.42, p.bow), lean: 0.05 + p.bow * 0.12, h1: p.talk ? [lerp(8, 30, p.talk), lerp(-42, -66, p.talk)] : [10, lerp(-42, -50, p.bow)], h2: p.talk ? [20, -50] : [6, -44] })); };
  /** 着火的荆棘和一群羊：很多年以前 */
  const flockSet = ({ now, p }) => {
    const v = cam(p, now); sky('dawn', v, now, { hills: hills('dawn') }); lens(v, 0.6, () => Z.mount(now, { tone: 'dawn', x: 260 }));
    lens(v, 1, () => { flat(222, C.dawn.ground); for (let n = 0; n < 18; n++) oval(-200 + RN[n] * 820, 240 + RN[n + 20] * 70, 10, 2.6, C.dawn.edge); rock(20, 236, 1.1); rock(390, 244, 0.8);
      thorn(300, 246, 0.86, now, 1, 0);
      for (const [x, y, f, z] of [[34, 256, 1, 1], [74, 250, 1, 0.7], [104, 264, 1, 1], [-14, 262, 1, 0.3], [-60, 252, 1, 1]]) sheep(x, y, 0.95, now, '#f2ead9', f, z);
      person('mosesold', 200, 250, { nod: p.bare ? 0.34 : -0.02, lean: p.bare ? 0.14 : 0, h1: p.bare ? [18, -58] : [22, -52], h2: p.bare ? [14, -54] : undefined }); if (!p.bare) limb([[222, 198], [222, 252]], '#8a5a34', 3); else for (const x of [168, 180]) { oval(x, 256, 7, 2.6, '#6b4530'); limb([[x - 3, 254], [x + 1, 250], [x + 4, 254]], '#8a6a44', 1.8); } });
  };
  /** 山脚：百姓在左，石头线斜着过来，山在右。go 1 = 摩西走进烟里 */
  const footSet = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('storm', v, now, { hills: hills('storm') }); Z.flashSky(now);
    lens(v, 0.6, () => Z.mount(now, { x: 310, y: 218, k: 1.12, tone: 'storm', cloud: 1, smoke: 1, fire: 1, flash: 1, shake: 1 }));
    lens(v, 1, () => { flat(222, C.storm.ground); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1100, 234 + RN[n + 30] * 90, 11, 2.6, C.storm.edge); glow(330, 226, 170, 0.4, '255,130,70'); if (p.voice > 0.02) S.above(330, 190, p.voice * 0.8, now, '255,226,170');
      Z.crowd(now, { x0: -520, x1: 236, y: 246, rows: 3, n: 56, k: 1.05, tremble: 1 }); const back = B?.set === 'footBack', w = p.walk, on = B?.set === 'foot' && w > 0.02 && w < 0.97, dx = B?.set === 'foot' ? lerp(-70, 0, w) : 0, st = (o) => (on ? now * 5.4 + o : null), T = (i) => Math.sin(now * 19 + i) * 0.018;
      const gone = p.go, gk = lerp(0.94, 0.26, gone), mx = lerp(back ? 196 : 226, 348, gone), my = lerp(266, 226, gone), moses = () => person('mosesold', mx + dx, my, { k: gk, face: back ? -1 : 1, step: (gone > 0.02 && gone < 0.985) ? now * 5.4 : st(0), nod: p.talk ? -0.2 : -0.06, h1: p.talk > 0.1 ? [lerp(8, 28, p.talk), lerp(-42, -84, p.talk)] : back && gone < 0.05 ? [26, -58] : undefined, h2: p.talk > 0.1 ? [lerp(4, 18, p.talk), lerp(-42, -82, p.talk)] : undefined });
      if (gone > 0.3) moses(); Z.boundsTo(262, 226, 340, 330);
      for (const [who, x, y, i] of [['elder', -30, 262, 0], ['man2', 0, 270, 1], ['elder2', 34, 262, 2], ['woman2', 62, 270, 3], ['scar', 94, 264, 4]]) person(who, x + dx, y, { k: 0.93, step: st(i), lean: T(i), nod: -0.05 + T(i + 3), h1: i === 3 ? [9, -54] : undefined });
      person('woman', 136 + dx, 270, { k: 0.93, step: st(5), lean: T(7), nod: lerp(-0.04, 0.12, p.hide), h1: [16, -44], h2: [16, -40] }); person('child', 158 + dx + 6 * p.hide, 272, { k: 0.56, step: st(6), nod: 0.2 * p.hide, lean: 0.1 * p.hide + T(9), h1: p.hide > 0.05 ? [lerp(14, 6, p.hide), lerp(-44, -91, p.hide)] : undefined, h2: p.hide > 0.05 ? [lerp(8, -7, p.hide), lerp(-44, -91, p.hide)] : undefined });
      if (gone <= 0.3) moses(); if (p.hide > 0.02) for (let n = 0; n < 16; n++) oval(96 + n * 7, 280 + (n % 4) * 4 - Math.abs(Math.sin(now * 9 + n * 1.7)) * 8 * p.hide, 2, 1.6, n % 2 ? '#b8a690' : '#8f7c70');
    });
  };
  return {
    /** 队伍到了：摩西站在最前面，山挡在前头 */
    arrive({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [60, 30, 18], hills: ['#c8a68c', '#b88f74'] }); lens(v, 0.6, () => Z.mount(now, { x: 350, y: 216, k: 1.1, tone: 'day', cloud: 0.35 }));
      lens(v, 1, () => { flat(222, C.day.ground); for (let n = 0; n < 24; n++) oval(-300 + RN[n] * 1100, 240 + RN[n + 30] * 80, 12, 2.6, C.day.edge); Z.crowd(now, { x0: -900, x1: 120, y: 248, rows: 4, n: 86, k: 1 }); dust(250, now, 0.2, '244,216,170');
        for (const [who, x, y, f] of [['man', -120, 264, 1], ['woman', -84, 270, 1], ['elder', -20, 262, 1], ['woman2', 62, 268, 1], ['scar', 112, 262, 1]]) person(who, x, y, { face: f, k: 0.94, nod: -0.02 }); person('child', 88, 272, { k: 0.56 }); S.donkey(16, 272, 0.9, now, { load: 1 }); sheep(148, 276, 0.8, now); person('aaron', 172, 264, { k: 0.97 });
        person('mosesold', 232, 266, { nod: -0.24 * p.look, h1: [21, -54] }); limb([[253, 211], [253, 268]], '#8a5a34', 3); });
    },
    flock: flockSet, flockFire: flockSet, flockBare: flockSet,
    /** 山下的营地，傍晚：帐棚支起来，摩西站着看山 */
    camp({ now, p, B }) {
      const all = B?.set === 'campAll', t = 'dusk', v = cam(p, now); sky(t, v, now, { sun: [30, 150, 20], hills: hills(t) }); lens(v, 0.6, () => Z.mount(now, { x: 230, y: 214, tone: t, cloud: 0.7, light: all ? 0.5 + 0.3 * p.arms : 0.4 }));
      lens(v, 1, () => { flat(222, C[t].ground); if (p.up > 0.02) put(0, 250 * (1 - p.up), 1, () => put(0, 0, 1, () => Z.camp(now, { y: 250, rows: 3, lit: 0.8, smoke: 1, people: all ? 0 : 0.7 })));
        if (all) { Z.crowd(now, { x0: -500, x1: 900, y: 300, rows: 5, n: 78, k: 1.35, arms: p.arms > 0.5 ? 1 : 0, gap: 11 }); }
        if (p.moses) { tent(20, 292, 1.05, 0.8); blaze(196, 292, 16, 18, now); person('mosesold', 128, 288, { nod: -0.2 * p.look, h1: [21, -54] }); limb([[149, 233], [149, 290]], '#8a5a34', 3); } });
    },
    get campAll() { return this.camp; },
    up1: walkSet(WALKS.up1), down1: walkSet(WALKS.down1), up2: walkSet(WALKS.up2), down3: walkSet(WALKS.down3),
    top: summitSet({}), topAgain: summitSet({}), topCloud: summitSet({ dark: 0.35 }), topFire: summitSet({ dark: 1, fire: 1, flash: 1, shake: 1 }),
    eagle({ now, p }) {
      const v = cam(p, now); S.wash(['#6fa6cc', '#a9cfd8', '#f2e6c4']); lens(v, 0.2, () => { glow(320, 30, 130, 0.6, '255,240,196'); oval(320, 30, 16, 16, '#fff2c8'); for (let n = 0; n < 6; n++) oval(((n * 190 - now * 9) % 1140 + 1140) % 1140 - 380, 60 + RN[n] * 90, 60, 7, 'rgba(255,252,240,.5)'); });
      lens(v, 0.35, () => { S.ridge(250, 40, '#c79a80', 0.013, 2); S.ridge(276, 26, '#ad7c66', 0.019, 1); }); lens(v, 0.7, () => { poly([[-1500, 900], [-1500, 96], [-60, 104], [16, 118], [30, 150], [22, 200], [44, 260], [40, 900]], '#a86f54'); poly([[16, 118], [30, 150], [22, 200], [44, 260], [40, 900], [-10, 900], [0, 220], [-14, 160]], '#875340'); poly([[-60, 104], [16, 118], [-10, 122], [-70, 114]], '#d8a27a'); for (let n = 0; n < 7; n++) limb([[-40 + n * 9, 100 + n * 2], [-52 + n * 8, 92 + (n % 3) * 4]], '#6b4a34', 2.4); });
      lens(v, 1, () => eagle(214 + Math.sin(now * 0.5) * 8, 128 + Math.sin(now * 0.8) * 5, 1, now));
    },
    /** 海边那一夜：左边战车，右边的水分开 */
    sea({ now, p }) {
      const v = cam(p, now), o = p.open; sky('night', v, now, { hills: ['#262c58', '#1e2349'], y: 196 }); lens(v, 1, () => {
        flat(214, '#4a4a66'); box(250, 196, 2000, 1000, '#1f4668'); for (let n = 0; n < 34; n++) { const x = 260 + RN[n] * 700, y = 204 + RN[n + 40] * 110; limb([[x, y], [x + 18 + Math.sin(now + n) * 4, y]], 'rgba(170,206,226,.4)', 1.6); }
        if (o > 0.02) { const h = 34 * o; poly([[238, 232], [900, 206], [900, 214], [238, 262]], '#a89a86'); g.beginPath(); g.moveTo(246, 234); for (let x = 246; x <= 900; x += 14) g.lineTo(x, 232 - (x - 246) * 0.04 - h * (1 - (x - 246) / 900) + Math.sin(x * 0.09 + now * 3) * 2.4); g.lineTo(900, 206); g.closePath(); g.fillStyle = '#3a7a9c'; g.fill(); for (let n = 0; n < 16; n++) { const x = 262 + n * 30; limb([[x, 230 - (x - 246) * 0.04], [x + 4, 230 - (x - 246) * 0.04 - h * 0.7]], 'rgba(200,230,240,.4)', 2); } poly([[238, 262], [900, 214], [900, 240], [250, 292]], '#2b6284'); for (let x = 244; x < 640; x += 13) oval(x, 262 - (x - 238) * 0.0725 + Math.sin(x + now * 4) * 1.6, 7, 3.4, '#cfe6ea'); glow(420, 210, 150, 0.35 * o, '255,226,160'); }
        Z.crowd(now, { x0: 112, x1: 262, y: 260, rows: 3, n: 16, k: 1.25 }); if (o > 0.3) for (let n = 0; n < 15; n++) { const u = (((n / 15 + now * 0.02) % 1) + 1) % 1, x = 262 + u * 300; Z.tiny(x, 250 - u * 32 + (n % 3) * 3, 1.05 - u * 0.62, n); }
        for (const [x, y, k] of [[-44, 250, 0.62], [36, 262, 0.7], [-130, 262, 0.66], [-210, 248, 0.6]]) { S.steed(x, y, k, now, '#3a3f6a', '#2c3056'); box(x - 52 * k, y - 34 * k, 26 * k, 24 * k, '#6b4a3a', 2); oval(x - 40 * k, y - 8 * k, 11 * k, 11 * k, '#2a2238'); S.soldier(x - 40 * k, y - 26 * k, 1.1, '#8c3a34', '#a26a44'); blaze(x - 62 * k, y - 40 * k, 7, 11, now); }
      });
    },
    /** 国王和他自己的小箱子 */
    king({ now, p }) {
      const v = cam(p, now), o = p.open; S.wash(['#4c3a5c', '#7a5a70']); lens(v, 0.6, () => { box(40, 40, 110, 116, '#bcd6d4', 4); S.ridge; poly([[40, 120], [70, 98], [104, 112], [150, 92], [150, 156], [40, 156]], '#93a86e'); poly([[40, 134], [90, 122], [150, 132], [150, 156], [40, 156]], '#d8b868'); for (const [x, y] of [[62, 128], [116, 124], [132, 128]]) S.house(x, y, 0.2); limb([[95, 40], [95, 156]], '#5a3f52', 4); for (const x of [230, 420, -60]) { box(x, -60, 26, 300, '#8d6a80'); box(x - 5, -10, 36, 9, '#e0b060'); } });
      lens(v, 1, () => { flat(228, '#5c4356'); glow(196, 190, 90, 0.7 * o, '255,220,140'); box(286, 150, 46, 88, '#8a5a3a', 4); box(256, 208, 66, 9, '#a87440', 3); person('king', 292, 240, { face: -1, sit: 1, seat: 32, lean: 0.12, nod: 0.24, h1: [58, -40], h2: [50, -36] });
        box(140, 206, 112, 8, '#a8744a', 2); for (const x of [150, 236]) box(x, 212, 7, 34, '#7d5236'); put(196, 206, 1, () => { poly([[-21, -25], [21, -25], [21 - 2 * o, -25 - 5 - 14 * o], [-21 + 2 * o, -25 - 5 - 14 * o]], '#7a4a2c'); if (o > 0.2) { oval(0, -25, 18, 5 * o, '#ffe6a4'); for (const [a, b, c] of [[-10, -27, '#e8736a'], [-2, -29, '#7fd0c4'], [7, -27, '#fff3c8'], [13, -26, '#f0b451']]) oval(a, b, 3.8, 3.6 * o, c); } box(-22, -25, 44, 25, '#9a6238', 2); limb([[-22, -16], [22, -16]], '#f0c46a', 2.4); box(-4, -19, 8, 9, '#f0c46a', 1); }); });
    },
    bricks({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [306, 40, 24], hills: ['#d9b98c', '#c9a470'] }); lens(v, 0.5, () => { for (const [x, w, h] of [[60, 80, 66], [150, 50, 42]]) { poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#d9b98c'); poly([[x + w * 0.16, 206], [x, 206 - h], [x + w, 206]], '#bd9870'); } });
      lens(v, 1, () => { flat(218, '#d2ab70'); oval(138, 254, 104, 17, '#6d4a34'); oval(138, 252, 94, 13, '#8a6044'); for (const [who, x, y, o] of [['servant', 92, 250, 0], ['scar', 142, 254, 1.7], ['servant', 188, 250, 3]]) person(who, x, y, { step: now * 3.4 + o, lean: 0.24, nod: 0.26, h1: [18, -44], h2: [14, -42] }); for (let r = 0; r < 4; r++) for (let n = 0; n < 7 - r; n++) box(268 + n * 17 + r * 8, 246 - r * 9, 15, 8, n % 2 ? '#a87850' : '#b98a5e', 1); for (let n = 0; n < 12; n++) box(240 + (n % 6) * 26, 262 + Math.floor(n / 6) * 14, 20, 8, '#a37048', 1); person('taskmaster', 408, 250, { face: -1, h1: [22, -60] }); limb([[386, 172], [386, 252]], '#6b4530', 3); });
    },
    /** 长老围着火，摩西把话摆在他们面前 */
    ring({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: hills('night') }); lens(v, 0.6, () => Z.mount(now, { x: 320, tone: 'night', cloud: 0.7, light: 0.4 })); lens(v, 1, () => { flat(222, '#3a3654'); Z.camp(now, { y: 238, rows: 2, lit: 1, people: 0 }); glow(168, 250, 200, 0.6, '255,170,90'); tent(-20, 246, 1.1, 0.8);
        const N = (i) => Math.sin(now * 1.1 + i) * 0.04; for (const [who, x, y, f] of [['elder', 44, 258, 1], ['man', 88, 252, 1], ['elder2', 308, 258, -1], ['elder3', 354, 266, -1]]) person(who, x, y, { sit: 1, seat: 11, legs: 'cross', face: f, nod: 0.08 + N(x), h1: who === 'elder' ? [22, -44] : undefined }); person('mosesold', 238, 256, { face: -1, h1: [lerp(10, 32, p.tell), lerp(-42, -62, p.tell)], h2: [lerp(6, 24, p.tell), lerp(-42, -54, p.tell)], nod: 0.1 }); blaze(168, 264, 34, 40, now); limb([[146, 266], [190, 261]], '#6b4530', 6); limb([[148, 260], [188, 267]], '#7d5238', 6); for (let n = 0; n < 7; n++) { const u = (((RN[n] + now * 0.5) % 1) + 1) % 1; oval(168 + Math.sin(n * 2 + u * 5) * 14, 236 - u * 60, 1.5, 1.5, `rgba(255,206,120,${1 - u})`); }
        person('elder3', 118, 284, { sit: 1, seat: 11, legs: 'cross', face: 1, nod: N(5) }); });
    },
    /** 从高处往下看营地：光落在帐棚上 */
    over({ now, p }) {
      const v = cam(p, now); S.wash([C.day.ground, '#e2c08a']); lens(v, 1, () => { for (let r = 0; r < 7; r++) for (let n = 0; n < 34; n++) oval(-620 + n * 50 + RN[(n * 7 + r) % 300] * 30, -40 + r * 58 + RN[(n + r * 31) % 300] * 30, 13, 2.8, 'rgba(150,108,70,.28)'); for (let r = 0; r < 5; r++) Z.camp(now, { x0: -900 + r * 23, x1: 1300, y: 60 + r * 56, rows: 2, k: 0.86 + r * 0.12, people: 0.9, smoke: r % 2 }); poly([[120, -300], [280, -300], [420, 420], [-20, 420]], `rgba(255,244,206,${0.2 * p.lit})`); poly([[160, -300], [240, -300], [330, 420], [70, 420]], `rgba(255,248,222,${0.24 * p.lit})`); glow(200, 190, 230, 0.55 * p.lit, '255,240,196'); });
    },
    /** 云往山上聚过来，摩西在山脚下仰着头 */
    come({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: hills('dawn') }); lens(v, 0.6, () => { Z.mount(now, { x: 270, tone: 'dawn', cloud: p.c, light: p.c }); const q = 1 - p.c; Z.cloudBank(-60 - 200 * q, 40, 170, 46, now, 0.9, C.dawn.cloud, C.dawn.cloud2, 8); Z.cloudBank(560 + 160 * q, 52, 190, 50, now + 4, 0.9, C.dawn.cloud, C.dawn.cloud2, 8); }); lens(v, 1, () => { flat(222, C.dawn.ground); for (let n = 0; n < 20; n++) oval(-260 + RN[n] * 960, 240 + RN[n + 30] * 80, 12, 2.6, C.dawn.edge); rock(40, 244, 1.2); rock(360, 262, 0.9); person('mosesold', 122, 258, { nod: -0.26, h1: [21, -54] }); limb([[143, 203], [143, 260]], '#8a5a34', 3); });
    },
    grumble({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 34, 22], hills: ['#cfa685', '#bd9070'] }); lens(v, 1, () => { flat(222, '#d4ab74'); for (let n = 0; n < 24; n++) oval(-260 + RN[n] * 960, 240 + RN[n + 30] * 80, 12, 2.6, '#b98d5c'); Z.crowd(now, { x0: -500, x1: 130, y: 244, rows: 3, n: 46, k: 1.05, arms: 1 }); const t = Math.sin(now * 5) * 4; person('man2', 36, 262, { h1: [20, -88 + t], nod: -0.1 }); person('woman2', 76, 268, { h1: [28, -62 - t], lean: 0.12 }); person('man', 126, 264, { h1: [16, -92 - t], lean: 0.12 }); oval(143, 264 - 97 - t, 7, 5.6, '#8f7c6a'); person('elder3', 164, 270, { h1: [30, -58 + t], lean: 0.12 }); jar(196, 274, 0.75); oval(208, 275, 5, 1.6, '#8a5f3c'); person('mosesold', 278, 264, { face: -1, lean: -0.06, h1: [22, -54] }); limb([[256, 209], [256, 266]], '#8a5a34', 3); dust(256, now, 0.16); });
    },
    /** 一条石头线：线这边是人走的地，那边是山 */
    line({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: hills('dusk') }); lens(v, 0.6, () => Z.mount(now, { x: 260, tone: 'dusk', cloud: 0.9, light: 0.5 })); lens(v, 1, () => { flat(222, C.dusk.ground); for (let n = 0; n < 20; n++) oval(-260 + RN[n] * 960, 240 + RN[n + 30] * 80, 12, 2.6, C.dusk.edge); Z.bounds(now, { x0: -420, x1: 820, y: 240, k: 1.2, set: p.set }); if (p.goat > 0.02) { const x = lerp(60, 172, p.goat); sheep(x, 262, 1.25, now, '#8a6a52', 1, p.goat > 0.9 ? 0.55 : 0); sheep(x - 60, 270, 1.2, now, '#f2ead9'); } });
    },
    /** 吹公羊角的人 */
    horn({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 20], hills: hills('dawn') }); lens(v, 0.6, () => Z.mount(now, { x: 330, tone: 'dawn', cloud: 0.8, light: 0.4 })); lens(v, 1, () => { flat(222, C.dawn.ground); rock(168, 262, 2.6); person('elder2', 164, 224, { nod: -0.2, lean: -0.05, h1: [23, -98], h2: [20, -92] });
        put(172, 128, 1, () => { g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(16, 4, 28, -4); g.quadraticCurveTo(42, -14, 40, -30); g.lineTo(54, -31); g.quadraticCurveTo(56, -8, 36, 6); g.quadraticCurveTo(18, 14, -3, 4); g.closePath(); g.fillStyle = '#d8bd8c'; g.fill(); oval(47, -31, 7.4, 3, '#6b4a34'); for (const [a, b, c, d] of [[10, 3, 9, 9], [20, 1, 23, 9], [30, -5, 37, 3], [38, -14, 48, -8]]) limb([[a, b], [c, d]], '#a5885c', 1.8); });
        for (let n = 0; n < 14; n++) { const u = (((n / 14 + now * 0.28) % 1) + 1) % 1; oval(226 + u * 120, 96 - u * 26 + Math.sin(u * 7 + n * 2) * (6 + u * 24), 1.6 + u, 1.6 + u, `rgba(255,240,200,${0.75 * (1 - u)})`); } });
    },
    /** 洗衣服的两天：左边水盆，中间晾衣绳，右边男人们摆石头 */
    wash({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 30, 17], hills: hills('day') }); lens(v, 0.6, () => Z.mount(now, { x: 380, tone: 'day', cloud: 0.8 })); lens(v, 1, () => { flat(222, C.day.ground); for (let n = 0; n < 22; n++) oval(-300 + RN[n] * 1100, 244 + RN[n + 30] * 70, 12, 2.6, C.day.edge); Z.camp(now, { x0: -700, x1: 260, y: 236, rows: 2, k: 1, people: 0.7 }); tent(-20, 246, 1.15); tent(300, 244, 0.95);
        limb([[60, 176], [160, 184], [262, 178]], '#7a5a3a', 2); limb([[60, 176], [58, 250]], '#8a5a34', 3.4); limb([[262, 178], [264, 248]], '#8a5a34', 3.4); [['#a86a7a', '#86505f'], ['#e6d8ba', '#c4b48f'], ['#5a8a94', '#437079'], ['#e0b060', '#bd8d3d'], ['#8a9a8f', '#6a7a70']].forEach(([c, d], i) => robe(86 + i * 36, 180 + Math.sin((i + 1) * 0.6) * 3, now, p.wind, c, d, i));
        const m = Math.sin(now * 3.2) * 4; person('woman2', 40, 272, { sit: 1, seat: 15, lean: 0.5, nod: 0.3, h1: [44, -20 + m], h2: [38, -18 - m] }); basin(88, 272, 1.05, now, 0.9); poly([[72, 254 + m], [96, 252 + m], [102, 262], [74, 262]], '#e6d8ba'); person('scar', 140, 276, { face: -1, sit: 1, seat: 15, lean: 0.46, nod: 0.3, h1: [40, -20 - m], h2: [36, -18 + m] });
        Z.boundsTo(470, 226, 540, 330, { n: 8 }); person('man', 512, 238, { k: 0.7, face: -1, lean: 0.7, nod: 0.2, h1: [30, -14], h2: [26, -12] }); person('man2', 356, 246, { k: 0.76, step: now * 4.6, lean: 0.1, h1: [18, -56], h2: [14, -52] }); oval(372, 203, 10, 8, '#a8947c');
        // 小孩伸脚去够线那边，母亲把他拉回来
        const r = ramp(s, 1.4, 2.8) * p.reach, back = ramp(s, 3.6, 4.4) * p.pull, cx = lerp(444, 474, r) - 32 * back; person('woman', 428 - 6 * back + 0, 274, { k: 0.92, lean: 0.22 * r * (1 - back) + 0.06, h1: [lerp(16, (cx - 430), Math.max(r, 0.3)), -40], h2: [14, -44] }); person('child', cx, 276, { k: 0.56, lean: -0.16 * r + 0.1 * back, h2: [-16, -58] }); if (r > 0.1 && back < 0.5) { limb([[cx + 1, 262], [cx + 16 * r, 268]], '#b57c55', 4); }
        if (p.m > 0.02) { const u = cl(s / 6.6), x = lerp(150, 330, u); person('mosesold', x, 290, { step: now * 5, h1: [28, -62 + Math.sin(now * 3) * 4] }); } });
    },
    /** 前一夜 */
    eve({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 40, 13], hills: hills('night') }); lens(v, 0.6, () => Z.mount(now, { x: 290, k: 1.08, tone: 'night' })); lens(v, 1, () => { flat(222, C.night.ground); Z.camp(now, { y: 240, rows: 2, lit: 0.35, people: 0 }); tent(44, 270, 1.35, 0.85); person('mosesold', 138, 272, { sit: 1, seat: 13, nod: -0.14, h1: [22, -26] }); [['#e6d8ba', '#c4b48f'], ['#a8543a', '#823d2a'], ['#e6e0cf', '#c2baa4']].forEach(([c, d], i) => { box(92, 262 - i * 6, 30, 6, c, 2); box(92, 266 - i * 6, 30, 2, d, 1); }); S.oil(176, 276, 1, now); });
    },
    /** 第三天早上，营地里 */
    quake({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: hills('storm') }); Z.flashSky(now); lens(v, 0.6, () => Z.mount(now, { x: 240, tone: 'storm', cloud: 1, smoke: 0.4, flash: 1, shake: 0.5 })); const q = Math.sin(now * 27) * 0.7; lens(v, 1, () => { flat(222, C.storm.ground); Z.camp(now, { y: 244, rows: 3, people: 0.4 }); Z.crowd(now, { x0: -420, x1: 820, y: 262, rows: 1, n: 60, k: 1.1, tremble: 1 }); tent(20 + q, 280, 1.25, 0.5); tent(370 - q, 278, 1.2, 0.5); basin(118, 284, 1.15, now, 0.5, 1); person('woman', 176, 284, { face: -1, k: 0.95, nod: 0.12, lean: q * 0.03, h1: [18, -44], h2: [14, -40] }); person('child', 158, 286, { k: 0.56, face: -1, lean: -q * 0.04, h1: [8, -50] }); person('scar', 254, 282, { k: 0.95, nod: -0.16, lean: q * 0.03 }); person('elder2', 292, 286, { k: 0.95, face: -1, nod: 0.1, lean: -q * 0.03, h1: [16, -60] }); });
    },
    foot: footSet, footGo: footSet, footBack: footSet,
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
