// 《马太福音》第 4 章，「讲成故事」的写法：荒野里三次开价，一次比一次站得高；约翰被关起来，同一句话在湖边又响了；安得烈和西门丢下网，等他回头看，岸上已经满是人。
// 耶稣只画成光；魔鬼不画人形，只画成一道往上冒的黑影（shade）；使者只画光。湖、镇、会堂、山坡在 gospel-stage.js。p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, LAKE, LIGHT, SYN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C0 = { cx: 200, cy: 150, z: 1 };
const PIN = { ...C0, in: 0, wind: 0 }, MOUNT = { ...C0, k: 0, evil: 1, ang: 0 }, NET = { ...C0, cast: 0, come: 0, look: 0, go: 0 }, MEND = { ...C0, call: 0, left: 0, sew: 0, late: 0 };
const START = {
  forty: C0, alone: C0, nights: C0, hungry: { ...C0, sit: 0 }, tempt: { ...C0, evil: 0, off: 0 }, sky: C0, bread: { ...C0, b: 0 }, breadBack: { ...C0, b: 1 },
  pin: PIN, mount: MOUNT, jail: { ...C0, ray: 0 }, jailLate: { ...C0, ray: 0 }, north: { ...C0, go: 0 }, armies: C0, darkSit: { ...C0, k: 0 }, street: { ...C0, go: 0 }, preach: { ...C0, k: 0 },
  net: NET, drift: C0, mend: MEND, mendLate: { ...MEND, call: 1, left: 1, late: 1 }, syn: C0, bring: C0, carry: C0, home: C0, roads: C0, shore: C0, up: { ...C0, go: 0 },
};
export const BEATS = chain(START, [
  ['四十个白天，四十个夜晚', 'forty', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['河边那么多人，这里一个也没有', 'forty', 6, { cx: 176, cy: 184, z: 1.8 }],
  ['风把沙子吹过来', 'nights', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['四十天满了', 'hungry', 6, { sit: 1, cx: 176, cy: 190, z: 2 }],
  ['魔鬼就在这个时候走上前来', 'tempt', 7, { evil: 1, cx: 208, cy: 154, z: 1.25 }],
  ['就吩咐这些石头变成饼吧', 'tempt', 6, { evil: 1, cx: 214, cy: 196, z: 1.7 }],
  ['在河边，天上的声音叫他儿子', 'sky', 7, { cx: 200, cy: 130, z: 1.1 }],
  ['看着真像刚出炉的饼', 'bread', 7, { b: 1, cx: 204, cy: 176, z: 1.5 }],
  ['耶稣没有去碰它们', 'tempt', 7, { evil: 1, cx: 156, cy: 172, z: 1.8 }],
  ['石头还是石头', 'breadBack', 5, { b: 0, cx: 196, cy: 184, z: 2 }],
  ['让他站在圣殿的最高处', 'pin', 7, { in: 1, cx: 214, cy: 170, z: 0.85 }],
  ['只剩一个个小黑点', 'pin', 6, { in: 1, cx: 300, cy: 268, z: 1.8 }],
  ['就跳下去吧', 'pin', 6, { cx: 160, cy: 104, z: 1.7 }],
  ['魔鬼也背起了经文', 'pin', 8, { wind: 0.4, cx: 106, cy: 90, z: 2.2 }],
  ['只要往前一步', 'pin', 6, { wind: 1, cx: 200, cy: 112, z: 1.75 }],
  ['耶稣没有走那一步', 'pin', 7, { wind: 0.3, cx: 200, cy: 120, z: 1.15 }],
  ['那座山高得云都在脚下', 'mount', 7, { cx: 180, cy: 150, z: 0.9 }],
  ['魔鬼一样一样指给他看', 'mount', 8, { k: 1, cx: 300, cy: 150, z: 1.15 }],
  ['我就把这一切都给你', 'mount', 7, { k: 1, cx: 130, cy: 150, z: 1.6 }],
  ['跪一下，能要多久呢', 'mount', 6, { k: 1, cx: 156, cy: 202, z: 2.6 }],
  ['走开，撒旦', 'mount', 7, { k: 0.6, evil: 0.45, cx: 160, cy: 146, z: 1.4 }],
  ['山上只剩下风', 'mount', 6, { k: 0, evil: 0, cx: 196, cy: 146, z: 0.95 }],
  ['有天使来伺候他', 'mount', 7, { ang: 1, cx: 160, cy: 150, z: 1.4 }],
  ['约翰被抓起来，关进了牢里', 'jail', 7, { cx: 196, cy: 166, z: 1.5 }],
  ['耶稣听说了，就往北走', 'north', 8, { go: 1, cx: 200, cy: 160, z: 1.2 }],
  ['从前打仗，这一带总是先被人踩过去', 'armies', 7, { cx: 206, cy: 156, z: 1.2 }],
  ['坐在黑暗里的百姓看见了大光', 'darkSit', 9, { k: 1, cx: 200, cy: 160, z: 1.3 }],
  ['有个人从街那头走了过来', 'street', 7, { go: 1, cx: 176, cy: 160, z: 1.2 }],
  ['他说的头一句话', 'preach', 8, { k: 1, cx: 206, cy: 166, z: 1.4 }],
  ['他们关得住约翰', 'jailLate', 7, { ray: 1, cx: 206, cy: 150, z: 1.8 }],
  ['安得烈是西门的兄弟', 'net', 6, { cx: 236, cy: 170, z: 1.6 }],
  ['网撒出去，在空中张成一个圆', 'net', 6, { cast: 1, cx: 190, cy: 142, z: 1.1 }],
  ['岸上有个人站住了', 'net', 6, { come: 1, cx: 200, cy: 160, z: 1.2 }],
  ['来，跟着我', 'net', 7, { come: 1, look: 1, cx: 160, cy: 166, z: 1.6 }],
  ['安得烈看看西门，西门也正看着他', 'net', 6, { look: 2, cx: 268, cy: 156, z: 2.5 }],
  ['他们立刻丢下网', 'net', 7, { go: 1, cx: 170, cy: 158, z: 1.15 }],
  ['绳子没有人拉了', 'drift', 6, { cx: 206, cy: 170, z: 1.6 }],
  ['前面不远还有一条船', 'mend', 7, { cx: 214, cy: 156, z: 1.25 }],
  ['雅各手里的梭子正穿到一半', 'mend', 6, { call: 1, cx: 236, cy: 180, z: 2.2 }],
  ['他们立刻离开船和父亲', 'mend', 7, { call: 1, left: 1, cx: 128, cy: 156, z: 0.95 }],
  ['梭子还插在那个破洞上', 'mendLate', 6, { cx: 226, cy: 178, z: 2.1 }],
  ['把那个洞补完了', 'mendLate', 7, { sew: 1, cx: 248, cy: 200, z: 2.7 }],
  ['在会堂里教导人', 'syn', 7, { cx: 260, cy: 166, z: 1.35 }],
  ['翻过北边的山，传到了叙利亚', 'carry', 7, { cx: 206, cy: 142, z: 1.1 }],
  ['有的扶着走，有的抬着来', 'bring', 7, { cx: 206, cy: 168, z: 1.3 }],
  ['有个父亲把女儿背在背上', 'home', 8, { cx: 204, cy: 172, z: 1.5 }],
  ['后来，路上全是人', 'roads', 7, { cx: 200, cy: 150, z: 1 }],
  ['安得烈站在岸边', 'shore', 6, { cx: 214, cy: 160, z: 1.15 }],
  ['他想起了那天早上的话', 'shore', 6, { cx: 292, cy: 158, z: 2.4 }],
  ['转身往山坡上走去', 'up', 9, { go: 1, cx: 214, cy: 150, z: 1.05 }],
]);

const MORE = { ...GOSPEL_FOLK, girld: { ...GOSPEL_FOLK.girl } };
const DARK = ['60,34,66', '44,26,56', '34,18,46', '24,12,34', '16,8,24'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, ridge, dust, stars } = S, { tone, mix } = X, { little, crowd, loaf } = X.A;
  const wrapN = (n, m) => ((n % m) + m) % m, HILLS = { day: ['#b3a58c', '#a39a6c'], dawn: ['#9a7a8c', '#8c7076'], dusk: ['#7a5a78', '#64485f'], night: ['#2c3160', '#232650'] }, F = LAKE.floor;
  /** 魔鬼：一道往上冒的黑影，没有形状，贴着地拖出一条影子 */
  const shade = (x, y, now, { a = 1, h = 112, lean = 0 } = {}) => { if (a <= 0.02) return; fade(a, () => { oval(x + 34 * Math.sign(lean || 1) * -1, y + 1, 62, 4.6, 'rgba(30,14,40,.34)'); for (let r = 0; r < 6; r++) { const L = [], R = []; for (let m = 0; m <= 14; m++) { const u = m / 14, w = (1 - u * 0.86) * (21 - r * 2.6) * (0.75 + 0.25 * Math.sin(u * 7 - now * 1.5 + r * 0.16)), cx = x + lean * 30 * u * u + Math.sin(u * 4.6 - now * 1.1 + r * 0.08) * 9 * u; L.push([cx - w, y - u * h * (1.08 - r * 0.05)]); R.push([cx + w, y - u * h * (1.08 - r * 0.05)]); } poly([...L, ...R.reverse()], `rgba(${DARK[Math.min(4, r)]},.36)`); } for (let n = 0; n < 12; n++) { const u = wrapN(RN[n + 7] + now * 0.09, 1); oval(x + (RN[n + 60] - 0.5) * 40 + Math.sin(u * 6 + n) * 6, y - u * h * 1.3, 3.4 * (1 - u) + 0.8, 4.4 * (1 - u) + 1, `rgba(34,16,46,${0.5 * (1 - u)})`); } }); };
  const STONES = [[176, 256, 1], [212, 262, 1.15], [250, 254, 0.95], [228, 246, 0.75], [282, 264, 1.05], [136, 264, 0.9], [100, 252, 0.8], [318, 252, 0.8]];
  const pebble = (x, y, k, c = '#c79a62') => put(x, y, k, () => { oval(0, -6, 15, 8, '#9a744c'); oval(-1, -7.6, 13.6, 6.6, c); oval(-4, -9.6, 6, 2.2, 'rgba(255,240,210,.35)'); });
  const stonesOn = (b = 0, now = 0) => STONES.forEach(([x, y, k], n) => { pebble(x, y, k); if (b > 0.02) fade(cl(b * 2 - n * 0.1), () => { loaf(x, y - 6 * k, 1.3 * k); const u = wrapN(now * 0.4 + n * 0.3, 1); limb(Array.from({ length: 9 }, (_, i) => [x + Math.sin(i * 0.8 + now * 2 + n) * 2.4, y - 17 - u * 12 - i * 2]), `rgba(255,250,236,${0.4 * (1 - u)})`, 2); }); });
  const jailCell = ({ now, p }) => { const v = cam(p, now); S.wash(['#1a1a2c', '#26243a', '#2e2a40']); lens(v, 1, () => { box(-1600, -400, 3600, 640, '#34314a'); for (let r = 0; r < 13; r++) for (let n = -14; n < 24; n++) { const q = RN[(n * 7 + r * 13 + 200) % 590]; box(n * 54 + (r % 2) * 27, -64 + r * 23, 50, 20, q > 0.5 ? '#3d3a54' : '#383550', 3); } box(248, 74, 52, 48, mix('#5f79a8', '#f0c07a', p.ray)); for (const x of [260, 274, 288]) box(x - 2, 72, 4, 52, '#1c1a2a'); box(242, 120, 64, 7, '#4c4866'); poly([[248, 122], [300, 122], [212, 260], [96, 260]], `rgba(${p.ray > 0.5 ? '255,214,140' : '190,208,240'},${0.14 + 0.18 * p.ray})`); flat(240, '#262338'); limb([[60, 178], [92, 206], [116, 236]], '#6f6a80', 3); for (let n = 0; n < 9; n++) oval(60 + n * 7, 178 + n * 7.2, 3.6, 2.6, n % 2 ? '#8a8598' : '#5f5a70', 0.8); person('baptist', 154, 254, { sit: 1, seat: 13, legs: 'cross', nod: lerp(0.28, -0.24, p.ray), h1: [20, -26], h2: [14, -24], rim: 0.35 * p.ray, rimC: '255,214,140', breath: Math.sin(now) }); limb([[128, 244], [142, 240]], '#8a8598', 4); for (let n = 0; n < 10; n++) limb([[190 + n * 13, 252 + (n % 3) * 4], [204 + n * 13, 249 + (n % 3) * 4]], '#6a5f4c', 1.8); }); };
  /** 西庇太的船拖在岸边，船舷上搭着网 */
  const NX = 230, needle = (x, y, r = -0.5) => put(x, y, 1, () => { poly([[-9, -2], [6, -2.4], [11, 0], [6, 2.4], [-9, 2]], '#e6cf9a'); limb([[-5, 0], [5, 0]], '#8a6a3c', 1); }, r);
  const lattice = (x0, x1, y0, y1, now, hole, sew) => { const N = 11, M = 6, at = (i, j) => [lerp(x0, x1, i / N) + Math.sin(j + now * 0.8) * 0.6, lerp(y0, y1, j / M) + Math.sin((i / N) * Math.PI) * 5 * (j / M)]; for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const gap = hole && i >= 5 && i <= 6 && j >= 1 && j <= 3; if (gap) { const k = cl(sew * 6 - (i - 5) * 3 - (j - 1)); if (k < 0.02) continue; const [a, b] = at(i, j), [c, d] = at(i + 1, j + 1); fade(k, () => { limb([[a, b], [c, d]], '#f0d9a0', 1.4); limb([at(i + 1, j), at(i, j + 1)], '#f0d9a0', 1.4); }); continue; } limb([at(i, j), at(i + 1, j + 1)], '#6f5a3c', 1.2); limb([at(i + 1, j), at(i, j + 1)], '#6f5a3c', 1.2); } limb(Array.from({ length: N + 1 }, (_, i) => at(i, 0)), '#5a472e', 2.4); limb(Array.from({ length: N + 1 }, (_, i) => at(i, M)), '#5a472e', 2.2); for (let i = 0; i <= N; i += 2) { const [a, b] = at(i, M); oval(a, b, 2.6, 2.6, '#5a4a40'); } };
  function mend({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'day', boat: 0, nets: 0, far: 3 });
    lens(v, 1, () => {
      const c = p.call, l = p.left, on = l > 0.03;
      X.boat(NX + 12, 240, 1, { now, time: 'day', crew: () => { person('zebedee', p.late ? 46 : 74, BOAT.floor, { k: BOAT.k, face: -1, sit: 1, seat: 22, lean: 0.46 * ramp(p.sew, 0, 0.3), nod: on ? (p.sew > 0.05 ? 0.34 : -0.04) : 0.24, h1: p.sew > 0.05 ? [32, -30 + Math.sin(now * 3) * 3] : [24, -30], h2: [20, -26] }); if (!on) { person('james', 6, BOAT.floor, { k: BOAT.k, face: c > 0.5 ? -1 : 1, sit: 1, seat: 22, nod: c > 0.5 ? -0.08 : 0.26, h1: [24, -32], h2: [18, -28] }); person('john', -52, BOAT.floor, { k: BOAT.k, face: c > 0.5 ? -1 : 1, sit: 1, seat: 22, nod: c > 0.5 ? -0.06 : 0.24, h1: [24, -30], h2: [18, -26] }); } } });
      lattice(NX - 44, NX + 58, 206, 250, now, 1, p.sew);
      if (!on) needle(NX + 24, 216 + (c < 0.5 ? Math.sin(now * 3) * 3 : 0)); else { const q = p.sew; needle(NX + 14 + (q > 0.03 && q < 0.97 ? Math.sin(now * 3.2) * 9 : 0), lerp(214, 226, q)); if (q > 0.05) { const hx = NX + 24 + (q < 0.97 ? Math.sin(now * 3.2) * 9 : 0), hy = lerp(210, 222, q); const ex = lerp(272, hx, 0.5) + 6, ey = lerp(196, hy, 0.5) + 7; limb([[272, 196], [ex, ey]], '#7f8f8a', 8.4); limb([[ex, ey], [hx + 3, hy - 1]], '#a8714a', 6.4); limb([[lerp(ex, hx, 0.62), lerp(ey, hy, 0.62)], [lerp(ex, hx, 0.72), lerp(ey, hy, 0.72)]], '#e8cf9a', 7); oval(hx + 1, hy, 4, 4, '#a8714a'); } }
      const x = lerp(20, 76, ramp(c, 0, 0.7)) - 150 * l; X.jesus(x, F + 4, now, { lean: on ? -0.16 : 0 });
      if (on) { X.go('john', NX - 40, -6, l, F + 6, now); X.go('james', NX + 4, 40, l, F + 8, now); }
      if (on && l > 0.5) { person('andrew', lerp(20, -130, l), F + 2, { face: -1, step: now * 6 }); }
    });
  }
  return {
    forty({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'noon', wind: 0.6 }); lens(v, 1, () => { X.jesus(176, 252, now, { bright: 0.9 }); stonesOn(); }); },
    nights({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'night', wind: 0.5 }); lens(v, 1, () => { X.jesus(236, 254, now, { h: LIGHT.sit, bright: 0.85 }); for (let n = 0; n < 9; n++) { const x = 60 + n * 18; oval(x, 258 + (n % 2) * 5, 5, 2, `rgba(60,46,70,${0.12 + 0.05 * n})`); } for (let n = 0; n < 12; n++) { const x = wrapN(now * 120 + n * 91, 1000) - 300, y = 206 + n * 6; limb([[x, y], [x + 40, y - 3], [x + 76, y]], 'rgba(226,206,190,.32)', 1.8); } }); },
    hungry({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { X.jesus(176, 254, now, { h: lerp(106, 64, p.sit), bright: lerp(1, 0.7, p.sit), lean: 0.12 }); stonesOn(); }); },
    tempt({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { X.jesus(146, 252, now); shade(lerp(420, 290, p.evil), 252, now, { a: cl(p.evil * 1.6), lean: -0.5 }); stonesOn(); }); },
    /** 想起河边：天开着，光照下来 */
    sky({ now, p }) { const v = cam(p, now); X.jordan(v, now, { torn: 1, crowd: 10, wade: () => X.jesus(200, 258, now, { bright: 1.2 }) }); },
    bread({ now, p }) { const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 1, () => { X.jesus(66, 250, now); shade(356, 252, now, { lean: -0.4 }); glow(210, 250, 130, 0.35 * p.b, '255,206,130'); stonesOn(p.b, now); }); },
    get breadBack() { return this.bread; },
    /** 圣殿最高的那个角：左边是殿顶，右边底下是院子 */
    pin({ now, p }) { const v = cam(p, now), w = p.wind; sky('dawn', v, now, { sun: [330, 40, 18], hills: null }); lens(v, 0.4, () => { ridge(210, 34, '#a07a80', 0.012, 2); ridge(230, 26, '#8f6f70', 0.016, 1); }); lens(v, 0.8, () => { poly([[-1500, 1400], [-1500, 262], [1900, 262], [1900, 1400]], '#c9a888'); for (let n = 0; n < 30; n++) house(-300 + RN[n] * 1100, 276 + RN[n + 30] * 16, 0.24, 0, '#d9b998', '#b08f74'); box(206, 292, 420, 180, '#e2cba6'); for (let n = 0; n < 14; n++) { box(214 + n * 30, 282, 5, 20, '#f0dfc0'); } box(206, 278, 420, 6, '#f0dfc0'); for (let r = 0; r < 6; r++) limb([[206, 314 + r * 14], [626, 314 + r * 14]], 'rgba(110,80,60,.18)', 1.2); for (let n = 0; n < 70; n++) { const x = 216 + RN[n + 70] * 330 + Math.sin(now * 0.3 + n) * 2, y = 308 + RN[n + 150] * 70; oval(x, y, 1.7, 2.2, '#4a3440'); } }); lens(v, 1, () => { box(-1600, 164, 1812, 1400, '#efe0c2'); box(184, 164, 28, 1400, '#cdb68e'); for (let r = 0; r < 18; r++) for (let n = -30; n < 4; n++) { const x = n * 52 + (r % 2) * 26, w = Math.min(48, 182 - x); if (w > 4) box(x, 184 + r * 26, w, 22, r % 2 ? '#e6d5b2' : '#eadabb', 1); } box(-1600, 150, 1822, 16, '#d9a24a'); box(-1600, 146, 1822, 5, '#f4d68a'); for (let n = 0; n < 12; n++) { const x = 202 - n * 74; poly([[x - 5, 148], [x, 128], [x + 5, 148]], '#f0c05c'); } X.jesus(lerp(60, 166, p.in), 149, now, { lean: -0.05 * w }); shade(lerp(-40, 92, p.in), 149, now, { a: p.in, lean: 0.5, h: 104 }); if (w > 0.02) for (let n = 0; n < 14; n++) { const u = wrapN(now * 0.55 + RN[n], 1); limb([[222 + RN[n + 20] * 130, 270 - u * 260], [226 + RN[n + 20] * 130, 246 - u * 260]], `rgba(255,248,232,${0.6 * w * Math.sin(Math.PI * u)})`, 1.7); } }); },
    /** 极高的山：云在脚下，k 天下的国一样样亮出来 */
    mount({ now, p }) { const v = cam(p, now), k = p.k; S.wash(['#1f2a5c', '#5a5f9a', '#c48a9a', '#f0b890']); lens(v, 0.12, () => stars(0.4, now)); lens(v, 0.5, () => { for (let n = 0; n < 22; n++) oval(-700 + n * 90 + Math.sin(now * 0.1 + n) * 14, 204 + (n % 3) * 9, 90, 22, n % 2 ? '#e8c4c0' : '#d9aeb4'); fade(k, () => { glow(320, 150, 230, 0.75, '255,214,120'); });
        const city = (x, y, s, f, q) => fade(cl(k * 3 - q), () => put(x, y, s, f)); const GO = '#f0c05c', GD = '#c98a34';
        city(250, 196, 1, () => { box(-44, -40, 88, 42, GD); for (let n = 0; n < 7; n++) box(-44 + n * 13.4, -48, 8, 10, GD); for (const x of [-30, 0, 30]) { box(x - 9, -72, 18, 72, GO); poly([[x - 12, -72], [x, -92], [x + 12, -72]], '#ffe3a0'); } }, 0);
        city(356, 190, 1.1, () => { box(-50, -10, 100, 12, GO); for (let n = 0; n < 7; n++) box(-46 + n * 15, -52, 6, 44, '#ffe3a0'); poly([[-56, -52], [0, -78], [56, -52]], GO); box(-54, -54, 108, 5, '#fff0c8'); }, 0.7);
        city(466, 200, 1, () => { poly([[-60, 4], [0, -74], [60, 4]], GO); poly([[0, -74], [60, 4], [16, 4]], GD); }, 1.2);
        city(306, 214, 1, () => { for (let n = 0; n < 4; n++) { const x = -40 + n * 28; poly([[x - 11, 0], [x - 7, 6], [x + 7, 6], [x + 11, 0]], '#7a4a34'); limb([[x, 0], [x, -26]], '#7a4a34', 1.8); poly([[x + 1, -25], [x + 12, -6], [x + 1, -5]], '#fff0d0'); } }, 1.5);
        for (let n = 0; n < 18; n++) oval(-640 + n * 104 + Math.sin(now * 0.12 + n) * 12, 232 + (n % 2) * 12, 96, 22, n % 2 ? '#f0d2c8' : '#e2bcbc'); });
      lens(v, 1, () => { poly([[-1500, 1400], [-1500, 420], [-160, 330], [-40, 262], [60, 240], [150, 236], [214, 246], [262, 300], [330, 400], [420, 1400]], '#6f5668'); poly([[214, 246], [262, 300], [330, 400], [420, 1400], [200, 1400]], '#564254'); for (let n = 0; n < 6; n++) limb([[40 + n * 28, 250 + n * 3], [30 + n * 34, 292 + n * 6]], 'rgba(40,24,44,.3)', 2.6); shade(76, 244, now, { a: p.evil, lean: 0.5 }); const an = p.ang; X.angel(104, 246, now, { a: an, h: 108 }); X.angel(236, 252, now, { a: an, h: 104 }); X.jesus(168, 242, now); for (let n = 0; n < 7; n++) { const x = wrapN(now * 70 + n * 150, 1000) - 300; limb([[x, 130 + n * 15], [x + 46, 127 + n * 15]], 'rgba(255,240,236,.3)', 1.6); } }); },
    jail: jailCell, jailLate: jailCell,
    north({ now, p }) { const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 0 }); lens(v, 0.5, () => { for (const [x, k] of [[60, 0.3], [82, 0.36], [106, 0.3], [128, 0.34], [150, 0.3]]) house(x, 190, k, 0, '#8f8580', '#6d6462'); }); lens(v, 1, () => { const x = lerp(330, 176, p.go); X.jesus(x, HILL.y(x) + 4, now, { lean: -0.16 }); }); },
    armies({ now, p }) { const v = cam(p, now); sky('fire', v, now, { sun: null, hills: ['#5a2a30', '#4a2430'] }); lens(v, 0.5, () => { for (const [x, k] of [[40, 0.5], [90, 0.6], [330, 0.55], [380, 0.6]]) { house(x, 204, k, 0, '#7a4a48', '#5c3438'); for (let n = 0; n < 5; n++) { const u = wrapN(now * 0.1 + n / 5 + x * 0.01, 1); oval(x + u * 40, 180 - u * 120, 8 + u * 18, 6 + u * 12, `rgba(40,24,34,${0.45 * (1 - u)})`); } } }); lens(v, 0.85, () => { flat(218, '#6a3a38'); const o = wrapN(now * 12, 22); for (let r = 0; r < 2; r++) for (let n = 0; n < 26; n++) S.soldier(-150 + n * 22 + o, 228 + r * 12, 1.5, r ? '#3a2430' : '#4a2c36', '#7a4c3c'); }); lens(v, 1, () => { flat(250, '#54302f'); S.wheat(-500, 900, 278, 26, now, 9999); }); },
    /** 坐在黑暗里的人，远远地有光过来 */
    darkSit({ now, p }) { const v = cam(p, now), k = p.k; X.lake(v, now, { time: 'night', boat: 0, nets: 1, far: 2 }); lens(v, 0.3, () => { glow(300, 176, 210 * k, 0.9 * k, '255,216,140'); glow(300, 176, 70 * k, 0.9 * k, '255,246,214'); }); lens(v, 1, () => { [['elder', 86, 1], ['woman2', 136, 1], ['child', 170, 1], ['hired2', 226, 1]].forEach(([w, x], n) => { const r = ramp(k, 0.3 + n * 0.12, 0.7 + n * 0.1); person(w, x, F + 10 + (n % 2) * 4, { k: w === 'child' ? 0.64 : 0.96, sit: 1, seat: 12, legs: 'cross', lean: 0.22 * (1 - r), nod: lerp(0.5, -0.12, r), h1: [18, -24], rim: 0.5 * r, rimC: LIGHT.rim }); }); }); },
    street({ now, p }) { const v = cam(p, now); X.town(v, now, { time: 'night', open: 0, lit: 0 }); lens(v, 1, () => X.jesus(lerp(-70, 160, p.go), 252, now, { lean: 0.14 })); },
    preach({ now, p }) { const v = cam(p, now), k = p.k; X.town(v, now, { time: 'dawn', open: ramp(k, 0, 0.5), lit: ramp(k, 0, 0.5) }); lens(v, 1, () => { X.jesus(150, 252, now); if (k > 0.4) person('motherlaw', 240, 240, { face: -1, h1: [14, -52], rim: 0.4, rimC: LIGHT.rim }); person('man', 300, 256, { face: -1, nod: 0.02, h1: [12, -46] }); person('child', 336, 258, { k: 0.62, face: -1, nod: -0.16 }); person('woman', 62, 254, { nod: 0.02 }); person('elder', 20, 254, {}); }); },
    /** 撒网：西门在右，安得烈拉绳子 */
    net({ now, p }) { const v = cam(p, now), c = p.cast, gz = p.go; X.lake(v, now, { time: 'dawn', boat: 1, nets: 0, far: 3 }); lens(v, 1, () => {
        const u = cl(c), nx = lerp(222, 178, u), ny = lerp(196, 222, u) - Math.sin(Math.PI * u) * 96, op = Math.sin(Math.PI * Math.min(1, u * 1.1)); if (c < 0.99) { if (c > 0.02) X.net(nx, ny, 40, Math.max(0.3, op), now, '#6f5a3c'); else X.netHeap(214, 256, 0.9, 'dawn'); } else { for (const s of [1, 0.6]) limb(Array.from({ length: 21 }, (_, n) => { const t = (n / 20) * 6.283; return [184 + Math.cos(t) * 46 * s, 221 + Math.sin(t) * 6 * s]; }), 'rgba(255,240,220,.6)', 1.6); }
        const hand = [244, 194]; if (gz < 0.05) limb([hand, c > 0.99 ? [214, 222] : [nx + 14, ny + 6]], '#8a6a48', 2); else { limb([[190, 222], [226, 236], [244, 250]], '#8a6a48', 2); }
        const lk = p.look, at = lk > 1.5; X.jesus(lerp(-60, 82, p.come) - 130 * gz, F + 4, now, { lean: gz > 0.03 ? -0.16 : p.come > 0.03 && p.come < 0.97 ? 0.14 : 0 });
        if (gz < 0.03) { person('andrew', 264, F + 6, { face: at ? 1 : -1, nod: lk > 0.5 ? 0 : 0.12, lean: lk > 0.5 ? 0 : -0.1, h1: at ? [-19, -57] : [20, -58], h2: at ? [-14, -52] : [16, -50], rim: lk > 0.5 ? 0.4 : 0, rimC: LIGHT.rim }); person('peter', 304, F + 4, { face: -1, nod: at ? 0.04 : lk > 0.5 ? -0.02 : 0.02, lean: Math.sin(Math.PI * u) * 0.24, h1: c > 0.02 && c < 0.8 ? [34, -80] : [12, -46], h2: c > 0.02 && c < 0.8 ? [28, -84] : [8, -46], rim: lk > 0.5 ? 0.4 : 0, rimC: LIGHT.rim }); } else { X.go('andrew', 264, 40, gz, F + 6, now); X.go('peter', 304, 86, gz, F + 8, now); } }); },
    drift({ now, p }) { const v = cam(p, now); X.lake(v, now, { time: 'dawn', boat: 0, nets: 0, far: 2 }); lens(v, 1, () => { const o = Math.sin(now * 0.5) * 5; X.net(170 + o, 206, 44, 0.9, now, '#6f5a3c'); const L = []; for (let n = 0; n <= 20; n++) L.push([206 + o * (1 - n / 20) + n * 5, 210 + Math.sin(n * 0.9 + now) * 4 + n * 1.2]); limb(L, '#d9b88a', 2.6); for (let n = 0; n < 9; n++) oval(100 + n * 19, 262 + (n % 2) * 6, 5, 2.2, 'rgba(90,60,50,.4)'); }); },
    mend, get mendLate() { return this.mend; },
    syn({ now, p }) { const v = cam(p, now); X.synagogue(v, now, { seated: 9 }); lens(v, 1, () => { X.jesus(SYN.stand, SYN.floor, now); person('andrew', 184, 252, { nod: -0.04, rim: 0.4, rimC: LIGHT.rim }); person('peter', 146, 250, { nod: 0 }); person('james', 100, 252, {}); }); },
    /** 消息翻过山 */
    carry({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 10, 16], hills: null }); lens(v, 0.35, () => { poly([[-1500, 900], [-1500, 190], [40, 130], [150, 70], [236, 34], [300, 66], [420, 120], [1900, 190], [1900, 900]], '#8f98a8'); poly([[196, 52], [236, 34], [276, 54], [256, 62], [238, 54], [220, 66]], '#f4f0ea'); }); lens(v, 1, () => { poly([[-1500, 1000], [-1500, 240], [60, 222], [200, 176], [330, 196], [470, 236], [1900, 240], [1900, 1000]], '#b0aa68'); limb([[-60, 300], [70, 252], [170, 204], [226, 178]], '#e2cb98', 14); const a = Math.sin(now * 3) * 4; person('brother2', 214, 178, { k: 0.8, face: -1, h1: [30, -86 + a], h2: [-16, -78] }); X.go('hired', 60, 190, 0.5 + 0.4 * Math.sin(now * 0.14), 214, now, { k: 0.8 }); person('man2', 304, 200, { k: 0.8, face: -1, h1: [24, -70] }); person('woman2', 336, 204, { k: 0.8, face: -1, nod: 0 }); person('farmer', 366, 212, { k: 0.8, face: -1 }); }); },
    bring({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'day' }); lens(v, 1, () => { X.jesus(322, 252, now, { lean: -0.2, to: [268, 206], grip: 0.9 }); person('bleeder', 256, 254, { lean: 0.2, nod: 0.28, h1: [14, -50], rim: 0.5, rimC: LIGHT.rim }); person('hired2', 232, 254, { lean: 0.06, h1: [20, -62] }); const s = now * 3.4; limb([[56, 196], [204, 196]], '#7a5a3a', 5); person('bearer1', 56, 252, { step: s, h1: [10, -55], h2: [6, -55] }); person('bearer2', 196, 252, { step: s + 1, h1: [6, -55], h2: [-6, -55] }); X.lying('paralytic', 126, 192, { flip: 1 }); limb([[66, 199], [190, 199]], '#d8c39a', 6); person('elder', 6, 252, { step: s, lean: 0.24, nod: 0.24, h1: [22, -50] }); limb([[28, 202], [30, 254]], '#8a5a34', 3); person('woman', -34, 254, { step: s + 2, h1: [28, -58] }); }); },
    /** 回去的路：女儿跑在前面 */
    home({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 0 }); lens(v, 1, () => { person('fatherb', 118, 254, { step: now * 5, h1: [26, -62], nod: -0.04 }); const b = Math.abs(Math.sin(now * 9)) * 5; person('girld', 240 + Math.sin(now * 0.8) * 10, 256 - b, { k: 0.68, step: now * 10, lean: 0.16, h1: [26, -72], h2: [-20, -70] }); dust(262, now, 0.12); }); },
    roads({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 14, 16], hills: HILLS.day }); lens(v, 1, () => { flat(196, '#b4ae6c'); for (const R of [[[-120, 190], [40, 212], [180, 262]], [[330, 188], [262, 210], [204, 262]], [[520, 190], [370, 212], [226, 262]]]) limb(R, '#e2cb98', 26); poly([[-1600, 262], [120, 256], [280, 256], [1900, 262], [1900, 900], [-1600, 900]], '#dcc48f'); const Q = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; const all = []; [[[-120, 190], [40, 212], [180, 262]], [[330, 188], [262, 210], [204, 262]], [[520, 190], [370, 212], [226, 262]]].forEach((R, r) => { const M = r === 1 ? 12 : 24; for (let n = 0; n < M; n++) { const u = wrapN(n / M + now * 0.012, 1), q = u < 0.5 ? Q(R[0], R[1], u * 2) : Q(R[1], R[2], u * 2 - 1); all.push([q[0] + ((n * 5) % 7) * 5 - 15, q[1] + (n % 3) * 4, lerp(0.7, 1.7, u), r * 24 + n]); } }); all.sort((a, b) => a[1] - b[1]).forEach(([x, y, k, n]) => little(x, y, k, ['#a86a4a', '#5f8f9f', '#c9a05a', '#7a5f8f', '#8a9a55', '#b8606a', '#d8c9a8'][n % 7], { face: x < 200 ? 1 : -1, wrap: n % 2 ? '#e6d8b8' : null })); crowd(-260, 660, 274, 34, now, { k: 1.9, seed: 5, spread: 20 }); }); },
    shore({ now, p }) { const v = cam(p, now); X.lake(v, now, { time: 'dusk', boat: 1, nets: 0, far: 2 }); lens(v, 1, () => { crowd(-360, 214, 240, 44, now, { k: 1.5, seed: 3, spread: 22, time: 'dusk' }); X.netHeap(338, 262, 1, 'dusk'); person('andrew', 288, 254, { face: -1, nod: 0.04, h1: [12, -46] }); }); },
    up({ now, p }) { const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 60, sit: 0 }); lens(v, 1, () => { const x = lerp(150, 292, p.go); X.jesus(x, HILL.y(x) + 4, now, { lean: 0.16 }); [['andrew', 60], ['peter', 24], ['james', -12], ['john', -46]].forEach(([w, x0], n) => { const q = lerp(x0, x0 + 116, p.go), go = p.go > 0.02 && p.go < 0.97; person(w, q, HILL.y(q) + 7, { step: go ? now * 5.4 + n : null, nod: -0.06 }); }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
