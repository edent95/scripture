// 《启示录》第 2 章，「讲成故事」的写法：约翰在岛上写前四封信。每封信演成收信那座城里的一个小场面：以弗所的老妇人和一根门闩，士每拿的码头工人，别迦摩的石匠和一个空位子，推雅推喇的染坊和最好的一把椅子。
// 说话的那一位（耶稣）只画成一团立着的白光。岛、灯台、写字在 patmos-stage.js；以弗所那间屋子和第 1 章是同一间。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { PRISON, UPPER } from './acts-stage.js';
import { ISLE, LAMPS, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const dye = (base, c, d, more = {}) => ({ ...base, top: c, cloth: c, shade: d, ...more });
const FOLKS = {
  ...PATMOS_FOLK,
  reader: dye(FOLK.john, '#c9703f', '#a35530', { sash: '#e9dcc0', hair: '#2a1c1a' }), courier: { ...FOLK.man2, gown: 0 },
  grandma: dye(FOLK.woman, '#6f6a8f', '#565270', { hair: '#cfc6ba', wrap: '#c9c4dc', band: '#565270' }), young: dye(FOLK.woman, '#6f6a8f', '#565270', { wrap: '#c9c4dc', band: '#565270' }),
  porter: dye(FOLK.man, '#7d8f6a', '#5f7050', { sash: '#c9a26a', gown: 0 }), kid: dye(FOLK.child, '#d98a5a', '#b56c40', { sash: '#f0d9a0' }),
  mason: dye(FOLK.man, '#b9b0a0', '#938a7a', { sash: '#8a4a34', gown: 0, hair: '#4a3a30', beard: '#4a3a30' }), mate: dye(FOLK.man2, '#a85a48', '#82402f', { wrap: '#e6cf9a', band: '#82402f' }),
  balak: FOLK.balak, balaam: FOLK.balaam,
  dyer: dye(FOLK.woman, '#a8743f', '#85592c', { sash: '#f3ead2', wrap: '#e8d6b0', band: '#85592c' }), lady: dye(FOLK.woman, '#7a2f6a', '#5c2050', { sash: '#f0c46a', edge: '#f4cf7d', wrap: '#c98ab8', band: '#f0c46a' }),
};
const ROOM = { cx: 200, cy: 150, z: 0.9, up: 1, stand: 0, gx: 50, bar: 1, open: 0, nod: 0, low: 0 };
const YARD = { cx: 200, cy: 150, z: 0.95, cup: 1, set: 0, low: 0, call: 0, gone: 0, dusk: 0 };
const DYE = { cx: 200, cy: 150, z: 0.95, x: 326, stir: 1, look: 0, wipe: 0, day: 0 };
const START = {
  desk: { cx: 270, cy: 160, z: 1.2, one: 1, stop: 0 }, slow: { cx: 262, cy: 170, z: 1.5, one: 1, stop: 1 }, wait: { cx: 262, cy: 170, z: 1.4, one: 1, stop: 1 }, done: { cx: 250, cy: 170, z: 1.4, one: 1, stop: 1 },
  page1: { cx: 110, cy: 116, z: 1.5, lines: 0.04 }, page2: { cx: 130, cy: 130, z: 1.2, lines: 0.5 }, page3: { cx: 150, cy: 150, z: 1.5, lines: 0.6 },
  room: ROOM, roomLate: { ...ROOM, stand: 0 }, soup: { cx: 200, cy: 160, z: 1.1, give: 0 }, barred: { cx: 200, cy: 160, z: 1.1, lean: 0 },
  seven: { cx: 200, cy: 150, z: 0.8, gone: 0 }, eden: { cx: 200, cy: 150, z: 0.9, ripe: 0 },
  port: { cx: 200, cy: 130, z: 0.85 }, dock: { cx: 200, cy: 150, z: 1, turn: 0, hug: 0, wake: 0 }, cell: { cx: 200, cy: 150, z: 0.9, m: 0, crown: 0, in: 0 },
  mount: { cx: 200, cy: 140, z: 0.8 }, yard: YARD, yardLate: { ...YARD, low: 1, cup: 0, dusk: 1 }, feast: { cx: 200, cy: 150, z: 0.9 }, balak: { cx: 120, cy: 130, z: 1, bait: 0, trip: 0 }, sword: { cx: 200, cy: 140, z: 0.9, out: 0 }, manna: { cx: 200, cy: 150, z: 0.9, fall: 0 }, palm: { cx: 200, cy: 150, z: 1.05, flip: 0 },
  dye: DYE, bring: { cx: 230, cy: 160, z: 1.2, x: 360 }, dye2: { ...DYE, stir: 0, look: 1 }, dye3: { ...DYE, stir: 0, look: 1, day: 0.6 }, bed: { cx: 200, cy: 150, z: 1, dim: 0 }, all: { cx: 200, cy: 150, z: 0.7 }, pots: { cx: 200, cy: 170, z: 1.1, smash: 0 },
  coast: { cx: 200, cy: 150, z: 1, go: 0 }, last: { cx: 200, cy: 146, z: 1, lit: 4 },
};
export const BEATS = chain(START, [
  ['约翰蘸好了墨', 'desk', 8, { cx: 286, cy: 164, z: 1.35 }],
  ['那一位念一句', 'page1', 8, { cx: 130, cy: 116, z: 1.3, lines: 0.16 }],
  ['后来信送到以弗所', 'room', 7, { cx: 190, cy: 158, z: 1.05 }],
  ['念信的年轻人抬眼一看', 'room', 7, { cx: 110, cy: 176, z: 1.7, nod: 1 }],
  ['这些年常有外地人来', 'barred', 7, { cx: 190, cy: 164, z: 1.05 }],
  ['有人长长地出了一口气', 'room', 7, { cx: 240, cy: 146, z: 1.6 }],
  ['约翰的笔慢了下来', 'slow', 7, { cx: 262, cy: 178, z: 2 }],
  ['你把你起初的爱丢下了', 'room', 7, { cx: 246, cy: 134, z: 2.2, low: 1 }],
  ['那时候这扇门不上闩', 'soup', 8, { cx: 176, cy: 172, z: 1.45, give: 1 }],
  ['他们隔着门板', 'barred', 7, { cx: 172, cy: 168, z: 1.7, lean: 1 }],
  ['要记得你是从哪里跌下来的', 'room', 7, { cx: 40, cy: 196, z: 2.1, low: 1 }],
  ['会空出一个位置', 'seven', 9, { cx: 250, cy: 156, z: 1, gone: 1 }],
  ['吃生命树上的果子', 'eden', 8, { cx: 206, cy: 124, z: 1.15, ripe: 1 }],
  ['把门闩抽出来', 'roomLate', 9, { cx: -90, cy: 160, z: 1.25, stand: 1, gx: -112, bar: 0, open: 1 }],
  ['第二封给士每拿', 'wait', 7, { cx: 320, cy: 158, z: 1.5 }],
  ['来听信的人却住在最窄的巷子里', 'port', 8, { cx: 214, cy: 186, z: 1.45 }],
  ['码头工人抱着睡着的女儿', 'dock', 7, { cx: 200, cy: 170, z: 1.35, turn: 1 }],
  ['他看了看自己的屋子', 'dock', 7, { cx: 260, cy: 150, z: 1.1, turn: 1 }],
  ['不要怕你将要受的苦', 'dock', 8, { cx: 110, cy: 160, z: 1.7, turn: 1 }],
  ['把女儿抱紧了一点', 'dock', 6, { cx: 214, cy: 186, z: 2.5, turn: 1, hug: 1 }],
  ['他在心里先走了进去', 'cell', 9, { cx: 190, cy: 160, z: 1.15, m: 4, in: 1 }],
  ['划到第十道', 'cell', 8, { cx: 216, cy: 150, z: 2, m: 10, in: 1 }],
  ['我就把生命的冠冕赐给你', 'cell', 8, { cx: 200, cy: 130, z: 1.2, m: 10, in: 1, crown: 1 }],
  ['女儿醒了', 'dock', 8, { cx: 216, cy: 186, z: 2.1, turn: 1, wake: 1 }],
  ['第三个名字是别迦摩', 'page2', 7, { cx: 160, cy: 140, z: 1.7, lines: 0.56 }],
  ['别迦摩修在高山上', 'mount', 9, { cx: 206, cy: 110, z: 1.1 }],
  ['信在半山腰一个石匠的院子里念', 'yard', 7, { cx: 200, cy: 160, z: 1 }],
  ['那是安提帕从前坐的', 'yard', 8, { cx: 200, cy: 186, z: 1.9 }],
  ['把空位前面的杯子扶正', 'yard', 7, { cx: 190, cy: 200, z: 2.7, set: 1, cup: 0 }],
  ['坐在桌尾的石匠', 'yard', 7, { cx: 326, cy: 178, z: 1.9, low: 1, cup: 0 }],
  ['他去吃了同行的酒席', 'feast', 8, { cx: 214, cy: 164, z: 1.2 }],
  ['巴兰是很久以前的一个术士', 'balak', 12, { cx: 212, cy: 158, z: 1.12, bait: 1, trip: 1 }],
  ['用我口里的剑和他们交战', 'sword', 8, { cx: 236, cy: 130, z: 1.05, out: 1 }],
  ['墙外有人喊石匠的名字', 'yardLate', 8, { cx: 330, cy: 160, z: 1.35, call: 1 }],
  ['我要把那隐藏的吗哪赐给他', 'manna', 8, { cx: 190, cy: 170, z: 1.15, fall: 1 }],
  ['石匠替别人刻了半辈子名字', 'palm', 9, { cx: 206, cy: 156, z: 1.3, flip: 1 }],
  ['信在染坊里念', 'dye', 8, { cx: 220, cy: 150, z: 0.92 }],
  ['染坊的女主人一边搅布一边听', 'dye', 7, { cx: 330, cy: 170, z: 1.7 }],
  ['木棍停在了锅里', 'dye', 6, { cx: 340, cy: 186, z: 2.3, stir: 0, look: 0 }],
  ['坐在当中最好的一把椅子上', 'dye', 7, { cx: 196, cy: 164, z: 1.8, stir: 0, look: 1 }],
  ['染坊的女主人搬来给她坐的', 'bring', 8, { cx: 250, cy: 166, z: 1.35, x: 262 }],
  ['所有的人都看着那把椅子', 'dye2', 7, { cx: 180, cy: 160, z: 1.15 }],
  ['我要把她扔在床上', 'bed', 7, { cx: 200, cy: 160, z: 1.2, dim: 1 }],
  ['再下面一句更重', 'page3', 7, { cx: 170, cy: 156, z: 2, lines: 0.66 }],
  ['众教会就都知道', 'all', 9, { cx: 190, cy: 160, z: 0.82 }],
  ['朝那把椅子走过去', 'dye3', 9, { cx: 262, cy: 164, z: 1.5, x: 254, wipe: 1 }],
  ['像打碎陶器一样', 'pots', 8, { cx: 200, cy: 184, z: 1.25, smash: 1 }],
  ['我还要把晨星赐给他', 'dye3', 8, { cx: 430, cy: 120, z: 1.5, x: 254, day: 1 }],
  ['约翰才留意到', 'coast', 9, { cx: 200, cy: 146, z: 1.25, go: 1 }],
  ['约翰甩了甩发酸的手', 'done', 7, { cx: 240, cy: 168, z: 1.5 }],
  ['下一个是撒狄', 'last', 8, { cx: 256, cy: 142, z: 1.7, lit: 4 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A, curve } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, oil } = S, { tone, mix } = A;
  const john = (x, y, o) => person('johnold', x, y, o);
  /** 一个城市里的念信人 */
  const read = (who, x, y, u = 1, o = {}) => { person(who, x, y, { h1: [24, -62], h2: [20, -58], nod: 0.12, ...o }); A.scroll(x + 24 * (o.face ?? 1), y - 63, 0.74 * u, 0.7); };
  /** 约翰坐在石板前写；那一位的光站在石板那一头 */
  const desk = (time) => ({ now, p }) => {
    const v = cam(p, now), w = 1 - p.stop; R.isle(v, now, { time, still: 0.5 }); lens(v, 1, () => {
      glow(340, 150, 230, 0.4 * p.one, '255,246,216'); R.the(372, 246, now, { h: 120, a: p.one }); const hx = lerp(48, 54 + Math.sin(now * 1.6) * 4, w), hy = lerp(-54, -42 + Math.cos(now * 3.1) * 1, w);
      john(ISLE.seat, 246, { sit: 1, seat: 18, lean: lerp(0.08, 0.2, w), nod: lerp(0.06, 0.2, w), h1: [hx, hy], h2: [34, -34], rim: 0.35 * p.one, rimC: '255,246,220' }); R.desk(now, { open: 1, time }); limb([[ISLE.seat + hx, 246 + hy - 4], [ISLE.seat + hx + 10, 246 + hy - 16]], '#c99a5a', 2.4); limb([[206, 246], [212, 190]], '#7a5232', 3.2);
    });
  };
  const page = (time) => ({ now, p }) => R.page(cam(p, now), now, { lines: p.lines, hand: 1, light: 0.7, time });
  /** 木门扇：左上角 (x, y)，宽 w 高 h */
  const planks = (x, y, w, h, c = '#7a5236', d = '#5d3c28') => { box(x, y, w, h, c, 2); for (let n = 1; n < 5; n++) limb([[x + w * n / 5, y + 3], [x + w * n / 5, y + h - 2]], d, 1.6); for (const u of [0.2, 0.78]) box(x + 2, y + h * u, w - 4, 5, d); };

  // ── 以弗所 ──
  const room = ({ now, p }) => {
    const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 1, temple: 0 });
    lens(v, 1, () => {
      const F = UPPER.floor, X0 = UPPER.door, sit = (w, x, f, o = {}) => person(w, x, F + 4, { face: f, sit: 1, seat: 10, legs: 'cross', k: 0.94, ...o }), q = p.open;
      // 门：外面是夜里的街
      box(X0 - 29, 104, 58, 126, '#1f2a58'); box(X0 - 29, 196, 58, 34, '#3a3560'); for (const [u, w, h] of [[-26, 18, 40], [-4, 14, 28], [14, 15, 48]]) { box(X0 + u, 198 - h, w, h, '#2f2c54'); box(X0 + u + 5, 206 - h, 4, 6, '#e8b56a'); } oval(X0 + 6, 122, 1.4, 1.4, '#f1ecd8'); oval(X0 - 16, 116, 1, 1, '#f1ecd8');
      planks(X0 - 29, 104, lerp(58, 12, q), 126); if (p.bar > 0.5) { box(X0 - 36, 164, 72, 8, '#b98d5a', 2); } else { put(X0 + 48, 229, 1, () => limb([[0, 0], [4, -70]], '#b98d5a', 7)); }
      const nod = (n) => 0.05 + p.nod * 0.12 * (1 + Math.sin(now * 3 + n)) + p.low * 0.2;
      sit('man2', -30, 1, { nod: nod(0) }); sit('woman2', 8, 1, { nod: nod(1) });
      if (p.stand < 0.04) sit('grandma', 50, 1, { nod: p.low * 0.2 }); else { const go = p.gx > -110 && p.gx < 48; person('grandma', p.gx, F + 2, { face: -1, sit: cl(1 - p.stand * 3), seat: lerp(24, 10, cl(1 - p.stand * 3)), step: go ? now * 4 : null, lean: 0.1, h1: go ? [12, -50] : [25, -66] }); }
      sit('man', 92, 1, { nod: nod(2) }); sit('child', 128, 1, { k: 0.7 }); sit('elder', 330, -1, { nod: nod(3) }); sit('woman', 372, -1, { nod: nod(4) }); sit('servant', 414, -1); sit('man', 458, -1);
      box(278, F - 34, 34, 34, '#7a5236', 3); oil(295, F - 34, 1.4, now, 1); glow(276, F - 70, 110, 0.4);
      person('reader', 246, F + 4, { face: -1, nod: 0.06 + p.low * 0.2, h1: [24, -62], h2: [20, -58] }); A.scroll(222, F - 59, 0.74, 0.7);
    });
  };
  /** 同一扇门的外面：从前开着，端着热汤的人站在门口；现在关着，只有门底下一线光 */
  const porch = (open) => ({ now, p }) => {
    const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#5d4668', '#4a3a5c'] }); lens(v, 0.7, () => { for (let n = -9; n < 12; n++) A.block(n * 92 - 300 + (n > 1 ? 480 : 0), 230, 74, 54 + RN[n + 20] * 34, { time: 'dusk', lit: n % 2 ? 0.8 : 0, seed: n + 40 }); });
    lens(v, 1, () => {
      A.paving(238, '#c9b294', 'dusk', 80); box(96, 30, 330, 210, tone('#dcc3a0', 'dusk')); box(88, 22, 346, 14, tone('#b99a78', 'dusk'), 2); for (let n = 0; n < 16; n++) box(108 + RN[n + 5] * 296, 50 + RN[n + 25] * 170, 18, 3, 'rgba(90,50,60,.16)', 1);
      box(326, 92, 44, 50, '#4a2f38', 3); box(330, 96, 36, 42, open ? '#ffcf82' : '#9a6a4a', 2); limb([[348, 96], [348, 138]], '#5d3c28', 3);
      box(190, 104, 76, 136, tone('#b99a78', 'dusk'), 3); box(180, 236, 96, 8, tone('#e6d3b0', 'dusk'), 2);
      if (open) { box(198, 112, 60, 125, '#ffd79a'); box(198, 200, 60, 37, '#c98a58'); glow(228, 170, 150, 0.7, '255,206,130'); planks(258, 108, 16, 130); person('young', 218, 238, { face: -1, h1: [30, -62], h2: [27, -58], lean: 0.12 }); const bx = lerp(188, 172, p.give); put(bx, 172, 1, () => { curve([[-13, -4], [-10, 9, 0, 9], [10, 9, 13, -4]], '#b8683c'); oval(0, -4, 13, 3.6, '#f0c987'); for (let n = 0; n < 3; n++) { const u = (((now * 0.5 + n / 3) % 1) + 1) % 1; limb([[-5 + n * 5, -9 - u * 18], [-3 + n * 5 + Math.sin(now * 2 + n) * 3, -16 - u * 18]], `rgba(255,250,236,${0.6 * (1 - u)})`, 2.4); } }); person('courier', 138, 243, { h1: [lerp(16, 30, p.give), lerp(-46, -64, p.give)], h2: [lerp(10, 24, p.give), lerp(-42, -62, p.give)], lean: 0.08 }); } else {
        planks(198, 112, 60, 125); limb([[200, 237], [256, 237]], '#ffd08a', 2.6); glow(228, 238, 50, 0.6); box(218, 150, 20, 12, '#3a2622', 1); if (p.lean > 0.1) { box(220, 152, 16, 8, '#ffd08a'); glow(228, 156, 34, 0.7 * p.lean); }
        person('courier', lerp(140, 166, p.lean), 243, { lean: 0.12 * p.lean, h1: [19, -50], h2: [15, -44], nod: -0.04 }); const x = lerp(140, 166, p.lean); box(x + 4, 184, 21, 16, '#a8895a', 5); limb([[x + 5, 191], [x + 24, 192]], '#6b4a30', 1.8); }
    });
  };
  /** 七个灯台，有一个被挪走 */
  const seven = ({ now, p }) => { const v = cam(p, now), q = p.gone; wash(['#120f2a', '#2a2148', '#6a4a60']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 1, () => { box(-1600, 226, 3600, 1300, '#43344f'); R.the(LAMPS.mid, LAMPS.floor, now, { h: 124, to: q > 0.02 && q < 0.98 ? [272, 170 - q * 40] : null, grip: 1 }); R.SPOTS.forEach(([x, y, h], n) => { if (n === 4) { g.save(); g.translate(x, y); g.scale(1, 0.2); oval(0, 0, 26, 26, 'rgba(18,12,34,.5)'); g.restore(); R.stand(x, y - q * 70, h, now, 1 - q, cl(1.2 - q * 1.2)); } else R.stand(x, y, h, now, 1); }); }); };
  const eden = ({ now, p }) => { const v = cam(p, now); wash(['#5f9fb0', '#bfe0c8', '#fbeec0']); lens(v, 0.3, () => { S.ridge(176, 30, '#8fbf9a', 0.012, 2); }); lens(v, 0.55, () => { S.ridge(200, 16, '#6fa878', 0.018, 1); for (let n = -8; n < 14; n++) S.tree(n * 74 + 20, 208, 0.62 + RN[n + 30] * 0.3, '#4f9468', '#3b7a55'); }); lens(v, 1, () => {
    S.flat(226, '#7fb573'); curve([[-600, 300], [60, 250, 150, 262], [260, 276, 330, 250], [420, 236, 900, 240], [900, 262, 440, 266], [340, 300, 200, 300], [40, 300, -600, 380]], '#8fd0dc'); for (let n = 0; n < 9; n++) limb([[-80 + n * 60, 272 + Math.sin(n) * 8], [-50 + n * 60, 271 + Math.sin(n) * 8]], 'rgba(255,255,255,.6)', 2);
    glow(206, 90, 210, 0.7, '255,240,180'); curve([[186, 240], [196, 190, 188, 130], [206, 118, 224, 130], [216, 190, 230, 240]], '#7a5238'); for (const [a, b] of [[[200, 150], [140, 92]], [[212, 146], [276, 88]], [[206, 134], [206, 70]]]) limb([a, b], '#7a5238', 10); for (const [x, y, r, c] of [[136, 86, 42, '#3f8a5c'], [274, 82, 44, '#3f8a5c'], [204, 50, 52, '#4a9a66'], [166, 62, 40, '#57a872'], [246, 60, 40, '#57a872'], [206, 92, 40, '#4a9a66']]) oval(x, y, r * 1.1, r * 0.9, c);
    for (let n = 0; n < 17; n++) { const x = 112 + (n * 61) % 190, y = 24 + (n * 37) % 92, q = ramp(p.ripe, n * 0.03, n * 0.03 + 0.4); if (Math.hypot((x - 205) / 1.8, y - 72) > 58) continue; glow(x, y + 3, 18 * q, 0.7 * q, '255,220,130'); limb([[x, y - 6], [x, y]], '#5a4028', 1.4); oval(x, y + 4, 6 * q, 6.6 * q, '#f3b43e'); oval(x - 1.6, y + 2, 2.2 * q, 2.4 * q, '#ffe9a8'); }
    for (let n = 0; n < 26; n++) { const x = -160 + RN[n + 70] * 760, y = 232 + RN[n + 90] * 14; limb([[x, y], [x, y - 8]], '#4f9468', 1.6); oval(x, y - 9, 3, 2.4, ['#f6d06a', '#f0f0e4', '#e8909a'][n % 3]); } }); };

  // ── 士每拿 ──
  const port = ({ now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 78, 15], hills: ['#80587a', '#6a4a6e'], y: 140 }); lens(v, 0.5, () => { box(-1600, 146, 3600, 500, '#6a5082'); for (let k = 0; k < 2; k++) S.sea(k, now, { base: 146, c: ['#6a5082', '#5a4676'][k] }); for (const [x, y, k] of [[60, 168, 0.42], [180, 162, 0.3], [330, 172, 0.5]]) S.ship(x, y, k, { sail: 0.9, now, rot: Math.sin(now + x) * 0.02 }); });
    lens(v, 0.72, () => { for (let n = -10; n < 16; n++) if (n < 1 || n > 3) A.block(n * 74, 236, 64, 40 + RN[n + 22] * 56, { time: 'dusk', lit: n % 3 ? 1 : 0, c: '#ecdcc0', seed: n + 60, dome: n % 4 === 0 ? 1 : 0 }); });
    lens(v, 1, () => { box(-1600, 236, 3600, 900, '#5a3f56'); const c = '#7a5866', d = '#5c4054'; box(-1600, 92, 1760, 330, d); box(120, 70, 40, 340, c); box(268, 96, 1600, 330, d); box(268, 84, 44, 330, c); poly([[160, 300], [268, 300], [240, 200], [186, 200]], '#8a6874'); for (let n = 0; n < 6; n++) limb([[166 + n * 3.4, 292 - n * 16], [262 - n * 3.2, 292 - n * 16]], '#6b4d60', 2); limb([[158, 104], [270, 98]], '#4a3446', 1.6); for (const [x, q, h] of [[176, '#b8a9bc', 26], [204, '#a86a5a', 32], [236, '#8a9fae', 24]]) poly([[x - 11, 103], [x + 11, 102], [x + 10 + Math.sin(now + x) * 2, 102 + h], [x - 10 + Math.sin(now + x) * 2, 103 + h]], q);
      box(286, 176, 34, 38, '#3d2a3c', 2); box(289, 179, 28, 32, '#8a5a48'); limb([[290, 180], [290, 210]], '#ffcf82', 2); limb([[291, 210], [316, 210]], '#ffcf82', 2); glow(303, 196, 50, 0.55); box(338, 190, 34, 100, '#3d2a3c', 2); person('man', 218, 286, { k: 0.62, step: now * 3, h1: [10, -46] }); }); };
  const dock = ({ now, p }) => { const v = cam(p, now); wash(['#3a2a34', '#5d4440', '#6d5046']); lens(v, 1, () => {
    box(-1600, -400, 3600, 640, '#6a4e48'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1400, -40 + RN[n + 40] * 260, 24, 3, 'rgba(40,24,30,.2)', 1); box(-1600, -30, 3600, 40, '#4a3434'); for (let n = -9; n < 14; n++) box(n * 74, -30, 12, 50, '#3d2a2c'); box(-1600, 236, 3600, 900, '#54393a'); limb([[-1600, 236], [1900, 236]], '#3d282c', 3);
    // 窗上蒙着毯子
    box(292, 66, 70, 74, '#4a3434', 2); poly([[284, 58], [370, 58], [367, 146], [326, 152 + Math.sin(now) * 1.5], [287, 146]], '#8a5a48'); for (const y of [82, 106, 130]) limb([[286, y], [368, y]], '#c98f62', 3); limb([[280, 58], [374, 58]], '#a87a4c', 3);
    poly([[-20, 252], [10, 238], [130, 238], [110, 252]], '#b99c62'); for (let n = 0; n < 9; n++) limb([[-10 + n * 14, 250], [12 + n * 13, 240]], '#96794a', 1.4);
    box(276, 208, 40, 32, '#7a5638', 2); limb([[277, 219], [315, 219]], '#5d3f2a', 2); oil(294, 208, 1.3, now, 1); glow(290, 180, 190, 0.45); A.loaf(330, 240, 0.9, 1);
    const sit = (w, x, f, o = {}) => person(w, x, 244, { face: f, sit: 1, seat: 10, legs: 'cross', k: 0.94, ...o }); sit('woman2', 54, 1, { nod: 0.1 }); person('servant', 112, 244, { sit: 1, seat: 10, legs: 'cross', nod: 0.14, h1: [26, -34], h2: [22, -30] }); A.scroll(138, 210, 0.7, 0.6); sit('elder', 366, -1, { nod: 0.1 }); sit('woman', 408, -1);
    const t = p.turn > 0.5 ? -1 : 1, x = 214; person('porter', x, 246, { face: t, sit: 1, seat: 10, legs: 'cross', nod: 0.05 + 0.14 * p.hug, h1: [20, lerp(-22, -30, p.hug)], h2: [14, -26] }); if (p.wake > 0.5) person('kid', x - 34, 248, { k: 0.62, sit: 1, seat: 10, legs: 'cross', nod: -0.12, h1: [6, -58 + Math.sin(now * 5) * 2] }); else put(x + t * 12, 234 - 4 * p.hug, 1, () => { oval(6, -4, 21, 9.5, '#d98a5a', -0.1); oval(16, 0, 12, 8, '#b56c40', 0.1); oval(-17, -9 - Math.sin(now * 1.4) * 0.5, 8, 8.4, '#1f1820'); oval(-15, -8 - Math.sin(now * 1.4) * 0.5, 6.4, 7, '#a87048'); limb([[-6, -9], [6, -7]], '#a87048', 4); }, 0, -t); limb([[x + t * 12, 226 - 4 * p.hug], [x + t * 24, 230 - 4 * p.hug]], '#a26a44', 6); }); };
  const cell = ({ now, p }) => { const v = cam(p, now); A.prison(v, now, { torch: 0.9 }); lens(v, 1, () => { const F = PRISON.floor; for (let n = 0; n < 10; n++) { const q = cl(p.m - n), x = 196 + n * 9 + (n > 4 ? 8 : 0), y = 132 + (RN[n] - 0.5) * 5; if (q > 0.02) limb([[x, y], [x + (RN[n + 9] - 0.5) * 3, y + 26 * q]], '#f0e2c4', 2.6); } const hx = 196 + Math.min(9, p.m) * 9, x = lerp(150, 158, p.in) + Math.max(0, hx - 226) * 0.6; glow(x, 180, 100, 0.25); X.kneel('porter', x, F + 2, { sit: 1, seat: 22, lean: 0.06, nod: p.crown > 0.2 ? -0.1 : 0.02, h1: p.crown > 0.4 ? [20, -36] : [Math.min(38, hx - x), -78 + Math.sin(now * 6) * 3], h2: [12, -30], rim: 0.4 * p.crown });
    if (p.crown > 0.02) fade(p.crown, () => { const cy = lerp(60, 92, p.crown); glow(x + 6, cy, 110, 0.9, '255,232,170'); R.crown(x + 6, cy + 8, 2.2); }); }); };

  // ── 别迦摩 ──
  const altarHill = (now, time, k = 1) => { // 山和山顶，底 y = 236
    const t = (c) => tone(c, time); poly([[-120, 240], [-60, 190], [-10, 168], [30, 120], [70, 104], [96, 60], [150, 44], [250, 40], [312, 58], [334, 100], [380, 120], [410, 164], [470, 190], [540, 240]], t('#a08c74')); poly([[312, 58], [334, 100], [380, 120], [410, 164], [470, 190], [540, 240], [330, 240], [290, 120]], t('#83705c'));
    for (const [x, y, w] of [[60, 118, 280], [16, 164, 366], [-50, 204, 480]]) box(x, y, w, 7, t('#d9c6a2'));
    A.shrine(204, 46, 0.62, time); A.shrine(118, 62, 0.36, time); A.shrine(290, 62, 0.36, time);
    for (let n = 0; n < 6; n++) box(112 + n * 1, 116 - n * 5, 84 - n * 2, 5, t(n % 2 ? '#e8dcc0' : '#c9b897')); box(120, 62, 68, 26, t('#efe4cc')); for (let n = 0; n < 6; n++) box(123 + n * 11.6, 66, 5, 20, t('#a08a70')); S.blaze(154, 62, 16, 16, now); for (let n = 0; n < 9; n++) { const u = (((now * 0.12 + n / 9) % 1) + 1) % 1; oval(154 + u * 70 + Math.sin(now * 0.6 + n) * 5, 46 - u * 92, 8 + u * 22, 6 + u * 12, `rgba(90,72,92,${0.4 * (1 - u) * k})`); }
    for (let n = 0; n < 15; n++) { const r = n % 3, x = [70, 30, -30][r] + Math.floor(n / 3) * [54, 72, 92][r]; if (r === 0 && x > 90 && x < 200) continue; A.block(x, [120, 166, 206][r], 34, 18 + RN[n + 14] * 14, { time, lit: n % 2 ? 0.9 : 0, c: '#eadcc0', seed: n }); }
  };
  const mount = ({ now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#7a5676', '#614668'] }); lens(v, 0.9, () => altarHill(now, 'dusk')); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#5c4258'); for (let n = -9; n < 15; n++) S.bush(n * 58, 242 + (n % 2) * 6, 0.7, '#5d5a48'); }); };
  const yard = ({ now, p }) => { const v = cam(p, now), time = 'dusk'; S.sky(time, v, now, { sun: null, hills: null }); lens(v, 0.4, () => put(120, -14, 0.92, () => altarHill(now, time, 1.2))); lens(v, 1, () => {
    const t = (c) => tone(c, time); box(-1600, 116, 3600, 124, t('#cdb692')); box(-1600, 108, 3600, 10, t('#e6d6b6')); for (let r = 0; r < 4; r++) for (let n = -18; n < 24; n++) limb([[n * 62 + (r % 2) * 30, 128 + r * 27], [n * 62 + (r % 2) * 30, 152 + r * 27]], 'rgba(90,54,60,.2)', 1.6); for (let r = 1; r < 4; r++) limb([[-1600, 126 + r * 27], [1900, 126 + r * 27]], 'rgba(90,54,60,.2)', 1.6); S.flat(236, t('#d3c0a0'));
    // 院子里的石料
    for (const [x, y, w, h] of [[-70, 206, 60, 34], [-50, 178, 44, 28], [430, 200, 74, 40], [446, 170, 46, 30]]) { box(x, y, w, h, t('#f0e8d6')); box(x + w * 0.72, y, w * 0.28, h, t('#c9bda6')); } for (let n = 0; n < 16; n++) oval(394 + RN[n] * 70, 244 + RN[n + 20] * 12, 4 + RN[n + 9] * 5, 3 + RN[n + 9] * 2.4, t(n % 2 ? '#f4eee0' : '#d9cfba')); limb([[414, 240], [424, 206]], '#7a5232', 4); box(416, 198, 18, 11, '#6d7078', 2);
    if (p.call > 0.02) { const y = lerp(170, 132, p.call); g.save(); g.beginPath(); g.rect(230, -200, 200, 309); g.clip(); person('mate', 384, y + 50, { face: -1, h1: [22, -92 + Math.sin(now * 6) * 5] }); g.restore(); }
    const F = 240, at = (w, x, f, o = {}) => person(w, x, F, { face: f, sit: 1, seat: 26, ...o }); for (const x of [184, 212]) box(x, 164, 5, 78, t('#7a5232'), 2); for (const y of [168, 184]) box(182, y, 37, 7, t('#9a6a44'), 2); box(178, 214, 45, 6, t('#8a5f3c'), 2);
    glow(200, 190, 60, 0.42, '255,240,206'); if (p.gone < 0.5) { read('man2', 30, F + 2, 1, { nod: 0.12 }); at('woman2', 92, 1, { h1: [28, -34] }); const r = p.set * (1 - 0) ; at('elder', 150, 1, { lean: 0.16 * r, h1: r > 0.05 ? [lerp(26, 44, r), -34] : [26, -34], nod: 0.08 }); at('woman', 258, -1, { h1: [26, -34], nod: 0.06 }); }
    at('mason', 330, -1, { nod: lerp(0.02, 0.42, p.low), lean: 0.12 * p.low, h1: [24, -34], h2: [20, -33] });
    box(66, 210, 254, 8, t('#a9764f'), 2); limb([[68, 211], [318, 211]], t('#d9a874'), 2); for (const x of [76, 304]) box(x, 218, 7, 34, t('#6b4a32')); const cupAt = (x, r = 0) => put(x, 210, 1, () => { poly([[-5, 0], [5, 0], [6.4, -12], [-6.4, -12]], '#b8683c'); oval(0, -12, 6.4, 1.8, '#7a3f28'); }, r); cupAt(112); cupAt(246); cupAt(296); A.loaf(140, 211, 0.8); A.loaf(276, 211, 0.8, 1); put(200, 210 - 2 * p.cup, 1, () => { g.translate(-6 * p.cup, 0); g.rotate(-1.5 * p.cup); poly([[-5, 0], [5, 0], [6.4, -12], [-6.4, -12]], '#e6d3a8'); oval(0, -12, 6.4, 1.8, '#a88f62'); }); oil(222, 210, 0.9, now, 1);
  }); };
  const feast = ({ now, p }) => { const v = cam(p, now); wash(['#3a1f34', '#6d2f3a', '#a3553e']); lens(v, 0.6, () => { box(-1600, 206, 3600, 300, '#5a2c38'); box(150, 76, 104, 130, '#4a2432', 2); glow(202, 130, 120, 0.7, '255,180,90'); put(202, 196, 1, () => { box(-26, -22, 52, 24, '#8f7a5a', 2); const c = '#d9b060', d = '#a87f3c'; poly([[-15, -22], [-11, -64], [-16, -84], [16, -84], [11, -64], [15, -22]], c); poly([[3, -22], [4, -84], [16, -84], [11, -64], [15, -22]], d); limb([[13, -80], [24, -58], [18, -46]], c, 6); limb([[-13, -80], [-24, -98]], d, 6); oval(0, -95, 8.4, 10, c); poly([[-9, -100], [9, -100], [11, -110], [0, -106], [-11, -110]], '#f0c86a'); }); for (let n = -6; n < 10; n++) A.pillar(n * 104 + 46, 214, 210, 22, '#d9a88a', 'dusk'); });
    lens(v, 1, () => { box(-1600, 232, 3600, 900, '#6d3a3c'); A.crowd(-420, 820, 226, 26, now, { k: 1, time: 'dusk', sit: 0, seed: 30, spread: 5 }); const T = (x, w) => { box(x, 208, w, 8, '#b9814f', 2); limb([[x + 2, 209], [x + w - 2, 209]], '#e8b87a', 2); poly([[x + 6, 216], [x + w - 6, 216], [x + w - 10, 236], [x + 10, 236]], '#8f3f42'); };
      const at = (w, x, f, o = {}) => person(w, x, 242, { face: f, sit: 1, seat: 26, h1: [26, -34], ...o }); at('mate', 70, 1, { h1: [24, -62 + Math.sin(now * 2) * 4] }); at('man2', 130, 1); at('mason', 268, -1, { nod: 0.16, h1: [24, -40 + Math.max(0, Math.sin(now * 1.6)) * -14] }); at('servant', 330, -1, { nod: 0.05 }); T(78, 246);
      put(200, 208, 1, () => { oval(0, -2, 40, 6, '#e6c67a'); oval(-2, -12, 27, 12, '#a8542f'); oval(-8, -15, 14, 6, '#c9744a'); limb([[22, -12], [36, -20]], '#f3e6c8', 5); oval(38, -21, 3.4, 3.4, '#f3e6c8'); for (let n = 0; n < 4; n++) { const u = (((now * 0.35 + n / 4) % 1) + 1) % 1; oval(-10 + n * 8 + Math.sin(now + n) * 3, -26 - u * 60, 5 + u * 9, 6 + u * 9, `rgba(255,236,214,${0.32 * (1 - u)})`); } }); for (const x of [112, 150, 252, 292]) put(x, 208, 1, () => { poly([[-5, 0], [5, 0], [7, -13], [-7, -13]], '#e0b060'); }); for (const x of [-20, 420]) { limb([[x, 240], [x, 156]], '#8a5a34', 5); S.blaze(x, 154, 15, 22, now); } }); };
  const balak = ({ now, p }) => { const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 86, 15], hills: ['#a98a8f', '#92747f'], y: 160 }); lens(v, 0.62, () => { box(-1600, 168, 3600, 900, '#cda97a'); for (let n = 0; n < 24; n++) { const r = n % 3; S.tent(110 + (n * 57) % 620, 184 + r * 14, 0.2 + r * 0.05, 0, '#efe0c0', '#cdb68c'); } A.crowd(140, 700, 220, 20, now, { k: 0.5, seed: 12, spread: 12 }); });
    lens(v, 1, () => { poly([[-1600, 1200], [-1600, 120], [-200, 140], [60, 152], [150, 160], [186, 196], [214, 260], [240, 400], [240, 1200]], '#a37c58'); poly([[60, 152], [150, 160], [186, 196], [214, 260], [240, 400], [160, 400], [140, 230]], '#825f44'); S.bush(-30, 152, 0.7, '#8a8a58');
      const b = p.bait; if (b > 0.01) { fade(b, () => { poly([[250, 236], [420, 236], [440, 262], [232, 262]], '#a83f4a'); for (const [x, y] of [[270, 242], [310, 246], [352, 242], [394, 246]]) { oval(x, y, 15, 5, '#e6c67a'); oval(x, y - 5, 9, 5, '#a8542f'); } for (const x of [246, 424]) { limb([[x, 238], [x, 204]], '#6b4a32', 3); S.blaze(x, 203, 10, 15, now); } glow(336, 240, 130, 0.45, '255,190,110'); }); const c = ['#c9b48a', '#8f9fae', '#b87a5a', '#8a9f70', '#e0c89a', '#a89aba']; for (let n = 0; n < 6; n++) { const q = ramp(p.trip, n * 0.1, n * 0.1 + 0.4), x = lerp(520 + n * 30, 262 + n * 40, q), y = 284 + (n % 2) * 6, f = n < 2 ? ramp(p.trip, 0.6 + n * 0.1, 0.8 + n * 0.1) : 0; put(x, y, 1, () => A.little(0, 0, 1.25, c[n], { face: -1, arm: f > 0.1 ? 1 : 0 }), -f * 0.95); } for (const x of [246, 286]) S.rock(x, 294, 0.4, '#7a5a44', '#5d4334'); }
      person('balak', 96, 156, { face: 1, h1: [32, -74 + Math.sin(now * 1.4) * 2] }); person('balaam', 52, 154, { face: 1, nod: 0.06, h1: [26, -58], h2: [14, -44] }); limb([[78, 156], [79, 92]], '#7a5232', 3.2); }); };
  const sword = ({ now, p }) => { const v = cam(p, now), q = p.out; wash(['#0f0d26', '#2a1f48', '#54325a']); lens(v, 0.12, () => S.stars(0.6, now)); lens(v, 0.5, () => { put(330, 60, 0.75, () => altarHill(now, 'night', 0.6)); box(-1600, 236, 3600, 900, '#221a3c'); }); lens(v, 1, () => { box(-1600, 250, 3600, 900, '#1c1632'); R.the(140, 262, now, { h: 150, bright: 1.45 }); const L = 214 * q, y = 136; if (q > 0.02) { glow(166 + L * 0.5, y, 130 * q, 0.6, '230,238,255'); poly([[156, y - 7], [156 + L * 0.86, y - 10], [156 + L, y], [156 + L * 0.86, y + 10], [156, y + 7]], '#eef3ff'); poly([[156, y], [156 + L, y], [156 + L * 0.86, y + 10], [156, y + 7]], '#b9c6ea'); limb([[160, y], [156 + L * 0.94, y]], '#ffffff', 1.6); } }); };
  const manna = ({ now, p }) => { const v = cam(p, now); wash(['#1a2350', '#4a4a80', '#c98f90', '#f0c79a']); lens(v, 0.12, () => S.stars(0.7, now)); lens(v, 0.4, () => S.ridge(196, 16, '#8a6a7a', 0.013, 3)); lens(v, 0.7, () => { box(-1600, 206, 3600, 900, '#b08a78'); for (let n = -6; n < 12; n++) S.tent(n * 96 + 10, 216, 0.5, n % 3 === 0 ? 0.6 : 0, '#6a5060', '#54404e'); }); lens(v, 1, () => { S.flat(230, '#cfa987'); for (let n = 0; n < 90; n++) { const x = -260 + RN[n] * 920, y0 = 234 + RN[n + 100] * 56, on = ramp(p.fall, RN[n + 200] * 0.7, RN[n + 200] * 0.7 + 0.3), y = lerp(-90, y0, on); if (on > 0.01) { oval(x + Math.sin(now + n) * 5 * (1 - on), y, 3.2, 2.2, '#fffaf0'); if (n % 11 === 0) glow(x, y, 16, 0.5, '255,250,230'); } } put(196, 256, 1.15, () => { glow(0, -16, 60, 0.6, '255,246,220'); curve([[-26, -22], [-24, 0, -12, 2], [0, 4, 12, 2], [24, 0, 26, -22]], '#a8763f'); for (let n = 0; n < 5; n++) limb([[-23 + n * 1.4, -17 + n * 4], [23 - n * 1.4, -17 + n * 4]], '#c9985a', 1.8); for (let n = 0; n < 11; n++) oval(-19 + n * 3.8, -23 - Math.sin(n / 10 * 3.14) * 6 * p.fall, 4, 3, '#fffaf0'); }); }); };
  const palm = ({ now, p }) => { const v = cam(p, now), t = p.flip * Math.PI * 2; wash(['#8a6a52', '#6d4f42']); lens(v, 1, () => { for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1240, y = -60 + RN[n + 60] * 420, r = 7 + RN[n + 120] * 15; put(x, y, 1, () => { poly([[-r, 2], [-r * 0.4, -r * 0.7], [r * 0.6, -r * 0.6], [r, r * 0.2], [r * 0.2, r * 0.7]], ['#cfc2ac', '#b3a48e', '#e6dcc8'][n % 3]); poly([[r * 0.2, r * 0.7], [r, r * 0.2], [r * 0.6, -r * 0.6], [r * 0.3, 0]], 'rgba(80,56,50,.22)'); }, RN[n + 180] * 6); }
    oval(226, 214, 120, 40, 'rgba(40,22,26,.3)'); const sk = '#a26a44', d = '#8a5636'; limb([[420, 420], [312, 240]], '#b9b0a0', 74); limb([[330, 270], [286, 204]], sk, 50); for (const [a, b, c] of [[[180, 158], [128, 138], [104, 146]], [[178, 176], [116, 168], [92, 180]], [[184, 194], [128, 200], [106, 212]], [[196, 210], [150, 228], [132, 240]]]) limb([a, b, c], sk, 20); oval(232, 186, 66, 42, sk, 0.35); limb([[256, 156], [226, 118], [204, 112]], sk, 22); curve([[196, 170], [222, 178, 246, 210], [222, 184, 196, 170]], d); limb([[216, 214], [250, 200], [270, 172]], d, 2); for (const [x, y] of [[104, 146], [92, 180], [106, 212], [132, 240]]) oval(x, y, 7, 6, '#c08a62');
    const w = Math.cos(t), k = Math.max(0.12, Math.abs(w)), y = 172 - Math.abs(Math.sin(t)) * 20; oval(206, 186, 22 * k, 10, 'rgba(60,30,30,.35)'); glow(204, y, 70, 0.5, '255,250,236'); put(204, y, 1, () => { g.scale(k, 1); oval(0, 0, 25, 19, '#d9d2c4'); oval(-1.5, -2, 23, 16.5, w > 0 ? '#fffdf6' : '#f1ebde'); oval(-8, -7, 7, 3.6, 'rgba(255,255,255,.9)', -0.4); }, -0.1); }); };

  // ── 推雅推喇 ──
  const chair = (x, y) => put(x, y, 1, () => { const c = '#a5702c', d = '#7d5220', h = '#e6bd62'; box(-19, -30, 40, 6, c, 2); for (const u of [-17, 15]) box(u, -26, 5, 26, d); box(-24, -86, 8, 86, c, 2); box(-22, -82, 4, 50, h, 1); oval(-20, -89, 5.4, 5.4, h); box(-16, -34, 36, 6, '#8f2f4a', 3); limb([[-18, -48], [14, -46], [16, -28]], c, 4); });
  const shop = (v, now, { day = 0, boil = 1 } = {}) => { const m = (c) => mix(c, '#2a1c40', 0.34 - 0.2 * day); wash([m('#8a6250'), m('#a87a5c')]); lens(v, 1, () => {
    box(-1600, -400, 3600, 636, m('#b98f6c')); for (let n = 0; n < 40; n++) box(-600 + RN[n] * 1500, 20 + RN[n + 40] * 190, 22, 3, 'rgba(70,40,40,.18)', 1); box(-1600, -20, 3600, 18, m('#7a5236'));
    // 右边的门：外面天快亮了，一颗晨星
    const q = g.createLinearGradient(0, 40, 0, 210); q.addColorStop(0, mix('#141a40', '#34508a', day)); q.addColorStop(0.6, mix('#2c2f60', '#8a7aa0', day)); q.addColorStop(1, mix('#5a4270', '#f2b48a', day)); box(384, 34, 102, 204, m('#e0c39c'), 3); g.fillStyle = q; g.fillRect(394, 44, 82, 192); poly([[394, 210], [412, 198], [432, 202], [450, 192], [476, 200], [476, 236], [394, 236]], mix('#2a2248', '#5c4a68', day)); for (const [x, w, h] of [[400, 16, 14], [424, 20, 18], [452, 18, 12]]) box(x, 210 - h, w, h + 26, mix('#241d40', '#4a3c58', day)); for (let n = 0; n < 12; n++) oval(398 + RN[n + 3] * 74, 50 + RN[n + 33] * 90, 0.9, 0.9, `rgba(255,250,236,${0.7 * (1 - day)})`); R.star(438, 84, lerp(2.6, 5, day), 1, now);
    // 晾着的布
    limb([[-460, 34], [-120, 42], [180, 34], [380, 40]], '#5d3f2e', 2.2); const C = ['#7a2f6a', '#b8433a', '#3f5f94', '#a8486a', '#d08a3a', '#5a3f86', '#b8433a', '#3f7f7a']; for (let n = 0; n < 16; n++) { const x = -450 + n * 51, h = 62 + RN[n + 6] * 30, s = Math.sin(now * 0.9 + n) * 2.4; if (x > 350) continue; poly([[x, 37], [x + 40, 37], [x + 41 + s, 37 + h], [x + 21 + s, 41 + h], [x - 1 + s, 36 + h]], m(C[n % 8])); for (const u of [12, 27]) limb([[x + u, 40], [x + u + s, 32 + h]], 'rgba(30,14,40,.2)', 3); }
    box(-1600, 234, 3600, 900, m('#8a6650')); limb([[-1600, 234], [1900, 234]], m('#5d4034'), 3); for (let n = 0; n < 8; n++) oval(260 + RN[n] * 130, 246 + RN[n + 8] * 14, 12 + RN[n] * 9, 3, ['rgba(110,40,100,.4)', 'rgba(170,56,50,.35)'][n % 2]);
    // 大锅
    for (const [x, c] of [[352, '#7a2f6a'], [-170, '#3f5f94']]) { S.blaze(x, 240, 44, 17, now); glow(x, 226, 100, 0.4, '255,160,90'); box(x - 32, 222, 10, 20, m('#7d6a60')); box(x + 22, 222, 10, 20, m('#7d6a60')); curve([[x - 37, 184], [x - 36, 226, x, 228], [x + 36, 226, x + 37, 184]], m('#8a7468')); oval(x, 184, 37, 9, m('#a8917f')); oval(x, 184, 31, 6.4, c); if (boil) for (let n = 0; n < 5; n++) { const u = (((now * 0.3 + n / 5) % 1) + 1) % 1; oval(x - 16 + n * 8 + Math.sin(now + n) * 4, 176 - u * 74, 6 + u * 13, 5 + u * 9, `rgba(250,232,236,${0.26 * (1 - u)})`); } }
  }); };
  const dyeRoom = ({ now, p }) => { const v = cam(p, now); shop(v, now, { day: p.day }); lens(v, 1, () => {
    const F = 246, L = p.look > 0.5, sit = (w, x, f, o = {}) => person(w, x, F, { face: f, sit: 1, seat: 10, legs: 'cross', k: 0.94, ...o }); sit('man2', 14, 1); sit('woman2', 56, 1, { nod: L ? 0 : 0.08 }); sit('servant', -34, 1); read('elder', 104, F - 2, 1, { nod: L ? 0 : 0.16 }); sit('man', 144, 1, { k: 0.86 });
    chair(196, F); person('lady', 196, F, { sit: 1, seat: 34, nod: -0.05, h1: [22, -46], h2: [16, -42] }); oil(246, F, 1.2, now, 1); glow(210, 190, 130, 0.3);
    const x = p.x, go = x < 324 && x > 256, w = now * 2.2 * p.stir; if (p.wipe < 0.02) { const hx = 26 + Math.cos(w) * 7 * p.stir, hy = -72 + Math.sin(w) * 2 * p.stir; limb([[x + hx - 4, F + hy - 16], [x + 32 + Math.cos(w) * 12 * p.stir, 186]], '#c99a5a', 4); person('dyer', x - 6, F, { face: 1, lean: 0.1, nod: L ? -0.02 : 0.14, h1: [hx, hy], h2: [hx - 3, hy + 11] }); } else { limb([[372, 244], [384, 186]], '#c99a5a', 4); person('dyer', x, F, { face: -1, step: go ? now * 4 : null, h1: go ? [14 + Math.sin(now * 9) * 3, -48] : [30, -74], h2: go ? [12, -45] : null }); }
  }); };
  const bring = ({ now, p }) => { const v = cam(p, now); shop(v, now, { day: 0.8 }); lens(v, 1, () => { const F = 246, go = p.x > 264; person('lady', 176, F, { face: 1, nod: -0.05, h1: [12, -44], h2: [8, -42] }); person('dyer', p.x, F, { face: -1, step: go ? now * 4 : null, lean: -0.06, h1: [24, -58], h2: [26, -46] }); put(p.x - 36, F - (go ? 16 : 0), 1, () => chair(0, 0)); }); };
  const bed = ({ now, p }) => { const v = cam(p, now); wash(['#1c1630', '#33244a', '#4a3352']); lens(v, 1, () => { box(-1600, -400, 3600, 640, '#3d2c4c'); box(-1600, 236, 3600, 900, '#2c2038'); box(300, 60, 54, 76, '#1a2350', 3); limb([[327, 60], [327, 136]], '#4f3a5c', 4); oval(340, 82, 6, 6, '#d9d8e4'); glow(110, 190, 110, 0.5 * (1 - 0.75 * p.dim)); box(96, 204, 30, 36, '#5a4038', 2); oil(110, 204, 1.2, now, lerp(1, 0.25, p.dim)); box(160, 206, 180, 14, '#6a4a3c', 3); for (const x of [164, 328]) box(x, 150 + (x > 200 ? 36 : 0), 9, 90 - (x > 200 ? 36 : 0), '#7a5644', 2); box(172, 192, 156, 16, '#d9cfe0', 6); oval(198, 188, 22, 10, '#f0e8f0'); poly([[216, 190], [326, 192], [330, 234], [300, 228], [262, 236], [222, 228]], '#7a2f6a'); for (let n = 0; n < 4; n++) limb([[232 + n * 26, 194], [236 + n * 24, 228]], '#5c2050', 2.4); poly([[150, 30], [184, 30], [176, 130], [168, 206], [146, 214]], '#5a2f58'); }); };
  const all = ({ now, p }) => { const v = cam(p, now); R.lamps(v, now); lens(v, 1, () => { glow(LAMPS.mid, 170, 300, 0.45, '255,246,216'); R.the(LAMPS.mid, LAMPS.floor, now, { h: 128, bright: 1.35 }); for (const [n, [x, y]] of R.SPOTS.entries()) for (let i = 0; i < 6; i++) A.little(x - 30 + i * 12, y + 14 + (i % 2) * 6, 0.86, ['#c9b48a', '#8f9fae', '#b87a5a', '#8a9f70', '#a89aba', '#e0c89a'][(i + n) % 6], { face: x < LAMPS.mid ? 1 : -1, wrap: (i + n) % 2 ? '#e2d6bb' : null }); john(120, 274, { k: 0.56, face: 1, nod: -0.06 }); }); };
  const pots = ({ now, p }) => { const v = cam(p, now); shop(v, now, { day: 0.8, boil: 0 }); lens(v, 1, () => { box(-1600, -400, 3600, 636, 'rgba(60,34,50,.35)'); box(52, 214, 300, 9, '#7a5236', 2); for (const x of [66, 330]) box(x, 222, 8, 24, '#5d3c28'); const X = lerp(20, 380, p.smash); for (let n = 0; n < 6; n++) { const x = 84 + n * 46, q = cl((X - x) / 60), c = ['#c2713f', '#a85a34', '#d08a52'][n % 3]; if (q < 0.02) S.jar(x, 216, 1.15, c); else for (let i = 0; i < 7; i++) { const u = RN[n * 7 + i], dx = (u - 0.4) * 60 * q, dy = -26 + (i % 4) * 7 + q * q * (44 + RN[n + i * 3] * 26) - Math.sin(q * 3.14) * 16, s = 5 + RN[i + n * 5] * 6; put(x + dx, 216 + dy, 1, () => poly([[-s, 2], [-s * 0.2, -s], [s, -s * 0.3], [s * 0.4, s * 0.8]], i % 2 ? c : '#8f4a2a'), u * 6 + q * 3); } } limb([[X, 300], [X - 14, 90]], '#4d525e', 8); limb([[X - 2, 298], [X - 16, 92]], '#a9b2c0', 2.2); }); };

  /** 对岸，一点光从一座城走到下一座城：每一封都念给大家听 */
  const coast = ({ now, p }) => { const v = cam(p, now); R.strait(v, now, { time: 'dusk', lit: 7 }); lens(v, 0.6, () => { for (let n = 0; n < 4; n++) { const u = cl(p.go * 1.5 - n * 0.16) * (6 - n * 0) , x = 32 + u * 56, y = 126 + Math.sin(u * Math.PI) * 5; if (u > 0.02 && u < 5.98) { glow(x, y, 26, 0.9, '255,250,226'); A.scroll(x, y, 0.42, 0.6); } } }); };
  const last = ({ now, p }) => { const v = cam(p, now); R.strait(v, now, { time: 'day', lit: p.lit }); };

  return { desk: desk('dawn'), slow: desk('dawn'), wait: desk('dawn'), done: desk('day'), page1: page('dawn'), page2: page('day'), page3: page('day'), room, roomLate: room, soup: porch(1), barred: porch(0), seven, eden, port, dock, cell, mount, yard, yardLate: yard, feast, balak, sword, manna, palm, dye: dyeRoom, dye2: dyeRoom, dye3: dyeRoom, bring, bed, all, pots, coast, last };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
