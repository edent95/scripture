// 约翰福音 14 章（讲成故事）：桌边三个人发问。多马问哪一条路，腓力只求看一眼，另一个犹大问为什么不给世界看。耶稣只画成一团光。
import { cl, lerp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, HILL, gospelStage } from './gospel-stage.js';

const ROOM = { cx: 200, cy: 150, z: 1, open: 0, th: 0, look: 0, ph: 0, jd: 0, down: 0.3, lean: 0, lit: 1, wind: 0, bright: 1 };
const START = {
  room: ROOM, begin: { ...ROOM, cx: -90, cy: 165, z: 1.2 }, leave: { ...ROOM, stand: 0, go: 0 },
  house: { cx: 200, cy: 150, z: 0.8, on: 0, come: 0 }, house2: { cx: 214, cy: 130, z: 1, on: 1, come: 0 }, ready: { cx: 200, cy: 150, z: 1, on: 0 },
  fork: { cx: 200, cy: 150, z: 0.9, on: 0 }, first: { cx: 200, cy: 150, z: 1, pull: 0 }, hill: { cx: 160, cy: 150, z: 0.9 },
  healed: { cx: 120, cy: 160, z: 1.2, go: 0 }, child: { cx: 200, cy: 150, z: 0.9, near: 0 }, home: { cx: 200, cy: 150, z: 1, near: 0 },
  city: { cx: 200, cy: 150, z: 0.8 }, dark: { cx: 200, cy: 150, z: 1, go: 0 },
};
export const BEATS = chain(START, [
  ['桌边还空着一个位子', 'begin', 7, { open: 0, cx: 30, cy: 186, z: 1.6 }],
  ['桌上的东西都凉了', 'room', 6, { cx: 200, cy: 150, z: 0.96 }],
  ['多马坐在桌子的一头', 'room', 8, { cx: 330, cy: 178, z: 2.1 }],
  ['你们心里不要烦乱，」耶稣说。「你们信', 'room', 6, { cx: 214, cy: 166, z: 1.35, down: 0 }],
  ['他说起一座房子', 'house', 8, { on: 1, cx: 214, cy: 122, z: 1 }],
  ['一间屋子点上了灯', 'ready', 7, { on: 1, cx: 196, cy: 164, z: 1.35 }],
  ['就会再来，接你们', 'house2', 8, { come: 1, cx: 130, cy: 176, z: 1.5 }],
  ['桌边有人松了一口气', 'room', 6, { cx: 262, cy: 170, z: 1.6 }],
  ['多马愣了一下', 'room', 5, { look: 0.4, cx: 346, cy: 170, z: 2.6 }],
  ['他往两边看了看', 'room', 6, { look: 1, cx: 300, cy: 164, z: 1.5, down: 0.6 }],
  ['怎么能知道那条路呢', 'room', 6, { th: 1, look: 0, cx: 282, cy: 172, z: 1.8, down: 0.3 }],
  ['没有一个说自己知道', 'room', 5, { th: 0.7, down: 1, cx: 120, cy: 174, z: 1.6 }],
  ['一个路口也好', 'fork', 7, { cx: 200, cy: 170, z: 1.2 }],
  ['我是道路，是真理', 'fork', 8, { on: 1, cx: 200, cy: 140, z: 0.95 }],
  ['没有地名', 'room', 6, { th: 0.3, down: 0.2, cx: 270, cy: 164, z: 1.4 }],
  ['多马往桌子那头看', 'room', 7, { th: 0, look: 0, cx: 128, cy: 172, z: 1.7, down: 0 }],
  ['有一个人坐不住了', 'room', 6, { ph: 0.5, cx: 74, cy: 172, z: 2.3 }],
  ['看一眼就好', 'room', 7, { ph: 1, cx: 130, cy: 168, z: 1.6 }],
  ['耶稣转向他', 'room', 6, { lean: -0.35, cx: 142, cy: 176, z: 2, ph: 0.6 }],
  ['腓力记得头一天', 'first', 8, { pull: 1, cx: 210, cy: 164, z: 1.35 }],
  ['他也记得那个山坡', 'hill', 8, { cx: 200, cy: 150, z: 1 }],
  ['那些日子他都在场', 'hill', 6, { cx: 236, cy: 152, z: 2 }],
  ['腓力答不上来', 'room', 6, { ph: 0.3, down: 0.2, cx: 96, cy: 170, z: 1.7 }],
  ['他讲的话不是凭着自己讲的', 'room', 6, { ph: 0, lean: 0, cx: 200, cy: 166, z: 1.25, bright: 1.15 }],
  ['躺了三十八年的人', 'healed', 9, { go: 1, cx: 250, cy: 156, z: 1.25 }],
  ['腓力那天', 'room', 7, { ph: 0, bright: 1, cx: 78, cy: 204, z: 3 }],
  ['他们奉他的名求什么', 'room', 6, { cx: 190, cy: 154, z: 1.05 }],
  ['灯油浅下去了', 'room', 6, { lit: 0.6, cx: 262, cy: 222, z: 3 }],
  ['另外给你们一位帮助者', 'room', 8, { wind: 0.22, cx: 200, cy: 142, z: 1.15 }],
  ['一个孩子还站在门口', 'child', 7, { cx: 280, cy: 172, z: 1.7 }],
  ['我要到你们这里来，」', 'child', 7, { near: 1, cx: 226, cy: 168, z: 1.35 }],
  ['谁爱他，谁就会守', 'room', 6, { wind: 0, cx: 236, cy: 170, z: 1.7 }],
  ['有个一直没出声的人', 'room', 7, { jd: 0.4, cx: 300, cy: 174, z: 2.4 }],
  ['却不向世界显明呢', 'room', 6, { jd: 1, cx: 256, cy: 168, z: 1.6 }],
  ['窗外就是耶路撒冷', 'city', 8, { cx: 226, cy: 166, z: 1.15 }],
  ['在他那里安家', 'home', 8, { near: 1, cx: 220, cy: 164, z: 1.4 }],
  ['刚才说的，是他们要住到', 'home', 7, { cx: 262, cy: 178, z: 2.1 }],
  ['另一个犹大把这句话', 'room', 6, { jd: 0.15, cx: 292, cy: 172, z: 2 }],
  ['这么多话，多马', 'room', 5, { jd: 0, down: 0.5, cx: 344, cy: 176, z: 2.3 }],
  ['父要派圣灵来', 'room', 7, { wind: 0.22, down: 0, cx: 180, cy: 148, z: 1.1 }],
  ['我把平安留给你们', 'room', 8, { wind: 0.05, cx: 222, cy: 172, z: 1.8, bright: 1.15 }],
  ['他们怎么也高兴不起来', 'room', 6, { bright: 1, down: 1, cx: 112, cy: 172, z: 1.7 }],
  ['要发生的是什么，他没有说', 'room', 5, { cx: 304, cy: 170, z: 1.75 }],
  ['这世界的统治者要来了', 'dark', 8, { go: 1, cx: 210, cy: 170, z: 1.5 }],
  ['我们离开这里吧', 'leave', 6, { stand: 1, cx: 200, cy: 146, z: 1.05 }],
  ['大家都站了起来', 'leave', 9, { go: 1, cx: -40, cy: 158, z: 1.1 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X, K) {
  const { limb, box, oval, glow, fade, put, poly, lens, person, sky } = S, { g } = K, N = (c) => X.tone(c, 'night');
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 这个参数还在变：在走 */
  const moving = (p, B, key) => Math.abs((B.p[key] ?? p[key]) - p[key]) > 0.8;
  /** 手里端着的小灯，照着自己 */
  const lamp = (x, y, now, k = 0.9) => { S.oil(x, y, k, now); glow(x, y - 8, 70 * k, 0.35); };
  /** 夜里的城：一层一层的屋顶和窗；near 是最近那排屋顶的 y */
  const roofs = (v, now, { time = 'night', lit: l = 1, moon = [300, 6, 14], temple = 1 } = {}) => {
    sky(time, v, now, { sun: moon, hills: ['#262c5c', '#1f2450'], y: 180 });
    if (temple) lens(v, 0.36, () => { box(-1500, 150, 3400, 60, '#343a6a'); X.A.holy(110, 158, 0.86, time); });
    lens(v, 0.55, () => { for (let n = -20; n < 26; n++) X.A.block(n * 58 + (n % 2) * 8, 214, 54, 30 + RN[n + 50] * 34, { time, lit: RN[n + 80] > 0.35 ? l : 0.1, seed: n + 60, dome: n % 5 === 0, door: 1 }); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 500, N('#8d7a68')); for (let n = -14; n < 20; n++) X.A.block(n * 84 + 6, 262, 78, 38 + RN[n + 90] * 30, { time, lit: RN[n + 130] > 0.4 ? l : 0.1, seed: n + 20, c: n % 2 ? '#dcc59c' : '#c9ab7c' }); });
  };
  /** 路边的一间小屋，门口向右；on 0–1 屋里亮；底 (x, y) */
  const cottage = (x, y, k, on, open = 1, time = 'night') => put(x, y, k, () => {
    const c = X.tone('#d8bd92', time), d = X.tone('#b0926a', time), hole = X.mix(X.tone('#3a2a2c', time), '#ffcf82', cl(on));
    box(-62, -92, 124, 92, c); box(34, -92, 28, 92, d); box(-68, -100, 136, 10, d, 2); for (let n = 0; n < 9; n++) box(-58 + RN[n + 20] * 100, -86 + RN[n + 30] * 78, 13, 2.4, 'rgba(90,64,40,.2)', 1);
    box(-48, -70, 20, 22, hole, 2); if (on > 0.05) { glow(-38, -58, 46, 0.5 * on); glow(4, -30, 80, 0.45 * on); }
    box(-18, -66, 44, 66, d, 2); box(-13, -61, 34, 61, hole); if (open < 0.98) box(-13, -61, 34 * (1 - open), 61, X.tone('#7a5236', time));
  });
  return { lit, moving, lamp, roofs, cottage, N, poly, limb, oval, fade, g, person };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, blind: { ...GOSPEL_FOLK.man, skin: '#ad7449', far: '#96613c', hair: '#2f211c', top: '#6f93a6', cloth: '#6f93a6', shade: '#55748a', sash: '#c2643f', edge: '#d9cba6', wrap: undefined, band: undefined, beard: undefined } /* 和第 9 章同一个人 */, sick38: { ...GOSPEL_FOLK.man, top: '#8fa3ad', cloth: '#8fa3ad', shade: '#6c808a', sash: '#7a5a42', hair: '#8f857a', beard: '#8f857a', edge: '#b9c4c6' } }), X = gospelStage(S, K), J = bits(S, X, K);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam } = S, { lit, moving, lamp, roofs, cottage, N } = J;

  // ── 楼上的屋子 ──
  const cushion = (x, y) => { oval(x, y, 32, 9, '#4a2030'); oval(x, y - 4, 31, 9, '#7a3f52'); oval(x, y - 5, 20, 5, '#8f5064'); };
  function room({ now, p, B }) {
    const v = cam(p, now), st = p.stand ?? 0, go = p.go ?? 0, dn = (k = 1) => 0.34 * p.down * k * (1 - st);
    const who = (name, x, face, order, o = {}) => { const k = cl(go * 1.9 - order * 0.12), x1 = lerp(x, -150 - (x < 200 ? 20 : 0), k), on = k > 0.01 && k < 0.99; if (k >= 0.99) return; person(name, x1, 240, { face: on ? -1 : face, sit: 1 - st, seat: 12, step: on ? now * 6.4 + x : null, breath: Math.sin(now * 1.2 + x) * 0.6, nod: dn(), ...lit(0.38), ...o }); };
    X.supper(v, now, { lit: p.lit, wind: p.wind, table: 1, guests: () => {
      // 门：开着时外面是黑的
      if (p.open < 0.98) box(-179 + 0, 104, 58 * (1 - p.open), 126, N('#8a6040'));
      if (go > 0) return;
      X.jesus(200, 238, now, { h: lerp(LIGHT.sit, LIGHT.stand, st), lean: p.lean, bright: p.bright });
      const ph = p.ph, th = p.th, jd = p.jd;
      who('philipg', 62, 1, 1, { lean: 0.26 * ph, nod: ph > 0.05 ? -0.1 * ph : dn(), h1: ph > 0.03 ? [lerp(17, 20, ph), lerp(-23, -78, ph)] : undefined, h2: undefined });
      who('james', 104, 1, 2); who('peter', 148, 1, 3, { nod: dn(1.4) + 0.12 });
      who('john', 250, -1, 4, { lean: 0.1 });
      who('thaddaeus', 298, -1, 5, { lean: 0.2 * jd, h1: jd > 0.03 ? [lerp(17, 20, jd), lerp(-23, -78, jd)] : undefined, nod: jd > 0.05 ? 0 : dn() });
      { const lk = p.look, f = lk > 0.6 ? (Math.sin(now * 1.7) > 0 ? 1 : -1) : -1; who('thomas', 346, f, 6, { lean: 0.22 * th, nod: th > 0.05 || lk > 0.1 ? -0.08 : dn(), h1: th > 0.03 ? [lerp(17, 20, th), lerp(-23, -78, th)] : undefined, h2: undefined }); }
    } });
    lens(v, 1, () => {
      if (go <= 0) cushion(66, 274);
      if (go > 0) { // 走到桌子前面来，往门口去：光在最前头，多马端着灯在最后
        const at = (x, o) => x - 330 * go + o; X.jesus(at(150, 0), 262, now, { lean: -0.12 });
        for (const [n, x] of [['peter', 196], ['john', 232], ['philipg', 270], ['thaddaeus', 308], ['thomas', 352]]) person(n, at(x, 0), 264, { face: -1, step: moving(p, B, 'cx') || go < 0.99 ? now * 6.2 + x : null, nod: 0.12, ...lit(0.4), ...(n === 'thomas' ? { h1: [24, -56] } : {}) });
        lamp(at(352, 0) - 25, 264 - 58, now);
      }
    });
  }
  // ── 有许多住处的家 ──
  function house({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#262c5c', '#1f2450'], y: 196 });
    lens(v, 0.9, () => {
      box(-1600, 210, 3600, 900, '#262d50'); poly([[200, 214], [250, 214], [80, 420], [-160, 420]], '#4a4a72');
      glow(230, 110, 260, 0.35 * p.on, '255,200,120');
      let i = 0; for (const [x, y, w, h] of [[60, 214, 330, 74], [96, 140, 260, 62], [140, 78, 176, 56]]) { box(x, y - h, w, h, X.mix(N('#e2cca4'), '#c9a070', 0.4 * p.on)); box(x + w - 26, y - h, 26, h, X.mix(N('#bd9f76'), '#a07c54', 0.3 * p.on)); box(x - 7, y - h - 9, w + 14, 10, N('#efe2c6'), 2);
        const m = Math.floor(w / 42); for (let n = 0; n < m; n++) { const u = x + 14 + n * ((w - 40) / Math.max(1, m - 1)), on = cl(p.on * 1.7 - RN[i + 12] * 0.7), top = y - h + 20; i++; g8(u, top, 18, h - 34, on, now); } }
      box(212, 160, 34, 54, X.mix(N('#5a3f32'), '#ffd58a', p.on), 2); glow(229, 190, 70, 0.6 * p.on);
    });
    lens(v, 1, () => { if (p.come > 0.01) { const u = p.come, x = lerp(224, 118, u), y = lerp(216, 254, u); X.jesus(x, y, now, { h: lerp(60, 104, u), lean: -0.1 }); }
      for (const [n, x] of [['thomas', 60], ['philipg', 24], ['john', -10]]) person(n, x, 254, { ...lit(0.5 * p.come), h1: p.come > 0.6 && n === 'thomas' ? [20, -50] : undefined }); });
  }
  const g8 = (x, y, w, h, on) => { box(x - 3, y - 3, w + 6, h + 6, N('#a08c78'), 2); box(x, y, w, h, X.mix('#2a2440', '#ffd08a', on), 1); if (on > 0.1) glow(x + w / 2, y + h / 2, 30, 0.35 * on); };
  function ready({ now, p }) {
    const v = cam(p, now); S.wash([X.mix('#2a2140', '#8a6248', p.on), X.mix('#332848', '#a57a56', p.on)], -60, 230);
    lens(v, 1, () => {
      box(-1600, 186, 3600, 46, X.mix('#2a2038', '#80563c', p.on)); box(-1600, 230, 3600, 900, X.mix('#241c34', '#8a5f42', p.on)); for (let n = -14; n < 22; n++) limb([[n * 86, 232], [(n * 86 - 200) * 1.7 + 200, 340]], 'rgba(40,24,34,.22)', 1.5);
      box(20, 82, 76, 150, X.mix('#3a2c48', '#c9a070', p.on), 2); box(30, 92, 56, 140, '#141a3c'); S.put(30, 92, 1, () => { for (let n = 0; n < 9; n++) oval(6 + RN[n] * 44, 6 + RN[n + 20] * 70, 1, 1, '#f1ecd8'); }); poly([[96, 82], [122, 70], [122, 246], [96, 232]], X.mix('#2a2038', '#7a5236', p.on)); // 开着的门
      box(292, 100, 40, 48, X.mix('#3a2c48', '#c9a070', p.on), 2); box(298, 106, 28, 36, '#141a3c');
      X.A.matt(230, 246, 1.5); poly([[176, 240], [186, 224], [214, 224], [212, 240]], '#c9d0dc'); box(330, 196, 44, 36, X.mix('#2a2038', '#9a6d47', p.on), 2); S.jar(388, 238, 1.2, X.mix('#4a2c38', '#c2713f', p.on));
      if (p.on > 0.02) S.oil(352, 196, 1.4, now, p.on); glow(352, 180, 220 * p.on, 0.45 * p.on);
      X.jesus(296, 244, now, { a: 1, to: [348, 186], grip: Math.sin(Math.PI * cl(p.on)) });
    });
  }
  // ── 岔路口：四条路，不知道是哪一条 ──
  function fork({ now, p }) {
    const v = cam(p, now); S.sky('night', v, now, { sun: null, hills: ['#262c5c', '#1f2450'], y: 176 });
    lens(v, 0.9, () => {
      box(-1600, 176, 3600, 900, '#232a4c'); const road = (x0, x1, c) => poly([[x1 - 3, 178], [x1 + 3, 178], [lerp(x1, 200, 0.55) + 14, 206], [246, 262], [330, 420], [70, 420], [154, 262], [lerp(x1, 200, 0.55) - 14, 206]], c);
      for (const x of [-190, 60, 350, 590]) road(0, x, '#4c4f78'); if (p.on > 0.02) fade(p.on, () => { poly([[196, 178], [204, 178], [246, 262], [330, 420], [70, 420], [154, 262]], '#caa868'); poly([[198, 178], [202, 178], [228, 262], [284, 420], [116, 420], [172, 262]], '#f0d494'); });
      for (const [x, k] of [[-40, 0.5], [130, 0.4], [270, 0.42], [470, 0.55], [-300, 0.7], [700, 0.7]]) X.olive(x, 196, k, now, 'night');
      for (const [x, y] of [[70, 238], [330, 240], [-60, 246]]) S.rock(x, y, 0.8, '#575a80', '#43466a');
    });
    lens(v, 1, () => { X.jesus(200, 226, now, { a: p.on, h: 96 }); person('thomas', lerp(204, 256, p.on), 262, { face: p.on > 0.3 ? -1 : Math.sin(now * 1.5) > 0 ? 1 : -1, h1: [22, -62], ...lit(0.6 * p.on) }); lamp(lerp(204, 256, p.on) + (p.on > 0.3 ? -23 : Math.sin(now * 1.5) > 0 ? 23 : -23), 200, now); });
  }
  // ── 腓力记得的那些日子 ──
  function first({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'day', boat: 0, nets: 1, far: 2 });
    lens(v, 1, () => { X.jesus(286, 246, now); const u = p.pull; person('philipg', lerp(120, 226, u), 246, { step: u < 0.97 ? now * 7 : null, lean: 0.16, h1: [30, -66], h2: [-22, -48], ...lit(0.4) }); person('bartholomew', lerp(76, 184, u), 246, { step: u < 0.97 ? now * 7 + 1 : null, h1: [19, -48], lean: -0.1 }); });
  }
  function hill({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 60, lake: 1 });
    lens(v, 1, () => { X.jesus(286, HILL.y(286), now, { lean: -0.12 }); person('philipg', 226, HILL.y(226), { h1: [15, -60], h2: [18, -56], nod: 0.25, ...lit(0.4) }); person('andrew', 346, HILL.y(346), { face: -1 }); X.basket(184, HILL.y(184) + 6, 1, { loaf: 6 }); X.basket(140, HILL.y(140) + 14, 1, { loaf: 5 }); X.basket(94, 262, 1.1, { loaf: 6 }); });
  }
  function healed({ now, p }) {
    const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 16 });
    lens(v, 1, () => { X.go('sick38', 40, 190, p.go, 246, now, { h1: [10, -84], h2: [4, -80] }); { const x = lerp(40, 190, cl(p.go)); X.A.matt(x - 12, 246 - 82, 0.95, 1); }
      person('blind', 318, 246, { face: 1, nod: -0.42, h1: [20, -92], h2: [15, -88], lean: -0.06 }); limb([[282, 247], [330, 250]], '#8a5a34', 3); person('levi', 392, 246, { face: -1 }); });
  }
  // ── 门口的孩子；来人的家 ──
  const yardNight = (v, now) => { S.sky('night', v, now, { sun: [70, 14, 13], hills: ['#262c5c', '#1f2450'], y: 190 }); lens(v, 0.6, () => { box(-1500, 200, 3400, 900, '#232a4c'); for (const [x, k] of [[-120, 0.7], [40, 0.6], [150, 0.55], [500, 0.8], [640, 0.7]]) X.olive(x, 208, k, now, 'night'); }); lens(v, 1, () => { S.flat(230, '#2a3152'); poly([[-1600, 240], [330, 240], [350, 250], [330, 262], [-1600, 266]], '#4a4d78'); for (let n = 0; n < 50; n++) { const x = -640 + RN[n] * 1640; limb([[x, 280 + (n % 4) * 6], [x + 1, 272 + (n % 4) * 6]], '#3d4a6a', 1.8); } }); };
  function child({ now, p }) {
    const v = cam(p, now); yardNight(v, now);
    lens(v, 1, () => { cottage(330, 242, 1.35, 0.25); X.jesus(lerp(-60, 214, p.near), 252, now, { lean: 0.12, a: cl(p.near * 5) }); person('boy', 322, 248, { k: 0.62, face: -1, h1: p.near > 0.5 ? [24, -60] : [18, -46], ...lit(0.6 * p.near) }); });
  }
  function home({ now, p }) {
    const v = cam(p, now); yardNight(v, now);
    lens(v, 1, () => { const u = p.near, x = lerp(20, 330, cl(u * 1.02)); cottage(320, 242, 1.5, 0.12 + 0.88 * cl(u * 3 - 2)); if (u < 0.97) X.jesus(x, 250, now, { lean: 0.12, a: cl((0.97 - u) * 12) }); person('farmer', 278, 250, { face: u > 0.8 ? 1 : -1, h1: [u > 0.8 ? 20 : 26, -58], ...lit(0.6 * cl(u * 2)) }); });
  }
  function city({ now, p }) { const v = cam(p, now); roofs(v, now); lens(v, 0.8, () => { X.A.crowd(-160, 560, 268, 18, now, { k: 1, time: 'night', seed: 12, spread: 8 }); }); }
  function dark({ now, p }) { const v = cam(p, now); roofs(v, now, { lit: 0.12, moon: null }); lens(v, 0.8, () => { box(-1500, 262, 3400, 500, N('#8d7a68')); for (let n = 0; n < 5; n++) { const x = lerp(-60, 190, p.go) + n * 26, y = 276 + (n % 2) * 4; X.A.little(x, y, 1.35, '#2c2a4c', { arm: n % 2 ? 0 : 1, skin: '#6a4638' }); if (n % 2 === 0) X.A.torch(x + 8, y - 34, 0.6, now, 1); } }); }
  return { room, begin: room, leave: room, house, house2: house, ready, fork, first, hill, healed, child, home, city, dark };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
