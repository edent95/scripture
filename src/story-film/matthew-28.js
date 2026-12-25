// 《马太福音》第 28 章，「讲成故事」的写法：从年轻看守的眼睛看墓前的早晨；两个马利亚在路上遇见光；又是银子；加利利的山。
// 耶稣、使者只画光。布景在 gospel-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, HILL, TOMB, gospelStage } from './gospel-stage.js';
import { ACTS_FOLK } from './acts-stage.js';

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

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  tomb: { ...C0, cx: 170, cy: 170, z: 1.6, dawn: 0, wx: -260, up: 0, quake: 0, ray: 0, open: 0, ang: 0, fall: 0, look: 0, run: 0 }, ground: { ...C0, u: 0 }, vault: { ...C0, u: 0 }, run: { ...C0, u: 0 }, meet: { ...C0, u: 0, bow: 0, go: 0 },
  gate: { ...C0, u: 0 }, room: { ...C0, u: 0, give: 0 }, hand: { ...C0, u: 0 }, wall: { ...C0, u: 0 }, north: { ...C0, u: 0 }, climb: { ...C0, u: 0 }, mount: { ...C0, lit: 0, bow: 0, near: 0, up: 0, go: 0 }, roads: { ...C0, u: 0 },
}, [
  ['一周的第一天，天快亮了', 'tomb', 7, { up: 1, cx: 176, cy: 168, z: 1.5 }],
  ['再过一会儿，就该换班了', 'tomb', 6, { dawn: 0.4, cx: 200, cy: 146, z: 1 }],
  ['园子那头有脚步声', 'tomb', 5, { look: 1, cx: 128, cy: 172, z: 2 }],
  ['是两个女人。抹大拉', 'tomb', 7, { wx: -20, cx: 40, cy: 164, z: 1.5 }],
  ['他正要开口拦她们', 'tomb', 5, { quake: 0.5, look: 1, cx: 116, cy: 176, z: 1.6 }],
  ['先是火堆塌了', 'tomb', 7, { quake: 1, ray: 1, cx: 220, cy: 132, z: 1.05 }],
  ['那是主的一位天使', 'tomb', 8, { quake: 0.4, open: 1, ang: 1, cx: 262, cy: 158, z: 1.2 }],
  ['封泥碎了，绳子断成两截', 'tomb', 6, { quake: 0, cx: 246, cy: 214, z: 2.3 }],
  ['「他的样子像闪电', 'tomb', 7, { cx: 318, cy: 104, z: 1.6 }],
  ['看守想跑，腿不听他的', 'tomb', 8, { fall: 1, cx: 74, cy: 180, z: 1.5 }],
  ['他趴在草里，动不了', 'ground', 7, { u: 1, cx: 200, cy: 172, z: 1.2 }],
  ['「你们不要怕，我知道', 'tomb', 7, { wx: 214, look: 0, cx: 246, cy: 150, z: 1.3 }],
  ['「他不在这里，因为', 'tomb', 7, { cx: 262, cy: 178, z: 2 }],
  ['正像他说过的。三天', 'ground', 6, { u: 1, cx: 150, cy: 196, z: 2 }],
  ['「你们来看安放他的地方', 'tomb', 6, { wx: 222, cx: 244, cy: 176, z: 1.8 }],
  ['抹大拉的马利亚走到墓门口', 'vault', 8, { u: 1, cx: 196, cy: 158, z: 1.25 }],
  ['「快去告诉他的门徒」', 'tomb', 7, { cx: 270, cy: 140, z: 1.2 }],
  ['她们拔腿就跑', 'tomb', 7, { run: 1, cx: 130, cy: 178, z: 1.5 }],
  ['太阳还没有出来，路是灰的', 'run', 6, { u: 1, cx: 200, cy: 156, z: 1.3 }],
  ['前面有人。', 'meet', 4, { cx: 170, cy: 156, z: 1.4 }],
  ['「你们好！」', 'meet', 5, { u: 1, cx: 250, cy: 154, z: 1.5 }],
  ['抹大拉的马利亚认得', 'meet', 5, { cx: 150, cy: 134, z: 2.4 }],
  ['前天正午，天是在她眼前', 'meet', 6, { u: 1, cx: 200, cy: 146, z: 1 }],
  ['她们扑上前去', 'meet', 7, { bow: 1, cx: 238, cy: 186, z: 1.7 }],
  ['「不要怕。你们去告诉我的弟兄', 'meet', 8, { cx: 220, cy: 160, z: 1.25 }],
  ['女人们还在路上，几个卫兵', 'gate', 7, { u: 1, cx: 200, cy: 158, z: 1.3 }],
  ['地震，光，滚开的石头', 'room', 7, { u: 1, cx: 170, cy: 156, z: 1.4 }],
  ['祭司长找来长老，关起门', 'room', 7, { u: 1, give: 0.4, cx: 256, cy: 156, z: 1.5 }],
  ['「你们要这样说，」', 'room', 6, { give: 0.7, cx: 206, cy: 146, z: 1.9 }],
  ['睡着了？既然睡着了', 'room', 5, { give: 0.7, cx: 112, cy: 128, z: 2.5 }],
  ['放哨的人睡着，是要受重罚', 'room', 7, { give: 0.7, cx: 230, cy: 150, z: 1.3 }],
  ['银子一把一把数到他手里', 'hand', 8, { u: 1, cx: 200, cy: 156, z: 1.05 }],
  ['「士兵收了银子，就照所教', 'wall', 8, { u: 1, cx: 190, cy: 160, z: 1.3 }],
  ['往北走，要走好几天', 'north', 8, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['彼得走在里面', 'north', 6, { cx: 214, cy: 160, z: 2 }],
  ['他们爬上了耶稣指定', 'climb', 8, { u: 1, cx: 190, cy: 150, z: 1.05 }],
  ['他在那里。', 'mount', 6, { lit: 1, cx: 270, cy: 130, z: 1.3 }],
  ['他们向他下拜，「但也有人', 'mount', 8, { bow: 1, cx: 140, cy: 176, z: 1.45 }],
  ['耶稣走上前来，对他们所有', 'mount', 7, { near: 1, cx: 214, cy: 150, z: 1.2 }],
  ['「所以你们要去，使所有', 'mount', 8, { up: 1, bow: 0, cx: 190, cy: 154, z: 1.4 }],
  ['所有的民族。十一个人往山下看', 'roads', 8, { u: 1, cx: 200, cy: 150, z: 1 }],
  ['没有他在前头带路', 'roads', 5, { u: 1, cx: 170, cy: 186, z: 1.5 }],
  ['「看，我天天和你们在一起', 'mount', 8, { near: 1.15, cx: 214, cy: 142, z: 1.35 }],
  ['太阳升起来了。', 'mount', 9, { go: 1, cx: 170, cy: 142, z: 0.9 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  watch: robe(ACTS_FOLK.tguard, '#4f7a94', '#3a5d73', { beard: undefined, hair: '#4a2f22', turban: '#e8c06a', sash: '#e8c06a' }),
  othermary: { ...FOLK.woman, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0', wrap: '#c9dfd2', band: '#46705e', skin: '#a26a44' }, councillor: ACTS_FOLK.councillor, councillor2: ACTS_FOLK.councillor2, councillor3: robe(ACTS_FOLK.councillor2, '#7d6a4a', '#5f5038', { sash: '#d8c79a' }), wag1: robe(FOLK.man, '#8f6a4a', '#6f5036'), wag2: robe(FOLK.man2, '#5a7f8a', '#43626b'),
};
const ELEVEN = ['peter', 'andrew', 'james', 'john', 'philipg', 'bartholomew', 'levi', 'thomas', 'jamesalph', 'thaddaeus', 'simonz'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat } = S, { tone, mix } = X, { little } = A;
  const wrap1 = (x) => ((x % 1) + 1) % 1, br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55;
  const shaft = (x, y, r = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -124]], '#8a5a34', 2.8); poly([[-4, -122], [0, -138], [4, -122]], '#d7dee4'); }, r);
  const silver = (x, y, k = 1, t = 0) => { oval(x, y + 1.2 * k, 5 * k, 2.4 * k, 'rgba(50,34,40,.4)'); oval(x, y, 4.6 * k, lerp(2.3, 4.6, t) * k, '#8f9aa6'); oval(x - 0.4 * k, y - 0.6 * k, 4.2 * k, lerp(1.9, 4.2, t) * k, '#e8edf0'); };
  const purse = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 11, 10, '#8a5a34'); poly([[-5, -17], [5, -17], [9, -25], [-9, -25]], '#a5763f'); limb([[-6, -17], [6, -17]], '#f0d9a0', 2.4); });
  const D = TOMB.door;
  /** 倒在草里的人：脸朝下，头朝右 */
  const down = (who, x, y, f = 1) => X.lying(who, x, y - 6, { flip: f });
  const women = (x, now, o = {}) => { person('othermary', x - 42, 256, { breath: br(now, 1), ...o, ...(o.b || {}) }); person('magdalene', x, 252, { breath: br(now), ...o }); };

  return named(START, {
    /** 墓前。两个钟点叠着画：夜色退掉，露出清早 */
    tomb({ s, now, p, B }) {
      const sh = p.quake * (B.at.startsWith('那是主') ? 1 - ramp(s, 3, 5) : 1), v = cam({ ...p, cx: p.cx + Math.sin(now * 34) * 2.6 * sh, cy: p.cy + Math.cos(now * 41) * 2 * sh }, now), T = p.dawn > 0.2 || p.ang > 0.1 ? 'dawn' : 'night';
      const day = { open: p.open, glow: 0.75 * p.ang }; if (p.dawn < 0.4) X.tomb(v, now, { ...day, time: 'night' }); if (p.dawn > 0.01) fade(cl(p.dawn / 0.4), () => X.tomb(v, now, { ...day, time: 'dawn' })); X.dim(0.26 * (1 - p.ang) * cl(p.dawn / 0.4), '24,20,52');
      lens(v, 1, () => {
        const o = p.open, cw = tone('#c9a26a', T), seal = (x, y) => { oval(x, y, 9, 8, tone('#a8483a', T)); oval(x, y, 5.6, 5, tone('#c9604e', T)); }; if (o < 0.05) { limb([[D - 58, 178], [D + 58, 186]], cw, 3.4); seal(D - 58, 178); seal(D + 58, 185); } else { const u = cl(o * 1.6); limb([[D - 58, 178], [D - 56, lerp(180, 206, u)], [D - 62, lerp(182, 232, u)]], cw, 3.4); limb([[D - 34, 252], [D - 10, 256], [D + 8, 250], [D + 30, 255]], cw, 3.2); for (let n = 0; n < 7; n++) poly([[D - 62 + n * 17, lerp(180, 248 + (n % 3) * 6, u)], [D - 55 + n * 17, lerp(178, 244 + (n % 3) * 6, u)], [D - 51 + n * 17, lerp(182, 250 + (n % 3) * 6, u)]], n % 2 ? '#a8483a' : '#c9604e'); }
        const gone = p.fall; if (p.quake > 0.7 || p.ang > 0.05 || gone > 0) { for (const [a, r] of [[0, 0.2], [14, -0.2], [-12, 0.1]]) put(200 + a, 274, 1, () => limb([[-9, 0], [9, 0]], '#4a3024', 4.4), r); } else { for (const [a, b] of [[-11, 7], [11, -7]]) limb([[200 + a, 273], [200 + b, 266]], '#4a3024', 4.4); glow(200, 268, 40, 0.6, '255,130,60'); for (const u of [-6, 0, 6]) oval(200 + u, 269 - Math.abs(u) * 0.2, 3.4, 2.4, '#ef7a3a'); }
        const y = p.ray, ry = y > 0.02 && p.ang < 0.98 ? y * (1 - p.ang) : 0; if (ry > 0.02) { const tip = B.at.startsWith('先是') ? lerp(-260, 236, ramp(s, 1.6, 3.4)) : 236; poly([[D - 16, -400], [D + 16, -400], [D + 46, tip], [D - 46, tip]], `rgba(236,242,255,${0.34 * ry})`); poly([[D - 7, -400], [D + 7, -400], [D + 20, tip], [D - 20, tip]], `rgba(255,255,255,${0.6 * ry})`); if (tip > 180) glow(D, 226, 130, 0.8 * ry, '236,242,255'); }
        if (p.ang > 0.02) { const ax = lerp(D, D + 92, o); X.angel(ax, 146, now, { a: p.ang, h: 82, bright: 1.15 }); }
        const w = p.wx, r = p.run; if (w > -250) { const mv = going(p, B, 'wx', now, 5); if (r > 0.02) { const x = lerp(222, -150, r); women(x, now, { face: -1, step: r < 0.98 ? now * 9 : null, lean: 0.18, h1: [22, -62] }); } else if (p.quake > 0.3 && !mv) women(w, now, { lean: -0.14, h1: [12, -84], h2: [18, -78] }); else { const bend = B.at.startsWith('「你们来看'); women(w, now, { step: mv, nod: bend ? 0.2 : p.ang > 0.5 ? -0.12 : 0.1, h1: [14, -54], h2: [10, -48] }); } }
        const f = gone, sk = f < 0.02 && p.ang > 0.5 ? Math.sin(now * 30) * 1.2 : 0; if (f < 0.55) { const t = f * 0.9; person('watch', 132 + sk, 256, { sit: 1 - cl(p.up * 1.4) , seat: 14, legs: 'front', face: p.look > 0.5 ? -1 : 1, breath: br(now), lean: sh > 0.2 ? Math.sin(now * 9) * 0.12 : p.look > 0.5 ? 0.06 : 0.03 + t, h1: p.quake > 0.7 ? [24, -84] : p.up < 0.8 ? [20, -44] : [15, -60], h2: p.quake > 0.7 ? [18, -76] : p.up < 0.8 ? [16, -42] : undefined }); person('tguard', 72 - sk, 254, { lean: sh > 0.2 ? Math.sin(now * 8 + 2) * 0.12 : 0.03 + t, h1: p.quake > 0.7 ? [22, -86] : [15, -58], breath: br(now, 2) }); person('gsoldier', lerp(352, 424, o) + sk, 262, { face: -1, sit: p.quake > 0.3 ? 0 : 1, seat: 14, nod: p.quake > 0.3 ? 0 : 0.3, h1: p.quake > 0.7 ? [20, -84] : undefined, breath: br(now, 3) }); } else { down('watch', 102, 270); down('tguard', 0, 262); down('gsoldier', 424, 272); }
        const q = p.quake > 0.7 || p.ang > 0.05 || f > 0; if (q) { const u = p.quake > 0.7 && p.ang < 0.05 ? ramp(p.quake, 0.7, 1) : 1; shaft(118, 282, 1.52 * u); shaft(-60, 276, 1.5 * u); } else { shaft(p.look > 0.5 ? 117 : 147, 258); shaft(87, 254); }
      });
    },
    /** 趴在草里看见的：近处是草和他的头，远处两个女人的裙边、一片光 */
    ground({ now, p }) { const v = cam(p, now); X.tomb(v, now, { time: 'dawn', open: 1, glow: 0.7 }); lens(v, 1, () => { X.angel(D + 92, 146, now, { h: 82, bright: 1.1 }); women(214, now, { nod: -0.1, h1: [14, -56] }); down('watch', 116, 276); }); lens(v, 1.25, () => { for (let n = 0; n < 46; n++) { const x = -160 + n * 16, w = Math.sin(now * 1.1 + n) * 3; limb([[x, 320], [x + w * 0.5, 296], [x + w + (RN[n] - 0.5) * 12, 270 - RN[n + 50] * 16]], n % 2 ? '#6f7d42' : '#8f9a55', 3); } }); },
    vault({ s, now, p }) { const v = cam(p, now); X.vault(v, now, { glow: 1, linen: 1 }); lens(v, 1, () => { person('magdalene', lerp(-6, 62, p.u), 256, { lean: 0.34, nod: 0.12, step: p.u < 0.97 ? now * 4 : null, h1: [30, -54], h2: [10, -46], breath: br(now) }); }); },
    run({ s, now, p }) { const x = s * 34, v = cam({ ...p, cx: p.cx + x }, now); X.road(v, now, { time: 'dawn', city: 0 }); X.dim(0.16, '40,36,70'); lens(v, 1, () => { for (const [w, d, y, n] of [['othermary', 140, 258, 0], ['magdalene', 208, 254, 1.4]]) person(w, d + x, y - Math.abs(Math.sin(now * 5 + n)) * 3, { step: now * 10 + n, lean: 0.22, h1: [26, -62 + Math.sin(now * 10 + n) * 8], h2: [-10, -56] }); S.dust(262, now, 0.12, '220,210,220'); }); },
    /** 光站在路当中 */
    meet({ s, now, p, B }) { const v = cam(p, now), u = p.u, b = p.bow; X.road(v, now, { time: 'dawn', city: 0 }); X.dim(0.18 * (1 - u), '40,36,70'); lens(v, 1, () => { if (u > 0.02) glow(276, 190, 200 * u, 0.4 * u, '255,226,160'); X.jesus(276, 254, now, { h: 98, bright: lerp(0.35, 1.15, u), a: lerp(0.45, 1, u) }); if (b < 0.6) { const x = lerp(lerp(60, 150, ramp(s, 0, 2)), 206, b), xx = u < 0.02 ? x : lerp(150, 206, b), st = (u < 0.02 && s < 2) || b > 0.02 ? now * 8 : null; person('othermary', xx - 46, 258, { step: st, breath: br(now, 1), h1: [16, -70] }); person('magdalene', xx, 254, { step: st, breath: br(now), h1: [12, -62], h2: [10, -56], nod: -0.04 }); } else { X.kneel('magdalene', 226, 258, { face: 1, h1: [36, -8], h2: [32, -6], lean: 0.6, nod: 0.3, breath: br(now) }); X.kneel('othermary', 172, 264, { face: 1, h1: [34, -8], lean: 0.6, nod: 0.3, breath: br(now, 1) }); } }); },
    gate({ s, now, p }) { const v = cam(p, now), x = 96 + s * 13, st = now * 5; A.street(v, now, { time: 'day' }); lens(v, 1, () => { person('tguard', x - 52, 250, { step: st + 1, lean: 0.1 }); person('gsoldier', x + 58, 252, { step: st + 2, lean: 0.08 }); person('watch', x, 254, { step: st, lean: 0.12, nod: 0.12, h1: [10, -48] }); for (const [a, b, r] of [[-8, -101, 0.5], [2, -106, -0.4], [9, -99, 0.9]]) put(x + 4 + a, 254 + b, 1, () => limb([[0, 0], [0, -9]], '#8f9a4c', 2), r); }); },
    /** 祭司长的屋子（第 26 章数三十块银子的那一间） */
    room({ s, now, p, B }) { const v = cam(p, now), t = Math.sin(now * 2.6), e = p.give; A.council(v, now, { time: 'day' }); lens(v, 1, () => { const tell = e < 0.1; person('gsoldier', 36, 256, { breath: br(now, 3), nod: 0.12 }); person('tguard', 74, 252, { breath: br(now, 2), nod: 0.1 }); person('watch', 118, 256, { breath: br(now), h1: tell ? [30, -76 + t * 6] : [14, -46], h2: tell ? [22, -60 - t * 5] : undefined, nod: B.at.startsWith('睡着了') ? -0.1 : 0.04 }); person('highpriest', lerp(240, 214, cl(e * 1.4)), 254, { k: 1.03, face: -1, breath: br(now, 1), h1: e > 0.5 ? [32, -58 + t] : [12, -50] }); person('elder', 282, 252, { face: -1, breath: br(now, 2), h1: e > 0.2 ? [26, -50] : undefined }); person('scribe', 324, 256, { face: -1, breath: br(now, 4), h1: [12, -50] }); if (e > 0.2) { purse(lerp(240, 214, cl(e * 1.4)) - 34, e > 0.5 ? 208 : 216, 1.05); purse(254, 214, 1.05); } }); },
    /** 特写：两只手，一堆银子 */
    hand({ s, now, p }) { const v = cam(p, now); S.wash(['#4a3a4c', '#6f5450']); lens(v, 1, () => { flat(238, '#5a4240'); const cup = (y) => { poly([[-120, 252 + y], [96, 214 + y], [120, 222 + y], [150, 240 + y], [226, 240 + y], [262, 212 + y], [274, 218 + y], [254, 262 + y], [210, 280 + y], [140, 276 + y], [-120, 322 + y]], '#a86f48'); poly([[-120, 246 + y], [40, 218 + y], [56, 288 + y], [-120, 326 + y]], '#4f7a94'); limb([[40, 218 + y], [56, 288 + y]], '#e8c06a', 7); }; const N = Math.min(26, Math.floor(s * 4.6)); for (let n = 0; n < N; n++) { const row = n < 11 ? 0 : n < 19 ? 1 : n < 24 ? 2 : 3, i = n - [0, 11, 19, 24][row], w = [11, 8, 5, 2][row]; silver(192 + (i - (w - 1) / 2) * 10.4, 238 - row * 6 - (i % 2) * 1.5, 1.9); } cup(0); limb([[420, 60], [330, 92], [262, 122]], '#3f5f9f', 46); limb([[300, 106], [246, 130]], '#b57c55', 24); for (const u of [0, 8, 16]) limb([[240 + u, 128 + u * 0.4], [222 + u, 146 + u * 0.5]], '#b57c55', 8); if (s < 6) for (let n = 0; n < 4; n++) { const q = wrap1(now * 1.15 + n / 4); silver(222 - q * 22 + n * 3, 150 + q * q * 74, 1.9, Math.abs(Math.sin(now * 11 + n))); } }); },
    /** 说法传开了：城墙边，一个讲给一个听 */
    wall({ s, now, p }) { const v = cam(p, now), t = Math.sin(now * 3); A.street(v, now, { time: 'dusk' }); lens(v, 1, () => { person('watch', 110, 254, { h1: [30, -70 + t * 5], breath: br(now) }); purse(98, 226, 0.7); person('wag1', 168, 256, { face: -1, breath: br(now, 1), nod: 0.1, h1: [12, -76] }); person('wag2', 226, 252, { face: 1, h1: s > 2 ? [30, -72 - t * 5] : undefined, breath: br(now, 2) }); person('woman2', 284, 256, { face: s > 4 ? 1 : -1, h1: s > 4 ? [28, -70 + t * 5] : [12, -74], breath: br(now, 3) }); person('man', 338, 254, { face: -1, breath: br(now, 4), nod: 0.1 }); }); },
    north({ s, now, p }) { const x = s * 9, v = cam({ ...p, cx: p.cx + x }, now); X.road(v, now, { time: 'day', city: 0 }); lens(v, 1, () => { ELEVEN.forEach((w, n) => { const i = [5, 0, 1, 2, 3, 4, 6, 7, 8, 9, 10][n]; person(w, 384 - i * 36 + x - (i > 5 ? 0 : 0), 250 + (i % 2) * 9, { step: now * 4.6 + i, nod: w === 'peter' ? 0.26 : 0.04, h1: w === 'peter' ? [9, -46] : undefined }); }); }); },
    /** 爬上山，湖在底下 */
    climb({ s, now, p }) { const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0, lake: 1 }); lens(v, 1, () => { ELEVEN.map((w, i) => [w, 300 - i * 33 + s * 7, i]).reverse().forEach(([w, x, i]) => person(w, x, HILL.y(x) + 4 + (i % 2) * 7, { step: now * 4 + i, lean: 0.12, face: w === 'andrew' && s > 3 ? -1 : 1 })); }); },
    mount({ s, now, p, B }) {
      const v = cam(p, now); X.hillside(v, now, { time: 'dawn', crowd: 0, lake: 1 }); const jx = lerp(322, 252, p.near), go = p.go; lens(v, 1, () => {
        const l = p.lit; glow(jx, HILL.y(jx) - 50, 190 + 90 * go, 0.42 * l, '255,226,160'); X.jesus(jx, HILL.y(jx) + 5, now, { h: 100, a: l, bright: 1.12 }); const up = p.up, d = p.bow;
        ELEVEN.map((w, i) => [w, 198 - i * 25, i]).reverse().forEach(([w, x0, i]) => { const doubt = i === 7 || i === 4, x = x0 - go * (90 + i * 6), y = HILL.y(x) + 4 + (i % 2) * 14; if (d > 0.5 && !doubt) X.kneel(w, x, y, { face: 1, lean: 0.5, nod: 0.3, h1: [30, -8], breath: br(now, i) }); else person(w, x, y, { face: go > 0.02 ? -1 : 1, step: go > 0.02 ? now * 4 + i : null, breath: br(now, i), nod: doubt && d > 0.5 ? 0.14 : -0.08 * up, h1: doubt && d > 0.5 ? [12, -78] : [12, -48] }); });
      });
    },
    /** 从山上看下去：一条一条的路，越走越远 */
    roads({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 84, 16], hills: null }); lens(v, 0.6, () => { for (const [y, c, q] of [[112, '#c9a0a0', 1], [126, '#b98f8a', 2], [142, '#b59a78', 3]]) { const P = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 30) P.push([x, y + Math.sin(x * 0.012 * q + q * 2) * 7]); P.push([1900, 900]); poly(P, c); } });
      lens(v, 0.8, () => { flat(154, '#b7a86c'); oval(330, 176, 92, 13, '#8fb4bc'); oval(330, 175, 84, 10, '#a9c9cc'); const u = ramp(s, 0.3, 5); for (const P of [[[170, 270], [120, 226], [140, 192], [60, 168], [10, 156]], [[176, 270], [180, 222], [214, 190], [196, 168], [214, 155]], [[186, 270], [250, 232], [262, 204], [380, 196], [440, 166], [520, 157]], [[164, 270], [60, 240], [-10, 206], [-90, 186], [-160, 160]]]) for (let n = 1; n < P.length; n++) if (u * P.length > n - 0.5) { const f = cl(u * P.length - n + 0.5), a = P[n - 1], b = P[n]; limb([a, [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]], '#efdcae', lerp(9, 1.6, n / P.length)); } for (const [x, y] of [[20, 160], [212, 158], [436, 166], [-86, 184], [262, 200], [64, 170]]) for (let n = 0; n < 4; n++) box(x + n * 7 - 12, y - 6 - (n % 2) * 3, 6, 6 + (n % 2) * 3, n % 2 ? '#e6d6b2' : '#cdb58c'); });
      lens(v, 1, () => { const P = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 30) P.push([x, 236 + Math.sin(x * 0.01) * 5]); P.push([1900, 1300]); poly(P, '#8f9450'); ELEVEN.forEach((w, i) => { const x = 22 + i * 35; person(w, x, 322 + (i % 2) * 8, { face: i < 5 ? 1 : -1, k: 0.92, breath: br(now, i), nod: 0.06, h1: i === 0 || i === 6 ? [34, -74] : [10, -46] }); }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
