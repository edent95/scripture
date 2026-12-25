// 《路加福音》第 5 章，「讲成故事」的写法：西门一夜没打到鱼，为一句话又下了一次网；从此跟在后面，看见没有人碰的人被碰了、屋顶上掉下来一个人、收税的桌子空了。
// 耶稣只画光。人物与布景在 bible-stage.js、gospel-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HOUSE, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';

const MORE = { groom: { ...FOLK.john, top: '#f3ead6', cloth: '#f3ead6', shade: '#d3c5a4', sash: '#c2413c', edge: '#f0b451', turban: '#c2413c' }, oldtax: { ...FOLK.levi, hair: '#d9d2c4', beard: '#d9d2c4', top: '#8f5a4a', cloth: '#8f5a4a', shade: '#6d4236', sash: '#e0c07a' } };
const SHORE = { cx: 200, cy: 150, z: 1, wash: 1, crowd: 0, jx: 60 };
const DEEP = { cx: 200, cy: 150, z: 1, look: 0, net: 0, pull: 0, full: 0, kneel: 0, call: 0, mate: 0 };
const LEP = { cx: 200, cy: 150, z: 1, lx: 60, jx: 330, bow: 0, touch: 0, well: 0, back: 0 };
const ROOF = { cx: 200, cy: 150, z: 1, hole: 0, drop: 0, up: 0, dirt: 0, out: 0, gap: 0, mad: 0, climb: 0, wait: 0 };
const TAX = { cx: 220, cy: 160, z: 1, jx: -60, stop: 0, lx: 292, gone: 0, coin: 0 };
const FEAST = { cx: 200, cy: 160, z: 1, door: 0, say: 0, cup: 0, dim: 0 };
const START = {
  shore: SHORE, wash: { ...SHORE, z: 1.6, cx: 130, cy: 190 }, press: { ...SHORE, wash: 0.6, crowd: 0.3, jx: 214 },
  near: { cx: 200, cy: 150, z: 1.1, doze: 0, off: 0 },
  deep: DEEP, haul: { ...DEEP, net: 1, look: 0, z: 1.2 }, sink: { ...DEEP, net: 1, full: 1, pull: 1, mate: 1 },
  ashore: { cx: 260, cy: 160, z: 1.3, go: 0 },
  far: LEP, plead: { ...LEP, lx: 236, jx: 296, bow: 1 }, clean: { ...LEP, lx: 236, jx: 296, bow: 0.55, touch: 1, back: 1 },
  hands: { cx: 200, cy: 150, z: 1.2, turn: 0 }, spread: { cx: 200, cy: 150, z: 1, n: 0.2 }, awake: { cx: 200, cy: 170, z: 1.2, sit: 0 },
  teach: ROOF, outside: { cx: 200, cy: 150, z: 1.1, up: 0, no: 0 }, stair: { ...ROOF, cx: 480, cy: 130, climb: 0 }, inside: { ...ROOF, dirt: 0 }, down: { ...ROOF, hole: 1, drop: 1 }, stand: { ...ROOF, hole: 1, drop: 1, up: 0 }, leave: { ...ROOF, hole: 1, drop: 1, up: 1, out: 0 },
  tax: TAX, stool: { ...TAX, gone: 1, stop: 1 },
  feast: FEAST, feast2: { ...FEAST, door: 1 }, ask: { cx: 200, cy: 160, z: 1.2, a: 0 },
  wed: { cx: 200, cy: 160, z: 1, jx: 40, take: 0 }, patch: { cx: 200, cy: 150, z: 1.1, rip: 0, sew: 0 }, skin: { cx: 200, cy: 150, z: 1.1, swell: 0, burst: 0, fresh: 0 }, skin2: { cx: 200, cy: 150, z: 1.1, swell: 0, burst: 0, fresh: 1 },
  outside2: { cx: 200, cy: 150, z: 1.1 },
  night: { cx: 200, cy: 160, z: 1.2, smell: 0, far: 0 },
};
export const BEATS = chain(START, [
  ['天亮了，西门的船靠了岸', 'shore', 7, { cx: 230, cy: 142, z: 0.9 }],
  ['把缠在网眼里的水草一根一根摘出来', 'wash', 7, { cx: 180, cy: 206, z: 2.1 }],
  ['岸上忽然吵了起来', 'press', 7, { cx: 170, cy: 150, z: 1.05, crowd: 1 }],
  ['耶稣坐在船上，对着岸上的人讲', 'near', 8, { cx: 210, cy: 146, z: 1.05, doze: 1 }],
  ['把船开到水深的地方', 'near', 7, { cx: 236, cy: 160, z: 1.7, doze: 0 }],
  ['看了看刚洗干净的网', 'near', 6, { cx: 288, cy: 160, z: 2.0, off: 1 }],
  ['我们辛苦了一整夜', 'deep', 8, { cx: 200, cy: 144, z: 0.95, look: 1 }],
  ['绳子猛地一紧', 'haul', 5, { cx: 266, cy: 172, z: 1.7, pull: 1 }],
  ['网里全是鱼', 'haul', 7, { cx: 292, cy: 196, z: 1.9, full: 0.6 }],
  ['拼命向另一条船招手', 'haul', 7, { cx: 226, cy: 146, z: 0.85, call: 1, mate: 1 }],
  ['两条船都装满了', 'sink', 7, { cx: 310, cy: 150, z: 0.86 }],
  ['西门在看耶稣', 'sink', 6, { cx: 190, cy: 166, z: 1.9 }],
  ['他在鱼堆里跪了下去', 'sink', 7, { cx: 184, cy: 172, z: 1.7, kneel: 1 }],
  ['从今以后，你要捕的是人了', 'sink', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['他放下网，没有再捡起来', 'ashore', 8, { cx: 190, cy: 150, z: 0.95, go: 1 }],
  ['有一座城里，住着', 'far', 7, { cx: 200, cy: 146, z: 0.9 }],
  ['他一直走过去', 'far', 6, { cx: 200, cy: 160, z: 1.35, lx: 190 }],
  ['他一直走到跟前，脸伏在地上', 'plead', 7, { cx: 250, cy: 186, z: 1.8 }],
  ['西门也退了一步', 'plead', 6, { cx: 300, cy: 160, z: 1.3, back: 1 }],
  ['我肯，你洁净了吧', 'plead', 7, { cx: 262, cy: 190, z: 2.2, touch: 1, bow: 0.7 }],
  ['那只手先到，病才离开', 'clean', 7, { cx: 250, cy: 178, z: 1.7, well: 1, bow: 0.4 }],
  ['把手翻过来，又翻过去', 'hands', 8, { cx: 200, cy: 160, z: 1.6, turn: 1 }],
  ['可是消息还是传开了', 'spread', 7, { cx: 200, cy: 146, z: 0.9, n: 1 }],
  ['西门半夜醒来', 'awake', 7, { cx: 216, cy: 190, z: 1.6, sit: 1 }],
  ['坐在前面的是法利赛人和律法教师', 'teach', 7, { cx: 200, cy: 160, z: 1.15 }],
  ['几个人用床抬着一个朋友', 'outside', 7, { cx: 130, cy: 162, z: 1.2 }],
  ['他们求人让一让', 'outside', 6, { cx: 196, cy: 156, z: 1.25, no: 1 }],
  ['抬头看着屋顶', 'outside', 7, { cx: 150, cy: 146, z: 1.35, up: 1 }],
  ['一级一级抬了上去', 'stair', 7, { cx: 470, cy: 116, z: 0.95, climb: 1 }],
  ['头顶落下来一撮土', 'inside', 6, { cx: 214, cy: 146, z: 1.4, dirt: 1 }],
  ['瓦片掀开了', 'inside', 7, { cx: 208, cy: 96, z: 1.35, hole: 1, dirt: 0.4 }],
  ['小床用绳子吊着', 'inside', 8, { cx: 208, cy: 120, z: 0.95, drop: 1, dirt: 0 }],
  ['你的罪被赦免了。」', 'down', 6, { cx: 236, cy: 188, z: 1.8 }],
  ['屋顶上的几个人愣住了', 'down', 6, { cx: 210, cy: 40, z: 1.6, wait: 1 }],
  ['前排的人脸色都变了', 'down', 6, { cx: 140, cy: 176, z: 1.7, mad: 1 }],
  ['他转向床上的人', 'stand', 6, { cx: 224, cy: 192, z: 1.9 }],
  ['他的脚趾先动了一下', 'stand', 7, { cx: 214, cy: 170, z: 1.5, up: 1 }],
  ['来的时候，是床载着他', 'leave', 7, { cx: 130, cy: 160, z: 1.25, out: 1 }],
  ['早就从石阶上冲了下来', 'outside2', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['坐在收税的桌子后面', 'tax', 7, { cx: 230, cy: 146, z: 1.0 }],
  ['他们把钱往桌上一丢', 'tax', 7, { cx: 246, cy: 180, z: 1.9, coin: 1 }],
  ['今天有人在桌子前面站住了', 'tax', 6, { cx: 226, cy: 164, z: 1.45, jx: 160, stop: 1, coin: 1 }],
  ['桌上的钱才数到一半', 'tax', 7, { cx: 210, cy: 152, z: 1.15, gone: 1 }],
  ['凳子空了', 'stool', 6, { cx: 262, cy: 192, z: 2.2 }],
  ['利未在家里摆了盛大的宴席', 'feast', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['耶稣就坐在他们中间', 'feast', 7, { cx: 222, cy: 178, z: 1.6 }],
  ['法利赛人站在门口', 'ask', 7, { cx: 130, cy: 154, z: 1.35, a: 1 }],
  ['西门嘴里还含着饼', 'feast2', 5, { cx: 250, cy: 184, z: 2.4 }],
  ['健康的人用不着医生', 'feast2', 7, { cx: 200, cy: 158, z: 1.15, say: 1 }],
  ['他听到这一句，把手里的杯子', 'feast2', 7, { cx: 88, cy: 186, z: 2.2, cup: 1 }],
  ['门口的人又说', 'ask', 6, { cx: 100, cy: 158, z: 1.7 }],
  ['办喜事的那一天', 'wed', 7, { cx: 200, cy: 146, z: 1.0, jx: 176 }],
  ['新郎要从他们那里被带走', 'wed', 7, { cx: 230, cy: 150, z: 1.15, jx: 480, take: 1 }],
  ['撕下一块去补', 'patch', 8, { cx: 200, cy: 150, z: 1.25, rip: 1, sew: 1 }],
  ['新酒还在冒泡', 'skin', 7, { cx: 200, cy: 156, z: 1.3, swell: 1 }],
  ['皮袋裂了，酒流了一地', 'skin', 6, { cx: 200, cy: 170, z: 1.1, burst: 1 }],
  ['闻了闻自己的手', 'night', 7, { cx: 212, cy: 166, z: 1.8, smell: 1 }],
  ['问话的那几个人刚刚走开', 'night', 8, { cx: 130, cy: 148, z: 1.0, smell: 0, far: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { A } = X, { poly, limb, box, oval, fade, put, wash, lens, person, cam } = S, { g } = K;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const lit = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n) => Math.sin(now * 1.5 + n) * 0.7, fr = (x) => ((x % 1) + 1) % 1;
  const abed = (who, x, y, lie, now, o = {}) => person(who, x, y, { sit: 1, seat: 8, lean: lerp(0.06, -1.36, lie), nod: lerp(0.05, -0.3, lie), breath: Math.sin(now * 2.2) * 0.6, h1: [lerp(20, 8, lie), -16], h2: [lerp(14, 2, lie), -14], ...o });
  /** 小床：两根杆、一张草席。(x, y) 是床面中点 */
  const litter = (x, y, k = 1) => put(x, y, k, () => { limb([[-56, 2], [56, 2]], '#6b4a32', 5); box(-48, -3, 96, 7, '#c4a166', 2); for (let n = 0; n < 9; n++) limb([[-44 + n * 11, -3], [-44 + n * 11, 4]], '#9c7c49', 1.4); box(-50, -9, 20, 8, '#ecdcb8', 3); });
  const shoal = (x, y, w, h, n, now, seed = 0) => { for (let q = 0; q < n; q++) { const u = RN[q + seed], m = RN[q + seed + 60]; X.fish(x + (u - 0.5) * w, y - m * h - Math.max(0, Math.sin(now * 5 + q * 2)) * 2, 0.78, (RN[q + seed + 120] - 0.5) * 1.6 + Math.sin(now * 7 + q) * 0.12, q % 3 ? '#b4c6cd' : '#93acb8'); } };

  const lakeSide = ({ now, p }) => {
    const v = cam(p, now); X.lake(v, now, { time: 'dawn', far: 1 });
    if (p.crowd > 0.02) lens(v, 0.94, () => A.crowd(-420 + 150 * p.crowd, 90 + 40 * p.crowd, 244, Math.round(26 * p.crowd), now, { k: 1.9, time: 'dawn', face: 1, seed: 8, spread: 10 }));
    lens(v, 1, () => {
      const F = LAKE.floor + 4;
      if (p.crowd > 0.02) { [['man', 62], ['woman', 92], ['man2', 122], ['bearer4', 150]].forEach(([w, x], n) => { const u = lerp(x - 130, x, ramp(p.crowd, 0.2, 1)); person(w, u, F + (n % 2) * 6, { step: gait('pr' + n, u), lean: 0.12, h1: [24, -58 - n * 4], breath: br(now, n) }); }); X.jesus(p.jx, F - 4, now); }
      const x = p.crowd > 0.02 ? 300 : 176, h = Math.sin(now * 2.6) * 3; X.netHeap(x + 44, F + 6, 1.05, 'dawn'); person('peter', x, F + 2, { sit: 1, seat: 24, lean: 0.55, nod: p.crowd > 0.02 ? -0.5 * p.crowd : 0.25, face: 1, h1: [42 + h, -18], h2: [34 - h, -16] }); limb([[x + 40, F - 14], [x + 48 + h, F - 6], [x + 54, F + 2]], '#7f9a50', 2.4); if (p.crowd < 0.02) person('hired', 268, F - 6, { face: -1, lean: 0.4, nod: 0.2, h1: [26, -34], h2: [20, -32] });
    });
  };
  /** 船里的西门（和船尾坐着的光）；坐标在船里 */
  const crew = (now, p, f) => () => {
    X.jesus(-62, -14, now, { h: LIGHT.sit }); f();
  };
  const deep = ({ now, p }) => {
    const v = cam(p, now), pl = p.pull, tilt = 0.05 * pl + 0.02 * p.full;
    X.afloat(v, now, { time: 'day', coast: 0.35, rot: tilt, crew: crew(now, p, () => {
      const kn = p.kneel; if (p.full > 0.7) shoal(4, -14, 190, 22 * p.full, 30, now, 3);
      const face = p.look > 0.4 || p.full > 0.9 ? -1 : 1, px = lerp(76, 0, kn * 0.6), pull = pl * (1 - (p.full > 0.9 ? 1 : 0));
      if (p.full < 0.9) person('hired', 18, -4, { k: 0.86, lean: 0.2 + 0.2 * pl, h1: [30, -46], h2: [24, -44], step: null });
      person('peter', px, -4, { k: 0.86, face, sit: kn * 0.55, seat: 26, lean: pull > 0.05 ? lerp(0.1, -0.32 + Math.sin(now * 6) * 0.05, pull) : lerp(p.net > 0.5 && p.full < 0.9 ? 0.35 : 0.03, 0.55, kn), nod: 0.3 * kn, h1: p.call > 0.3 ? [16, -104 + Math.sin(now * 8) * 6] : p.full > 0.9 ? [lerp(8, 34, kn), lerp(-40, -48, kn)] : p.look > 0.4 ? [24, -58] : [34, -44], h2: p.call > 0.3 ? [4, -98] : p.full > 0.9 ? [lerp(-2, 28, kn), lerp(-40, -44, kn)] : [28, -42], ...(p.full > 0.9 ? lit : {}) });
      if (p.full > 0.7) for (let n = 0; n < 7; n++) X.fish(-26 + n * 20, -18 - (n % 3) * 3, 0.85, Math.sin(now * 6 + n) * 0.3);
    }), walk: () => {
      // 网：从船边下去，拉紧，满了
      if (p.net > 0.02 && p.full < 0.9) { const e = [306, 178], y = lerp(196, 224 - 8 * pl, p.net); for (const d of [0, 7, 14]) limb([e, [336 + d, lerp(188, 200, p.net)], [326 + d * 3, y + 4]], '#8a7458', 1.8); if (p.full > 0.02) fade(cl(p.full * 2.4), () => { shoal(346, 226, 92, 26, 24, now, 20); }); X.net(346, y - 2, 52, lerp(0.7, 1, pl), now); if (pl > 0.1) for (let n = 0; n < 10; n++) { const u = fr(now * 1.3 + n * 0.1); oval(346 + (n - 5) * 11, 206 - Math.sin(u * Math.PI) * 26 * pl, 2.2, 2.2, 'rgba(236,248,250,.85)'); } }
      if (p.mate > 0.02) { const mx = lerp(620, 470, p.mate); X.boat(mx, 214 + Math.sin(now) * 2, 0.72, { now, oars: p.full > 0.9 ? 0 : 1, crew: () => { if (p.full > 0.9) shoal(0, -14, 180, 18, 18, now, 41); person('james', -40, -4, { k: 0.86, face: -1, h1: [22, -52] }); person('john', 46, -4, { k: 0.86, face: -1, h1: [20, -48] }); } }); }
    } });
  };
  /** 光、西门、麻风病人在城门外的路上 */
  const leper = ({ now, p }) => {
    const v = cam(p, now); X.road(v, now, { time: 'day', city: 1 });
    lens(v, 1, () => {
      const F = 256, b = p.back, x = p.lx, who = p.well > 0.5 ? 'leperwell' : 'leper';
      [['peter', 340, 26], ['james', 368, 34], ['john', 392, 40]].forEach(([w, a, d], n) => { const u = a + d * b; person(w, u, F - 4 + (n % 2) * 8, { face: -1, step: gait('lp' + n, u), lean: -0.14 * b, h1: b > 0.4 ? [16, -66] : null, breath: br(now, n) }); });
      if (x < 120) [['woman2', 214], ['man2', 246]].forEach(([w, a], n) => person(w, a + 14, F - 6 + n * 5, { face: 1, step: now * 6 + n, k: 0.98 }));
      X.jesus(p.jx, F, now, { lean: -0.55 * p.touch, to: [x + 26, F - 34], grip: p.touch });
      if (p.bow > 0.02) { p.bow > 0.9 ? A.bowing(who, x, F + 2, 1) : person(who, x, F + 2, { sit: 1, seat: 15, legs: 'cross', lean: 1.42 * ramp(p.bow, 0.3, 1), nod: lerp(-0.35, 0.42, p.bow), h1: [lerp(24, 46, p.bow), lerp(-34, -4, p.bow)], h2: [lerp(18, 42, p.bow), lerp(-32, -4, p.bow)], ...lit }); }
      else person(who, x, F + 2, { step: gait('le', x), lean: 0.12, nod: 0.12, h1: [15, -52], h2: [8, -46] });
    });
  };
  const folk4 = [['bearer1', -52], ['bearer3', -30], ['bearer2', 32], ['bearer4', 54]];
  /** 抬着小床的四个人；up 抬头看 */
  const carry = (x, y, now, id, { up = 0, tilt = 0, k = 1, step = true } = {}) => { const st = step ? gait(id, x) : null; for (const [w, o] of folk4.filter((_, i) => i % 2)) person(w, x + o * k, y - 4, { k, step: st, nod: -0.5 * up, h1: [6, -42], h2: [2, -42] }); put(x, y - 44 * k, k, () => { litter(0, 0); abed('paralytic', 8, -4, 0.95, now, { k: 0.86 }); }, tilt); for (const [w, o] of folk4.filter((_, i) => !(i % 2))) person(w, x + o * k, y + 4, { k, step: st, nod: -0.5 * up, h1: [6, -42], h2: [2, -42] }); };
  const roof = (mode) => ({ s, now, p }) => {
    const v = cam(p, now); X.house(v, now, { time: 'day', hole: p.hole, crowd: p.out > 0.02 ? 1 - p.out : 1 });
    lens(v, 1, () => {
      const F = HOUSE.floor, R = HOUSE.roof, H = HOUSE.hole;
      if (mode === 'stair') { const t = p.climb, x = lerp(556, 420, t), y = lerp(236, 48, t); carry(x, y + 6, now, 'st', { k: 0.8, tilt: 0.62 * (1 - ramp(t, 0.8, 1)) + 0.0, step: true }); }
      // 屋顶上的人
      if (p.hole > 0.05 && p.out < 0.5) { for (const [w, x, f] of [['bearer1', H - 66, 1], ['bearer3', H - 92, 1], ['bearer2', H + 68, -1], ['bearer4', H + 94, -1]]) { const pull = p.drop > 0.02 && p.drop < 0.98; person(w, x, R, { face: f, k: 0.94, sit: p.wait > 0.3 ? 0.55 * p.wait : 0, seat: 26, lean: p.hole < 0.95 ? 0.7 : 0.42, nod: 0.3, h1: p.hole < 0.95 ? [32, -6 + Math.sin(now * 5 + x) * 6] : [36, -34 + (pull ? Math.sin(now * 4 + x) * 5 : 0)], h2: p.hole < 0.95 ? [24, -8] : [30, -30] }); } }
      const by = lerp(R - 10, F - 8, p.drop), up = p.up;
      // 听的人
      const M = p.mad; for (const [w, x, n] of [['scribe', 92, 0], ['pharisee', 126, 1]]) person(w, x, F + 4, { sit: 1, seat: 14, lean: lerp(0.05, n ? -0.12 : 0.2, M), nod: p.dirt > 0.3 || (p.drop > 0.1 && p.drop < 0.9) ? -0.5 : 0, face: M > 0.3 && n ? -1 : 1, h1: M > 0.3 ? [18, -56 + Math.sin(now * 4 + n) * 3] : [18, -24], breath: br(now, n) });
      person('scribe2', 372, F + 2, { face: -1, sit: 1, seat: 14, nod: p.dirt > 0.3 ? -0.5 : 0.05, h1: M > 0.3 ? [18, -54] : [18, -24], breath: br(now, 3) }); person('peter', 334, F - 2, { face: -1, nod: p.dirt > 0.3 ? -0.45 : 0, breath: br(now, 4) });
      X.jesus(286, F, now, { h: LIGHT.stand, lean: mode === 'stand' ? -0.3 * (1 - up) : 0 });
      if (p.dirt > 0.02) for (let n = 0; n < 26; n++) { const u = fr(now * 0.5 + RN[n]); oval(H - 26 + RN[n + 30] * 56 + Math.sin(n) * 3, R + 24 + u * u * (F - R - 26), 1.6 + RN[n + 9] * 2, 1.4 + RN[n + 9] * 1.6, `rgba(120,88,56,${p.dirt * (1 - u * 0.5)})`); }
      if (p.hole > 0.9 && mode !== 'leave') { if (p.drop > 0.01 && p.drop < 0.995) for (const u of [-50, 50]) limb([[H + u * 0.9, R - 26], [H + u, by]], '#d9c294', 2); if (up < 0.03) { litter(H, by); abed('paralytic', H + 8, by - 4, 0.95, now, { ...(p.drop > 0.95 ? lit : {}) }); } else { litter(H, by); const t = up; if (t < 0.45) abed('paralytic', H + 8, by - 4, lerp(0.95, 0, t / 0.45), now, lit); else person('paralytic', H + 4, F - 2, { sit: lerp(0.9, 0, (t - 0.45) / 0.55), seat: lerp(14, 40, (t - 0.45) / 0.55), lean: 0.3 * (1 - t), nod: 0.2, h1: [22, -46], h2: [16, -44], ...lit }); } }
      if (mode === 'leave') { const x = lerp(H, 34, p.out); person('paralytic', x, F + 6, { face: -1, step: gait('lv', x), h1: [6, -70], h2: [-2, -60] }); put(x + 4, F - 66, 0.86, () => litter(0, 0), 0.22); }
    }); void s;
  };
  /** 门外：挤满的门口 */
  const outside = (glad) => ({ s, now, p }) => {
    const v = cam(p, now); X.town(v, now, { time: 'day', open: 1, crowd: 6 });
    lens(v, 1, () => {
      const F = TOWN.floor + 4, Q = [['man2', 214, 0], ['woman', 240, 6], ['elder', 264, 0], ['hired', 290, 7], ['woman2', 190, 5]];
      if (!glad) { Q.forEach(([w, x, d], n) => person(w, x, F - 4 + d, { face: p.no > 0.5 && n === 4 ? -1 : 1, h1: p.no > 0.5 && n === 4 ? [22, -66] : null, breath: br(now, n) })); carry(92, F + 6, now, 'ou', { up: p.up, step: false }); }
      else { const t = ramp(s, 0.2, 3.4), x = lerp(236, 150, t); Q.slice(0, 4).forEach(([w, a, d], n) => person(w, n < 2 ? 268 + n * 30 : 306 + n * 22, F - 6 + d, { face: -1, h1: [18, -70], breath: br(now, n) })); person('paralytic', x, F + 6, { face: -1, step: gait('gl', x), h1: [6, -72], h2: [-2, -60] }); put(x + 4, F - 66, 0.86, () => litter(0, 0), 0.2); [['bearer1', 82], ['bearer2', 52], ['bearer3', 110], ['bearer4', 24]].forEach(([w, a], n) => { const u = lerp(a - 150, a, ramp(s, 0.2 + n * 0.25, 2.8 + n * 0.25)); person(w, u, F + (n % 2) * 9, { step: gait('gb' + n, u), h1: [18, -96 + Math.sin(now * 7 + n) * 7], h2: [8, -92 + Math.sin(now * 7 + n) * 6] }); }); }
    });
  };
  /** 收税的桌子 */
  const tax = (empty) => ({ s, now, p }) => {
    const v = cam(p, now); X.lake(v, now, { time: 'day', boat: 0, nets: 0, far: 2 }); lens(v, 0.8, () => { A.block(330, 238, 90, 92, { seed: 5, door: 1 }); A.block(424, 240, 84, 74, { seed: 9 }); S.palm(-70, 238, 0.9, now); });
    lens(v, 1, () => {
      const F = 250, tx = 246; for (const x of [178, 346]) limb([[x, F - 4], [x, 118]], '#7d5a3e', 5); poly([[162, 124], [180, 104], [346, 104], [362, 124]], '#b8563f'); for (let n = 0; n < 5; n++) poly([[162 + n * 40, 124], [182 + n * 40, 124], [172 + n * 40, 134]], n % 2 ? '#e6d8b4' : '#b8563f');
      const gone = p.gone; box(296, F - 24, 26, 6, '#7d5a3e', 2); for (const u of [299, 315]) box(u, F - 19, 4, 19, '#5f4230');
      const lx = empty ? 0 : lerp(306, 196, ramp(gone, 0.35, 1)); if (!empty) { const sit = 1 - ramp(gone, 0, 0.3); if (gone < 0.36) person('levi', 306, F, { face: -1, sit, seat: 24, lean: 0.12 * sit, nod: p.stop > 0.5 ? -0.16 : 0.2, h1: p.stop > 0.5 ? [22, -46] : [38 + Math.sin(now * 3) * 3, -46], h2: [26, -44], ...(p.stop > 0.5 ? lit : {}) }); }
      box(tx - 42, F - 40, 88, 7, '#9a6d47', 2); for (const u of [-36, 34]) box(tx + u, F - 34, 6, 34, '#6b4a32'); for (const [u, n] of [[-24, 5], [-12, 3], [2, 6]]) for (let m = 0; m < n; m++) oval(tx + u, F - 42 - m * 2.6, 5.4, 2.2, m % 2 ? '#e3c069' : '#c49a44'); X.coins(tx + 24, F - 45, 7, 0.8, 24); poly([[tx + 14, F - 40], [tx + 34, F - 40], [tx + 38, F - 44], [tx + 18, F - 44]], '#efe2c2');
      if (!empty && gone >= 0.36) person('levi', lx, F + 8, { face: -1, step: gait('lv2', lx), ...lit });
      if (p.stop < 0.5 && p.coin > 0.02) { const t = fr(now * 0.32), x = lerp(60, 200, cl(t * 2.4)), w = Math.floor(now * 0.32) % 2 ? 'hired2' : 'farmer', off = ramp(t, 0.62, 1); fade(1 - off, () => person(w, x, F + 4, { step: t < 0.42 ? x * 0.13 : null, nod: 0, face: 1, h1: t > 0.42 ? [32, -50] : null, lean: 0.04 })); if (t > 0.46 && t < 0.6) oval(228, F - 52 + (t - 0.46) * 60, 3.4, 2.4, '#e3c069'); }
      if (p.coin < 0.5 && p.stop < 0.5) { person('farmer', 150, F + 4, { h1: [20, -46], breath: br(now, 1) }); S.donkey(104, F + 2, 1, now, { load: 1 }); }
      if (empty) { person('hired2', 174, F + 4, { h1: [28, -52], nod: 0.1 }); person('farmer', 134, F + 6, { breath: br(now, 1) }); } else if (p.jx > -40) X.jesus(p.jx - 60 * ramp(gone, 0.4, 1), F + 2, now);
    }); void s;
  };
  const GUEST = [['taxman', 52, 1], ['oldtax', 92, 1], ['levi', 136, 1], ['peter', 262, -1], ['taxman2', 304, -1], ['herodian', 344, -1]];
  const feast = ({ now, p }) => {
    const v = cam(p, now); X.supper(v, now, { time: 'dusk', lit: 1, guests: () => { GUEST.forEach(([w, x, f], n) => { const eat = 0.5 + 0.5 * Math.sin(now * 1.1 + n * 1.9), low = n === 0 ? p.cup : 0, stuffed = n === 3 && p.door > 0.5; person(w, x, 236, { face: f, sit: 1, seat: 12, nod: 0.42 * low + (stuffed ? -0.05 : 0), lean: 0.06, h1: low > 0.05 ? [22, -20] : stuffed ? [17, -50] : n % 2 ? [22, lerp(-24, -50, eat)] : [22, -26], breath: br(now, n), ...lit }); if (stuffed && p.z > 2) A.loaf(x - 18, 236 - 50, 0.6, 0); }); X.jesus(200, 238, now, { h: LIGHT.sit, bright: 1 + 0.2 * p.say }); } });
  };
  /** 一个皮袋：挂在架上，swell 鼓起来 */
  const wineskin = ({ now, p }) => {
    const v = cam(p, now), F = 236, f = p.fresh, q = p.swell * (1 + 0.03 * Math.sin(now * 5)), b = p.burst; wash(['#5f4a5a', '#8a6858', '#b58a66'], -80, 230);
    lens(v, 1, () => {
      for (let r = 0; r < 8; r++) for (let n = -14; n < 24; n++) box(n * 70 + (r % 2) * 35, -60 + r * 37, 66, 34, `rgba(255,226,190,${0.03 + ((n * 5 + r * 3) & 3) * 0.012})`, 2); box(-1500, F, 3400, 900, '#7a573f'); limb([[-1500, F], [1900, F]], '#b98a5a', 3);
      for (const x of [96, 306]) limb([[x, F], [x, 56]], '#6b4a32', 7); limb([[84, 62], [318, 62]], '#7d5a3e', 7); S.jar(60, F + 4, 1.5, '#b8683c'); S.jar(352, F + 4, 1.2, '#a85c34');
      const w = lerp(34, f ? 62 : 50, q) * (1 - 0.45 * b), h = lerp(98, 112, q) * (1 - 0.2 * b), c = f ? '#c98a56' : '#8a6a52', d = f ? '#a56c3e' : '#664a3a'; limb([[200, 62], [200, 84]], '#d9c294', 3);
      g.beginPath(); g.moveTo(190, 84); g.lineTo(210, 84); g.quadraticCurveTo(212, 98, 200 + w, 128); g.quadraticCurveTo(200 + w * 1.12, 84 + h, 200, 88 + h); g.quadraticCurveTo(200 - w * 1.12, 84 + h, 200 - w, 128); g.quadraticCurveTo(188, 98, 190, 84); g.closePath(); g.fillStyle = c; g.fill(); g.save(); g.clip(); oval(200 + w * 1.05, 150, w * 0.72, h * 0.9, d); g.restore(); limb([[189, 88], [211, 88]], '#e8cf9a', 5);
      if (f) limb([[200 - w * 0.6, 126], [200 - w * 0.72, 150], [200 - w * 0.5, 172]], 'rgba(255,240,210,.55)', 5); else for (const [x, y, a] of [[-22, 122, 1], [10, 136, -1], [-10, 160, 1], [18, 168, 1]]) limb([[200 + x, y], [200 + x + 7 * a, y + 9], [200 + x + 2, y + 17]], '#4f382c', 1.8);
      if (!b || b < 0.05) for (let n = 0; n < 12; n++) { const u = fr(now * 0.45 + n / 12); oval(200 + (RN[n] - 0.5) * w * 1.3, 180 - u * 62, 2.6, 2.6, `rgba(240,190,200,${0.6 * q * Math.sin(Math.PI * u)})`); }
      if (b > 0.02) { poly([[196, 118], [204, 126], [198, 140], [207, 152], [201, 88 + h], [190, 88 + h], [194, 150], [188, 138]], '#3f1626'); for (const u of [-7, 0, 8]) limb([[200 + u, 150], [200 + u * 1.8, F + 2]], '#8c2740', 6 * b); oval(200, F + 14, 120 * b, 15 * b, '#8c2740'); oval(180, F + 10, 60 * b, 5 * b, '#b03f58'); for (let n = 0; n < 12; n++) { const u = fr(now * 0.9 + n / 12); oval(200 + (n - 6) * 15 * u, 150 + u * u * 84 - Math.sin(u * 3) * 16, 3, 3.6, `rgba(150,40,66,${b * (1 - u)})`); } }
    });
  };
  return {
    shore: lakeSide, wash: lakeSide, press: lakeSide,
    /** 船撑开一点，光坐在船上，岸上的人听 */
    near({ now, p }) {
      const v = cam(p, now); X.lake(v, now, { time: 'day', boat: 0, nets: 0, far: 2 });
      lens(v, 1, () => { X.boat(250, 222 + Math.sin(now) * 1.6, 0.96, { now, crew: () => { X.jesus(-46, -14, now, { h: LIGHT.sit }); const d = p.doze * (0.6 + 0.4 * Math.sin(now * 1.2)); person('peter', 44, -4, { k: 0.86, face: p.off > 0.5 ? 1 : -1, nod: p.off > 0.5 ? -0.3 : 0.55 * d, lean: 0.05 + 0.14 * d, h1: p.off > 0.5 ? [22, -84] : [16, -62], h2: [12, -54] }); limb([[p.off > 0.5 ? 60 : 28, -92], [p.off > 0.5 ? 66 : 34, 12]], '#b98a5a', 3.6); X.netHeap(92, -20, 0.8); } }); const q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 244 + Math.sin(x * 0.02 + now * 0.8) * 2]); q.push([1900, 1300]); poly(q, '#357896'); X.ripples(248, 262, now, 'day', 0.5, 16); const e = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 25) e.push([x, 262 + Math.sin(x * 0.02) * 3]); e.push([1900, 1300]); poly(e, '#d9bd8c'); limb(e.slice(1, -1), 'rgba(255,250,236,.85)', 2.4); });
      lens(v, 1.12, () => { A.crowd(-240, 100, 282, 20, now, { k: 1.9, face: 1, seed: 6, spread: 10, sit: 1 }); });
    },
    deep, haul: deep, sink: deep,
    ashore({ now, p }) {
      const v = cam(p, now); X.lake(v, now, { time: 'noon', nets: 0, far: 1 }); lens(v, 1, () => { const F = LAKE.floor + 4, t = p.go; shoal(318, 250, 130, 26, 40, now * 0.3, 5); X.basket(250, F + 6, 1, { fish: 6 }); X.netHeap(214, F + 8, 1); const jx = lerp(150, 14, t); X.jesus(jx, F, now, { lean: -0.16 * cl(t * 3) }); [['peter', 206], ['james', 246], ['john', 280]].forEach(([w, a], n) => { const x = lerp(a, a - 128, ramp(t, 0.12 + n * 0.06, 1)); person(w, x, F + 2 + (n % 2) * 6, { face: -1, step: gait('as' + n, x), nod: t < 0.1 ? 0.16 : 0, h1: t < 0.1 && n === 0 ? [20, -36] : null }); }); });
    },
    far: leper, plead: leper, clean: leper,
    hands({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 0 }); lens(v, 1, () => { const x = 200, t = Math.sin(now * 1.4) * p.turn; person('leperwell', x, 256, { step: now * 5.2, nod: 0.3, h1: [25, -62 + 5 * t], h2: [21, -54 - 5 * t] }); for (const [u, y] of [[25, 194 + 5 * t], [21, 202 - 5 * t]]) { const c = FOLK.man.skin; for (let n = 0; n < 4; n++) limb([[x + u + 2, y - 2 + n * 1.8], [x + u + 9, y - 5 + n * 2.6 + t]], c, 2); } }); lens(v, 1.15, () => { for (let n = 0; n < 9; n++) { const x = -300 + fr(n / 9 - now * 0.05) * 900; S.bush(x, 292, 0.7, '#7a6a52'); } }); },
    spread({ now, p }) { const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 12 + 46 * p.n }); lens(v, 1, () => { X.jesus(300, 200, now); [['woman', 60], ['elder', 20], ['man2', 100], ['blind', -20]].forEach(([w, a], n) => { const x = a - 60 + 60 * p.n; person(w, x, 254 + (n % 2) * 8, { step: gait('sp' + n, x), lean: 0.08, h1: n === 1 ? [22, -46] : null }); }); }); },
    awake({ now, p }) { const v = cam(p, now); X.house(v, now, { time: 'night', lit: 0.35 }); lens(v, 1, () => { A.matt(280, 250, 1.1, 0, 'night'); poly([[296, 246], [318, 238], [330, 241], [316, 251]], '#8a7f9a'); A.matt(176, 252, 1.1, 0, 'night'); abed('peter', 178, 246, lerp(1, 0, p.sit), now, { nod: lerp(-0.3, 0.1, p.sit) }); poly([[176, 252], [178, 236], [192, 226], [206, 234], [224, 250]], '#5a6a86'); A.matt(76, 252, 1.05, 0, 'night'); abed('john', 80, 246, 1, now); }); },
    teach: roof('teach'), inside: roof('in'), down: roof('down'), stand: roof('stand'), leave: roof('leave'), stair: roof('stair'), outside: outside(0), outside2: outside(1),
    tax: tax(0), stool: tax(1), feast, feast2: feast,
    /** 门口：问话的人不进来 */
    ask({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'dusk', open: 1, lit: 1, crowd: 0 }); lens(v, 1, () => { const F = TOWN.floor + 4; person('peter', 252, F - 6, { face: -1, breath: br(now, 1), h1: [18, -44] }); A.loaf(230, F - 48, 0.6, 1); [['pharisee', 176, 1], ['scribe', 140, 0], ['scribe2', 106, 0]].forEach(([w, x, m], n) => person(w, x, F + (n % 2) * 7, { h1: m ? [30, -72 + Math.sin(now * 2) * 3] : [16, -54], nod: 0.04, breath: br(now, n + 2) })); }); },
    /** 婚宴 */
    wed({ now, p }) {
      const v = cam(p, now), tk = p.take; S.sky(tk > 0.5 ? 'dusk' : 'day', v, now, { hills: ['#a89a8c', '#96826e'], sun: [330, 20, 14] }); lens(v, 0.8, () => { for (let n = 0; n < 7; n++) A.block(-330 + n * 128, 216, 104, 70 + RN[n] * 24, { seed: n, door: n % 2, dome: n === 3, time: tk > 0.5 ? 'dusk' : 'day' }); });
      lens(v, 1, () => { S.flat(220, tk > 0.5 ? '#a58070' : '#d3b484'); for (let n = -3; n < 6; n++) { const x0 = n * 130, x1 = x0 + 130; limb(Array.from({ length: 9 }, (_, i) => [lerp(x0, x1, i / 8), 76 + Math.sin((i / 8) * Math.PI) * 22]), '#6f8a4f', 3); for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6; const ex = lerp(x0, x1, u), ey = 78 + Math.sin(u * Math.PI) * 22; for (const [a, b, t] of [[-7, 4, 0.7], [7, 4, -0.7], [0, 7, 1.57], [-10, -2, 0.2], [10, -2, -0.2]]) oval(ex + a, ey + b, 6, 2.6, i % 2 ? '#7f9a50' : '#5f7f48', t); if (i % 2) for (const [a, b] of [[-3, 0], [3, 0], [0, 4]]) oval(ex + a, ey + b, 2.8, 2.8, i % 3 ? '#c2413c' : '#f3e6c0'); } } for (const x of [0, 130, 260, 390]) limb([[x, 240], [x, 74]], '#7d5a3e', 4);
        const F = 252, jx = p.jx; if (tk > 0.02) { for (const [w, o] of [['hired2', 28], ['bearer2', -26]]) { const x = jx + o; person(w, x, F - 2, { step: gait('wk' + o, x), h1: [o > 0 ? -14 : 20, -52] }); } } person('groom', jx, F, { step: gait('gr', jx) }); [['woman', 236, -1], ['man2', 276, -1], ['farmer', 312, -1], ['child', 86, 1], ['woman2', 52, 1]].forEach(([w, x, f], n) => { const jig = (1 - tk) * Math.abs(Math.sin(now * 4 + n)) * 5; person(w, x, F + 8 - jig, { k: w === 'child' ? 0.68 : 0.96, face: tk > 0.4 ? 1 : f, h1: tk > 0.4 ? null : [18, -84 + jig * 2], h2: tk > 0.4 ? null : [8, -86 + jig * 2], nod: 0.2 * tk }); }); { const x = 354; person('hired', x, F + 8, { face: tk > 0.4 ? 1 : -1, h1: tk > 0.4 ? null : [24, -50 + Math.sin(now * 12) * 5], h2: tk > 0.4 ? null : [20, -48 - Math.sin(now * 12) * 5] }); if (tk < 0.4) { box(x - 46, F - 48, 22, 22, '#a8503f', 3); oval(x - 35, F - 48, 11, 3.4, '#efe2c2'); } } });
    },
    /** 新衣服撕下一块，补到旧衣服上 */
    patch({ s, now, p }) {
      const v = cam(p, now), r = ramp(s, 0.6, 2.6) * p.rip, w = ramp(s, 2.8, 4.8) * p.sew; void now; wash(['#7a5f5c', '#a5806a', '#c9a27c'], -80, 230);
      const robe = (x, y, c, d, e) => { limb([[x - 62, y - 4], [x + 62, y - 4]], '#6b4a32', 5); poly([[x - 16, y], [x + 16, y], [x + 58, y + 6], [x + 58, y + 40], [x + 28, y + 42], [x + 34, y + 126], [x - 34, y + 126], [x - 28, y + 42], [x - 58, y + 40], [x - 58, y + 6]], c); poly([[x + 6, y + 2], [x + 16, y], [x + 58, y + 6], [x + 58, y + 40], [x + 28, y + 42], [x + 34, y + 126], [x + 12, y + 126]], d); limb([[x - 34, y + 125], [x + 34, y + 125]], e, 3); poly([[x - 9, y - 1], [x + 9, y - 1], [x, y + 16]], '#5a4038'); };
      const bit = (x, y, rot = 0) => put(x, y, 1, () => poly([[-15, -14], [13, -16], [17, 10], [2, 16], [-14, 13]], '#c2413c'), rot);
      lens(v, 1, () => { limb([[-300, 66], [700, 66]], '#6b4a32', 4); for (const x of [110, 292]) limb([[x, 66], [x, 80]], '#6b4a32', 3); robe(110, 84, '#9a9282', '#7c7566', '#b8ad96'); for (const [a, b] of [[76, 190], [126, 200]]) limb([[a, b], [a + 5, b + 9], [a + 1, b + 14]], '#5f594d', 2); poly([[96, 156], [112, 150], [126, 160], [120, 176], [100, 176]], '#4a3a36'); robe(292, 84, '#c2413c', '#98302d', '#f0c46a'); if (r > 0.02) fade(r, () => poly([[276, 156], [304, 152], [310, 180], [294, 188], [278, 184], [284, 170]], '#4a3a36')); const x = lerp(292, 111, w), y = lerp(168, 164, w) - Math.sin(w * Math.PI) * 26 - 0 * r; if (r > 0.05) bit(x, y, Math.sin(w * Math.PI) * 0.4); if (w > 0.95) { for (let n = 0; n < 6; n++) limb([[95 + n * 6, 148 + (n % 2)], [95 + n * 6, 154]], '#efe2c2', 1.6); limb([[94, 178], [88, 190], [92, 198]], '#4a3a36', 3); limb([[128, 172], [136, 184]], '#4a3a36', 3); } });
    },
    skin: wineskin, skin2: wineskin,
    night({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'night', open: 1, lit: 0.9, crowd: 0 }); lens(v, 1, () => { const F = TOWN.floor + 6, q = p.smell; person('peter', 214, F, { face: -1, nod: 0.24 * q, h1: [lerp(8, 17, q), lerp(-40, -76, q)], h2: [lerp(-2, 13, q), lerp(-40, -72, q)], breath: br(now, 1) }); if (p.far > 0.02) [['pharisee', 58], ['scribe', 26], ['scribe2', -8]].forEach(([w, x], n) => person(w, x, F + (n % 2) * 6, { face: n === 1 ? -1 : 1, nod: 0.03, breath: br(now, n + 3) })); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
