// 《撒母耳记上》第 28 章故事版的画面：扫罗夜里到隐多珥，请招亡灵的女人招撒母耳上来。
// 光：扫罗 = 紫加王冠（改装以后王冠收起来，外面罩一块褐色的布），撒母耳 = 暖白，隐多珥的女人 = 浅青，亚吉 = 玫红加羽毛金冠，大卫 = 金，非利士人 = 红，以色列人 = 蓝白。
// 从地里上来的撒母耳只画成一团暖白的光，外面裹着长袍的光边，没有脸也没有身体。耶和华不画样子，只有光；不回答的时候，上面是黑的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, SAMUEL } from './1samuel-1.js';
import { JON, SAUL } from './1samuel-10.js';
import { EARTH } from './1samuel-26.js';
import { ACHISH, gath } from './1samuel-27.js';

const WOOD = '196,150,100', STONE = '222,204,170', CLAY = '240,190,140', WOMAN = '128,212,222', DUN = '190,160,128', LINEN = '214,222,240';
const RND = (() => { const r = seeded(2801); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '你和你的人要跟我一起出营作战', set: 'muster', dur: 7, p: {} },
  { at: '我要立你作我的贴身护卫', set: 'guard', dur: 6.5, p: {} },
  { at: '以色列众人为他哀哭', set: 'tomb', dur: 7, p: {} },
  { at: '扫罗已经把招亡灵的人和占卜的人从国中除掉', set: 'banned', dur: 7, p: {} },
  { at: '在基利波扎营', set: 'camps', dur: 7, p: {} },
  { at: '他的心大大发抖', set: 'fear', dur: 6.5, p: {} },
  { at: '耶和华却不回答他', set: 'mute', dur: 8, p: {} },
  { at: '他们说，在隐多珥有一个', set: 'seek', dur: 6.5, p: {} },
  { at: '扫罗改了装', set: 'veiled', dur: 8, p: {} },
  { at: '把我对你说的那个人给我招上来', set: 'home', dur: 6, p: { ask: 1 } },
  { at: '你为什么给我的性命设下罗网', set: 'home', dur: 6.5, p: { ask: 1, net: 1 } },
  { at: '这件事不会让你有罪', set: 'home', dur: 6, p: { ask: 1, oath: 1 } },
  { at: '给我招撒母耳上来', set: 'home', dur: 6.5, p: { ask: 1, call: 1 } },
  { at: '你就是扫罗', set: 'home', dur: 6.5, p: { ask: 1, call: 1, up: 0.2, known: 1 } },
  { at: '我看见神灵从地里上来', set: 'home', dur: 7, p: { ask: 1, call: 1, up: 0.62, known: 1 } },
  { at: '有一个老人上来，披着外袍', set: 'home', dur: 7.5, p: { ask: 1, call: 1, up: 1, known: 1, bow: 1 } },
  { at: '你为什么惊扰我', set: 'press', dur: 7.5, p: {} },
  { at: '耶和华既然已经离开你', set: 'left', dur: 7, p: {} },
  { at: '把王国从你手里撕去', set: 'torn', dur: 7.5, p: {} },
  { at: '你没有听耶和华的声音', set: 'unheard', dur: 7, p: {} },
  { at: '明天你和你的儿子们要和我在一起', set: 'morrow', dur: 8, p: {} },
  { at: '扫罗立刻直挺挺地倒在地上', set: 'meal', dur: 6.5, p: { lie: 1 } },
  { at: '让我在你面前摆一点饼', set: 'meal', dur: 6.5, p: { lie: 1, offer: 1, cu: 1 } },
  { at: '他就从地上起来，坐在床上', set: 'meal', dur: 6.5, p: { sit: 1, offer: 0.4 } },
  { at: '烤成无酵饼', set: 'bake', dur: 8, p: {} },
  { at: '她摆在扫罗和他的仆人面前', set: 'meal', dur: 6.5, p: { sit: 1, food: 1 } },
  { at: '他们起来走了', set: 'leave', dur: 7, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), home: { ask: 0, net: 0, oath: 0, call: 0, up: 0, known: 0, bow: 0 }, meal: { lie: 0, sit: 0, offer: 0, food: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = gath(K), { circlet, above, achish, bowl, box, crown, curve, david, day, dots, fade, fire, foe, folk, haze, host, house, lamp, land, lord, mat, mount, one, oval, ox, prints, ptown, quad, rings, road, room, saul, say, shape, shield, sleeper, spear, tears, tent, tufts, village, wild } = S;
  const she = (x, y, r, now, a = 1) => one(x, y, WOMAN, r, a, now); // 隐多珥的女人：一点青光
  /** 平铺在地上的外袍：粗布，四角摊开，不鼓起。(x, y) 是中间 */
  const cloak = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); path([[-42, -9], [-12, -8], [40, -10], [47, -1], [51, 8], [14, 9.5], [-50, 9], [-46, 0]]); g.closePath(); fill('#5c4a3c'); ink(DUN, 1, 1.4); for (let n = -4; n < 5; n++) seg(n * 9.4, -7.6, n * 11, 8, DUN, 0.26, 0.8); seg(-46, 5.6, 47, 5, DUN, 0.7, 1); }));
  /** 改了装的扫罗：紫光外面蒙了一层褐色的粗布纹，只透出一点紫，王冠不见了。off 布滑下去几成，平铺在脚边，王冠显出来 */
  const hid = (x, y, r, now, off = 0, a = 1) => { cloak(x, y + r * 1.75, r / 21, off * a); one(x, y, SAUL, r, a * lerp(0.6, 1, off), now); if (off > 0.02) crown(x, y - r * 1.2, r / 8.5, off * a); fade((1 - off) * a, () => { g.save(); ell(x, y, r * 1.08, r * 1.08); g.clip(); ell(x, y, r * 1.1, r * 1.1); fill('rgba(104,82,64,0.42)'); for (let n = -2; n < 3; n++) { seg(x + n * r * 0.42, y - r * 1.1, x + n * r * 0.42, y + r * 1.1, DUN, 0.4, 0.9); seg(x - r * 1.1, y + n * r * 0.42, x + r * 1.1, y + n * r * 0.42, DUN, 0.3, 0.9); } g.restore(); ring(x, y, r * 1.08, DUN, 1, 1.5); }); };
  /** 从地里上来的撒母耳：一团暖白的光从地里升起；他的长袍平铺在光底下，直条纹、有穗子，缺一角（十五章被扯下的那一角）。底在 (x, y)；up 上来几成 */
  const risen = (x, y, k, now, up = 1) => { if (up <= 0.01) return; const v = lerp(14, -46, up) * k; haze(x, y, 90 * k, 26 * k, 1.1 * up, SAMUEL); haze(x, y + v, 110 * k, 100 * k, 0.9 * up, SAMUEL); fade(cl(up * 1.8), () => at(x, y, 0, () => { g.scale(k, k); path([[-40, -9], [44, -9], [51, 0], [42, 2], [44, 5], [34, 6], [35, 10], [-52, 10]]); g.closePath(); fill('#6e675c'); ink('255,240,214', 1, 1.4); for (let n = -4; n < 5; n++) seg(n * 9.4, -8, n * 10.6 - 3, 9, n % 2 ? '255,240,214' : '40,36,44', 0.45, n % 2 ? 0.9 : 1.8); seg(-50, 6.6, 34, 6.6, '120,150,220', 0.9, 1.4); for (let n = 0; n < 12; n++) seg(-49 + n * 7.2, 10.5, -50 + n * 7.2, 15, '255,250,236', 0.85, 1.2); }));
    g.save(); g.beginPath(); g.rect(x - 200, y - 400, 400, 402); g.clip(); haze(x, y + v, 40 * k, 46 * k, 1.4 * up, '255,248,230'); light(x, y + v, 13 * k, SAMUEL, 0.95); g.restore(); for (let n = 0; n < 22; n++) { const q = (now * 0.13 + RND[n]) % 1; ell(x + (RND[n + 30] - 0.5) * 96 * k, y - q * 130 * k, 1.6, 1.6); fill(`rgba(255,244,220,${0.9 * up * Math.sin(Math.PI * q)})`); } };
  const floor = 200;
  /** 女人的家：石头墙的小屋，一盏灯 */
  const den = (now, lit = 1) => { room(now, { FY: floor, door: 366, open: 0.06 }); g.fillStyle = `rgba(8,10,26,${0.34 - lit * 0.14})`; g.fillRect(L, -400, R - L, 1100); box(36, 118, 34, 5, '#6a4e34', WOOD, 1, 1.1); lamp(52, 112, now, lit, 1); for (const [x, h] of [[-20, 40], [12, 32]]) jar(x, floor + 10, h, 0.85); mat(196, 268, 150, 0.8); };
  /** 矮木床：木框、绳子编的面，铺一张毯子 */
  const cot = (x, y, w) => { for (const e of [-w, w - 7]) box(x + e, y - 22, 7, 30, '#5c4028', WOOD, 1, 1.2); box(x - w - 4, y - 25, w * 2 + 8, 8, '#6a4a2e', '236,190,130', 1, 1.3); shape([[x - w + 4, y - 25], [x - w + 6, y - 33, x - w + 20, y - 33], [x + w - 20, y - 33], [x + w - 6, y - 33, x + w - 4, y - 25]]); g.closePath(); fill('#6e3a44'); ink('226,160,150', 1, 1.2); for (let n = 1; n < 7; n++) seg(x - w + (n * w * 2) / 7, y - 32, x - w + (n * w * 2) / 7, y - 26, '226,160,150', 0.5, 1); };
  const cake = (x, y, r) => { ell(x, y + 1.6, r, r * 0.42); fill('#8a6238'); ell(x, y, r, r * 0.42); fill('#cda266'); ink('255,232,180', 1, 1.1); for (const [a, b] of [[-0.4, -0.05], [0.1, 0.12], [0.45, -0.06], [-0.05, -0.18]]) { ell(x + a * r, y + b * r, r * 0.12, r * 0.06); fill('rgba(110,70,36,0.85)'); } };
  return {
    muster({ now, s }) {
      day(0.4); land(150); ptown(16, 178, 0.46, now, { lit: 0.7 }); const P = curve([-60, 190], [60, 180], [180, 176], [470, 210]), t = ramp(s, 0, 6.6); host(P, lerp(0.35, 1.05, t), 170, now, { c: FOE, wide: 50, tail: 0.95, r: 3.2, spears: 4, k: 0.8 }); achish(150, 230, 14, now); david(258, 234, 12, now); for (let n = 0; n < 16; n++) folk(286 + RND[n] * 84, 226 + RND[n + 20] * 34, 4); say(150, 230, 0, now, ACHISH, 1, 60, 24, 0.4);
    },
    guard({ now, s }) {
      day(0.3); land(160); for (let n = 0; n < 7; n++) tent(-90 + n * 92, 176 + (n % 2) * 6, 1.3, 0.6, FOE); for (let n = 0; n < 24; n++) { const x = -160 + n * 32, y = 198 + (n % 2) * 9; if (Math.abs(x - 190) < 66) continue; foe(x, y, 4.4); if (n % 2) spear(x + 6, y + 8, 38, 1); } const t = ramp(s, 1.2, 4), x = lerp(320, 226, t), y = lerp(236, 214, t); achish(170, 210, 16, now); prints((q) => [lerp(330, x + 14, q), lerp(252, y + 18, q)], t, GOLD, 1.2, 0.12); fade(t, () => { spear(x + 24, y + 28, 88, 1); shield(x + 2, y + 24, 1.1); }); david(x, y, 13, now); say(320, 236, Math.PI, now, GOLD, 1 - ramp(s, 1, 1.8), 60, 20); haze(196, 214, 110, 60, 0.8 * ramp(s, 4, 5.6), ACHISH);
    },
    tomb({ now, s }) {
      day(0.2); land(150); village(72, 164, 0.52, 0.5, now, 0.3); mount(250, 134, 130, 214, '#2b3054'); const t = ramp(s, 0.6, 3.6); // 山坡上凿出来的墓，洞口一块石头
      shape([[218, 214], [216, 168, 250, 166], [284, 168, 282, 214]]); g.closePath(); fill('#070a16'); ink(STONE, 1, 1.8); one(250, 196, SAMUEL, 10, 1 - t, now); ring(250, 196, 10, SAMUEL, t, 1.5); ring(250, 196, 17, SAMUEL, 0.4 * t, 1); haze(250, 196, 50, 40, 0.6, SAMUEL); { const x = lerp(338, 292, ramp(s, 3.4, 5.6)); shape([[x - 24, 216], [x - 27, 190, x - 8, 184], [x + 18, 182, x + 25, 198], [x + 28, 214, x + 18, 217]]); g.closePath(); fill('#565c78'); ink(STONE, 1, 1.5); seg(x - 12, 194, x + 4, 206, STONE, 0.5, 1); }
      for (let n = 0; n < 30; n++) { const a = Math.PI * (0.04 + (n / 29) * 0.92), d = 1 + (n % 3) * 0.13, x = 240 + Math.cos(a) * 150 * d, y = 214 + Math.sin(a) * 34 * d; folk(x, y, 5, 0.65); if (n % 6 === 0) tears(x, y, y + 24, now + n, 0.9); }
    },
    banned({ now, s }) {
      day(0.35); land(150); g.fillStyle = '#0c1022'; path([[L, 150], [118, 150], [74, 300], [L, 300]]); g.closePath(); g.fill(); path([[118, 150], [74, 300]]); ink(GOLD, 0.9, 1.6); for (let n = 0; n < 5; n++) { const y = 164 + n * 25, x = 114 - n * 7.4; for (const [a, b, q] of [[-5, 2, 7], [6, 3, 6], [0, -3, 6]]) { ell(x + a, y + b, q + RND[n] * 2, q * 0.66); fill('#565c78'); ink(STONE, 1, 1); } } village(330, 170, 0.46, 0.8, now, 0.2); const t = ramp(s, 0.2, 6.4); saul(330, 226, 14, now); say(330, 226, Math.PI, now, SAUL, 1, 70, 24, 0.4); // 他们带着自己的碗和小罐，被赶过界石
      for (let n = 0; n < 7; n++) { const x0 = 176 + (n % 4) * 27 + (n > 3 ? 12 : 0), y = 194 + Math.floor(n / 4) * 34 + (n % 2) * 9, x = x0 - t * 158; prints((q) => [lerp(x0 + 6, x + 8, q), y + 10], t, WOMAN, 0.9, 0.09); one(x, y, WOMAN, 6.5, lerp(1, 0.6, t), now); if (n % 2) bowl(x - 11, y + 9, 0.42, 0); else jar(x - 11, y + 10, 14, 0.9); }
    },
    camps({ now, s }) {
      sky(1); moon(200, 30, 0.9, 0); K.hills(132, L - 200, R + 200, 0.8); g.fillStyle = '#1c2446'; g.fillRect(L, 132, R - L, 600); for (let n = 1; n < 9; n++) seg(L, 134 + n * (6 + n), R, 134 + n * (6 + n), PALE, 0.14, 0.8); mount(60, 146, 170, 256, '#30233c', '230,150,130'); mount(-330, 160, 200, 256, '#30233c', '230,150,130'); mount(348, 126, 150, 256, '#202c56', PALE); mount(700, 140, 200, 256, '#202c56', PALE); const a = ramp(s, 0.2, 3), b = ramp(s, 2.6, 5.4); for (let n = 0; n < 16; n++) { const x = -44 + (n % 8) * 27 + (n > 7 ? 12 : 0), y = 166 + Math.floor(n / 8) * 34; fade(ramp(a * 16, n, n + 2), () => tent(x, y, 0.9, 0.9, FOE)); } for (let n = 0; n < 130; n++) { const u = RND[n] * 210 - 40, v = 160 + RND[n + 140] * 82; if (RND[n + 300] < a) light(u, v, 2.6, FOE, 0.95); } for (let n = 0; n < 7; n++) fade(ramp(b * 7, n, n + 1.6), () => tent(300 + (n % 4) * 28, 148 + Math.floor(n / 4) * 28, 0.9, 0.7)); for (let n = 0; n < 34; n++) if (RND[n + 340] < b) folk(292 + RND[n + 20] * 104, 144 + RND[n + 60] * 70, 2.8); saul(338, 122, 9, now, { a: b }); lord(60, 142, 7, now, a);
    },
    fear({ now, s }) {
      sky(0.8); const t = ramp(s, 0.2, 4); K.hills(140, L - 200, R + 200, 0.5); g.fillStyle = '#291d30'; g.fillRect(L, 140, R - L, 600); haze(20, 180, 260, 90, 1.1 * t, FOE); for (let n = 0; n < 260; n++) { const x = L + RND[n] * 660, y = 146 + RND[(n + 300) % 900] ** 1.4 * 116; if (x > 236 - (y - 146) * 0.3) continue; light(x, y, lerp(1.6, 3.6, (y - 146) / 116), n % 4 ? FOE : '255,176,110', 0.95 * ramp(t * 1.2, RND[n + 500] * 0.8, RND[n + 500] * 0.8 + 0.3)); } shape([[230, 300], [240, 226, 280, 214], [340, 204, R, 190]]); g.lineTo(R, 300); g.closePath(); fill('#202c56'); ink(PALE, 1, 1.5); const j = 2.4 * t, x = lerp(286, 312, t) + Math.sin(now * 27) * j, y = 184 + Math.cos(now * 31) * j * 0.6; saul(x, y, 19, now); const b = Math.abs(Math.sin(now * 5.5)); light(x, y, 5 + b * 3, '255,236,250', t); for (let n = 0; n < 3; n++) { g.beginPath(); for (let m = 0; m <= 60; m++) { const a = (m / 60) * TAU, r = 28 + n * 9 + (m % 2 ? 2.6 : -2.6) + Math.sin(now * 14 + m) * 1; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ink(SAUL, t * (0.8 - n * 0.22), 1.2); }
    },
    mute({ now, s }) {
      // 三条路都问过，三处都暗着；上面没有光
      sky(0.35); land(200); saul(200, 232, 13, now); const A = (n) => ramp(s, 0.3 + n * 2.1, 1.3 + n * 2.1), D = (n) => ramp(s, 1.8 + n * 2.1, 2.8 + n * 2.1); for (let n = 0; n < 3; n++) { const x = 66 + n * 134; dots(curve([200, 216], [200, 196], [x, 206], [x, 172]), A(n), SAUL, 11, 1.5); fade(A(n) * (1 - 0.35 * D(n)), () => oval(x, 98, 60, 68, 1, () => { box(x - 70, 122, 140, 60, '#1a2142', PALE, 0.8, 1);
        if (n === 0) { sleeper(x - 32, 142, 1.7, SAUL, now, { cloth: '#4a3f78', line: SAUL, a: 0.8, r: 5 }); S.wisp(x - 2, 134, x + 12, 92, 1 - 0.55 * D(0), LINEN, 8); haze(x + 14, 72, 38, 26, 1.2 * (1 - 0.8 * D(0)), LINEN); } // 梦：空的
        if (n === 1) { at(-15, 0, 0, () => { shape([[x - 26, 118], [x - 30, 144, x - 18, 152], [x + 18, 152], [x + 30, 144, x + 26, 118]]); g.closePath(); fill('#5a4a8e'); ink(GOLD, 1, 1.6); for (const e of [-16, -5, 6, 17]) seg(x + e, 120, x + e, 150, ['196,120,120', GOLD, '150,180,240', GOLD][(e + 16) / 11], 0.8, 1.6); }); for (const e of [-1, 1]) { const px = x + 30 + e * 9, py = 143 + e * 6; haze(px, py, 22, 20, 1.1 * (1 - D(1))); ell(px, py, e < 0 ? 8 : 6, e < 0 ? 6 : 5, e * 0.5); fill(D(1) > 0.5 ? '#4a5270' : '#d9c9a0'); ink('255,246,220', 1 - 0.5 * D(1), 1.4); } } // 乌陵：样子没有人知道，画成两块小石头和一只织的袋子
        if (n === 2) { shape([[x + 20, 146], [x + 22, 112, x + 18, 88]]); ink(WOOD, 1, 3.4); one(x - 4, 118, LINEN, 15, 1 - 0.45 * D(2), now); say(x, 116, Math.PI / 2, now, LINEN, 1 - D(2), 20, 14, 0.6); } })); }
    },
    seek({ now, s }) {
      sky(1); land(150); mount(74, 104, 120, 170, '#222a4c', PALE); village(74, 112, 0.3, 0.12, now, 0.6); const t = ramp(s, 2, 4.4); haze(82, 100, 40, 30, 1.1 * t, WOMAN); one(82, 101, WOMAN, 4.6, t, now); tent(350, 196, 2, 0.5, SAUL); saul(296, 214, 14, now); say(296, 214, Math.PI, now, SAUL, 1 - ramp(s, 1.6, 2.4), 50, 24); for (const [x, y] of [[214, 222], [188, 236], [232, 244]]) folk(x, y, 7); dots(curve([206, 212], [180, 150], [130, 110], [94, 100]), t, LAMP, 18, 1.8); rings(82, 101, ramp(s, 4.4, 5.8), WOMAN, 2, 12, now);
    },
    veiled({ now, s }) {
      sky(1); moon(208, 28, 0.8, 0); land(128); mount(20, 92, 100, 150, '#222a4c', PALE); village(20, 100, 0.28, 0.12, now, 0.6); haze(26, 88, 30, 24, 0.9, WOMAN); for (let n = 0; n < 12; n++) tent(116 + (n % 6) * 22 + (n > 5 ? 9 : 0), 146 + Math.floor(n / 6) * 14, 0.62, 0.9, FOE); for (let n = 0; n < 40; n++) light(110 + RND[n] * 136, 142 + RND[n + 40] * 28, 2, FOE, 0.95); tent(372, 212, 1.9, 0.4, SAUL); // 王冠和紫袍留在帐棚前
      { const t = ramp(s, 0.4, 2); path([[318, 236], [364, 236], [370, 246], [310, 246]]); g.closePath(); fill('#4a3f78'); ink(GOLD, t, 1.4); circlet(338, lerp(196, 234, t), 1.3, ramp(s, 1, 2)); } const P = curve([318, 226], [240, 278], [90, 262], [40, 128]), t = lerp(0, 0.82, ramp(s, 2.2, 7.8)), [x, y] = P(t), k = lerp(1, 0.6, t); prints(P, t, DUN, 1.2, 0.05); for (const d of [0.09, 0.15]) { const [a, b] = P(Math.max(0, t - d)); one(a + (t < d ? (d - t) * 260 : 0), b - 6, LAMP, 6.6 * k, 0.8, now); } hid(x, y - 8, 11 * k, now, 1 - ramp(s, 0.8, 2.2)); if (s < 2.2) { g.fillStyle = 'rgba(0,0,0,0)'; }
    },
    home({ now, s, p, B }) {
      const kx = lerp(420, 292, p.ask), bow = p.bow > 0 ? ramp(s, 1, 5.4) : 0, up = p.up; den(now, 1); // 地上：她朝地里招，地里透出光
      if (p.call > 0.02) { haze(170, 226, 80, 22, p.call * (0.6 + 0.5 * up), SAMUEL); for (let n = 0; n < 4; n++) { ell(170, 228, 20 + n * 13 + Math.sin(now + n) * 1.5, 6 + n * 3.6); ink(SAMUEL, p.call * (0.95 - n * 0.2), 1.4); } }
      risen(170, 228, 1.08, now, up); const wx = lerp(lerp(120, 98, p.net * 0.4), 66, cl(up * 5)); if (p.call > 0.02 && up < 0.05) dots(curve([wx + 14, 206], [150, 190], [166, 200], [170, 222]), p.call, WOMAN, 9, 1.6); she(wx, 214, 12, now);
      if (p.net > 0.02) fade(p.net, () => { const y = lerp(60, 138, p.net); const E = () => { shape([[wx - 6, y - 30], [wx - 60, y - 4, wx - 78, y + 104], [wx - 40, y + 118, wx, y + 106], [wx + 42, y + 118, wx + 84, y + 100], [wx + 58, y - 6, wx + 6, y - 30]]); g.closePath(); }; g.save(); E(); g.clip(); for (let n = -14; n < 15; n++) for (const e of [-1, 1]) { shape([[wx + n * 14, y - 40], [wx + n * 14 + e * 34, y + 40, wx + n * 14 + e * 88, y + 124]]); ink(DUN, 0.85, 1.1); } g.restore(); E(); ink(DUN, 1, 2); for (let n = 0; n <= 10; n++) { const q = n / 10; ell(wx - 78 + q * 162, y + 104 - q * 4 + Math.abs(Math.sin(q * TAU)) * 7, 3, 2.6); fill('#8a8078'); ink(STONE, 1, 1); } shape([[wx, y - 34], [wx + 40, y - 70, 292, 96], [300, 130, 292, 186]]); ink(DUN, 0.9, 1.6); });
      if (p.oath > 0.02) { haze(286, 60, 90, 170, 1.1 * p.oath); for (let n = 0; n < 34; n++) { const q = (now * 0.12 + RND[n]) % 1; ell(286 + (RND[n + 40] - 0.5) * 76, lerp(46, 196, q), 1.8, 1.8); fill(`rgba(255,232,176,${p.oath * Math.sin(Math.PI * q)})`); } rings(wx, 214, p.oath, LAMP, 2, 24, now); } const T = B.at, sp = T.startsWith('把我') || T.startsWith('这件') || T.startsWith('给我'); if (sp) say(kx, 212, Math.PI, now, SAUL, p.ask, 60, 26, 0.4); if (T.startsWith('你为')) say(wx, 214, 0, now, WOMAN, p.net, 60, 26, 0.4); if (T.startsWith('你就')) { K.shout(wx, 214, p.known, 90, WOMAN); dots(curve([wx + 14, 196], [130, 130], [230, 130], [282, 178]), ramp(s, 2, 4), WOMAN, 18, 1.8); } if (T.startsWith('我看')) say(wx, 214, -0.3, now, WOMAN, 1, 24, 22, 0.4);
      for (const [x, y] of [[334, 222], [356, 238]]) one(x + (1 - p.ask) * 120, y, LAMP, 7, 0.85, now); if (bow > 0.02) { const x = lerp(kx, 288, bow), c = ramp(bow, 0.45, 1); cloak(x, lerp(230, 250, bow), lerp(0.6, 1, bow)); haze(x, 250, 46, 12, 0.7 * bow, SAUL); one(x, lerp(208, 248, bow), SAUL, lerp(12.5, 10.5, bow), lerp(1, 0.55, bow), now); at(lerp(x, 226, c), lerp(lerp(193, 233, bow), 256, c), -0.12 * c, () => (c > 0.03 ? circlet : crown)(0, 0, 1.4)); // 俯伏：光慢慢低到贴地，停住；王冠落在旁边
      } else hid(kx, 208, 12.5, now, p.known);
    },
    press({ now, s }) {
      sky(0.4); land(196); const t = ramp(s, 1.6, 5.6); risen(84, 244, 1.05, now, 1); say(84, 164, 0.3, now, SAMUEL, 1 - ramp(s, 1.6, 2.6), 60, 26, 0.4); const x = 246; for (let n = 0; n < 60; n++) { const a = -1.25 + RND[n] * 2.4, d = lerp(230, 52, t) + RND[n + 60] * 90, u = x + Math.cos(a) * d, v = 214 + Math.sin(a) * d * 0.42; if (u < x + 10) continue; foe(u, v, 4.4); if (n % 4 === 0) spear(u + 4, v + 6, 34, 1, -0.5); } haze(350, 210, 130, 80, 0.9 * t, FOE); const y = lerp(120, -60, t); haze(x, y, 80, 60, 1.2 * (1 - t * 0.7)); S.motes(x, y - 30, 30, 90, Math.PI * 0.2, Math.PI * 0.8, now, 1 - t, { n: 22 }); saul(x, 214, lerp(15, 11, t), now); say(x, 214, Math.PI, now, SAUL, ramp(s, 2, 3), 60, 22, 0.4); // 右边敌人压过来，上面的光离开了
    },
    left({ now, s }) {
      const t = ramp(s, 0.6, 5.4); sky(lerp(1, 0.3, t)); wild(190, 30, '#1c2040'); const gx = lerp(250, -30, t), gy = lerp(120, 40, t); haze(gx, gy, 150, 120, 1.4); haze(gx, gy, 50, 44, 1.1, '255,240,206'); S.motes(gx, gy, 14, 84, 0, TAU, now, 1, { n: 30, flow: 0.08 }); for (let q = 0; q < t; q += 0.05) { ell(lerp(250, -30, q), lerp(120, 40, q), 2, 2); fill('rgba(255,226,158,0.55)'); } saul(270, 224, 14, now, { a: lerp(1, 0.7, t) }); say(270, 214, -2.4, now, SAUL, ramp(s, 2, 4), 90, 22, 0.35); ell(270, 246, 60, 12); fill(`rgba(4,6,16,${0.7 * t})`); ring(270, 224, 24, PALE, 0.3 * t, 1);
    },
    torn({ now, s }) {
      // 一幅长外袍的布搭在木杆上，从中间撕成两幅，直直垂着；王冠到了大卫那里
      sky(0.7); land(206); const t = ramp(s, 1, 4), u = ramp(s, 3.6, 6.4), gap = lerp(0, 34, t) + 12 * u, T = [0, 6, -5, 4, -7, 3, -4, 7, -3, 5, -6, 2, -4, 5, 0], E = (n) => [T[n], 34 + n * 10];
      seg(82, 30, 318, 30, WOOD, 1, 4.5); for (const e of [-1, 1]) at(200 + e * gap, 0, 0, () => { path([...T.map((_, n) => E(n)), [e * 58, 175], [e * 57, 34]]); g.closePath(); fill('#4a3f78'); ink(SAUL, 1, 1.6); g.beginPath(); g.rect(e > 0 ? -1 : -58, 25, 59, 10); fill('#5a4e8c'); ink(SAUL, 1, 1.3); for (const q of [15, 26, 37, 48]) seg(e * q, 36, e * (q + 0.8), 172, SAUL, 0.45, 1); for (const v of [156, 162]) seg(e * 9, v, e * 57, v, GOLD, 0.95, v > 160 ? 1.2 : 2.4); for (let q = 6; q < 58; q += 5) seg(e * q, 175, e * q, 182, GOLD, 0.8, 1.1); path(T.map((_, n) => E(n))); ink('240,226,255', t, 1.8); if (t > 0.05) for (let n = 0; n < 28; n++) { const m = Math.min(13, Math.floor(n / 2)), f = (n % 2) * 0.5 + 0.2, x = lerp(T[m], T[m + 1], f), y = 34 + (m + f) * 10, l = (4 + RND[n + 60] * 7) * t; seg(x, y, x - e * l, y + 2 + RND[n + 90] * 4, n % 3 ? SAUL : '240,226,255', 0.95 * t, 0.9); } });
      one(348, 226, SAUL, 14, lerp(1, 0.6, u), now); ring(348, 226, 22, SAUL, 0.5, 1); david(52, 224, 15, now); haze(52, 220, 90, 70, 0.8 * u); const arc = (v) => [lerp(348, 52, v), lerp(208, 204, v) - Math.sin(Math.PI * v) * 14]; dots(arc, u, GOLD, 26, 1.4); circlet(...arc(u), 1.8);
    },
    unheard({ now, s }) {
      day(0.2); wild(160); above(120, 1, now, -70); S.motes(120, 10, 40, 220, Math.PI * 0.12, Math.PI * 0.66, now, 1, { n: 40, flow: 0.14, k: 1.1 }); const P = curve([172, 262], [150, 220], [120, 200], [40, 172]), Q = curve([172, 262], [210, 220], [270, 214], [332, 206]), t = ramp(s, 0.4, 5.8); road(P, 24, 10, 0.9); dots(P, 1, GOLD, 22, 2); prints(Q, t, SAUL, 1.5, 0.06); const [x, y] = Q(t); saul(x, y - 8, 14, now); haze(40, 166, 60, 40, 0.9); // 金色的路指着那边，他的脚印却拐到另一边去
    },
    morrow({ now, s }) {
      sky(0.5); land(176); risen(66, 254, 1, now, 1); const t = ramp(s, 0.6, 3.4), u = ramp(s, 3.4, 7.2); [[142, 214, 11, SAUL, 1], [178, 232, 8, JON, 0], [204, 218, 8, LINEN, 0], [224, 240, 8, LINEN, 0]].forEach(([x, y, r, c, k], n) => { const a = ramp(t, n * 0.15, 0.5 + n * 0.15); one(x, y, c, r, 1 - a, now); ring(x, y, r, c, a, 1.8); ring(x, y, r * 1.7, c, 0.4 * a, 1); if (k) crown(x, y - r * 1.2, r / 8.5, 1 - 0.55 * a); haze(x, y, r * 4, r * 3.4, 0.7 * a, SAMUEL); }); dots(curve([90, 236], [130, 262], [190, 268], [226, 256]), t, SAMUEL, 16, 1.7);
      oval(300, 86, 92, 62, ramp(s, 3, 4), () => { box(200, 100, 200, 60, '#1c2446', PALE, 0.8, 1.1); for (let n = 0; n < 6; n++) tent(290 + (n % 3) * 32, 110 + Math.floor(n / 3) * 22, 0.9, 0.8 * (1 - u)); for (let n = 0; n < 24; n++) { const x = 274 + RND[n] * 108, hit = cl((lerp(180, 420, u) - x) / 24); folk(x, 108 + RND[n + 40] * 34, 3.2, 1 - hit * 0.85); } for (let n = 0; n < 80; n++) { const x = lerp(180, 400, u) - RND[n] * 130; foe(x, 102 + RND[n + 90] * 44, 3.4); if (n % 6 === 0) spear(x + 3, 108 + RND[n + 90] * 44, 22, 1, 0.3); } });
    },
    meal({ now, s, p, B }) {
      den(now, 1); const lie = p.lie, sit = B.p.food ? 1 : p.sit, eat = p.food; cot(254, 238, 64); for (const [x, y] of [[344, 226], [366, 244]]) one(lerp(x, x - 8, sit), y, LAMP, 7.5, 1, now); // 床；两个仆人
      const lx = 172, first = B.at.startsWith('扫罗立刻'), q = first ? cl((s - 0.9) / 0.28) ** 2 : lie > 0.02 || sit > 0.02 ? 1 : 0, e = first && s > 1.18 ? Math.exp(-(s - 1.18) * 2) * Math.sin((s - 1.18) * 13) : 0, c = first ? ramp(s, 1.1, 2.3) : 1; // 倒地：光突然掉下来，晃一下才停；王冠滚到一边
      if (sit < 0.98) { cloak(218, 261, lerp(0.7, 1, q), (1 - sit) * q); haze(218, 260, 46, 12, 0.6 * q * (1 - sit), SAUL); } const x = lerp(218 + e * 13, 254, sit), y = lerp(lerp(200, 258, q) - Math.abs(e) * 9, 191, sit); one(x, y, SAUL, lerp(lerp(13, 10.5, q), 14, sit), lerp(lerp(1, 0.42, q), 1, sit), now); at(lerp(lerp(x, 284, c), x, sit), lerp(lerp(y - 15, 260, c), y - 17, sit), lerp(0.12 * c, 0, sit), () => (sit > 0.97 ? crown : circlet)(0, 0, 1.5));
      const wx = lerp(84, lerp(120, 160, sit), p.offer + eat * 0.8); she(wx, 222, 12, now); if (p.offer > 0.05) { const k = p.offer; fade(k, () => { bowl(wx + 26, 250, 1, 0); cake(wx + 26, 240, 12); }); if (B.p.lie || s < 3) say(wx, 222, 0.3, now, WOMAN, 1, 26, 20, 0.4); } if (B.p.sit && !B.p.food) for (const [a, b, d] of [[wx, 222, -0.2], [336, 226, Math.PI], [358, 244, Math.PI]]) say(a, b, d, now, a < 300 ? WOMAN : LAMP, 1 - ramp(s, 3, 5), 34, 14, 0.4);
      if (lie > 0.5 && sit < 0.3) fade(lie, () => bowl(lx - 46, 268, 0.8, 0)); if (eat > 0.02) fade(eat, () => { quad([[196, 268], [208, 250], [312, 250], [326, 268]], '#6a4a2e', '236,190,130', 1, 1.3); bowl(230, 262, 1, 1 - 0.7 * ramp(s, 3, 6)); for (let n = 0; n < 4; n++) if (n >= ramp(s, 3, 6.2) * 3) cake(262 + (n % 2) * 24, 258 - Math.floor(n / 2) * 6, 12); haze(258, 252, 90, 30, 0.6); });
    },
    bake({ now, s }) {
      room(now, { FY: 196 }); lamp(52, 112, now); box(36, 118, 34, 5, '#6a4e34', WOOD, 1, 1.1); const a = ramp(s, 1.4, 2.8), k = ramp(s, 2.6, 5), b = ramp(s, 4.6, 7.4); // 牛犊，锅，揉面，烤饼
      fade(1 - a, () => ox(74, 236, 0.86, 0.6)); fade(a, () => { fire(74, 252, 0.8, now, 1); for (const e of [-24, 24]) { ell(74 + e, 250, 9, 6); fill('#565c78'); ink(STONE, 1, 1.1); } shape([[50, 202], [38, 216, 50, 238], [74, 250, 98, 238], [110, 216, 98, 202]]); g.closePath(); fill('#7a5236'); ink(CLAY, 1, 1.7); ell(74, 202, 24, 5.6); fill('#a8644a'); ink(CLAY, 1, 1.4); for (const e of [-9, 2, 12]) { ell(74 + e, 200, 5, 3.4); fill('#c4846a'); } S.smoke(74, 196, 70, now, 0.8, 0.5); });
      shape([[158, 240], [162, 262, 176, 262], [226, 262], [240, 262, 244, 240]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.5); const w = Math.sin(now * 3.4) * 3 * k * (1 - b); shape([[166, 240], [166 + w, 220 - w, 200, 219 + w], [236 - w, 220, 236, 240]]); g.closePath(); fill('#dccba4'); ink('255,246,222', 1, 1.5); for (const e of [-14, 2, 16]) { shape([[200 + e, 224 + w], [204 + e, 230, 199 + e, 236]]); ink('150,126,92', 0.7, 1.2); } she(200 + w * 2, 194, 12, now); // 泥做的烤饼台：下面是火，面贴在上面
      fire(326, 262, 0.7, now, 1); for (const e of [-34, 34]) box(326 + e - 6, 238, 12, 24, '#565c78', STONE, 1, 1.2); shape([[280, 238], [326, 222, 372, 238]]); g.closePath(); fill('#7a5236'); ink(CLAY, 1, 1.6); for (let n = 0; n < 3; n++) { const q = ramp(b, n * 0.24, 0.4 + n * 0.24); if (q > 0) cake(lerp(214, 304 + n * 22, q), lerp(226, 231 - (n === 1 ? 5 : 0), q) - Math.sin(Math.PI * q) * 34, 12); }
    },
    leave({ now, s }) {
      sky(1); land(168); house(300, 214, 1.15, now, { lit: 1, stair: 0 }); haze(300, 200, 60, 40, 0.8); she(300, 208, 8.5, now); village(388, 176, 0.4, 0.1, now, 0.4); const P = curve([290, 222], [230, 262], [140, 262], [16, 214]); road(curve([-60, 200], [140, 262], [230, 262], [298, 216]), 30, 14, 0.9); const t = lerp(0.06, 0.9, ramp(s, 0, 6.8)); prints(P, t, SAUL, 1.3, 0.05); const [x, y] = P(t); saul(x, y - 8, 12, now, { a: 0.85 }); for (const d of [0.12, 0.19]) { const [a, b] = P(Math.max(0, t - d)); one(a, b - 6, LAMP, 7, 0.85, now); } haze(-10, 140, 150, 50, 0.6, FOE); for (let n = 0; n < 34; n++) light(-60 + RND[n] * 150, 160 + RND[n + 40] * 12, 1.8, FOE, 0.9);
    },
  };
};

// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const NEAR = { meal: [1.9, 170, 240, 140] };
for (const n of Object.keys(NEAR)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(NEAR)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
