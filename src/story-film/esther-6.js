// 以斯帖记第 6 章「讲成故事」：王睡不着；哈曼替自己挑尊荣；牵马的人
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BED, PERSIA_FOLK, estherStage } from './esther-stage.js';

const ROYAL = { top: '#5f3f8f', cloth: '#5f3f8f', shade: '#482e6f', sash: '#f0b451', edge: '#f4cf7d' };
const EXTRA = {
  ...PERSIA_FOLK,
  mordecairoyal: { ...FOLK.mordecai, ...ROYAL }, hamanroyal: { ...FOLK.haman, ...ROYAL }, hamanveil: { ...FOLK.haman, turban: 0, wrap: '#4a1320', band: '#4a1320' },
};
const SG = { cx: 200, cy: 146, z: 1, dusk: 0, hx: 262, hf: -1, up: 0, fury: 0, bows: 1, ride: 0, on: 0, horse: 900, carry: 0, dress: 0 };
const HOME = { cx: 200, cy: 150, z: 1, day: 0, cup: 0, all: 0, lift: 0, tell: 0, down: 0, low: 1, veil: 0, hush: 0, say: 0, chest: 0, door: 900, hx: 194, hf: 1 };
const YARD = { cx: 200, cy: 160, z: 1, day: 0, up: 0, hx: -400, hf: 1, gaze: 0, shade: 0, work: 1 };
/** 这两章共用的：书珊的城门、哈曼的家、院子里那根木头、马、朝服 */
const susa = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, flat, stars, wash, blaze } = S, { mix, goblet } = E;
  /** 正在走：这个参数还没走到，就给走路的相位 */
  const stride = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * 7 : null);
  const cup = (x, y, k = 1) => goblet(x, y, k * 0.95, 0);
  /** 叠好搭在手臂上的王袍 */
  const robe = (x, y, k = 1, f = 1) => put(x, y, k, () => { poly([[-19, -6], [17, -8], [21, 22], [12, 27], [4, 22], [-6, 28], [-16, 23]], '#5f3f8f'); poly([[-19, -6], [-6, -7], [-6, 28], [-16, 23]], '#482e6f'); limb([[-16, 23], [-6, 28], [4, 22], [12, 27], [21, 22]], '#f4cf7d', 2.6); limb([[-19, -6], [17, -8]], '#f4cf7d', 2.6); for (const [u, v] of [[2, 4], [11, 11], [3, 15], [14, 0]]) oval(u, v, 1.7, 1.7, '#f4cf7d'); }, 0, f);
  /** 王的马，头朝右：crown 王冠落下来多少，go 走多快 */
  const horse = (x, y, k, now, { crown = 1, go = 0, face = 1 } = {}) => put(x, y, k, () => {
    const t = Math.sin(now * 1.6) * 1.2, c = '#f4efe6', d = '#d3c8b8';
    [[-25, d, 0], [19, d, Math.PI], [-18, c, Math.PI], [26, c, 0]].forEach(([u, q, o]) => { const w = Math.sin(now * 6 + o) * 9 * go, l = Math.max(0, Math.cos(now * 6 + o)) * 4 * go; limb([[u, -36], [u + w * 0.35 + 1, -18], [u + w, -3 - l]], q, 6.6); limb([[u + w, -2 - l], [u + w + 3, -2 - l]], '#4a3a3a', 5); });
    limb([[-31, -45], [-41, -34], [-43, -14 + t * 2]], '#cbb79c', 7); oval(0, -43, 34, 14.5, c); poly([[13, -52], [31, -79 + t], [44, -75 + t], [34, -36]], c); limb([[37, -77 + t], [54, -64 + t]], c, 12); poly([[33, -83 + t], [35, -92 + t], [40, -82 + t]], c); poly([[11, -53], [28, -82 + t], [34, -84 + t], [25, -58]], '#cbb79c');
    oval(44, -75 + t, 1.5, 1.7, '#2a1c1a'); limb([[49, -73 + t], [44, -60 + t]], '#b8433a', 2.2); limb([[36, -84 + t], [44, -60 + t]], '#b8433a', 2.2);
    poly([[-17, -58], [15, -58], [19, -30], [-21, -30]], '#b8433a'); limb([[-21, -30], [19, -30]], '#f4cf7d', 2.6); for (let n = 0; n < 5; n++) oval(-16 + n * 8, -26, 1.8, 2.6, '#f4cf7d'); limb([[34, -38], [22, -44]], '#b8433a', 3);
    if (crown > 0.02) fade(crown, () => put(36, -86 + t - (1 - crown) * 40, 1, () => { poly([[-9, 3], [10, 4], [11, -5], [6, 0], [2, -9], [-3, -1], [-9, -7]], '#f4cf7d'); limb([[-9, 3], [10, 4]], '#d99a2c', 2); oval(1.4, 0.6, 1.7, 1.7, '#c2413c'); }, 0.12)); }, 0, face);
  /** 那根木头：底在 (x, y)，高 h；up 0 躺在地上 1 立直 */
  const timber = (x, y, h, up = 1, c = '#8a5a34') => put(x, y, 1, () => { const w = 9 + h * 0.008; poly([[-w, 0], [w, 0], [w * 0.62, -h], [0, -h - w * 1.2], [-w * 0.62, -h]], c); poly([[w * 0.25, 0], [w, 0], [w * 0.62, -h], [0, -h - w * 1.2]], 'rgba(40,20,14,.3)'); for (let n = 1; n < h / 70; n++) limb([[-w * 0.5, -n * 70 + 20], [-w * 0.35, -n * 70 - 12]], 'rgba(40,20,14,.35)', 1.6); }, lerp(Math.PI / 2, 0, up));
  /** 城里一排平顶房子 */
  const row = (y, k, t, seed = 0) => { for (let n = -16; n < 26; n++) { const i = (n + 40 + seed) % 200, h = (40 + RN[i] * 46) * k, x = n * 74 * k, w = 80 * k; box(x, y - h, w, h + 40, mix(['#d9b988', '#caa574', '#e2c79a'][i % 3], ['#2f2a50', '#28244a', '#363058'][i % 3], t)); box(x - 2, y - h - 5 * k, w + 4, 6 * k, mix('#b48c5c', '#443c68', t)); const on = t > 0.5 && RN[i + 60] > 0.82; box(x + 20 * k, y - h * 0.66, 11 * k, 14 * k, on ? '#ffcf82' : mix('#7a5638', '#1a1636', t)); box(x + 50 * k, y - h * 0.62, 10 * k, 13 * k, mix('#7a5638', '#1a1636', t)); } };
  /** 王的门口（esther-stage 的朝门）。末底改坐在石凳上朝右；哈曼从门洞出来往左走。p: hx 哈曼，hf 脸朝哪边，bows 有没有人下拜，fury 气，carry 捧着朝服，dress 替他披上，on 穿上了，up 站起来，horse 马走到哪，ride 骑上马 */
  const gate = ({ now, p, B }) => {
    const v = S.cam(p, now); E.gate(v, now, { time: p.dusk > 0.5 ? 'dusk' : 'day' });
    lens(v, 1, () => {
      const X = p.hx, F = 236, f = p.hf < 0 ? -1 : 1, st = stride(p, B, 'hx', now);
      [['man', 186], ['noble2', 232], ['elder', 296], ['man2', 342], ['scribe', 388], ['brother2', 434], ['man2', 10], ['woman2', -40], ['man', -90]].forEach(([w, x], i) => { const near = p.bows * (1 - ramp(Math.abs(X - x), x < 92 ? 110 : 150, x < 92 ? 190 : 260)); E.bowing(w, x, F - 6 - (i % 2) * 3, near, { k: 0.93, face: X < x ? -1 : 1 }); });
      const R = p.ride, hz = p.horse, mx = lerp(lerp(92, 100, p.up), hz + 6, R), my = lerp(F, F - 32, R) - Math.sin(Math.PI * R) * 26;
      const M = () => person(p.on > 0.5 ? 'mordecairoyal' : 'mordecai', mx, my, { face: R > 0.5 ? -1 : 1, sit: Math.max(1 - p.up, ramp(R, 0.4, 0.9)), seat: lerp(24, 35, R), breath: Math.sin(now * 1.3) * 0.5, h1: R > 0.7 ? [27, -46] : null });
      if (hz < 700) horse(hz, F + 4, 1.12, now, { face: -1, go: stride(p, B, 'horse', now) === null ? 0 : 1 });
      M();
      const arms = p.carry > 0.5 ? [[24, -54], [20, -50]] : p.dress > 0.05 ? [[lerp(20, 34, p.dress), lerp(-52, -78, p.dress)], [lerp(14, 30, p.dress), lerp(-50, -60, p.dress)]] : p.fury > 0.05 ? [[lerp(8, 17, p.fury), lerp(-40, -50, p.fury)], [lerp(-6, -4, p.fury), -38]] : [null, null];
      person('haman', X, F + 4, { k: 1.04, face: f, step: st, lean: 0.17 * p.fury + 0.1 * p.dress, nod: -0.14 * (1 - p.fury) * p.bows + 0.12 * p.fury, h1: arms[0], h2: arms[1], breath: Math.sin(now * (1.4 + p.fury * 3)) * (0.5 + p.fury) });
      if (p.carry > 0.5) robe(X + 22 * f, F - 52, 0.95, f);
    });
  };
  /** 哈曼的家。day 白天；cup 哈曼举杯，all 大家举杯，tell 比划，down 坐下蒙着头，door 太监到了哪 */
  const home = ({ now, p, B }) => {
    const v = S.cam(p, now), D = p.day; E.hamanRoom(v, now, D);
    lens(v, 1, () => {
      const G5 = [['man', 40, 1], ['elder', 92, 1], ['zeresh', 296, -1], ['wiseman', 346, -1], ['man2', 392, -1]], out = p.door < 700;
      G5.forEach(([w, x, f], i) => { const c = p.all, hy = lerp(-34, -70, c), lk = p.hush * Math.sin(now * 0.9 + i * 2) * 0.12; box(x - 20, 218, 40, 14, i % 2 ? '#2f7f8a' : '#c98a2c', 6); const own = p.lift > 0.02; person(w, x, 232, { k: 0.95, face: f, sit: 1, seat: 14, nod: lk + p.hush * 0.12, breath: Math.sin(now * 1.2 + i) * 0.5, h1: own ? [lerp(20, 27, c), hy] : p.say > 0.02 && i > 1 && i < 4 ? [lerp(20, 30, p.say), lerp(-26, -46 + Math.sin(now * 2 + i) * 3, p.say)] : null }); if (own) cup(x + lerp(20, 27, c) * 0.95 * f, 232 + hy * 0.95 - 1, 0.95); });
      // 哈曼：站着讲，或者坐在中间
      const st = stride(p, B, 'hx', now), T = Math.sin(now * 2.2) * 4 * p.tell; if (p.down > 0.3) box(p.hx - 21, 220, 42, 14, '#7a1f2f', 6);
      person(p.veil > 0.5 ? 'hamanveil' : 'haman', p.hx, 234, { k: 1.04, face: p.hf < 0 ? -1 : 1, step: st, sit: p.down, seat: 15, lean: 0.26 * p.down + 0.05 * p.tell, nod: 0.5 * p.down * p.low + 0.05, breath: Math.sin(now * 1.4) * 0.6, h1: p.cup > 0.02 ? [lerp(24, 27, p.cup), lerp(-50, -84, p.cup)] : p.tell > 0.05 ? [lerp(8, 29, p.tell), lerp(-40, -62 + T, p.tell)] : null, h2: p.tell > 0.05 ? [lerp(-5, 20, p.tell), lerp(-40, -48 - T, p.tell)] : null });
      if (p.cup > 0.02) cup(p.hx + lerp(24, 27, p.cup) * 1.04 * (p.hf < 0 ? -1 : 1), 234 + lerp(-50, -84, p.cup) * 1.04, 1);
      if (p.chest > 0.5) { const x = p.hx + 52; poly([[x - 25, 206], [x + 25, 206], [x + 20, 184], [x - 20, 184]], '#6d3f28'); limb([[x - 20, 184], [x + 20, 184]], '#f0b451', 3); for (let n = 0; n < 15; n++) oval(x - 20 + (n % 8) * 5.7, 206 - (n > 7 ? 5 : 0) - RN[n] * 2, 4.4, 3, n % 3 ? '#f0b451' : '#ffdf95'); box(x - 25, 207, 50, 27, '#8a5434', 2); for (const u of [-14, 12]) box(x + u, 207, 4, 27, '#f0b451'); glow(x, 200, 46, 0.35); }
      // 前面的矮桌
      for (const x of [66, 338]) { box(x - 52, 236, 104, 7, '#8a5434', 2); box(x - 46, 243, 6, 15, '#6d3f28'); box(x + 40, 243, 6, 15, '#6d3f28'); oval(x - 20, 235, 15, 4, '#d8b777'); for (const [u, w, c] of [[-26, 231, '#7a2f5a'], [-20, 229, '#8f3f6a'], [-14, 231, '#7a2f5a']]) oval(x + u, w, 4, 4, c); oval(x + 14, 235, 14, 3.6, '#d8b777'); oval(x + 10, 231, 8, 4, '#c98a4a'); if (p.lift < 0.5) for (const u of [-40, 34]) cup(x + u, 236, 0.9); }
      if (out) { const s2 = stride(p, B, 'door', now); person('eunuch', p.door, 236, { face: -1, k: 1, step: s2, h1: s2 === null ? [28, -60 + Math.sin(now * 3) * 3] : null, lean: 0.1 }); person('eunuch', p.door + 44, 238, { face: -1, k: 1, step: s2 === null ? null : s2 + 1 }); }
    });
  };
  /** 哈曼的院子。up 木头立起来多少，day 天亮，hx 哈曼，shade 影子伸到门槛多少，work 有没有人干活 */
  const yard = ({ now, p, B }) => {
    const v = S.cam(p, now), D = p.day; wash([mix('#0b0f2c', '#6aa0c4', D), mix('#1a2350', '#b9cdd0', D), mix('#3a3f70', '#f3dcae', D)]); if (D < 0.6) lens(v, 0.12, () => stars(1 - D, now)); if (D < 0.5) lens(v, 0.1, () => { glow(330, 50, 80, 0.5, '200,215,255'); oval(330, 50, 12, 12, '#f1ecd8'); });
    lens(v, 0.6, () => row(226, 1, 1 - D, 7));
    lens(v, 1, () => {
      box(-1600, 158, 3600, 80, mix('#3f3558', '#d2ac78', D)); box(-1600, 152, 3600, 9, mix('#55486f', '#b48c5c', D)); flat(228, mix('#3a2f48', '#c9a270', D));
      // 家：左边，门朝院子
      box(-170, 60, 190, 170, mix('#57466a', '#e0c08c', D)); box(-178, 52, 206, 12, mix('#6d5a80', '#b48c5c', D)); box(-170, 72, 190, 9, mix('#2a5270', '#2f7fa0', D)); box(-64, 142, 50, 88, D > 0.5 ? '#5a3a2c' : '#ffc878'); box(-70, 134, 62, 9, mix('#8a5a4a', '#8a5c3c', D)); box(-140, 104, 26, 28, D > 0.5 ? '#6a4632' : '#ffc878'); if (D < 0.5) glow(-39, 186, 110, 0.5);
      box(-74, 228, 70, 7, mix('#7a6a86', '#eed5a6', D));
      const BX = 330, U = p.up, H = 860;
      if (p.shade > 0.01) poly([[BX - 10, 234], [BX + 12, 243], [lerp(BX, -62, p.shade), 247], [lerp(BX, -72, p.shade), 231]], 'rgba(70,40,40,.5)');
      if (D < 0.5) for (const [x, k] of [[176, 1], [440, 1.1], [610, 1]]) { limb([[x, 236], [x, 172]], '#5d3d33', 4); blaze(x, 174, 17 * k, 32 * k, now); }
      if (U < 0.99) timber(BX, 226, H, U, '#a56c3c'); else timber(BX, 236, H, 1, mix('#8a5638', '#8a5a34', D));
      if (U > 0.02) { poly([[BX - 30, 240], [BX - 20, 222], [BX + 20, 222], [BX + 30, 240]], mix('#6d5a68', '#a08058', D)); }
      if (p.work > 0.5) {
        if (U < 0.04) { [[396, -1, 0], [470, -1, 2], [560, 1, 1]].forEach(([x, f, o], i) => { const q = 0.5 + 0.5 * Math.sin(now * 4 + o), hx = lerp(26, 14, q), hy = lerp(-34, -88, q); person(i % 2 ? 'sailor2' : 'servant', x, 250, { face: f, lean: lerp(0.5, 0, q), h1: [hx, hy], h2: [hx - 5, hy + 4] }); put(x + hx * f, 250 + hy, 1, () => { limb([[0, 0], [20, -8]], '#8a5a34', 3.4); poly([[16, -14], [27, -12], [25, 3], [17, -2]], '#c8d0d8'); }, lerp(0.5, -0.7, q), f); if (q < 0.12) for (let n = 0; n < 4; n++) oval(x + 40 * f + n * 5 - 8, 214 - n * 5, 2, 1.4, '#e9c78f'); }); } else if (U < 0.99) {
          const a = lerp(Math.PI / 2, 0, U), tx = BX + Math.sin(a) * H * 0.6, ty = 226 - Math.cos(a) * H * 0.6; for (let n = 0; n < 5; n++) { const x = 40 + n * 44; person(n % 2 ? 'servant' : 'sailor2', x, 244, { face: 1, lean: -0.42, h1: [30, -52], h2: [22, -46], step: now * 3 + n }); } limb([[70, 190], [250, 188], [tx, ty]], '#d8c79a', 2.4); }
      }
      const st = stride(p, B, 'hx', now); if (p.hx > -300) person('haman', p.hx, 246, { k: 1.04, face: p.hf < 0 ? -1 : 1, step: st, nod: p.gaze * -0.42, lean: p.gaze * -0.1, h1: p.gaze > 0.3 ? [13, -98] : null, h2: p.gaze > 0.3 ? [-9, -46] : null });
    });
  };
  return { ...S, E, mix, stride, cup, robe, horse, timber, row, gate, home, yard };
};
const BED0 = { cx: 260, cy: 150, z: 1.1, turn: 0, lampOn: 1, day: 0, up: 0, rx: -160, open: 0, hx: -200, hf: 1, ask: 0, bow: 0, arms: 0, page: -300, horse: 0, talk: 0 }, SAT = { ...BED0, up: 1, rx: 112, open: 1, cx: 200, z: 1.2 }, DAWN = { ...BED0, up: 1, day: 1, lampOn: 0, cx: 200, z: 1.2 };
const START = {
  bed: BED0, sat: SAT, dawn0: { ...DAWN, rx: 60, open: 0.3 }, dawn: { ...DAWN, hx: 116 }, wait: { ...HOME, day: 1, hx: 900, hush: 1 },
  scroll: { cx: 170, cy: 150, z: 1.1, open: 0.2 }, plot: { cx: 60, cy: 150, z: 1.1, near: 0 },
  yard: { ...YARD, day: 1, up: 1, work: 0, hx: 40, cx: 180, cy: 60, z: 0.6 }, road: { cx: 60, cy: 150, z: 1.1, hx: 40, talk: 0 },
  court: { cx: 120, cy: 150, z: 0.9, hx: -60, tidy: 0, page: 0 },
  pick: { cx: 90, cy: 150, z: 1.2, crown: 0, lead: -200, want: 0 }, dream: { cx: 140, cy: 150, z: 1, x: 60, cry: 0 },
  gate: { ...SG, bows: 0, hx: 300 }, parade: { cx: 120, cy: 150, z: 1, x: 40, cry: 0, peek: 0 },
  home: { ...HOME, day: 1, down: 1, veil: 1, hush: 1, cy: 156 }, walk: { cx: 60, cy: 150, z: 1.2, hx: 0 }, leave: { cx: 120, cy: 150, z: 1.3, hx: 90 },
};
export const BEATS = chain(START, [
  ['那一夜，王睡不着', 'bed', 6, { cx: 220, cy: 146, z: 0.92 }],
  ['他翻到左边，又翻到右边', 'bed', 8, { cx: 300, cy: 176, z: 1.9, turn: 1 }],
  ['最后，他叫人把记事的书拿来', 'bed', 7, { cx: 196, cy: 154, z: 1.15, turn: 0, rx: 112, open: 0.3 }],
  ['侍从念了一段，又念了一段', 'bed', 7, { cx: 306, cy: 176, z: 2.2, open: 1, rx: 112 }],
  ['再往下念', 'plot', 9, { cx: 214, cy: 154, z: 1.2, near: 1 }],
  ['王坐了起来', 'sat', 5, { cx: 236, cy: 164, z: 1.7, rx: 112, open: 1 }],
  ['给末底改什么尊荣和高位没有', 'sat', 6, { cx: 180, cy: 156, z: 1.3, ask: 1 }],
  ['侍从把书卷往后展开', 'scroll', 7, { cx: 200, cy: 160, z: 1.6, open: 1 }],
  ['没有给他什么', 'sat', 6, { cx: 132, cy: 158, z: 1.9, rx: 112, open: 1, day: 0.35, lampOn: 0.5 }],
  ['这时候，哈曼已经走在', 'road', 7, { hx: 250, cx: 236, cy: 150, z: 1.1 }],
  ['他家院子里新立了一根木头', 'yard', 9, { cx: 200, cy: -90, z: 0.4 }],
  ['他一路走一路练', 'road', 7, { hx: 420, cx: 424, cy: 146, z: 2, talk: 1 }],
  ['他走进外院，理了理袖子', 'court', 7, { cx: 214, cy: 156, z: 1.6, hx: 214, tidy: 1 }],
  ['谁在院子里', 'dawn0', 5, { cx: 236, cy: 160, z: 1.7, ask: 1, rx: 60 }],
  ['看哪，哈曼站在院子里', 'court', 6, { cx: 296, cy: 150, z: 1.2, hx: 214, tidy: 0.4, page: 1 }],
  ['叫他进来', 'court', 6, { cx: 360, cy: 150, z: 1.4, hx: 408, tidy: 0, page: 1 }],
  ['他刚张开嘴，王先说话了', 'dawn', 6, { cx: 180, cy: 150, z: 1.05, hx: 116, talk: 1 }],
  ['王想要尊荣的那个人，该怎么待他', 'dawn', 6, { cx: 236, cy: 158, z: 1.8, ask: 1, talk: 0 }],
  ['哈曼把自己那句话咽了回去', 'dawn', 6, { cx: 122, cy: 158, z: 2.2, ask: 0 }],
  ['还有谁比我更该得呢', 'dawn', 6, { cx: 124, cy: 146, z: 3.1, bow: -0.6 }],
  ['这种事，要慢慢挑', 'dawn', 6, { cx: 170, cy: 156, z: 1.35, talk: 1, bow: -0.3 }],
  ['先挑衣服', 'pick', 7, { cx: 66, cy: 164, z: 1.5, want: 1 }],
  ['再挑马', 'pick', 8, { cx: 296, cy: 152, z: 1.5, crown: 1 }],
  ['替他穿衣服的，牵马的', 'pick', 7, { cx: 330, cy: 152, z: 1.05, lead: 1 }],
  ['骑着马，走过城里的广场', 'dream', 8, { x: 250, cx: 260, cy: 146, z: 1.05 }],
  ['前面还要有人喊', 'dream', 7, { x: 390, cx: 470, cy: 148, z: 1.7, cry: 1 }],
  ['他说完了，低下头', 'dawn', 6, { cx: 172, cy: 156, z: 1.3, hx: 116, bow: 1, talk: 0 }],
  ['照你所说的，把朝服和马拿去', 'dawn', 6, { cx: 220, cy: 156, z: 1.6, bow: 0, ask: 1 }],
  ['朝服捧上来了', 'dawn', 7, { cx: 90, cy: 156, z: 1.6, hf: -1, arms: 1, page: 40, ask: 0 }],
  ['对坐在王门口的犹大人末底改这样做', 'dawn', 6, { cx: 214, cy: 156, z: 1.7, ask: 1 }],
  ['哈曼的手停在半空里', 'dawn', 6, { cx: 94, cy: 172, z: 3, ask: 0 }],
  ['一样也不可少', 'dawn', 6, { cx: 176, cy: 152, z: 1.15, ask: 1 }],
  ['朝服，马，马头上的王冠', 'dawn', 8, { cx: 76, cy: 128, z: 1.8, horse: 1, ask: 0 }],
  ['哈曼回头看了看', 'dawn', 6, { cx: 176, cy: 146, z: 0.95, hf: 1, arms: 0.5 }],
  ['末底改坐在王的门口', 'gate', 6, { cx: 150, cy: 150, z: 1, hx: 300 }],
  ['手里捧着王的朝服', 'gate', 7, { cx: 130, cy: 162, z: 1.5, carry: 1, hx: 166 }],
  ['这一回，末底改站起来了', 'gate', 6, { cx: 124, cy: 158, z: 1.7, up: 1, carry: 1 }],
  ['哈曼替他披上朝服', 'gate', 6, { cx: 124, cy: 150, z: 2.2, carry: 0, on: 1, dress: 1, hx: 142 }],
  ['又扶他上了马', 'gate', 7, { cx: 170, cy: 140, z: 1.25, horse: 210, ride: 1, dress: 1 }],
  ['哈曼牵着缰绳，走在前面', 'parade', 8, { x: 210, cx: 226, cy: 146, z: 1.05 }],
  ['该喊了', 'parade', 5, { x: 262, cx: 352, cy: 156, z: 2.4 }],
  ['」他喊，「就这样待他', 'parade', 7, { x: 340, cx: 400, cy: 148, z: 1.6, cry: 1 }],
  ['他只好再喊一遍', 'parade', 7, { x: 430, cx: 380, cy: 148, z: 1.1, cry: 1 }],
  ['广场很长', 'parade', 7, { x: 520, cx: 540, cy: 130, z: 0.62, cry: 0 }],
  ['高过所有的屋顶', 'parade', 8, { x: 600, cx: 690, cy: 96, z: 0.95, peek: 1 }],
  ['末底改回到王的门口，还是原来的地方', 'gate', 6, { cx: 112, cy: 160, z: 1.4, on: 0, up: 0, ride: 0, horse: 900, hx: 480, hf: 1 }],
  ['用衣服蒙着头', 'walk', 7, { hx: 300, cx: 290, z: 1.5, cy: 156 }],
  ['等着听他今天怎么样', 'wait', 6, { cx: 214, cy: 152, z: 0.95 }],
  ['他从头到尾讲了一遍', 'home', 7, { cx: 180, cy: 172, z: 1.6, hx: 194, hf: 1, down: 1, low: 1 }],
  ['末底改若是犹大人的后代', 'home', 7, { cx: 300, cy: 176, z: 1.8, say: 1 }],
  ['昨天晚上劝他立那根木头的', 'home', 6, { cx: 100, cy: 146, z: 2.1, say: 0 }],
  ['影子伸过来', 'yard', 8, { cx: 140, cy: 166, z: 0.95, shade: 1, hx: -400 }],
  ['是王的太监，来催哈曼快走', 'home', 7, { cx: 330, cy: 154, z: 1.2, door: 446, hf: 1, low: 0, down: 1 }],
  ['昨天，这是他最得意的', 'home', 6, { cx: 196, cy: 172, z: 2.7, low: 0.8 }],
  ['他把头巾扶正', 'leave', 8, { hx: 330, cx: 300, cy: 146, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, X = susa(K), { E, poly, limb, box, oval, glow, put, lens, person, robe, horse, timber, row, mix, stride, cup, cam, stars, wash, fade } = X;
  const CROWD = ['man', 'woman', 'elder', 'man2', 'woman2', 'scribe', 'brother2', 'lady2', 'noble2', 'child'];
  /** 喊：嘴前面三道短线 */
  const cry = (x, y, a, now) => { if (a < 0.05) return; const q = 0.6 + 0.4 * Math.sin(now * 6); for (const t of [-0.5, 0, 0.5]) limb([[x + Math.cos(t) * 8, y + Math.sin(t) * 8], [x + Math.cos(t) * (12 + 8 * q * a), y + Math.sin(t) * (12 + 8 * q * a)]], '#fff1c4', 2.4); };
  /** 骑马走过广场：同一个画面演两次，先是哈曼心里想的，再是真的 */
  const ride = ({ now, p, B }, dream) => {
    const v = cam(p, now), go = stride(p, B, 'x', now) === null ? 0 : 1;
    if (dream) { wash(['#c9687a', '#f0a070', '#ffe0a0']); lens(v, 0.3, () => { glow(220, 90, 260, 0.8, '255,236,170'); oval(220, 96, 34, 34, '#fff0c0'); E.citadel(210, 204, 1.05, '#f4c890', '#dd9f70', 1); }); lens(v, 0.65, () => row(216, 1.1, 0, 21)); lens(v, 1, () => { box(-1600, 224, 3600, 1100, '#e8b070'); for (let n = -10; n < 26; n++) oval(n * 78, 262 + (n % 2) * 14, 16, 3, '#f7cf90'); }); } else {
      E.street(v, now, { time: 'day' }); lens(v, 0.8, () => { if (p.peek > 0.01 || v.z < 0.8) { const x = 730; timber(x, 226, 400, 1); } }); lens(v, 0.65, () => { for (let n = 5; n < 12; n++) X.house(n * 74 + 20, 216, 1.2, 0, n % 2 ? '#dcc198' : '#cfae80', '#b3946a'); }); lens(v, 1, () => { box(-1600, 224, 3600, 30, '#cdaa80'); for (const [x, c] of [[-60, '#a83f3c'], [260, '#2f6f8f'], [600, '#c98a3c'], [860, '#a83f3c']]) E.stall(x, 226, 1.05, c); });
    }
    lens(v, 1, () => {
      const hx = p.x, lx = hx + 98;
      for (let n = -8; n < 30; n++) { const x = n * 54 + (n % 2) * 8, d = Math.abs(x - v.cx); if (d > 250 / v.z + 60 || d > 420) continue; const w = CROWD[((n * 7) % 10 + 10) % 10], k = w === 'child' ? 0.6 : 0.82, f = x < hx + 40 ? 1 : -1; if (dream) E.bowing(w, x, 230, 0.94, { k, face: f }); else person(w, x, 226, { k, face: f, nod: 0.05 * Math.sin(now + n * 2), lean: n % 3 === 0 ? 0.1 : 0, h1: n % 4 === 1 ? [23, -62] : null, breath: Math.sin(now + n) * 0.5 }); }
      { const c = dream ? '255,206,140' : '222,190,146', q = g.createLinearGradient(0, 110, 0, 190); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},.38)`); g.fillStyle = q; g.fillRect(-1600, 110, 3600, 116); }
      horse(hx, 250, 1.15, now, { go }); person(dream ? 'hamanroyal' : 'mordecairoyal', hx - 6, 214, { k: 1.02, sit: 1, seat: 34, nod: dream ? -0.16 : 0, lean: dream ? -0.08 : 0, h1: dream ? [27, -84 + Math.sin(now * 2.4) * 4] : [27, -46], h2: dream ? [26, -46] : null });
      const c = p.cry, st = go ? now * 7 : null; limb([[hx + 62, 250 - 70], [hx + 78, 212], [lx - 18, 199]], '#b8433a', 2.2);
      person(dream ? 'noble' : 'haman', lx, 252, { k: 1.04, face: 1, step: st, lean: -0.1 * c + (dream ? 0 : 0.08 * (1 - c)), nod: -0.16 * c + (dream ? 0 : 0.34 * (1 - c)), h1: c > 0.03 ? [lerp(8, 17, c), lerp(-42, -84, c)] : null, h2: [-18, -50], breath: Math.sin(now * 2) * (0.5 + c) }); cry(lx + 24, 252 - 94, c, now);
    });
  };
  const bedroom = ({ s, now, p, B }) => {
      const v = cam(p, now), D = p.day, lampA = p.turn > 0.02 && B.p.turn ? p.lampOn * (1 - ramp(s, 2.6, 3.1) + ramp(s, 4.6, 5.1)) : p.lampOn; E.bedroom(v, now, { lampOn: lampA, day: D });
      if (p.horse > 0.02) lens(v, 0.65, () => { g.save(); g.beginPath(); g.rect(32, 36, 88, 114); g.clip(); horse(lerp(-60, 34, p.horse), 184, 1.05, now); g.restore(); limb([[28, 151], [124, 151]], '#e6cfa0', 5); });
      lens(v, 1, () => {
        const U = p.up;
        // 冠冕放在床头的小桌上
        box(404, 200, 40, 6, '#9a6240', 2); box(409, 206, 5, 30, '#7a4a34'); box(434, 206, 5, 30, '#7a4a34'); E.crown(424, 199, 0.8);
        if (U < 0.5) { const t = B.p.turn ? Math.sin(s * 1.5) * ramp(s, 0.2, 1) : 0; put(0, 0, 1, () => { const y = 188; put(256, y + t * 1.5, 1, () => person('kingbed', 0, 0, { nod: t * 0.42, face: t < -0.25 ? -1 : 1, h1: B.p.turn ? [14, -92 + t * 6] : null }), Math.PI / 2); g.beginPath(); g.moveTo(190, 201); g.quadraticCurveTo(196, 174 + t * 5, 228, 178 - t * 8); g.quadraticCurveTo(280, 166 + t * 7, 322, 176); g.quadraticCurveTo(332, 188, 328, 201); g.closePath(); g.fillStyle = '#6a4590'; g.fill(); limb([[322, 177], [326, 200]], '#f0b451', 3); for (const u of [228, 264, 298]) limb([[u + t * 6, 181], [u - 9, 199]], '#4f3170', 2); }); } else {
          const a = p.ask; person('kingbed', BED.x + 6, 236, { k: 1.04, face: -1, sit: 1, seat: BED.sitH, breath: Math.sin(now * 1.3) * 0.6, nod: a > 0.05 ? 0.05 * Math.sin(now * 2.6) : 0.04, h1: a > 0.03 ? [lerp(17, 33, a), lerp(-45, -72 + Math.sin(now * 2) * 2, a)] : null });
          poly([[266, 204], [288, 184], [330, 182], [366, 192], [370, 204]], '#6a4590'); limb([[288, 184], [282, 203]], '#4f3170', 2);
        }
        if (p.rx > -150) { const o = p.open; person('page', p.rx, 236, { k: 1, face: 1, step: stride(p, B, 'rx', now), nod: 0.24, h1: [lerp(24, 30, o), -57], h2: [lerp(18, 12, o), -55] }); E.scroll(p.rx + 22, 178, 0.82, o); }
        if (p.page > -290) { const st = stride(p, B, 'page', now); person('page', p.page, 238, { k: 0.98, face: 1, step: st, h1: [24, -54], h2: [20, -50], nod: 0.12 }); robe(p.page + 23, 238 - 52, 0.95); }
        const h = p.arms, t = p.talk, b = p.bow; person('haman', p.hx, 240, { k: 1.04, face: p.hf < 0 ? -1 : 1, step: stride(p, B, 'hx', now), lean: b > 0 ? 0.42 * b : 0.07 * b, nod: b > 0 ? 0.3 * b : 0.3 * b, breath: Math.sin(now * 1.4) * (h > 0.5 ? 0.2 : 0.6), h1: h > 0.03 ? [lerp(8, 33, h), lerp(-40, -60, h)] : t > 0.03 ? [lerp(8, 25, t), lerp(-40, -62 + Math.sin(now * 2.2) * 3, t)] : b > 0.3 ? [16, -46] : null, h2: h > 0.03 ? [lerp(-5, 29, h), lerp(-40, -52, h)] : b > 0.3 ? [13, -43] : null });
      });
    };
  return {
    gate: X.gate, home: X.home, yard: X.yard, dream: (o) => ride(o, 1), parade: (o) => ride(o, 0),
    /** 王的卧房：夜里念书卷；天亮以后哈曼进来，朝服捧进来，窗外牵来了马 */
    bed: bedroom, sat: bedroom, dawn0: bedroom, dawn: bedroom, wait: X.home,
    /** 书卷的近景：两只手往后展开，什么记号也没有再看见 */
    scroll({ now, p }) {
      const v = cam(p, now); wash(['#1a1c44', '#33305e', '#5a4a70']); lens(v, 0.6, () => { glow(330, 70, 190, 0.7); });
      lens(v, 1, () => { const o = p.open, w = lerp(40, 108, o), q = ((now * 26) % 22) * (o < 0.98 ? 1 : 0); box(-1600, 236, 3600, 900, '#6a4a3a'); limb([[-1600, 236], [2000, 236]], '#a8734a', 4); box(200 - w, 112, w * 2, 104, '#f3e6c4', 2); g.save(); g.beginPath(); g.rect(200 - w, 112, w * 2, 104); g.clip(); for (let c = 0; c < 6; c++) for (let n = 0; n < 7; n++) { const x = 306 - c * 46 - q; limb([[x - 34, 126 + n * 13], [x - 4 - (n * 7 % 11), 126 + n * 13]], 'rgba(120,84,60,.45)', 2.2); } g.restore();
        for (const e of [-1, 1]) { const x = 200 + e * w; box(x - 9, 104, 18, 120, '#d9c393', 8); box(x + 1, 104, 8, 120, 'rgba(120,84,60,.25)', 6); limb([[x, 94], [x, 104]], '#8a5a34', 6); limb([[x, 224], [x, 236]], '#8a5a34', 6); limb([[x + e * 74, 262], [x + e * 15, 178]], '#e8dfc8', 26); limb([[x + e * 28, 196], [x + e * 13, 176]], '#a86f48', 15); oval(x + e * 8, 170, 12, 14, '#a86f48'); limb([[x + e * 5, 164], [x - e * 9, 160]], '#a86f48', 6); limb([[x + e * 5, 171], [x - e * 9, 170]], '#a86f48', 6); } });
    },
    /** 书卷上记的那件事：两个守门的太监在柱子后面说话，末底改听见了 */
    plot({ now, p }) {
      const v = cam(p, now); E.gate(v, now, { time: 'night', bench: 0 });
      lens(v, 1, () => { person('bigthan', 236, 238, { k: 1, face: 1, lean: 0.14, h1: [22, -72] }); person('teresh', 276, 240, { k: 1, face: -1, lean: 0.12, h1: [16, -40] }); limb([[258, 199], [251, 183]], '#dfe6ea', 3.4); limb([[260, 203], [257, 197]], '#8a5a34', 4); person('mordecai', lerp(70, 118, p.near), 240, { k: 1.02, face: 1, lean: 0.12 * p.near, nod: 0.06, step: p.near > 0.02 && p.near < 0.97 ? now * 4 : null, h1: p.near > 0.8 ? [13, -90] : null }); E.dim(0.12); });
    },
    /** 天刚亮，哈曼一个人走在街上，嘴里练着那句话 */
    road({ now, p, B }) {
      const v = cam(p, now); E.street(v, now, { time: 'dawn' }); lens(v, 1, () => { E.stall(80, 226, 1, '#8c5a4a'); person('haman', p.hx, 246, { k: 1.04, face: 1, step: stride(p, B, 'hx', now), nod: 0.04 * Math.sin(now * 3) * p.talk, h1: p.talk > 0.05 ? [25, -64 + Math.sin(now * 3) * 5 * p.talk] : null }); });
    },
    court({ now, p, B }) {
      const v = cam(p, now); E.outer(v, now, { time: 'dawn', xs: [-190, 70], door: 1, lit: 1 });
      lens(v, 1, () => { E.guard(322, 236, { face: -1 }); E.guard(466, 236, { face: -1 }); if (p.page > 0.02) person('page', 372 + 30 * (1 - p.page), 240, { k: 0.98, face: -1, h1: [30, -62] }); const t = p.tidy; person('haman', p.hx, 246, { k: 1.04, face: 1, step: stride(p, B, 'hx', now), h1: t > 0.03 ? [lerp(8, 24, t), lerp(-40, -50, t)] : null, h2: t > 0.03 ? [lerp(-5, 16 + Math.sin(now * 3) * 4, t), lerp(-40, -51, t)] : null, nod: 0.2 * t }); });
    },
    /** 他心里挑东西：朝服挂在架子上，马，落在马头上的王冠，牵马的首领 */
    pick({ now, p, B }) {
      const v = cam(p, now); wash(['#a8506e', '#e08a68', '#ffd490']); lens(v, 0.3, () => { glow(170, 100, 260, 0.7, '255,226,160'); }); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) E.swag(n * 130, n * 130 + 126, -20, 60, n % 2 ? '#c9566a' : '#e8b060', n % 2 ? '#a13f52' : '#c98a3c', now); });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#c9824f'); poly([[-80, 238], [520, 238], [580, 282], [-140, 282]], '#a03f4c'); limb([[-80, 238], [520, 238]], '#f4cf7d', 2.6);
        glow(110, 160, 110, 0.7); limb([[110, 244], [110, 118]], '#8a5a34', 4); limb([[92, 246], [128, 246]], '#8a5a34', 5); limb([[70, 132], [150, 132]], '#8a5a34', 4);
        poly([[92, 120], [128, 120], [186, 138], [194, 204], [160, 210], [146, 172], [156, 240], [64, 240], [74, 172], [60, 210], [26, 204], [34, 138]], '#5f3f8f'); poly([[92, 120], [34, 138], [26, 204], [60, 210], [74, 172], [64, 240], [84, 240], [92, 160]], '#482e6f'); limb([[27, 203], [60, 209]], '#f4cf7d', 7); limb([[160, 209], [193, 203]], '#f4cf7d', 7); limb([[66, 236], [154, 236]], '#f4cf7d', 8); limb([[92, 121], [101, 133], [119, 133], [128, 121]], '#f4cf7d', 7); for (const [u, q] of [[110, 156], [90, 178], [130, 178], [110, 200], [84, 218], [136, 218], [56, 166], [164, 166], [48, 188], [172, 188]]) E.rosette(u, q, 6.4, '#f4e3b8'); 
        const w = p.want; person('haman', -14, 248, { k: 1.04, face: 1, nod: -0.05, h1: [lerp(8, 34, w), lerp(-40, -66, w)], h2: [10, -44] });
        horse(300, 250, 1.2, now, { crown: p.crown }); 
        if (p.lead > -199) person('noble', lerp(560, 402, cl(p.lead)), 250, { k: 1.04, face: -1, step: p.lead < 0.96 ? now * 6 : null, lean: 0.24 * ramp(p.lead, 0.9, 1), nod: 0.2 * ramp(p.lead, 0.9, 1), h1: [24, -52] }); });
    },
    walk({ now, p, B }) {
      const v = cam(p, now); E.street(v, now, { time: 'day' }); lens(v, 1, () => { for (const [w, x] of [['man2', 120], ['woman2', 164], ['elder', 420]]) person(w, x, 230, { k: 0.9, face: x < p.hx ? 1 : -1 }); person('hamanveil', p.hx, 248, { k: 1.04, face: 1, step: stride(p, B, 'hx', now), lean: 0.3, nod: 0.4, h1: [15, -74], h2: [12, -66] }); });
    },
    /** 跟着太监往王宫去；身后那根木头还立着 */
    leave({ now, p, B }) {
      const v = cam(p, now), st = stride(p, B, 'hx', now); E.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 0.8, () => timber(150, 224, 400, 1, '#6a4438')); lens(v, 0.65, () => { for (let n = -4; n < 4; n++) X.house(n * 74 + 20, 216, 1.15, n % 2 ? 1 : 0, '#a88a80', '#80685f'); });
      lens(v, 1, () => { box(-1600, 224, 3600, 14, mix('#cdaa80', '#443e64', 0.4)); person('eunuch', p.hx + 92, 244, { k: 1, step: st }); person('haman', p.hx, 248, { k: 1.04, step: st === null ? null : st + 1, nod: 0.12, h1: p.hx < 200 ? [6, -100] : null }); person('eunuch', p.hx - 62, 244, { k: 1, step: st === null ? null : st + 2, h1: [28, -58] }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
