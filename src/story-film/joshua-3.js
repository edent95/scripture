// 《约书亚记》第 3 章「讲成故事」：河水涨满两岸，祭司要先踏进去，水才会停。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage, FOLK } from './bible-stage.js';
import { JOSHUA_FOLK, JORDAN, joshuaStage } from './joshua-stage.js';

/** 本章的配角：河底那个头发花白的女人，和她六岁的时候 */
const CASTS = {
  ...JOSHUA_FOLK,
  grey: { ...FOLK.woman2, cloth: '#8f6f9a', top: '#8f6f9a', shade: '#705479', sash: '#e6d3a0', wrap: undefined, hair: '#b5aca4', bun: 1 },
  six: { ...FOLK.child, cloth: '#8f6f9a', top: '#8f6f9a', shade: '#705479', sash: '#e6d3a0' },
};
const F = JORDAN.floor;
const RIVER = { cx: 204, cy: 150, z: 0.8, jx: 74, nod: 0 }, CAMP = { cx: 200, cy: 150, z: 0.9, ox: 60, arm: 0 };
const TALK = { cx: 108, cy: 156, z: 1.1, arm: 0, turn: 0, close: 0, look: 0 }, SHORE = { cx: 150, cy: 160, z: 1, x: -20, water: 1, dip: 0 };
const CROSS = { cx: 204, cy: 178, z: 0.9, x: 204, flow: 0, wave: 0, kneel: 0 }, GAP = { cx: 200, cy: 170, z: 0.9, ark: 350 };
const START = {
  wake: { cx: 200, cy: 150, z: 1, x: 70 }, trek: { cx: 200, cy: 160, z: 0.8, go: 0, hear: 0 },
  river: RIVER, riverDusk: RIVER, riverNight: RIVER, camp: CAMP,
  chest: { cx: 200, cy: 170, z: 1.2, up: 0 }, lift: { cx: 20, cy: 160, z: 1.1, up: 0, off: 0 }, gap: GAP, gap2: GAP,
  talk: TALK, talk2: { ...TALK, cx: 128, close: 1 }, wash: { cx: 200, cy: 156, z: 0.95, ask: 0 }, voice: { cx: 120, cy: 150, z: 1, light: 0, palm: 0 },
  sea: { cx: 200, cy: 150, z: 1, open: 0 }, twelve: { cx: 200, cy: 160, z: 1, step: 0 }, strike: { cx: 200, cy: 160, z: 0.95, down: 0 },
  shore: SHORE, hold: { cx: 90, cy: 150, z: 1.2, fist: 0 }, shoreDry: { ...SHORE, x: 128, dip: 1, water: 1 },
  stop: { cx: 204, cy: 160, z: 1, heap: 0, dry: 0 }, adam: { cx: 190, cy: 160, z: 1.25, heap: 0.35 }, bones: { cx: 200, cy: 190, z: 1, flip: 0 },
  cross: { ...CROSS, x: 60 }, crossMid: { ...CROSS, flow: 1 }, six: { cx: 200, cy: 150, z: 1, x: 90 }, nebo: { cx: 200, cy: 150, z: 1 }, last: { cx: 250, cy: 176, z: 0.8, sheep: 200 },
};
export const BEATS = chain(START, [
  ['天还没亮', 'wake', 6, { x: 128, cx: 150, z: 1.3 }],
  ['几十万人收起帐篷', 'trek', 7, { go: 1, z: 0.95 }],
  ['他们先听见水声', 'trek', 6, { hear: 1, cx: 262, cy: 160, z: 1.9 }],
  ['正是收割的日子', 'river', 7, { z: 0.92, cx: 190, cy: 160 }],
  ['河对面就是耶利哥', 'river', 6, { cx: 330, cy: 170, z: 1.9 }],
  ['一天，两天，三天', 'riverDusk', 6, { cx: 90, cy: 170, z: 1.35 }],
  ['官长们走遍了营里', 'camp', 7, { ox: 172, cx: 190, cy: 160, z: 1.25, arm: 1 }],
  ['约柜是一只箱子', 'chest', 8, { z: 2.1, cy: 196 }],
  ['可是不能跟得太近', 'gap', 6, { z: 0.72, cy: 160 }],
  ['你们以前没有走过这条路', 'gap', 6, { cx: 372, cy: 186, z: 1.7, ark: 370 }],
  ['约书亚望着河', 'river', 6, { cx: 104, cy: 168, z: 2.1 }],
  ['你们要使自己分别为圣', 'talk', 7, { z: 1.45, cx: 78, cy: 160, arm: 1 }],
  ['家家都在洗衣服', 'wash', 7, { z: 1.1 }],
  ['一个孩子问父亲', 'wash', 6, { ask: 1, cx: 292, cy: 184, z: 2.1 }],
  ['约书亚在河边站到很晚', 'riverNight', 7, { cx: 130, cy: 150, z: 1.15, nod: 0.12 }],
  ['第二天早上，他对祭司说', 'lift', 5, { z: 1.45, cx: 6, cy: 176 }],
  ['祭司们把长杠子扛上肩', 'lift', 7, { up: 1, off: 1, z: 1.05, cx: 40, cy: 156 }],
  ['从今天起，我要开始', 'voice', 8, { light: 1, z: 1.35, cy: 140 }],
  ['约书亚年轻的时候就跟着他', 'sea', 8, { open: 1, z: 1.2, cx: 190 }],
  ['现在，他手里不用杖', 'voice', 7, { light: 0.4, palm: 1, cx: 116, cy: 182, z: 2.7 }],
  ['在河里站住。河水正涨着', 'river', 5, { cx: 206, cy: 236, z: 2 }],
  ['人都围了过来', 'talk2', 6, { z: 1 }],
  ['有活的上帝在你们中间', 'talk2', 6, { cx: 98, cy: 150, z: 1.9, arm: 1 }],
  ['他转过身，指着河', 'talk2', 6, { cx: 174, cy: 158, z: 1.15, turn: 1, arm: 1 }],
  ['他又叫他们选十二个人', 'twelve', 7, { step: 1, z: 1.12 }],
  ['最后，他说到了水', 'talk2', 6, { cx: 120, cy: 160, z: 2.2, turn: 0, arm: 0.35 }],
  ['大家都转过头', 'talk2', 6, { cx: 68, cy: 166, z: 1.5, turn: 1, arm: 0, look: 1 }],
  ['帐篷一顶一顶拆了下来', 'strike', 6, { down: 1, z: 1.1 }],
  ['隔着那么长的一段空地', 'gap2', 7, { z: 1.05, cx: 210 }],
  ['祭司走下了河岸', 'shore', 6, { x: 38, z: 1.15, cx: 130, cy: 164 }],
  ['还有十步', 'shore', 4, { x: 72, cx: 170, cy: 186, z: 1.7 }],
  ['还有三步', 'shore', 4, { x: 104, cx: 206, cy: 208, z: 2.4 }],
  ['约书亚握紧了手', 'hold', 6, { fist: 1, cx: 92, cy: 186, z: 2.7 }],
  ['最前面的祭司没有放慢', 'shore', 6, { x: 128, cx: 226, cy: 224, z: 3.2, dip: 1 }],
  ['从上面流下来的水就站住了', 'stop', 6, { heap: 1, dry: 0.12, z: 1.35, cy: 180 }],
  ['在很远很远的上游', 'adam', 8, { heap: 1, z: 0.95, cx: 206, cy: 150 }],
  ['响了三天的水声，停了', 'shoreDry', 7, { water: 0, cx: 190, cy: 170, z: 1.05 }],
  ['河底露了出来', 'bones', 7, { flip: 1, cx: 214, cy: 214, z: 1.6 }],
  ['走到河中间，站住了', 'cross', 7, { x: 204, cx: 196, z: 1.25, cy: 190 }],
  ['约书亚举起手，向后面的人一挥', 'cross', 6, { wave: 1, cx: 60, cy: 186, z: 1.5, flow: 0.2 }],
  ['牵驴的，赶羊的', 'cross', 7, { cx: 190, cy: 184, z: 0.95, flow: 1, wave: 0 }],
  ['一个头发花白的女人', 'crossMid', 7, { kneel: 1, flow: 1, cx: 118, cy: 256, z: 2 }],
  ['那一次，也是干的', 'six', 6, { x: 180, z: 1.3, cx: 210, cy: 160 }],
  ['太阳升高了', 'crossMid', 6, { kneel: 0, flow: 1, cx: 212, cy: 218, z: 2.4 }],
  ['约书亚看着人一群一群走上对岸', 'nebo', 7, { z: 1.3, cy: 160, cx: 180 }],
  ['全以色列人都从干地上过去', 'crossMid', 7, { flow: 2, cx: 210, cy: 156, z: 0.7 }],
  ['最后一只羊也上了岸', 'last', 8, { sheep: 344, z: 1.2, cx: 262, cy: 194 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, CASTS), J = joshuaStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, flat, above, sheep, donkey } = S;
  const br = (now, i = 0) => Math.sin(now * 1.5 + i) * 0.5;
  /** 站着的一排人：[谁, x, 大小, 别的] */
  const row = (list, y, now, o = {}) => list.forEach(([w, x, k = 1, q = {}], i) => person(w, x, y + (i % 2) * 3, { k, breath: br(now, i), ...o, ...q }));

  // ── 河边的斜坡（侧面看）──
  const gy = (x) => 206 + 52 * ramp(x, 40, 330);
  /** 四个祭司抬着柜走在斜坡上，x 是柜的中点 */
  const bearers = (x, now, go) => {
    const st = (n) => (go ? now * 4.6 + n * 1.5 : null), a = gy(x - 92), b = gy(x + 88), at = (u) => gy(x + u);
    for (const [w, u, n] of [['priest3', -76, 2], ['priest4', 66, 3]]) person(w, x + u, at(u) - 5, { k: 0.96, step: st(n), h1: [4, -78] });
    put(x, (a + b) / 2 - 62, 1, () => J.H.ark(0, 0, 1, { pole: 96, shine: 0.35 }), Math.atan2(b - a, 180));
    person('priest2', x - 92, a, { step: st(1), h1: [4, -76] }); person('priest1', x + 88, b, { step: st(0), h1: [4, -76] });
  };
  function bank({ s, now, p, B }) {
    const v = cam(p, now), w = p.water, go = B.p.dip || B.p.x > 30 ? s < 3 : 0; J.air(v, now, 'day', { sun: [120, 24, 15] });
    lens(v, 0.45, () => { box(-1500, 190, 3400, 300, '#c4b27c'); J.farJericho(330, 192, 0.62, 'day'); for (let n = 0; n < 14; n++) S.palm(-120 + n * 46, 194, 0.16 + (n % 3) * 0.03, now); });
    lens(v, 0.75, () => { box(-1500, 200, 3400, 500, w > 0.5 ? '#4f97ae' : '#a08058'); if (w > 0.02 && w <= 0.5) box(-1500, 200, 3400, 500 * w, '#4f97ae'); for (let n = 0; n < 40; n++) { const x = -500 + (((RN[n] * 1300 + now * 26) % 1300) + 1300) % 1300, y = 204 + RN[n + 40] * 34; if (w > 0.5) limb([[x, y], [x + 16, y + 1]], 'rgba(240,248,246,.5)', 1.6); else if (w < 0.02) oval(-500 + RN[n] * 1300, y, 8, 3, '#8a6c4a'); } });
    lens(v, 1, () => {
      const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, gy(x)]); q.push([1900, 900]); poly(q, '#c9ae78');
      const m = [[-300, 900]]; for (let x = 60; x <= 1900; x += 20) m.push([x, gy(x) + 1]); m.push([1900, 900]); poly(m, '#a08058');
      for (let n = 0; n < 60; n++) { const x = 130 + RN[n] * 700, y = gy(x) + 6 + RN[n + 60] * 60; oval(x, y, 5 + RN[n + 90] * 7, 2.6 + RN[n + 90] * 2.4, n % 3 ? '#8a6c4a' : '#b79a70'); }
      for (let n = 0; n < 24; n++) { const x = -400 + n * 21, y = gy(x) + 2; for (const u of [-3, 0, 3]) limb([[x + u, y], [x + u * 1.8, y - 8]], '#8f9a5a', 1.6); }
      bearers(p.x, now, go);
      // 水：从岸边铺向眼前，退的时候往河心收
      const c = lerp(1000, 206, w), wl = 229;
      if (w > 0.01) {
        poly([[c, wl], [c + 60, wl - 3], [2200, wl - 3], [2200, 900], [c - 150, 900], [c - 36, 262]], 'rgba(63,134,160,.93)');
        limb([[c - 150 * 0.5, 330], [c - 36, 262], [c, wl], [c + 60, wl - 3]], 'rgba(244,250,246,.9)', 2.4);
        for (let n = 0; n < 34; n++) { const u = (((RN[n] + now * 0.09) % 1) + 1) % 1, x = c - 30 + u * 640, y = wl + 6 + RN[n + 30] * 90; if (x < c - 20 + (y - wl) * -0.4 + 30) continue; limb([[x, y], [x + 12, y - 1], [x + 22, y + 1]], `rgba(236,246,244,${0.6 * Math.sin(Math.PI * u)})`, 1.8); }
        for (let n = 0; n < 4; n++) { const u = (((n / 4 + now * 0.05) % 1) + 1) % 1; put(c + 20 + u * 560, wl + 18 + n * 13, 1, () => { limb([[-18, 0], [16, -2]], '#5f452f', 3.4); limb([[2, -1], [10, -10]], '#5f452f', 2.4); oval(12, -11, 5, 2.6, '#6f8f55'); }, Math.sin(now * 0.8 + n) * 0.2); }
        if (p.dip > 0.3 && w > 0.6) { const fx = p.x + 94; for (let n = 0; n < 3; n++) { const u = (((now * 0.35 + n / 3) % 1) + 1) % 1; g.beginPath(); g.ellipse(fx, 243, 9 + u * 26, 2 + u * 5, 0, 0, 7); g.strokeStyle = `rgba(248,252,250,${0.8 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); } }
      }
    });
  }
  const river = (time) => ({ now, p }) => {
    const v = cam(p, now); J.jordan(v, now, { time, flood: 1 });
    lens(v, 1, () => {
      // 淹在水里的树，只剩树梢
      const wc = { day: '#4f97ae', dusk: '#7d6086', night: '#2b3e6c' }[time]; for (const [x, y, k] of [[128, 262, 0.62], [286, 254, 0.55], [330, 268, 0.6]]) { J.olive(x, y, k, time); oval(x, y - 6, 34, 13, wc); for (const f of [-1, 1]) limb([[x + f * 26, y - 10 + Math.sin(now * 2 + x) * 0.8], [x + f * 9, y - 15]], 'rgba(240,248,246,.7)', 1.5); }
      if (time !== 'day') for (const [x, k] of [[-20, 0.5], [-96, 0.62], [-190, 0.7]]) S.tent(x, 232, k, 1, '#54485a', '#3c3344');
      if (time === 'dusk') { row([['man', 34, 0.62], ['woman', 12, 0.6]], F, now); person('joshua', p.jx, F, { k: 0.72, sit: 1, seat: 13, nod: 0.1, breath: br(now) }); S.rock(p.jx - 3, F + 2, 0.62); }
      else person('joshua', p.jx, F, { k: 0.72, nod: p.nod, breath: br(now) });
      if (time === 'day') J.folk(-240, 44, 234, 11, now, { k: 1.8, seed: 9 });
    });
  };
  function talk({ now, p }) {
    const v = cam(p, now), two = p.close; J.jordan(v, now, { time: 'day', flood: 1 });
    lens(v, 1, () => {
      const px = lerp(98, 106, two), f = p.turn > 0.5 ? 1 : -1, look = p.look > 0.5 ? 1 : 1, gap = lerp(1, 0.82, two);
      J.folk(-300, 10, 226, 13, now, { k: 1.8, seed: 4 });
      S.rock(px, F + 8, 0.95);
      row([['woman2', px - 150 * gap, 0.86], ['elder', px - 118 * gap, 0.88], ['man2', px - 90 * gap, 0.9], ['woman', px - 64 * gap, 0.86]], F + 6, now, { face: look, nod: p.look > 0.5 ? 0 : -0.14 });
      if (two) { person('brother', px - 186, F + 6, { k: 0.95, nod: -0.1, h1: [2, -92], h2: [-6, -92] }); person('child', px - 188, F - 78, { k: 0.5, sit: 1, seat: 6, nod: -0.1 }); person('child', px - 44, F + 12, { k: 0.56, nod: -0.25 * (1 - p.look) }); }
      const a = p.arm, hi = f > 0 ? [lerp(8, 38, a), lerp(-42, -78, a)] : [lerp(8, 30, a), lerp(-42, -84, a)];
      person('joshua', px, F - 12, { k: 0.95, face: f, h1: hi, breath: br(now) });
    });
  }
  const crossing = ({ now, p }) => {
    const v = cam(p, now); J.jordan(v, now, { time: 'day', dry: 1, heap: 0 });
    const f = p.flow, along = (n, sp) => (((n + now * sp) % 1) + 1) % 1;
    lens(v, 1, () => {
      const pass = (y, n, k, x0, x1, seed) => { for (let i = 0; i < n; i++) { const u = along((i + RN[i + seed] * 0.6) / n, 0.03), x = lerp(x0, x1, u); if (f < 0.9 && x > lerp(-10, 200, f)) continue; J.wee(x, (y ?? 0) + RN[i + seed + 9] * 7, k, ['#c9b48a', '#a8543a', '#5a8a94', '#8f9a5a', '#a86a7a', '#8a6a4a'][i % 6], now + i, { walk: 1, load: i % 4 === 0 }); } };
      if (f > 0.02) pass(222, 22, 1.15, -240, 600, 3);
      const go = p.x < 200 && p.x > 62; J.arkTeam(p.x, 262, now, { k: 0.62, go: go ? 1 : 0, shine: 0.35 });
      if (p.wave > 0.01 || p.x < 203 || f < 0.95) person('joshua', 58, F + 4, { k: 0.74, face: -1, h1: [lerp(8, 24, p.wave), lerp(-42, -108 + Math.sin(now * 5) * 6, p.wave)], breath: br(now) });
      if (f > 0.02) {
        pass(290, 11, 2, -280, 640, 40);
        for (let i = 0; i < 4; i++) { const u = along(i / 4 + 0.1, 0.03), x = lerp(-280, 640, u); if (f < 0.9 && x > 60) continue; if (i % 2) { donkey(x, 306, 0.82, now, { load: 1, go: 1 }); J.wee(x + 40, 306, 2.1, '#8a6a4a', now, { walk: 1 }); } else for (let q = 0; q < 4; q++) sheep(x - q * 26, 308 + (q % 2) * 5, 0.72, now + q); }
      }
      if (p.kneel > 0.02) person('grey', 112, 296, { k: 0.86, sit: p.kneel, seat: 13, lean: 0.62 * p.kneel, nod: 0.25 * p.kneel, h1: [lerp(8, 33, p.kneel), lerp(-42, -3, p.kneel)], breath: br(now) });
    });
  };
  /** 分开的海：x 是中间那条路，open 开多少 */
  const walls = (now, x, open) => {
    const hz = 186; box(-1500, hz, 3400, 800, '#1f4f6f'); for (let n = 0; n < 40; n++) limb([[-500 + RN[n] * 1400, hz + 5 + RN[n + 40] * 90], [-484 + RN[n] * 1400, hz + 5 + RN[n + 40] * 90]], 'rgba(200,226,236,.3)', 1.6);
    if (open < 0.02) return; const w = 120 * open, h = 74 * open;
    poly([[x - 5 * open, hz], [x + 5 * open, hz], [x + w * 1.6, 420], [x - w * 1.6, 420]], '#8a705a');
    for (const f of [-1, 1]) { poly([[x + f * 5 * open, hz], [x + f * 9 * open, hz - 9 * open], [x + f * (w + 44), hz - h], [x + f * (w * 1.6 + 260), hz - h - 40], [x + f * (w * 1.6 + 260), 420], [x + f * w * 1.6, 420]], '#2f7896'); limb([[x + f * 9 * open, hz - 9 * open], [x + f * (w * 0.55 + 20), hz - h * 0.56 + Math.sin(now * 1.6) * 2], [x + f * (w + 44), hz - h], [x + f * (w * 1.6 + 260), hz - h - 40]], 'rgba(240,250,250,.9)', 3.4); for (let n = 1; n < 7; n++) limb([[x + f * (8 + n * 17 * open), hz - n * 9 * open], [x + f * (10 + n * 25 * open), hz + n * n * 5 * open]], 'rgba(170,220,232,.28)', 2.4); }
  };

  return {
    wake({ now, p, s }) { const v = cam(p, now); J.gilgal(v, now, { time: 'dawn', stones: 0, city: 0, fires: 0 }); lens(v, 1, () => { person('joshua', p.x, F, { k: 1, step: s < 3 ? now * 4.6 : null, breath: br(now) }); }); },
    /** 收了帐篷往河边走 */
    trek({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'dawn'); lens(v, 0.6, () => S.ridge(214, 16, '#a8887c', 0.01, 1));
      lens(v, 1, () => {
        flat(222, '#c39a7a'); for (let n = 0; n < 30; n++) oval(-700 + RN[n] * 1800, 232 + RN[n + 50] * 90, 18 + RN[n + 90] * 20, 2.4, 'rgba(98,62,62,.16)');
        const stop = p.hear > 0.7, w = stop ? 0 : 1, d = 30 * p.go; J.folk(-560 + d, 190 + d, 224, 44, now, { k: 1.4, walk: w, seed: 3, time: 'dawn' }); J.folk(-420 + d, 170 + d, 240, 20, now, { k: 2.1, walk: w, seed: 50, time: 'dawn' });
        donkey(150 + d, 254, 0.8, now, { load: 1, go: w }); row([['man2', 178 + d, 0.86], ['woman', 206 + d, 0.82]], 250, now, { step: w ? now * 4.6 : null });
        person('joshua', 240 + d, 250, { k: 1, step: w ? now * 4.6 : null, h1: p.hear > 0.02 ? [lerp(8, 15, p.hear), lerp(-42, -92, p.hear)] : undefined, nod: -0.05 * p.hear });
      });
    },
    river: river('day'), riverDusk: river('dusk'), riverNight: river('night'), talk, talk2: talk,
    camp({ now, p, s }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, city: 0 });
      lens(v, 1, () => { row([['woman2', 252, 0.86], ['elder', 282, 0.9], ['man', 312, 0.92]], F + 2, now, { face: -1 }); person('child', 232, F + 8, { k: 0.52, face: -1, nod: -0.2 }); row([['man2', 60, 0.86, { sit: 1, seat: 13 }]], F + 6, now); S.rock(56, F + 8, 0.7); person('officer', p.ox, F + 4, { k: 1, step: s < 3 ? now * 4.8 : null, h1: [lerp(8, 34, p.arm), lerp(-42, -76 + Math.sin(now * 2) * 3, p.arm)], breath: br(now) }); });
    },
    /** 约柜停在架子上 */
    chest({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, city: 0, tents: 1 });
      lens(v, 1, () => { oval(200, 243, 92, 7, 'rgba(96,66,36,.24)'); for (const x of [150, 250]) box(x - 12, 224, 24, 18, '#9a8f80', 3); J.H.ark(200, 226, 1.15, { shine: 0.7 + 0.08 * Math.sin(now), pole: 96 }); row([['priest2', 66, 0.94]], F, now); row([['priest1', 336, 0.94, { face: -1 }]], F, now); });
    },
    lift({ now, p, s }) {
      const v = cam(p, now); J.jordan(v, now, { time: 'dawn', flood: 1 }); const u = ramp(p.up, 0, 0.45), go = p.off > 0.45 && s < 3.4, x = lerp(-120, -84, ramp(p.off, 0.45, 1));
      lens(v, 1, () => {
        J.folk(-560, -170, 230, 18, now, { k: 1.8, seed: 7, time: 'dawn' });
        if (u >= 0.99) J.arkTeam(x + 60, F, now, { k: 0.72, go: go ? 1 : 0 });
        else { for (const n of [-76, 66]) person(n < 0 ? 'priest3' : 'priest4', -60 + n * 0.72, F - 4, { k: 0.69, lean: 0.75 * (1 - u), h1: [lerp(20, 4, u), lerp(-18, -78, u)] }); J.H.ark(-60, lerp(F - 6, F - 45, u), 0.72, { pole: 96, shine: 0.4 }); for (const n of [88, -92]) person(n < 0 ? 'priest2' : 'priest1', -60 + n * 0.72, F, { k: 0.72, lean: 0.75 * (1 - u), h1: [lerp(20, 4, u), lerp(-18, -76, u)] }); }
        person('joshua', 82, F + 2, { k: 0.86, face: -1, h1: [lerp(30, 8, p.up), lerp(-70, -42, p.up)], breath: br(now) });
      });
    },
    /** 隔开的一千米：右边很小的约柜，左边一大片人 */
    gap({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.6, () => S.ridge(204, 12, '#b5a878', 0.012, 3));
      lens(v, 1, () => {
        flat(208, '#cdb27c'); for (let n = 0; n < 40; n++) oval(-700 + RN[n] * 1800, 218 + RN[n + 50] * 110, 18 + RN[n + 90] * 24, 2.4, 'rgba(112,82,46,.15)');
        poly([[430, 208], [470, 208], [620, 420], [500, 420]], '#4f97ae'); limb([[430, 208], [500, 420]], 'rgba(244,250,246,.8)', 2);
        J.folk(-520, 48, 226, 60, now, { k: 0.8, walk: 1, seed: 2 }); J.folk(-520, 26, 244, 44, now, { k: 1, walk: 1, seed: 80 });
        for (let n = 0; n < 11; n++) oval(76 + n * 23, 246, 4, 1.8, 'rgba(110,74,42,.5)');
        J.arkTeam(p.ark, 246, now, { k: 0.4, go: 1, shine: 0.6 });
      });
    },
    /** 从人群这边望过去 */
    gap2({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'day'); lens(v, 0.55, () => { S.ridge(200, 10, '#b5a878', 0.012, 3); });
      lens(v, 0.7, () => { flat(200, '#cdb27c'); poly([[-900, 203], [1300, 203], [1300, 209], [-900, 209]], '#4f97ae'); J.arkTeam(236 + p.z * 4, 222, now, { k: 0.17, go: 1 }); glow(236 + p.z * 4, 208, 46, 0.55, '255,232,160'); });
      lens(v, 1, () => { flat(236, '#bfa06a'); row([['man', 10, 1.02], ['woman2', 52, 0.96], ['elder', 104, 1], ['man2', 330, 1], ['woman', 376, 0.98]], 272, now, { face: 1, nod: -0.02 }); person('child', 142, 276, { k: 0.6, h1: [30, -76] }); row([['brother', -44, 1.04], ['brother2', 424, 1.02]], 276, now); });
    },
    /** 洗衣服的傍晚 */
    wash({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'dusk', stones: 0, city: 0, fires: 0.8 });
      lens(v, 1, () => {
        for (const [x0, x1, y] of [[96, 250, 150], [-160, 60, 140], [330, 520, 142]]) { for (const x of [x0, x1]) limb([[x, 236], [x, y - 6]], '#5a3a28', 4); limb([[x0, y], [(x0 + x1) / 2, y + 7], [x1, y]], '#d8c39a', 1.6); const m = Math.floor((x1 - x0) / 30); for (let n = 0; n < m - 1; n++) { const x = x0 + 20 + n * 30, w = Math.sin(now * 1.3 + n) * 3, c = ['#e9dcc0', '#8a9ab8', '#c98a6a', '#dfe3d0', '#a86a7a'][(n + 5) % 5]; poly([[x, y + 4], [x + 23, y + 4], [x + 24 + w, y + 44], [x + 1 + w, y + 47]], c); oval(x + 6 + w, y + 52 + (((now * 20 + n * 9) % 26) + 26) % 26, 1, 2, 'rgba(200,220,240,.7)'); } }
        person('woman', 150, F + 6, { k: 0.95, sit: 1, seat: 12, lean: 0.42, h1: [31 + Math.sin(now * 3) * 3, -19], h2: [27 - Math.sin(now * 3) * 3, -19] }); poly([[172, 232], [210, 232], [204, 250], [178, 250]], '#8a5a34'); oval(191, 232, 19, 4, '#7f9fc0');
        person('man', 300, F + 4, { k: 1, face: -1, nod: lerp(0.3, -0.05, 0), lean: 0.06, h1: [lerp(8, 16, p.ask), lerp(-42, -52, p.ask)], breath: br(now) }); person('child', 268, F + 6, { k: 0.6, nod: -0.25, h1: [lerp(6, 24, p.ask), lerp(-42, -70, p.ask)] });
        person('woman2', 40, F + 2, { k: 0.92, h1: [14, -90], h2: [22, -88] });
      });
    },
    voice({ now, p }) {
      const v = cam(p, now); J.jordan(v, now, { time: 'dawn', flood: 1 });
      lens(v, 1, () => { above(100, F - 20, p.light, now); person('joshua', 98, F, { k: 1, nod: lerp(-0.18, 0.35, p.palm), h1: p.palm > 0.01 ? [lerp(8, 25, p.palm), lerp(-42, -56, p.palm)] : undefined, breath: br(now) }); });
    },
    /** 四十年前：摩西举着杖，海分开 */
    sea({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { sun: [120, 24, 13], hills: null });
      lens(v, 1, () => {
        walls(now, 300, p.open); poly([[-1500, 236], [60, 226], [176, 232], [214, 262], [180, 420], [-1500, 420]], '#4c4058'); limb([[60, 226], [176, 232], [214, 262]], 'rgba(230,240,250,.4)', 2);
        for (let n = 0; n < 6; n++) limb([[-200 + ((n * 97 - now * 60) % 700 + 700) % 700, 60 + n * 24], [-150 + ((n * 97 - now * 60) % 700 + 700) % 700, 58 + n * 24]], 'rgba(220,230,250,.2)', 1.6);
        S.staff(146 + 25, 172, 78); limb([[171, 172], [171, 188]], '#8a5a34', 3); person('moses', 146, 238, { k: 0.95, h1: [26, -72], h2: [24, -84] }); person('joshua', 92, 240, { k: 0.86, nod: -0.05, breath: br(now) }); J.folk(-260, 60, 236, 7, now, { k: 2.1, time: 'night', seed: 6 });
      });
    },
    /** 六岁那年，从两道水墙中间走过去 */
    six({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: null });
      lens(v, 0.7, () => { box(-1500, -300, 3400, 560, '#1f5f80'); for (let n = 0; n < 30; n++) limb([[-500 + n * 48, -200], [-490 + n * 48 + Math.sin(now * 0.6 + n) * 6, 240]], 'rgba(150,214,230,.12)', 9); for (let n = 0; n < 6; n++) { const x = (((n * 130 + now * 14) % 700) + 700) % 700 - 120, y = 50 + RN[n] * 110; oval(x, y, 11, 5, n % 2 ? '#e0a05a' : '#a9d0d8'); poly([[x - 9, y], [x - 18, y - 5], [x - 18, y + 5]], n % 2 ? '#e0a05a' : '#a9d0d8'); } });
      lens(v, 1, () => { flat(228, '#7d6654'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 238 + RN[n + 30] * 60, 9, 3, '#6a5446'); J.folk(-300 + p.x, 40 + p.x, 236, 8, now, { k: 2.1, walk: 1, time: 'night', seed: 12 }); person('woman2', p.x + 34, 246, { k: 1, step: now * 4.4, h2: [-22, -46] }); person('six', p.x, 248, { k: 0.58, step: now * 5.4, h1: [16, -82] }); person('man', p.x + 92, 244, { k: 1.02, step: now * 4.4 }); });
    },
    twelve({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, city: 0 });
      lens(v, 1, () => { J.folk(-300, 640, 232, 30, now, { k: 1.8, seed: 5 }); const W = ['man', 'brother', 'eastman', 'man2', 'spy1', 'brother2', 'reuben', 'eastman2', 'simeon', 'judah', 'spy2', 'boaz']; W.forEach((w, i) => { const u = ramp(p.step, i * 0.05, 0.4 + i * 0.05), b = i % 2; person(w, 6 + i * 35, lerp(236, b ? 250 : 262, u), { k: lerp(0.62, 0.8, u), face: i < 6 ? 1 : -1, step: u > 0.02 && u < 0.98 ? now * 5 + i : null, breath: br(now, i) }); }); });
    },
    strike({ now, p }) {
      const v = cam(p, now); J.gilgal(v, now, { time: 'day', stones: 0, city: 0, tents: 0 });
      lens(v, 1, () => {
        [[60, 1.1, 0], [250, 1, 0.25], [-130, 1, 0.1], [440, 1.1, 0.3]].forEach(([x, k, d], i) => { const h = 1 - 0.88 * ramp(p.down, d, d + 0.6); g.save(); g.translate(x, 234); g.scale(1, h); S.tent(0, 0, k, 0, i % 2 ? '#54485a' : '#6a4a4a', i % 2 ? '#3c3344' : '#4c3438'); g.restore(); });
        person('man', 146, F + 2, { k: 0.95, face: -1, lean: 0.35, h1: [32, -42 - 20 * (1 - p.down)], h2: [28, -40] }); person('woman', 334, F + 4, { k: 0.9, face: -1, lean: 0.3, h1: [30, -46], h2: [26, -40] });
        donkey(190, F + 18, 0.9, now, { load: 1 }); person('child', 232, F + 18, { k: 0.56, h1: [14, -60] }); J.folk(-300, 700, 226, 22, now, { k: 0.8, walk: 1, seed: 21 });
      });
    },
    shore: bank, shoreDry: bank,
    hold({ now, p }) {
      const v = cam(p, now); J.jordan(v, now, { time: 'day', flood: 1 });
      lens(v, 1, () => { const q = p.fist; person('joshua', 84, F, { k: 1, lean: 0.05, h1: [lerp(8, 17, q), lerp(-42, -52, q)], breath: br(now) }); const hx = 84 + lerp(8, 17, q), hy = F + lerp(-42, -52, q); oval(hx, hy, 5.4 - q, 5.2 - q * 0.6, '#a56b45'); if (q > 0.5) for (let n = 0; n < 3; n++) limb([[hx + 1.4, hy - 2.6 + n * 2.2], [hx + 4, hy - 2.2 + n * 2.2]], '#7d4c30', 0.8); });
    },
    stop({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'day', flood: 1 - p.dry, dry: p.dry, heap: p.heap }); lens(v, 1, () => { J.arkTeam(20, F + 6, now, { k: 0.5, go: 0 }); }); },
    /** 很远的上游：水立成一堆 */
    adam({ now, p }) {
      const v = cam(p, now), h = 150 * p.heap; J.air(v, now, 'day', { sun: [70, 10, 14] });
      lens(v, 1, () => {
        flat(196, '#b7a670');
        const top = (x) => 238 - h * (0.8 + 0.2 * Math.sin(Math.PI * cl((x + 40) / 330))) + Math.sin(now * 1.5 + x * 0.05) * 2.4;
        const q = [[-60, 240]]; for (let x = -46; x <= 296; x += 9) q.push([x, top(x)]); q.push([312, 240]);
        const w = g.createLinearGradient(0, 80, 0, 240); w.addColorStop(0, '#6fb6c8'); w.addColorStop(1, '#2f738f'); poly(q, w);
        for (let n = 0; n < 26; n++) { const x = -40 + n * 13; limb([[x, top(x) + 9], [x + Math.sin(now * 0.7 + n) * 3, 232]], n % 2 ? 'rgba(24,86,112,.35)' : 'rgba(220,242,246,.3)', 3 + RN[n] * 3); }
        limb(q.slice(1, -1), 'rgba(248,252,250,.95)', 5); for (let n = 0; n < 20; n++) { const x = -40 + n * 17; oval(x, top(x) - 2, 9 + RN[n] * 6, 5 + RN[n + 9] * 3, 'rgba(248,252,250,.8)'); oval(x, 239, 10, 3, 'rgba(240,248,246,.6)'); }
        // 两边的河岸，中间露出来的河底
        poly([[-1500, 206], [-70, 200], [-34, 246], [-150, 420], [-1500, 420]], '#c9ae78'); poly([[1900, 196], [300, 190], [272, 246], [420, 420], [1900, 420]], '#c9ae78'); poly([[-34, 244], [272, 244], [420, 420], [-150, 420]], '#a08058');
        for (let n = 0; n < 44; n++) { const y = 250 + RN[n] * 70, u = (y - 244) / 176; oval(lerp(-28 - u * 116, 266 + u * 148, RN[n + 44]), y, 7 + u * 8, 3 + u * 3, n % 3 ? '#8a6c4a' : '#b79a70'); }
        J.town(372, 214, 0.86, { time: 'day' }); J.folk(286, 352, 236, 6, now, { k: 1.1, face: -1, seed: 8 }); J.reeds(-70, 222, 0.9, now); J.reeds(292, 212, 0.6, now);
      });
    },
    /** 河底的石头和跳进水洼的鱼 */
    bones({ now, p }) {
      const v = cam(p, now), u = p.flip; J.air(v, now, 'day', { sun: null });
      lens(v, 0.7, () => { box(-1500, 178, 3400, 500, '#a88a5e'); for (let n = 0; n < 24; n++) J.reeds(-560 + n * 58, 184, 0.7 + RN[n] * 0.3, now); });
      lens(v, 1, () => {
        flat(192, '#97764f'); for (let n = 0; n < 60; n++) oval(-400 + RN[n] * 1200, 198 + RN[n + 30] * 130, 7 + RN[n + 60] * 9, 3 + RN[n + 60] * 3, n % 3 ? '#85664a' : '#ab8d66');
        for (const [x, y, k, c] of [[70, 246, 1.5, '#8f9294'], [140, 222, 0.9, '#a39a8c'], [330, 250, 1.6, '#9a948a'], [292, 216, 0.8, '#8a8890'], [-20, 220, 1.2, '#a39a8c'], [430, 226, 1.3, '#8a8890']]) { S.rock(x, y, k, c, '#6f6c6a'); oval(x + 4 * k, y + 3, 26 * k, 3, 'rgba(70,46,30,.25)'); limb([[x - 14 * k, y - 12 * k], [x - 5 * k, y - 18 * k]], 'rgba(255,255,255,.5)', 2); }
        oval(238, 246, 52, 10, '#4f97ae'); oval(232, 244, 34, 4, 'rgba(230,246,248,.45)');
        const t = cl(u * 1.05), x = lerp(150, 236, t), y = 236 - Math.abs(Math.sin(t * Math.PI * 2)) * 34 + t * 8, r = Math.sin(now * 14) * 0.5 * (1 - t);
        put(x, y, 1.15, () => { oval(0, 0, 14, 5.6, '#c9d3cf'); poly([[-11, 0], [-21, -7], [-19, 0], [-21, 7]], '#9fb0ac'); poly([[-3, -5], [4, -11], [7, -4]], '#9fb0ac'); oval(9, -1, 1.2, 1.2, '#22303a'); }, r); if (t > 0.9) limb([[214, 247], [236, 250], [258, 247]], '#8fc4d2', 3);
        for (let n = 0; n < 9; n++) oval(186 + n * 15, 262 + (n % 3) * 7, 3, 1.4, 'rgba(120,180,196,.8)');
      });
    },
    cross: crossing, crossMid: crossing,
    /** 摩西站在山上，望着河那边 */
    nebo({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [300, 118, 18], hills: null }); lens(v, 0.35, () => { S.ridge(178, 14, '#8a5a78', 0.012, 2); box(-1500, 178, 3400, 600, '#a87866'); const q = [], r = []; for (let n = 0; n <= 20; n++) { const x = 60 + n * 17 + Math.sin(n * 0.9) * 13, y = 226 - n * 2.1, w = 5 - n * 0.2; q.push([x, y - w]); r.unshift([x, y + w]); } poly([...q, ...r], '#f3c79a'); for (let n = 0; n < 16; n++) S.palm(90 + n * 20, 214 - n * 1.6, 0.1, now); });
      lens(v, 1, () => { poly([[-1500, 236], [40, 226], [150, 222], [214, 232], [252, 262], [300, 420], [-1500, 420]], '#5a3c52'); poly([[150, 222], [214, 232], [252, 262], [300, 420], [220, 420], [196, 262]], '#472f45'); S.staff(178, 172, 30); limb([[178, 172], [178, 230]], '#6b4530', 3); person('mosesold', 154, 228, { k: 1, h1: [24, -56], breath: br(now) }); });
    },
    last({ now, p }) {
      const v = cam(p, now); J.jordan(v, now, { time: 'day', dry: 1, heap: 0 });
      lens(v, 1, () => { J.folk(330, 620, 230, 20, now, { k: 1.7, seed: 14, face: 1 }); J.arkTeam(204, 262, now, { k: 0.62, go: 0 }); person('man2', p.sheep + 40, F + 2, { k: 0.74, face: -1, h1: [26, -44] }); const y = p.sheep < 292 ? lerp(266, 244, cl((p.sheep - 200) / 92)) : 242; sheep(p.sheep, y, 0.95, now * 2); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
