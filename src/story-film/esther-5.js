// 以斯帖记第 5 章「讲成故事」：没有被召就走进去的王后；酒席；一个不站起来的人；五十肘的木头
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DINING, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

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
const START = {
  chamber: { cx: 300, cy: 150, z: 1.3, tie: 0, hat: 0 },
  yard1: { cx: 200, cy: 160, z: 1.1, ex: -0.5 },
  hall: { cx: 60, cy: 146, z: 0.72, ex: -200, rod: 0, look: 0, touch: 0, shake: 0, ask: 0, talk: 0 },
  table: { cx: 236, cy: 156, z: 1, grab: 0, turn: 0, talk: 0, ask: 0, drink: 0 },
  gate: { ...SG, dusk: 1, hx: 300 }, home: HOME, yard: YARD, night: { cx: 60, cy: 120, z: 1 }, shake: { cx: 190, cy: 150, z: 1.5 }, plan: { grow: 0 }, sons: { cx: 60, cy: 150, z: 1.35 }, raise: { cx: 180, cy: 150, z: 0.9, up: 0 },
};
export const BEATS = chain(START, [
  ['第三天，以斯帖穿上了', 'chamber', 6, { cx: 250, cy: 146, z: 0.95 }],
  ['她已经三天不吃不喝', 'chamber', 6, { cx: 326, cy: 184, z: 2.5, tie: 1 }],
  ['冠冕在桌上放了三天', 'chamber', 7, { cx: 306, cy: 158, z: 2.1, tie: 1, hat: 1 }],
  ['宫女陪她走到内院门口', 'yard1', 6, { cx: 200, cy: 168, z: 1.15, ex: 0 }],
  ['没有被召就走进这个院子的人', 'yard1', 8, { cx: 200, cy: 112, z: 2.1, ex: 0 }],
  ['她听得见自己的脚步声', 'yard1', 7, { cx: 200, cy: 150, z: 1.25, ex: 0.72 }],
  ['她站住了。对面就是王的宫殿', 'hall', 7, { cx: 62, cy: 142, z: 0.7 }],
  ['王抬起头，看见了她', 'hall', 6, { cx: 318, cy: 142, z: 1.6, look: 1 }],
  ['她只看着他的手', 'hall', 6, { cx: 302, cy: 162, z: 3, look: 1 }],
  ['手动了。金杖抬起来', 'hall', 6, { cx: 256, cy: 150, z: 1.9, look: 1, rod: 1 }],
  ['她走上前去，伸出手', 'hall', 7, { cx: 216, cy: 150, z: 1.5, rod: 1, ex: 206, touch: 1 }],
  ['她还活着', 'hall', 5, { cx: 212, cy: 146, z: 2.8 }],
  ['王后以斯帖，你有什么事', 'hall', 6, { cx: 280, cy: 142, z: 1.45, rod: 0, touch: 0, ask: 1, ex: 176 }],
  ['满殿的人都在等', 'hall', 6, { cx: 190, cy: 142, z: 0.78, ask: 0 }],
  ['她是来求他救人的', 'hall', 6, { cx: 184, cy: 152, z: 2.4 }],
  ['请王和哈曼今天来赴我', 'hall', 7, { cx: 240, cy: 146, z: 1.35, talk: 1 }],
  ['一顿饭。她拿命换来', 'hall', 6, { cx: 322, cy: 134, z: 2.1, talk: 0 }],
  ['叫哈曼快来，照以斯帖的话做', 'hall', 6, { cx: 226, cy: 144, z: 1, ask: 2 }],
  ['以斯帖从殿里退出来', 'shake', 7, { z: 2.9, cy: 176 }],
  ['席上只有三个人', 'table', 6, { cx: 232, cy: 146, z: 0.88 }],
  ['哈曼伸手去拿葡萄', 'table', 7, { cx: 150, cy: 200, z: 2.9, grab: 1 }],
  ['以斯帖看着那只手', 'table', 6, { cx: 262, cy: 178, z: 1.25, grab: 1 }],
  ['酒倒了一轮又一轮', 'table', 7, { cx: 296, cy: 168, z: 1.55, grab: 0, ask: 1, drink: 1 }],
  ['我所要的，我所请求的', 'table', 5, { cx: 356, cy: 166, z: 2, ask: 0, talk: 1 }],
  ['她停了一下。哈曼端着杯子', 'table', 6, { cx: 122, cy: 166, z: 2, talk: 0, turn: 1 }],
  ['现在说吗', 'table', 5, { cx: 370, cy: 156, z: 3 }],
  ['明天我就照王所问的去做', 'table', 7, { cx: 306, cy: 164, z: 1.4, talk: 1 }],
  ['为什么要等到明天，她没有说', 'table', 6, { cx: 240, cy: 142, z: 0.8, talk: 0, turn: 0 }],
  ['哈曼从宫里出来', 'gate', 6, { cx: 262, cy: 150, z: 1.3, hx: 262, bows: 0 }],
  ['人一排一排地弯下腰去', 'gate', 7, { cx: 230, cy: 156, z: 0.85, hx: 206, bows: 1 }],
  ['有一个人没有动', 'gate', 6, { cx: 96, cy: 172, z: 2 }],
  ['他脱下了麻布', 'gate', 7, { cx: 110, cy: 160, z: 2.5 }],
  ['他还是坐着，不站起来', 'gate', 7, { cx: 118, cy: 166, z: 1.55, hx: 152 }],
  ['哈曼脸上的笑没有了', 'gate', 6, { cx: 150, cy: 156, z: 2.5, fury: 1 }],
  ['他忍住了。他从末底改面前', 'gate', 6, { cx: 60, cy: 156, z: 1.2, fury: 0.3, bows: 0, hx: -40 }],
  ['人坐满了一屋子', 'home', 7, { cx: 214, cy: 150, z: 0.9, tell: 1 }],
  ['先讲他有多少钱', 'home', 6, { cx: 224, cy: 196, z: 2.1, tell: 1, chest: 1 }],
  ['再讲他有多少个儿子', 'sons', 8, { cx: 208, z: 0.8 }],
  ['再讲王怎样提拔他', 'raise', 8, { cx: 262, cy: 142, z: 1.2, up: 1 }],
  ['他举起杯子', 'home', 7, { cx: 208, cy: 144, z: 1.5, cup: 1, chest: 1 }],
  ['大家都跟着举杯', 'home', 6, { cx: 214, cy: 152, z: 0.92, all: 1, lift: 1, cup: 0 }],
  ['这一切对我都不值什么', 'home', 7, { cx: 196, cy: 172, z: 2.1, all: 0, lift: 0, down: 1 }],
  ['屋里静了一会儿', 'home', 5, { cx: 214, cy: 156, z: 1, down: 1, hush: 1 }],
  ['细利斯和朋友们说', 'home', 7, { cx: 296, cy: 178, z: 2, hush: 0, say: 1 }],
  ['有七八层楼那么高', 'plan', 7, { grow: 1 }],
  ['哈曼听着，脸上又有了笑', 'home', 6, { cx: 226, cy: 172, z: 1.7, down: 1, low: -0.3, say: 1, chest: 1 }],
  ['火把点起来，斧头响了', 'yard', 7, { cx: 440, cy: 172, z: 1.25 }],
  ['木头立起来，高过院墙', 'yard', 9, { cx: 230, cy: -70, z: 0.42, up: 1, hx: 262, hf: 1, gaze: 1 }],
  ['明天一早，他只要跟王说', 'yard', 6, { cx: 276, cy: 150, z: 1.9, up: 1, work: 0, hx: 262, gaze: 1 }],
  ['斧头的声音传不到王宫', 'night', 9, { cx: 372, cy: 98, z: 2.1 }],
]);

const sets = (K) => {
  const { g } = K, X = susa(K), { E, poly, limb, box, oval, glow, put, lens, person, robe, horse, timber, row, mix, stride, cup, cam, stars, wash } = X;
  return {
    gate: X.gate, home: X.home, yard: X.yard,
    chamber({ now, p }) {
      const v = cam(p, now); E.chamber(v, now, { royal: 1 });
      lens(v, 1, () => { const h = p.hat, mx = lerp(214, 284, ramp(h, 0, 0.4)), up = ramp(h, 0.4, 0.8), on = up > 0.98, q = p.tie * (1 - ramp(h, 0, 0.3)), kx = lerp(284, 226, ramp(h, 0, 0.4)), sit = 1 - ramp(h, 0, 0.25), step = h > 0.02 && h < 0.4 ? now * 6 : null;
        // 三天没戴的冠冕：先放在镜台上，宫女捧起来，替她戴上
        if (h < 0.02) E.crown(378, 188, 0.86, 0.5);
        person(on ? 'estherqueen' : 'esther', 324, 238, { k: 1.03, face: h > 0.3 ? -1 : 1, nod: h > 0.3 ? 0.14 : 0.06, breath: Math.sin(now * 1.4) * 0.7 });
        person('maid', kx, 240, { k: 0.95, face: sit > 0.5 ? 1 : h > 0.02 && h < 0.4 ? -1 : 1, sit, seat: lerp(47, 22, sit), step: sit < 0.5 ? step : null, lean: 0.24 * sit, h1: sit > 0.5 ? [lerp(22, 33, q), lerp(-40, -47, q)] : [12, -44], h2: sit > 0.5 ? [lerp(18, 28, q), lerp(-36, -43, q)] : null }); if (h < 0.05) limb([[317, 191], [306, 199 + Math.sin(now) * 1], [309, 216]], '#f4cf7d', 3);
        const hx = lerp(24, 36, up), hy = lerp(-52, -92, up); person('maid2', mx, 240, { k: 0.98, face: 1, step, h1: h > 0.02 ? [hx, hy] : [12, -44], h2: h > 0.02 ? [hx - 7, hy + 3] : null }); if (h > 0.02 && !on) E.crown(mx + hx + 3, 240 + hy * 0.98 - 1, 0.72, 0.5); });
    },
    /** 内院：以斯帖一个人往殿门走，宫女停在后面，两边有卫兵 */
    yard1({ now, p, B }) {
      const v = cam(p, now), u = p.ex, st = Math.abs(B.p.ex - u) > 0.01 ? now * 4.4 : null; E.inner(v, now, { open: 1 });
      lens(v, 1, () => { for (const e of [-1, 1]) E.guard(200 + e * 46, 160, { face: -e, k: 0.58 }); const a = E.innerAt(u), m = E.innerAt(Math.min(u, 0) - 0.03), sm = u < 0 ? st : null, her = () => person('estherqueen', a.x, a.y, { k: a.k, step: st, breath: Math.sin(now * 1.6) * 0.7, h1: [9, -44] }); if (u > 0.02) her(); person('maid2', m.x - 58, m.y, { k: m.k * 0.95, step: sm, nod: 0.2 }); person('maid', m.x + 56, m.y + 2, { k: m.k * 0.95, face: sm === null ? -1 : 1, step: sm === null ? null : sm + 1, nod: 0.2 }); if (u <= 0.02) her(); });
    },
    hall({ now, p, B }) {
      const v = cam(p, now), st = stride(p, B, 'ex', now), H = HALL; E.hall(v, now);
      lens(v, 1, () => {
        for (const x of [-120, -10]) E.guard(x, 231, { face: x < p.ex ? 1 : -1, k: 0.96 }); person('noble', 78, 230, { k: 0.94, face: p.ex < 78 ? -1 : 1 }); person('memucan', 122, 231, { k: 0.94, face: p.ex < 122 ? -1 : 1 });
        const r = p.rod, hand = [lerp(24, 33, r), lerp(-50, -64, r)], a2 = p.ask > 1.4 ? p.ask - 1 : 0; const kx = H.seat, ky = H.dais;
        person('ahasuerus', kx, ky, { k: 1.06, face: -1, sit: 1, seat: 29, nod: lerp(0.42, 0.02, p.look) + 0.05 * Math.sin(now * 2.4) * Math.min(1, p.ask), lean: 0.1 * r, breath: Math.sin(now * 1.2) * 0.5, h1: hand, h2: a2 ? [34, -78] : null });
        E.scepter(kx - hand[0] * 1.06, ky + hand[1] * 1.06, 58, lerp(0.12, -Math.PI / 2 + 0.06, r));
        const t = p.touch, ta = p.talk; person('estherqueen', p.ex, 240, { k: 1.03, face: 1, step: st === null ? null : now * 5, lean: 0.06 * t, nod: 0.1 * ta, h1: t > 0.03 ? [lerp(8, 27, t), lerp(-42, -90, t)] : ta > 0.03 ? [lerp(8, 24, ta), lerp(-42, -58, ta)] : [13, -47], h2: t > 0.03 ? null : [10, -45], breath: Math.sin(now * 2) * 0.8 });
      });
    },
    /** 柱子后面：手在抖 */
    shake({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { queen: 0, seat: false });
      lens(v, 1, () => { const j = Math.sin(now * 24) * 0.9, j2 = Math.cos(now * 21) * 0.9; E.column(232, 262, 330, 46); person('estherqueen', 186, 240, { k: 1.08, face: -1, nod: 0.5, lean: 0.1, h1: [22 + j, -52 + j2], h2: [17 - j2, -47 + j], breath: Math.sin(now * 3) * 1.2 }); });
    },
    table({ now, p }) {
      const v = cam(p, now), D = DINING; E.dining(v, now, { night: 0.45 });
      lens(v, 1, () => {
        const q = p.grab, hx = D.haman + 22 * q, hh = q > 0.03 ? [lerp(22, 43, q), lerp(-36, -24, q)] : [24, -44 - 3 * p.turn];
        person('servant', 446, 236, { face: -1, k: 0.96, h1: [16, -48] }); E.wineJar(429, 206, 0.75);
        person('ahasuerus', D.king, 236, { k: 1.03, sit: 1, seat: D.sitH + 1, face: 1, nod: 0.03, h1: p.drink > 0.03 ? [lerp(22, 26, p.drink), lerp(-36, -52, p.drink)] : [22, -36], h2: p.ask > 0.03 ? [lerp(12, 34, p.ask), lerp(-30, -56 + Math.sin(now * 2) * 2, p.ask)] : null, breath: Math.sin(now * 1.2) * 0.5 }); E.goblet(D.king + 1.03 * lerp(22, 26, p.drink), 236 + 1.03 * lerp(-36, -52, p.drink), 0.95, 1);
        person('haman', hx, 236, { k: 1.03, sit: 1, seat: D.sitH + 1, face: 1, lean: 0.62 * q, nod: -0.1 * q - 0.05 * p.turn, h1: hh, h2: q > 0.3 ? null : [12, -32], breath: Math.sin(now * 1.3) * 0.5 });
        if (q > 0.5) { for (const [u, w] of [[0, 0], [6, 1], [3, 5], [9, 5], [6, 10], [-1, 5], [2, 10]]) oval(158 + u, 216 + w, 3.6, 3.6, u % 2 ? '#8f4a7a' : '#7a3a68'); const rx = hx + hh[0] * 1.03, ry = 236 + hh[1] * 1.03; oval(rx + 2.4, ry - 1.4, 2.3, 2.5, '#f4cf7d'); oval(rx + 2.6, ry - 3.4, 1.6, 1.5, '#c2413c'); glow(rx + 2, ry - 3, 12, 0.5 + 0.2 * Math.sin(now * 3)); } else E.goblet(hx + hh[0] * 1.03, 236 + hh[1] * 1.03, 0.95, 0);
        const t = p.talk; person('estherqueen', D.esther, 236, { k: 1.03, sit: 1, seat: D.sitH + 1, face: -1, nod: 0.12 - 0.12 * t, h1: t > 0.03 ? [lerp(17, 30, t), lerp(-34, -54, t)] : null, breath: Math.sin(now * 1.8) * 0.7 });
      });
    },
    /** 他数儿子：十个，从大到小排成一排 */
    sons({ now, p }) {
      const v = cam(p, now); wash(['#6fa3b8', '#bcd2c4', '#f0dcae']); lens(v, 0.5, () => { row(172, 1.1, 0, 11); });
      lens(v, 1, () => { box(-1600, 150, 3600, 80, '#d2ac78'); box(-1600, 144, 3600, 9, '#b48c5c'); X.flat(226, '#c9a270'); for (let n = -9; n < 14; n++) E.flowers(n * 120 + 30, 228, 0.8, n % 2 ? '#e58a94' : '#f7e6b0');
        const C = ['brother', 'judah', 'reuben', 'simeon', 'friend1', 'friend2', 'friend3', 'joseph', 'benjamin', 'child']; person('haman', -34, 240, { k: 1.06, face: 1, h1: [30, -62 + Math.sin(now * 3) * 4] });
        C.forEach((w, i) => person(w, 34 + i * 45, 240 - (i % 2) * 4, { k: 1.02 - i * 0.045, face: -1, breath: Math.sin(now * 1.3 + i) * 0.5, nod: 0.04 * Math.sin(now + i * 2) })); });
    },
    /** 王把他抬得比所有首领都高 */
    raise({ now, p }) {
      const v = cam(p, now), u = p.up; E.hall(v, now, { queen: 0 });
      lens(v, 1, () => { for (const [w, x] of [['noble', 40], ['noble2', 88], ['memucan', 136], ['noble', -8], ['scribe', -56]]) E.bowing(w, x, 238, 0.9 * u, { k: 0.95, face: 1 });
        person('ahasuerus', HALL.seat, HALL.dais, { k: 1.06, face: -1, sit: 1, seat: 29, h1: [30, -62] });
        person('haman', lerp(184, 268, u), lerp(240, 215, ramp(u, 0.3, 0.8)), { k: 1.04, face: u > 0.86 ? -1 : 1, step: u > 0.02 && u < 0.93 ? now * 6 : null, nod: u > 0.86 ? -0.14 : 0 }); });
    },
    /** 五十肘：一根木头旁边站着一个人、一座七八层的房子叠起来 */
    plan({ s, now }) {
      const k = ramp(s, 0.4, 5), v = cam({ cx: 200, cy: lerp(150, -52, k), z: lerp(1.5, 0.5, k) }, now); wash(['#1a1636', '#4a2f5a', '#a85a4a']); lens(v, 0.12, () => stars(0.7, now));
      lens(v, 1, () => { X.flat(236, '#3a2838'); const H = 470; for (let n = 0; n < 8; n++) { const a = ramp(s, 0.6 + n * 0.45, 1.1 + n * 0.45); if (a > 0.01) { const y = 236 - n * 58 - (1 - a) * 26; X.fade(a, () => { box(20, y - 58, 118, 58, n % 2 ? '#8a6a62' : '#7a5c58'); box(16, y - 62, 126, 7, '#5f4650'); box(42, y - 42, 18, 24, '#ffcf82'); box(96, y - 42, 18, 24, n % 3 ? '#4a3448' : '#ffcf82'); }); } }
        timber(270, 240, H * ramp(s, 0.6, 4.6) + 20, 1, '#b8783f'); person('servant', 322, 240, { face: -1, k: 0.62, nod: -0.5, lean: -0.12 }); });
    },
    night({ now, p }) {
      const v = cam(p, now); X.sky('night', v, now, { sun: [250, 20, 12], hills: ['#26264e', '#20204a'], y: 190 });
      lens(v, 1, () => { E.citadel(330, 214, 0.95, '#4a4270', '#383258', 0); for (let n = 0; n < 7; n += 2) box(330 + (n * 19 - 62) * 0.95, 214 - 110 * 0.95, 6.7, 26.6, '#5c5486'); const wx = 330 + 13 * 0.95, wy = 214 - 96 * 0.95; box(wx - 4, wy - 7, 8, 18, '#ffd58a', 1); glow(wx, wy, 46, 0.75 + 0.12 * Math.sin(now * 5)); });
      lens(v, 1.25, () => { row(262, 1.05, 1, 3); timber(20, 262, 330, 1, '#3a2a48'); glow(20, 226, 60, 0.45, '255,160,80'); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
