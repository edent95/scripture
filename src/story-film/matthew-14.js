// 《马太福音》第 14 章，「讲成故事」：彼得顶着风摇了一夜的船，然后跨过船帮，走到水面上。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, LAKE, LIGHT, gospelStage } from './gospel-stage.js';
import { IVORY, KINGS_FOLK, kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 }, SEA = { ...C, storm: 0.45 };
const START = {
  throne: { ...C, up: 0, accuse: 0 }, accuse: { ...C, up: 0, accuse: 1 }, cell: { ...C, lamp: 1, watch: 0 }, cellLate: { ...C, lamp: 1, watch: 0 },
  feast: { ...C, dance: 1, ask: 0, still: 0 }, news: { ...C, x: -60 }, land: { ...C, bx: 470, out: 0 },
  hill: { ...C, bag: 0, sat: 0, x: 238 }, give: { ...C, x: 246, broke: 0, full: 0 }, load: { ...C, bx: 330 }, mount: { ...C, day: 0 },
  row: { ...SEA, tired: 0 }, see: { ...SEA, jx: -330, point: 0, huddle: 0, stand: 0 }, side: { ...SEA, leg: 0, let: 0, turn: 0 },
  walk: { ...SEA, px: 104, wave: 0, turn: 0, sink: 0, hold: 0 }, calm: { ...SEA, bow: 0 }, fringe: { ...C, more: 0, come: 0 },
};
export const BEATS = chain(START, [
  ['希律听见了耶稣的名声', 'throne', 7, { cx: 206, cy: 146, z: 1.05 }],
  ['他从座位上站起来', 'throne', 6, { up: 1, cx: 292, cy: 152, z: 1.8 }],
  ['约翰是在河边给人施洗的先知', 'accuse', 7, { cx: 150, cy: 150, z: 1.15 }],
  ['希律娶了自己兄弟的妻子', 'accuse', 7, { cx: 200, cy: 156, z: 1.45 }],
  ['希律把他锁进了监牢', 'cell', 7, { watch: 1, cx: 214, cy: 156, z: 1.15 }],
  ['到了希律的生日', 'feast', 7, { cx: 200, cy: 150, z: 1 }],
  ['女孩跑去问母亲', 'feast', 7, { ask: 1, dance: 0, cx: 290, cy: 158, z: 1.8 }],
  ['大厅里静了下来', 'feast', 6, { still: 1, cx: 208, cy: 150, z: 1.15 }],
  ['那天夜里', 'cellLate', 7, { lamp: 0, cx: 300, cy: 150, z: 1.5 }],
  ['约翰的门徒把他埋葬了', 'news', 7, { x: 170, cx: 200, cy: 150, z: 1 }],
  ['耶稣听见了', 'land', 6, { bx: 400, cx: 330, cy: 146, z: 1 }],
  ['船到的时候', 'land', 7, { bx: 340, cx: 170, cy: 150, z: 0.85 }],
  ['彼得叹了一口气', 'land', 8, { out: 1, cx: 190, cy: 160, z: 1.4 }],
  ['太阳快下山了', 'hill', 7, { cx: 130, cy: 150, z: 0.85 }],
  ['门徒都这么说', 'hill', 6, { cx: 250, cy: 140, z: 1.7 }],
  ['他们不用走', 'hill', 6, { cx: 290, cy: 138, z: 1.4 }],
  ['彼得把袋子翻过来', 'hill', 7, { bag: 1, cx: 228, cy: 164, z: 2.3 }],
  ['拿到我这里来', 'hill', 5, { x: 262, cx: 280, cy: 150, z: 2 }],
  ['他抬头望着天', 'give', 7, { broke: 1, cx: 286, cy: 140, z: 1.5 }],
  ['彼得接过半块饼', 'give', 7, { x: 176, cx: 160, cy: 180, z: 2.1 }],
  ['他从坡上走到坡下', 'give', 8, { x: 60, full: 0.5, cx: 90, cy: 160, z: 0.95 }],
  ['剩下的碎块', 'give', 7, { x: 150, full: 1, cx: 170, cy: 178, z: 1.7 }],
  ['耶稣催他们上船', 'load', 7, { bx: 470, cx: 270, cy: 146, z: 0.95 }],
  ['然后他独自上山去祷告', 'mount', 8, { cx: 256, cy: 146, z: 1.45 }],
  ['船离岸很远了', 'row', 7, { cx: 200, cy: 140, z: 0.85 }],
  ['他们摇了大半夜', 'row', 6, { tired: 1, cx: 300, cy: 178, z: 2 }],
  ['彼得朝山那边望了一眼', 'row', 6, { tired: 0, cx: 40, cy: 142, z: 1 }],
  ['约翰忽然停了桨', 'see', 6, { point: 1, cx: 252, cy: 168, z: 1.9 }],
  ['浪上有什么东西', 'see', 6, { jx: -180, cx: -40, cy: 158, z: 1.15 }],
  ['不是船。它一步一步的', 'see', 7, { jx: -70, cx: 60, cy: 150, z: 0.95 }],
  ['有人喊了起来', 'see', 6, { huddle: 1, cx: 300, cy: 166, z: 1.7 }],
  ['风里传来一个声音', 'see', 6, { jx: -30, cx: 90, cy: 150, z: 1 }],
  ['彼得把别人的手从肩膀上拿开', 'see', 6, { stand: 1, cx: 200, cy: 156, z: 2 }],
  ['主啊，如果是你', 'side', 6, { cx: 90, cy: 150, z: 1.15 }],
  ['船上的人都转过头来', 'side', 5, { cx: 270, cy: 160, z: 1.7 }],
  ['彼得把一条腿跨过船帮', 'side', 7, { leg: 1, cx: 138, cy: 178, z: 2.1 }],
  ['他松开了手', 'side', 5, { let: 1, cx: 128, cy: 200, z: 2.9 }],
  ['水托住了他', 'walk', 6, { cx: 84, cy: 192, z: 2.1 }],
  ['一步。又一步', 'walk', 8, { px: 46, cx: 60, cy: 158, z: 1.2 }],
  ['一个大浪在旁边立起来', 'walk', 6, { wave: 1, turn: 1, storm: 0.7, cx: 80, cy: 140, z: 1.4 }],
  ['浪那么高', 'walk', 5, { cx: 120, cy: 120, z: 0.72 }],
  ['脚底下一空', 'walk', 6, { sink: 1, cx: 44, cy: 196, z: 2.1 }],
  ['主啊，救我', 'walk', 4, { cx: 30, cy: 176, z: 1.6 }],
  ['立刻伸手拉住了他', 'walk', 7, { hold: 1, turn: 0, sink: 0.55, wave: 0.5, cx: 18, cy: 176, z: 2.3 }],
  ['你这小信的人哪', 'walk', 6, { sink: 0.2, cx: 20, cy: 164, z: 1.7 }],
  ['彼得答不上来', 'walk', 6, { sink: 0, wave: 0.2, storm: 0.5, cx: 26, cy: 170, z: 3 }],
  ['他们上了船', 'calm', 7, { storm: 0, cx: 200, cy: 140, z: 0.9 }],
  ['彼得坐在船底', 'calm', 6, { cx: 232, cy: 184, z: 2.4 }],
  ['船上的人都向耶稣下拜', 'calm', 7, { bow: 1, cx: 214, cy: 168, z: 1.4 }],
  ['天亮的时候', 'fringe', 7, { cx: 230, cy: 146, z: 0.95 }],
  ['那里的人认出是耶稣', 'fringe', 6, { more: 1, cx: 120, cy: 156, z: 1.05 }],
  ['他们只求摸一摸他衣服', 'fringe', 7, { cx: 206, cy: 196, z: 2.1 }],
  ['彼得站在旁边看着', 'fringe', 6, { cx: 276, cy: 166, z: 1.8 }],
  ['路上又来了几个人', 'fringe', 8, { come: 1, cx: -20, cy: 158, z: 1.2 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...KINGS_FOLK, ...GOSPEL_FOLK, herodias: { ...GOSPEL_FOLK.woman, top: '#5f2f6f', cloth: '#5f2f6f', shade: '#472254', sash: '#f0b451', edge: '#f4cf7d', wrap: undefined, crown: 1, hair: '#1d1518' }, dancer: { ...GOSPEL_FOLK.woman, top: '#e08a5a', cloth: '#e08a5a', shade: '#b9683f', sash: '#f4dca0', edge: '#f4cf7d', wrap: undefined, hair: '#2a1a18' }, jd1: { ...GOSPEL_FOLK.hired, top: '#8a7a52', cloth: '#8a7a52', shade: '#6a5d3d', gown: 1 }, jd2: { ...GOSPEL_FOLK.deaf } }), X = gospelStage(S, K), G = kingsStage(S);
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam } = S, { tone, crowd, bowing } = X.A;
  const RIM = { rim: 0.55, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const walks = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);

  // ── 希律 ──
  function throne({ now, p }) {
    const v = cam(p, now), u = p.up, ac = p.accuse; G.ivory(v, now, { time: ac ? 'day' : 'night', lamps: ac ? 0 : 1 });
    lens(v, 1, () => {
      person('herod', IVORY.seat - 10 * u, IVORY.dais, { face: -1, sit: 1 - u, seat: IVORY.sitH, breath: br(now), h1: u > 0.4 ? [26, -72] : ac ? [30, -34] : [20, -52], h2: u > 0.4 ? [-14, -40] : null, nod: ac ? 0.06 : -0.04 });
      if (ac) { person('baptist', 104, 244, { face: 1, h1: [36, -84], lean: 0.08, breath: br(now, 2) }); person('tguard', 40, 242, { face: 1, breath: br(now, 3) }); person('herodias', 366, 240, { face: -1, breath: br(now, 4), nod: 0.06 }); person('herodian', 210, 238, { face: 1, nod: 0.24, breath: br(now, 5) }); person('scribe2', 180, 238, { face: -1, k: 0.98, nod: 0.2, h1: [12, -78], breath: br(now, 6) }); }
      else for (const [w, x, d] of [['herodian', 160, 1], ['maid', 118, 1], ['scribe2', 78, 1]]) person(w, x, 244, { face: d, breath: br(now, x), lean: 0.08 * u, nod: 0.08 });
    });
  }
  function cell({ now, p, B }) {
    const v = cam(p, now), on = p.lamp, late = B.set === 'cellLate'; X.A.prison(v, now, { torch: on });
    lens(v, 1, () => {
      if (!late) { person('baptist', 112, 238, { sit: 1, seat: 14, legs: 'cross', face: 1, breath: br(now), h1: [22, -30], nod: -0.06 }); X.A.chainOf(72, 154, 104, 204, 12); if (p.watch > 0.02) person('herod', lerp(420, 304, p.watch), 240, { face: -1, step: p.watch < 0.97 ? now * 6 : null, a: 1, breath: br(now, 1), nod: 0.08 }); }
    });
    if (late) { X.dim((1 - on) * 0.62, '8,8,28'); }
  }
  /** 生日宴 */
  function feast({ now, p }) {
    const v = cam(p, now), st = p.still, d = p.dance * (1 - st), a = p.ask; G.ivory(v, now, { time: 'night' });
    lens(v, 1, () => {
      person('herod', IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, breath: br(now), h1: st > 0.5 ? [18, -74] : [28, -60], nod: 0.32 * st, lean: 0.06 + 0.1 * st }); person('herodias', 372, 238, { face: -1, breath: br(now, 3), lean: a > 0.4 && st < 0.4 ? 0.2 : 0, h1: a > 0.4 && st < 0.4 ? [20, -70] : null });
      for (const [w, x] of [['rich', 24], ['herodian', 62], ['pilate', 98]]) person(w, x, 238, { sit: 1, seat: 18, face: 1, breath: br(now, x) * (1 - st), h1: st > 0.4 ? null : [30, -44 + Math.max(0, Math.sin(now * 5 + x)) * 6], h2: st > 0.4 ? null : [30, -44 - Math.max(0, Math.sin(now * 5 + x)) * 4] });
      box(6, 214, 130, 7, '#a87c50', 2); for (const u of [16, 120]) box(u, 220, 6, 26, '#6b4a32'); for (const u of [30, 66, 104]) X.cup(u, 214, 0.7); X.A.loaf(48, 214, 0.7); X.A.loaf(86, 214, 0.7);
      const run = ramp(a, 0, 0.45), back = ramp(st, 0, 0.6), x = lerp(lerp(190 + Math.sin(now * 1.6) * 18 * d, 344, run), 232, back), q = now * 4.4;
      person('dancer', x, 246, { k: 0.86, face: back > 0.05 ? 1 : a > 0.05 ? 1 : Math.sin(now * 1.6) > 0 ? 1 : -1, step: d > 0.3 && a < 0.05 ? q : (run > 0.03 && run < 0.97) ? now * 8 : back > 0.03 && back < 0.97 ? now * 7 : null, h1: d > 0.3 && a < 0.05 ? [16 + Math.sin(q) * 8, -112] : back > 0.6 ? [30, -62] : null, h2: d > 0.3 && a < 0.05 ? [-22, -84 + Math.sin(q) * 10] : null, lean: d > 0.3 && a < 0.05 ? Math.sin(q * 0.5) * 0.14 : 0, breath: br(now) });
      if (d > 0.3 && a < 0.05) limb([[x - 24, 160], [x, 146 + Math.sin(q) * 8], [x + 24, 158 - Math.sin(q) * 6]], '#e5a89a', 4);
    });
    if (st > 0.02) X.dim(0.16 * st);
  }
  function news({ now, p, B }) {
    const v = cam(p, now), st = walks(p, B, 'x', now); X.road(v, now, { time: 'dawn' });
    lens(v, 1, () => { person('jd1', p.x, 250, { face: 1, step: st, lean: 0.1, nod: 0.12, breath: br(now) }); person('jd2', p.x - 44, 254, { face: 1, step: st && st + 1, lean: 0.12, nod: 0.18, breath: br(now, 2) }); S.staff(p.x + 19, 250, 62); X.jesus(330, 250, now, { h: 106 }); person('peter', 372, 250, { face: -1, breath: br(now, 3), ...RIM }); });
  }

  // ── 岸上 ──
  const sick = (now, x, y) => { X.A.matt?.(x, y, 1); X.lying('paralytic', x, y - 14, { breath: br(now) }); };
  function land({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor, o = p.out, by = 208 + Math.sin(now * 0.9) * 1.6; X.lake(v, now, { boat: 0, nets: 0, far: 1 });
    lens(v, 0.9, () => crowd(-420, 130, 226, 26, now, { k: 1.25, seed: 14, spread: 9, face: 1, arms: 0.15 }));
    lens(v, 1, () => {
      X.boat(p.bx, by, 0.86, { now, oars: walks(p, B, 'bx', now) ? 1 : 0, rot: 0.01, crew: () => { if (o < 0.3) X.jesus(-70, BOAT.floor - 6, now, { h: 100, a: 1 - ramp(o, 0, 0.3) }); if (o < 0.2) person('peter', -20, BOAT.floor, { face: -1, breath: br(now), ...RIM }); person('andrew', 30, BOAT.floor, { face: -1, breath: br(now, 1), h1: [18, -56] }); person('john', 72, BOAT.floor, { face: -1, breath: br(now, 2) }); } });
      if (o > 0.15) { X.jesus(lerp(250, 176, ramp(o, 0.15, 0.7)), f, now, { h: 106, lean: -0.3 * ramp(o, 0.6, 1), a: ramp(o, 0.15, 0.4), to: [126, 218], grip: ramp(o, 0.7, 1) }); if (o > 0.2) person('peter', 232, f + 4, { face: -1, breath: br(now) + Math.max(0, Math.sin(now * 1.2)) * 2, nod: 0.12, ...RIM }); }
      sick(now, 92, f + 12); person('bearer1', 28, f + 4, { face: 1, breath: br(now, 3), nod: 0.08, ...(o > 0.6 ? RIM : {}) }); person('woman2', -14, f, { face: 1, breath: br(now, 4), h1: [16, -58], h2: [12, -54] }); put(0, 0, 1, () => { oval(2, f - 60, 7, 9, '#e0b060', 0.3); oval(5, f - 69, 5, 5, '#b57c55'); }); person('blind', -54, f + 6, { face: 1, breath: br(now, 5), h1: [26, -46] }); S.staff(-28, f + 6, 56); person('boy', -84, f + 2, { k: 0.7, face: 1, breath: br(now, 6) });
    });
  }
  // ── 山坡上 ──
  const fam = (now, hands = 0, eat = 0) => { const h = hands ? [28, -42 + Math.sin(now * 2) * 2] : eat ? [18, -46 + Math.max(0, Math.sin(now * 2)) * 5] : null; for (const [w, x, y, k, d] of [['woman', 128, 262, 1, 1], ['girl', 98, 262, 0.7, 1], ['shepherd', 62, 258, 1, 1], ['widowp', 22, 264, 1, 1], ['boy', -8, 262, 0.7, 1], ['man2', -44, 258, 1, 1]]) { person(w, x, y, { k, face: d, sit: 1, seat: 12, legs: 'cross', breath: br(now, x), h1: h }); if (eat) X.A.loaf(x + 20 * k, y - 38 * k, 0.55); } };
  function hill({ now, p, B }) {
    const v = cam(p, now), bg = p.bag, st = walks(p, B, 'x', now), up = p.x > 250; X.hillside(v, now, { time: 'dusk', crowd: 60, sit: 0 });
    lens(v, 1, () => {
      X.jesus(318, HILL.y(318) + 2, now, { h: 106 }); person('andrew', 206, HILL.y(206) + 4, { face: 1, breath: br(now, 1), ...RIM }); person('philipg', 176, HILL.y(176) + 6, { face: -1, breath: br(now, 2), h1: [28, -72] }); person('levi', 370, HILL.y(370) + 4, { face: -1, breath: br(now, 3), ...RIM });
      const y = HILL.y(p.x) + 8, hold = bg > 0.5; person('peter', p.x, y, { face: p.cx < 180 && !up ? -1 : 1, step: st, h1: hold ? up ? [30, -48] : [28, -70 + Math.sin(now * 7) * 2] : [20, -60], h2: hold ? up ? [24, -46] : [22, -74 + Math.sin(now * 7) * 2] : null, breath: br(now), nod: hold && !up ? 0.1 : 0, ...RIM });
      if (hold && !up) { put(p.x + 27, y - 66 + Math.sin(now * 7) * 2, 1, () => { poly([[-9, 0], [9, 0], [14, 26], [-14, 26]], '#a5764a'); oval(0, 26, 14, 3.4, '#5a3a28'); }); for (let n = 0; n < 4; n++) { const u = W1(now * 0.8 + n / 4); oval(p.x + 22 + n * 4, y - 38 + u * 34, 1.3, 1.1, `rgba(230,190,120,${1 - u})`); } }
      const bx = up ? p.x + 30 : p.x + 34, by = up ? y - 34 : y + 2; if (bg > 0.4) { X.basket(bx + 3, by, 1.1, { fish: 0, loaf: 0 }); for (let n = 0; n < 5; n++) X.A.loaf(bx - 15 + n * 9, by - 23, 0.36); for (const n of [0, 1]) X.fish(bx - 5 + n * 17, by - 30 - n, 0.62, -0.1); }
    });
  }
  function give({ now, p, B }) {
    const v = cam(p, now), f = p.full, st = walks(p, B, 'x', now), bk = p.broke; X.hillside(v, now, { time: 'dusk', crowd: 60, sit: 1 });
    lens(v, 1, () => {
      const jy = HILL.y(318) + 2; X.jesus(318, jy, now, { h: 106, bright: 1.1, to: [288, jy - 50], grip: bk * (1 - ramp(f, 0.2, 0.5)) }); if (bk > 0.2 && f < 0.4) { const o = 1 + ramp(bk, 0.6, 1) * 5; for (const e of [-1, 1]) put(286 + e * o, jy - 52, 1.1, () => { g.beginPath(); g.ellipse(0, 0, 13, 7, 0, e < 0 ? 1.57 : -1.57, e < 0 ? 4.71 : 1.57); g.closePath(); g.fillStyle = '#cf9550'; g.fill(); limb([[0, -6], [e, 0], [0, 6]], '#f3dcae', 2); }, e * 0.12 * o / 3); }
      if (f < 0.7) X.basket(270, HILL.y(270) + 10, 0.8, { fish: 2, loaf: 3 }); if (p.x > 200) person('andrew', 372, HILL.y(372) + 4, { face: -1, breath: br(now, 1), ...RIM });
      fam(now, bk > 0.5 && f < 0.1, f > 0.3); const y = HILL.y(p.x) + 14, back = B.p.x > p.x + 1 || f > 0.9; if (f > 0.7) fade(1, () => { for (let n = 0; n < 11; n++) X.basket(196 + (n % 6) * 34 - (n > 5 ? -16 : 0), (n > 5 ? 256 : 240) - (n % 6) * 5, 0.72, { loaf: 3 }); });
      person('peter', p.x, y, { face: back && f < 0.95 ? 1 : p.x > 240 ? 1 : -1, step: st, h1: f > 0.7 ? [24, -48] : [34, -42], h2: f > 0.7 ? [18, -46] : [18, -44], lean: f > 0.7 || p.x > 240 ? 0 : 0.16, nod: 0.1, breath: br(now), ...RIM }); const d = back && f < 0.95 ? 1 : p.x > 240 ? 1 : -1; if (f > 0.7) X.basket(p.x + d * 24, y - 38, 0.8, { loaf: 3 }); else X.A.loaf(p.x + d * 37, y - 40, 0.62, 1);
      if (f > 0.2 && f < 0.95) for (const [w, x, dd] of [['john', 232, -1], ['james', 154, -1]]) { person(w, x, HILL.y(x) + 8, { face: dd, breath: br(now, x), h1: [32, -46], lean: 0.12 }); X.A.loaf(x + dd * 34, HILL.y(x) - 40, 0.6, 1); }
    });
  }
  function load({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor; X.lake(v, now, { time: 'dusk', boat: 0, nets: 0, far: 0 });
    lens(v, 0.9, () => crowd(-460, 60, 226, 20, now, { k: 1.25, seed: 40, spread: 9, face: -1, time: 'dusk' }));
    lens(v, 1, () => { X.boat(p.bx, 206 + Math.sin(now) * 1.6, 0.8, { now, time: 'dusk', oars: 1, crew: () => { person('peter', -70, BOAT.floor, { face: -1, h1: [22, -58], breath: br(now) }); for (const [w, x] of [['andrew', -20], ['james', 40], ['john', 84]]) person(w, x, BOAT.floor, { sit: 1, seat: 18, face: -1, lean: 0.1 + Math.sin(now * 2.2) * 0.12, h1: [30, -38], h2: [26, -36] }); } }); X.jesus(196, f, now, { h: 106, to: [226, 170], grip: 0.8 }); });
  }
  function mount({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'night', crowd: 0, flowers: 0 });
    lens(v, 1, () => { for (let n = 0; n < 9; n++) limb([[40 + n * 22, 250 - n * 3], [48 + n * 22, 249 - n * 3]], '#4a4a52', 2); X.jesus(306, HILL.y(306) + 3, now, { h: LIGHT.kneel, lean: 0.12, bright: 1.1 }); });
  }

  // ── 水上 ──
  const KP = BOAT.k, BF = BOAT.floor, BX = 270;
  const rower = (w, x, now, on = 1, o = {}) => { const q = Math.sin(now * 2.2) * on; person(w, x, BF, { k: KP, sit: 1, seat: 20, face: -1, lean: 0.12 + q * 0.18, h1: [30 + q * 5, -38 + q * 3], h2: [26 + q * 5, -36 + q * 3], ...o }); };
  const seat = (w, x, now, o = {}) => person(w, x, BF, { k: KP, sit: 1, seat: 18, face: -1, breath: br(now, x), ...o });
  const top = (x, now, st) => S.seaY(x, 3, now, st * 0.8, 190) + 1;
  /** 走在水面上的光 */
  const onWater = (x, now, st, o = {}) => { const y = top(x, now, st); for (let n = 0; n < 5; n++) limb([[x - 26 + n * 4, y + 3 + n * 6], [x + 26 - n * 4, y + 3 + n * 6]], `rgba(255,226,150,${0.5 - n * 0.09})`, 2.6); X.jesus(x, y + 3, now, { h: 108, ...o }); };
  const gusts = (now, a) => { for (let n = 0; n < 12; n++) { const u = W1(now * 0.7 + RN[n]), y = 40 + RN[n + 20] * 150, x = -220 + u * 760; limb([[x, y], [x + 40, y - 3], [x + 66, y + 2]], `rgba(214,228,240,${0.3 * a * Math.sin(Math.PI * u)})`, 1.8); } };
  const FOAM = (x, y, r, now, a) => { for (let n = 0; n < 9; n++) { const u = W1(now * 0.9 + n / 9), t = (n / 9) * 6.283; oval(x + Math.cos(t) * r * (0.7 + u * 0.7), y + Math.sin(t) * r * 0.24 - Math.sin(u * 3.14) * 12, 2.6 * (1 - u) + 0.8, 2.6 * (1 - u) + 0.8, `rgba(226,240,246,${a * (1 - u)})`); } };
  function row({ now, p }) {
    const v = cam(p, now), t = p.tired; X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0, oars: 1, x: BX - 30, crew: () => { seat('thomas', -92, now, { nod: 0.3 * t, face: 1 }); rower('peter', -34, now, 1, { nod: 0.3 * t * Math.abs(Math.sin(now * 1.1)) }); rower('andrew', 14, now, 1, { nod: 0.2 * t }); rower('james', 62, now); rower('john', 104, now); }, walk: () => { poly([[-900, 240], [-700, 150], [-480, 96], [-330, 58], [-240, 92], [-150, 76], [-70, 140], [20, 196], [60, 240]], '#121a2a'); poly([[-330, 58], [-240, 92], [-150, 76], [-70, 140], [20, 196], [60, 240], [-300, 240]], '#182336'); } });
    lens(v, 1, () => gusts(now, 1));
  }
  function see({ now, p }) {
    const v = cam(p, now), h = p.huddle, sd = p.stand; X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0, x: BX, crew: () => {
      seat('thomas', lerp(-60, 34, h), now, { lean: 0.2 * h, h1: h > 0.5 ? [16, -58] : null }); const j = Math.sin(now * 9) * 1.4 * h;
      if (sd < 0.1) seat('peter', lerp(-20, -8, h), now, { h1: h > 0.4 ? [24, -56] : [30, -36], lean: -0.06 * h, nod: -0.05 }); else person('peter', lerp(-8, -44, sd), BF, { k: KP, face: -1, lean: 0.08, h1: [22, -58], breath: br(now), step: sd < 0.95 ? now * 5 : null, ...RIM });
      person('andrew', lerp(36, 62, h) + j, BF, { k: KP, face: -1, lean: -0.12 * h, h1: h > 0.4 ? [18, -78] : null, breath: br(now, 1) }); person('john', lerp(4, 88, h) - j, BF, { k: KP, face: -1, h1: h < 0.4 && p.point > 0.2 ? [40, -76] : [14, -84], lean: h > 0.4 ? -0.2 : 0.08, breath: br(now, 2) }); person('james', 108 + j, BF, { k: KP, face: -1, lean: -0.14 * h, h1: h > 0.4 ? [26, -66] : null, breath: br(now, 3) });
    }, walk: () => { const far = cl((-60 - p.jx) / 220); onWater(p.jx, now, p.storm, { h: lerp(108, 78, far), lean: 0.1, bright: lerp(1.1, 0.8, far) }); } });
    lens(v, 1, () => gusts(now, 0.8));
  }
  function side({ now, p }) {
    const v = cam(p, now), l = p.leg, sit1 = ramp(l, 0.1, 0.7); X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0, x: BX, crew: () => {
      for (const [w, x, n] of [['thomas', -34, 0], ['andrew', 12, 1], ['john', 54, 2], ['james', 96, 3]]) person(w, x, BF, { k: KP, face: -1, breath: br(now, n), lean: 0.1, h1: n === 0 ? [28, -70] : n === 1 ? [18, -72] : null });
      if (l < 0.55) person('peter', -84, BF - 14 * ramp(l, 0.2, 0.5), { k: KP, face: -1, h1: [30, -66], breath: br(now), lean: 0.08, ...RIM });
    }, walk: () => { onWater(-34, now, p.storm); if (l >= 0.55) { const bob = Math.sin(now * (0.9 + p.storm)) * (2 + 9 * p.storm), y0 = 212 + bob, k = ramp(l, 0.55, 1), y = lerp(y0 + 18, top(112, now, p.storm) + 6, k); person('peter', lerp(128, 114, k), y, { face: -1, k: 0.92, sit: 0.5 * (1 - k), seat: 40, h1: [16, -54], h2: p.let > 0.5 ? [-32, -92] : [-26, -46], breath: br(now), nod: 0.12, ...RIM }); } } });
  }
  function walk({ now, p, B }) {
    const v = cam(p, now), st0 = p.storm, st = walks(p, B, 'px', now), px = p.px; X.afloat(v, now, { time: 'night', storm: st0, sail: 0, x: BX + 10, crew: () => { for (const [w, x, n] of [['thomas', -54, 0], ['andrew', -8, 1], ['john', 40, 2], ['james', 92, 3]]) person(w, x, BF, { k: KP, face: -1, breath: br(now, n), lean: 0.14, h1: n === 1 ? [16, -80] : n === 0 ? [32, -62] : null }); },
      walk: () => {
        const w = p.wave; if (w > 0.02) { const wx = 136, h = 124 * w, bz = (P, u) => [0, 1].map((k) => (1 - u) ** 3 * P[0][k] + 3 * u * (1 - u) ** 2 * P[1][k] + 3 * u * u * (1 - u) * P[2][k] + u ** 3 * P[3][k]), run = (P, a = 0, b = 1) => Array.from({ length: 13 }, (_, n) => bz(P, a + ((b - a) * n) / 12));
          const face = [[wx - 140, 300], [wx - 40, 290], [wx - 46, 250 - h * 0.5], [wx - 14, 226 - h]], lip = [[wx - 14, 226 - h], [wx - 34, 220 - h], [wx - 62, 234 - h], [wx - 70, 262 - h]], back = [[wx - 70, 262 - h], [wx - 76, 206 - h], [wx - 14, 186 - h], [wx + 34, 204 - h]], tail = [[wx + 34, 204 - h], [wx + 96, 232 - h * 0.7], [wx + 120, 280], [wx + 210, 300]];
          poly([...run(face), ...run(lip), ...run(back), ...run(tail)], '#24405f'); poly([...run(face), ...run(lip), ...run(back, 0, 0.5), [wx + 6, 220 - h * 0.9], [wx - 6, 250 - h * 0.5], [wx - 20, 300]], '#2f5274'); for (let n = 0; n < 4; n++) limb(run([[wx - 96 + n * 26, 296], [wx - 22 + n * 20, 284], [wx - 26 + n * 18, 254 - h * 0.45], [wx - 2 + n * 13, 220 - h + n * 6]], 0.1, 0.92), 'rgba(190,216,236,.3)', 2); limb([...run(lip).reverse().slice(0, 7), ...[]], 'rgba(240,248,252,.9)', 4); limb(run(back), 'rgba(240,248,252,.95)', 5.4);
          for (let n = 0; n < 14; n++) { const u = W1(now * 0.8 + n / 14); oval(wx - 70 - u * 34 + (n % 4) * 7, 262 - h + u * u * 90 + (n % 3) * 6, 3.6 * (1 - u) + 0.8, 3.6 * (1 - u) + 0.8, `rgba(236,246,250,${0.9 * w * (1 - u)})`); } }
        const jx = -28; const y = top(px, now, st0), s = p.sink, hd = p.hold, yy = y - 5 + s * 52, hx = px - 30, hy = yy - 74; onWater(jx, now, st0, { to: [hx, hy], grip: hd, lean: 0.32 * hd, bright: 1.1 });
        for (let n = 0; n < 2; n++) { const u = W1(now * 0.45 + n * 0.5); if (s < 0.2) { g.beginPath(); g.ellipse(px, y + 4, 12 + u * 20, 3 + u * 4, 0, 0, 6.283); g.strokeStyle = `rgba(226,240,246,${0.6 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); } }
        const bal = Math.sin(now * 2.2) * 5, t = p.turn > 0.5 && hd < 0.3 && s < 0.4; person('peter', px, yy, { face: t ? 1 : -1, step: st && now * 4, h1: hd > 0.3 ? [30, -74] : s > 0.3 ? [28, -104 + Math.sin(now * 8) * 5] : t ? [20, -84] : [30, -62 + bal], h2: hd > 0.3 ? [27, -70] : s > 0.3 ? [-22, -96 - Math.sin(now * 8) * 5] : [px > 70 ? -32 : -26, px > 70 ? -92 + bal : -62 - bal], lean: hd > 0.3 ? 0.14 : t ? -0.16 : 0.04, nod: t ? -0.2 : 0, breath: br(now), ...RIM }); if (s > 0.1) FOAM(px, y + 4, 26, now, 0.9);
      } });
    lens(v, 1, () => gusts(now, st0 * 1.4));
  }
  function calm({ now, p }) {
    const v = cam(p, now), b = p.bow; X.afloat(v, now, { time: 'night', storm: p.storm, sail: 0, coast: 1, x: 214, crew: () => {
      X.jesus(-72, BF - 8, now, { h: 106, bright: 1.1 });
      seat('peter', 6, now, { seat: 12, legs: 'cross', h1: b > 0.5 ? [40, -8] : [20, -28], h2: b > 0.5 ? [36, -8] : null, lean: 0.2 + 0.7 * b, nod: 0.2 + 0.2 * b, ...RIM }); for (let n = 0; n < 7; n++) { const u = W1(now * 0.6 + n / 7); oval(-6 + RN[n] * 22, BF - 44 + u * u * 40, 1.6, 2.4, `rgba(190,220,240,${0.9 * (1 - u) * (1 - b)})`); }
      for (const [w, x, n] of [['andrew', 44, 1], ['john', 84, 2], ['james', 116, 3]]) b > 0.04 ? bowing(w, x, BF, b * 0.86, { k: KP, face: -1, ...RIM }) : person(w, x, BF, { k: KP, face: -1, breath: br(now, n), ...RIM });
    } });
    lens(v, 1, () => { for (let n = 0; n < 40; n++) { const x = -420 + RN[n] * 1300, y = 240 + RN[n + 50] * 70; oval(x, y, 1.5, 0.9, `rgba(238,240,255,${(1 - p.storm * 2) * (0.4 + 0.35 * Math.sin(now * 1.2 + n))})`); } });
  }
  function fringe({ now, p }) {
    const v = cam(p, now), f = LAKE.floor, m = p.more, c = p.come; X.lake(v, now, { time: 'dawn', nets: 0, far: 1 });
    lens(v, 0.9, () => { if (m > 0.05) crowd(-420, lerp(-380, 70, m), 226, Math.round(22 * m), now, { k: 1.25, seed: 14, spread: 9, face: 1, time: 'dawn' }); });
    lens(v, 1, () => {
      X.jesus(214, f, now, { h: 108 }); person('peter', 288, f + 2, { face: -1, breath: br(now), nod: 0.08, h1: [18, -50], ...RIM }); person('john', 326, f, { face: -1, breath: br(now, 1) }); if (m < 0.5) person('andrew', 356, f + 4, { face: -1, breath: br(now, 2) });
      if (m > 0.05) { const q = 1 - m, at = (x) => x - 260 * q, mv = m < 0.97 ? now * 7 : null, arrived = m > 0.9;
        for (const [w, x, y, k] of [['bleeder', 164, f + 12, 1], ['leperwell', 128, f + 18, 1], ['boy', 178, f + 24, 0.72]]) arrived ? person(w, x, y, { k, sit: 1, seat: 20, legs: 'cross', face: 1, lean: 0.34, h1: [36, -34 + Math.sin(now * 1.6 + x) * 2], h2: [30, -30], breath: br(now, x), ...RIM }) : person(w, at(x), y, { k, face: 1, step: mv + x });
        person('blind', at(84), f + 6, { face: 1, step: mv, h1: [28, -58], breath: br(now, 7) }); S.staff(at(84) + 28, f + 6, 62); person('bearer1', at(40), f + 4, { face: 1, step: mv, breath: br(now, 8), h1: [20, -58], h2: [16, -56] }); put(at(40) + 18, f - 56, 1, () => { oval(0, 0, 12, 8, '#e0b060', 0.2); oval(9, -8, 5.6, 5.6, '#b57c55'); }); }
      if (c > 0.02) [['pharisee', -40], ['scribe', -82], ['scribe2', -122]].forEach(([w, x], n) => person(w, lerp(x - 190, x, c), f + 10 + n * 3, { face: 1, step: c < 0.97 ? now * 6 + n : null, breath: br(now, n), nod: 0.1, h1: c > 0.9 && n === 0 ? [30, -62] : null }));
    });
  }
  return { throne, accuse: throne, cell, cellLate: cell, feast, news, land, hill, give, load, mount, row, see, side, walk, calm, fringe };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
