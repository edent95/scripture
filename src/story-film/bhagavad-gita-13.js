// 《薄伽梵歌》第 13 章，「讲成故事」的写法：阿周那的手一直在抖，他想知道这双手是谁的。
// 整章只有一块田（land）：同一块田、同一个草棚、同一个看田的人，从天亮到天黑，从冒芽到割光，再到太阳出来。body 是这块田长在一个人身体里的样子，plain 是从高处看许多块一样的田。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const CROP = { grow: 0.12, gold: 0, cut: 0, water: 0, gust: 0.15, lodge: 0, tramp: 0, rain: 0, shoots: 0, burn: 0, smoke: 0, pos: 0, lamp: 0 };
const START = {
  field: { ...FIELD, shake: 0 },
  hands: { cx: 200, cy: 150, z: 1, shake: 1, fist: 0, flip: 0 },
  land: { cx: 200, cy: 160, z: 1, day: 0, ...CROP },
  body: { cx: 200, cy: 146, z: 1, day: 0, grow: 0.1, vine: 0, heart: 0, lit: 1, gold: 0 },
  plain: { cx: 200, cy: 150, z: 1, night: 0 },
  cup: { z: 1 }, again: { go: 0 },
};
// act：田边这一刻有谁；man：看田的人在哪里（hut 草棚里、path 正在下来或在田里、none 这一刻由 act 画）；cut2：同一块田里换一件事，切一下；fx fy fz：换到这块田时镜头从哪里推过来
export const BEATS = chain(START, [
  ['阿周那的手一直在抖', 'hands', 6, { z: 1.25, shake: 1 }],
  ['他把手按在膝盖上', 'field', 6, { cx: 196, cy: 150, z: 0.82, lean: 0.24, nod: 0.3, shake: 1 }],
  ['他叫它们停，它们也不听', 'hands', 6, { z: 1.45, shake: 1, fist: 1 }],
  ['黑天也在看那双手', 'field', 6, { cx: 220, cy: 158, z: 1.75, lean: 0.24, nod: 0.3, shake: 1, turn: 1 }],
  ['这个身体被称为', 'body', 8, { z: 1.02, grow: 0.45 }],
  ['田边搭着一个高高的草棚', 'land', 8, { cx: 262, cy: 150, z: 1.3, fx: 130, fy: 185, fz: 0.85, day: 0.3, man: 'hut', act: '' }],
  ['苗长高了，他知道', 'land', 7, { cx: 340, cy: 130, z: 2.5, day: 1, grow: 0.3 }],
  ['那知道手在抖的，是谁', 'field', 6, { cx: 178, cy: 162, z: 2.7, lean: 0.2, nod: 0.45, palm: 1, shake: 1 }],
  ['我就是一切田中的知田者', 'field', 6, { cx: 250, cy: 148, z: 2.1, aura: 1, tell: 1, palm: 0, nod: 0.05 }],
  ['一块田挨着一块田', 'plain', 8, { z: 0.95, cy: 146, fz: 2.4, fy: 235 }],
  ['古时候的仙人坐在树下', 'land', 7, { cx: 24, cy: 160, z: 1.75, fx: 70, fz: 1.2, day: 0.5, grow: 0.12, man: 'hut', act: 'seers' }],
  ['最底下是土和水', 'land', 8, { cx: 200, cy: 70, z: 1.15, fx: 130, fy: 246, fz: 2.4, day: 1, grow: 0.28, water: 0.35, act: '' }],
  ['往上长出来的，是眼睛', 'body', 8, { z: 1.05, day: 1, grow: 0.5, vine: 1 }],
  ['苗中间还夹着几棵别的', 'land', 7, { cx: 124, cy: 232, z: 2.1, fx: 40, fy: 232, fz: 2, day: 1, grow: 0.3, act: 'weeds', man: 'hut' }],
  ['痛苦也是田里长的', 'field', 7, { cx: 170, cy: 164, z: 2.4, chest: 1, tangle: 0.9, nod: 0.4, lean: 0.24 }],
  ['一群鸟落进田里', 'land', 8, { cx: 232, cy: 164, z: 1.15, day: 1.2, grow: 0.3, act: 'birds', man: 'hut' }],
  ['早上有人路过', 'land', 7, { cx: 278, cy: 198, z: 1.75, day: 1, grow: 0.32, act: 'praise', cut2: 1, man: 'none' }],
  ['别人家的牛闯进来', 'land', 8, { cx: 216, cy: 200, z: 1.35, day: 1.4, tramp: 1, act: 'ox', cut2: 1 }],
  ['年老的老师走累了', 'land', 7, { cx: 286, cy: 200, z: 2.25, day: 1.8, act: 'teacher', cut2: 1 }],
  ['中午，孩子提着饭跑来', 'land', 7, { cx: 286, cy: 190, z: 1.5, day: 2, act: 'child', cut2: 1 }],
  ['下午一场大雨', 'land', 8, { cx: 250, cy: 168, z: 1.12, day: 2, rain: 1, lodge: 1, cut2: 1, act: '', man: 'hut' }],
  ['天黑了，村里打起鼓', 'land', 8, { cx: 226, cy: 160, z: 1.3, day: 4, rain: 0, lodge: 0.3, lamp: 1, act: 'drum', cut2: 0 }],
  ['阿周那拿自己比了比', 'field', 6, { cx: 366, cy: 160, z: 1.35, nod: 0.05, lean: 0.04, shake: 0.6 }],
  ['夜深了', 'land', 6, { cx: 190, cy: 176, z: 1.15, day: 4, grow: 0.34, water: 1, lamp: 1, gust: 0.04, act: '', man: 'hut', fz: 0.85 }],
  ['它是无始的最高的梵', 'land', 7, { cx: 190, cy: -20, z: 1 }],
  ['一阵风过来，整块田的苗', 'land', 7, { cx: 130, cy: 212, z: 1.6, gust: 1 }],
  ['月亮出来了', 'cup', 8, { z: 1.3 }],
  ['四周的水田，每一块里', 'plain', 9, { night: 1, z: 0.9, cy: 142, fz: 2.2, fy: 232 }],
  ['它是光中之光', 'body', 8, { z: 1.15, day: 4, grow: 0.4, heart: 1 }],
  ['阿周那把手按在胸口', 'field', 6, { cx: 170, cy: 164, z: 2.6, chest: 1, spark: 0.5, nod: 0.4, lean: 0.2, shake: 0.6 }],
  ['稻子黄了', 'land', 7, { cx: 180, cy: 160, z: 0.95, fx: 90, fy: 222, fz: 2.2, day: 5, grow: 1, gold: 1, gust: 0.3, act: '', man: 'hut' }],
  ['风吹，稻子摇', 'land', 7, { cx: 232, cy: 176, z: 1.35, gust: 0.8 }],
  ['这一个坐不住了', 'land', 9, { cx: 160, cy: 196, z: 1.8, gust: 0.3, pos: 2, man: 'path', act: 'hug', cut2: 1 }],
  ['风吹它，他去挡风', 'land', 7, { cx: 166, cy: 188, z: 1.85, gust: 1, act: 'guard', cut2: 0 }],
  ['他之所以在善的或恶的胎中投生', 'field', 6, { cx: 222, cy: 152, z: 1.5, tell: 1, nod: 0.1 }],
  ['这一块田收完了', 'again', 9, { go: 1 }],
  ['他的草棚空了吗', 'land', 8, { cx: 344, cy: 128, z: 2.4, fz: 1.4, fx: 280, fy: 160, day: 6, grow: 1, gold: 1, pos: 2, man: 'path', act: 'hug', lamp: 1 }],
  ['阿周那忽然想起来了', 'field', 7, { cx: 176, cy: 150, z: 2.2, spark: 1, nod: -0.04, lean: 0.06 }],
  ['田里那个人直起腰', 'land', 7, { cx: 252, cy: 168, z: 1.25, day: 6, grow: 1, gold: 1, pos: 2, man: 'path', act: 'look', lamp: 1 }],
  ['有人在树下坐好', 'land', 6, { cx: 2, cy: 158, z: 1.9, act: 'sit', cut2: 1, man: 'none' }],
  ['有人像扬谷子那样', 'land', 7, { cx: 296, cy: 194, z: 1.75, act: 'winnow', cut2: 1 }],
  ['有人还在田里弯着腰', 'land', 6, { cx: 110, cy: 208, z: 1.8, act: 'work', cut2: 1 }],
  ['还有一个老婆婆', 'land', 8, { cx: 282, cy: 204, z: 2.1, act: 'listen', cut2: 1 }],
  ['阿周那松了一口气', 'field', 5, { cx: 172, cy: 158, z: 2.3, nod: -0.05, lean: 0.02 }],
  ['水边蹲着一只青蛙', 'land', 9, { cx: 252, cy: 226, z: 2.5, fx: 0, fy: 160, fz: 1.6, day: 5, grow: 1, gold: 1, act: 'life', man: 'hut' }],
  ['镰刀来了', 'land', 8, { cx: 150, cy: 182, z: 1.15, cut: 1, act: 'reap', gust: 0.2 }],
  ['到了晚上，田里只剩短短的茬', 'land', 7, { cx: 210, cy: 164, z: 0.92, day: 7, lamp: 1, act: '' }],
  ['众生毁灭时它不毁灭', 'land', 6, { cx: 346, cy: 128, z: 2.7 }],
  ['阿周那睁开眼，看对面的军队', 'field', 8, { cx: 250, cy: 152, z: 0.9, souls: 1, nod: 0, lean: 0.02 }],
  ['那么，这张弓呢', 'field', 6, { cx: 204, cy: 188, z: 2.5, souls: 0, nod: 0.5, lean: 0.26 }],
  ['谁看到做事的都是原质', 'field', 6, { cx: 248, cy: 150, z: 2, tell: 1, nod: 0.05, lean: 0.1 }],
  ['割剩的田里，掉了几粒谷子', 'land', 8, { cx: 130, cy: 226, z: 1.7, fx: 116, fy: 246, fz: 3, day: 5, grow: 1, gold: 1, cut: 1, shoots: 1, act: '', man: 'hut' }],
  ['天还没亮，有人点火', 'land', 8, { cx: 170, cy: 134, z: 0.95, fy: 220, fz: 1.6, day: 7, grow: 1, gold: 1, cut: 1, burn: 1, smoke: 1, shoots: 0, cut2: 1, lamp: 1, act: 'fire', man: 'hut' }],
  ['后来烟散了', 'land', 8, { cx: 190, cy: 40, z: 0.95, day: 7.55, burn: 0, smoke: 0, cut2: 0, act: '' }],
  ['接着，太阳出来了', 'land', 8, { cx: 215, cy: 156, z: 1.05, day: 8, lamp: 0 }],
  ['就像一个太阳照亮整个世界', 'body', 9, { z: 0.98, day: 8, grow: 0.4, lit: 1 }],
  ['战车、旗、两支军队', 'field', 7, { cx: 184, cy: 156, z: 1.5, fz: 0.7, nod: 0.4, lean: 0.24, palm: 1, shake: 1 }],
  ['可是这一次，他像坐在田边', 'land', 7, { cx: 262, cy: 158, z: 1.35, fz: 0.95, fx: 230, fy: 170, day: 1, grow: 0.36, gust: 1, act: 'self', man: 'none' }],
  ['风过去了', 'land', 5, { cx: 318, cy: 132, z: 2, gust: 0 }],
  ['他把手翻过来', 'hands', 7, { z: 1.35, shake: 0, flip: 1 }],
  ['有一件事他想不通', 'land', 8, { cx: 256, cy: 168, z: 1.25, fx: 340, fy: 130, fz: 2.4, day: 5, grow: 1, gold: 1, gust: 0.3, pos: 2, man: 'path', act: 'hug' }],
]);

const LOOKS = {
  watcher: { skin: '#9c6844', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#f1e8d3', shade: '#cfc2a2', sash: '#2a8a90', turban: '#2f98a0', robe: 1 },
  neighbor: { skin: '#9c6844', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#d9b98a', shade: '#b8946a', sash: '#b8433a', turban: '#c9573a', robe: 1 }, // 隔壁田里坐不住的那一个
  guru: { skin: '#a8714a', hair: '#efe9dd', top: null, edge: '#e8d3a0', cloth: '#e9a94c', shade: '#c98a34', sash: '#c98a34', beard: 1, bun: 1, robe: 1 },
  granny: { skin: '#9a633f', hair: '#e6e0d4', top: '#7a5a86', edge: '#f4cf7d', cloth: '#8d6a99', shade: '#6d4f78', sash: '#d9b98a', veil: '#cdb7d6', bun: 1 },
};
// 一天里的天色：0 天刚亮 1 上午 2 正午 3 傍晚 4 深夜 5 稻子黄了的上午 6 那一天的傍晚 7 割光后的夜 8 日出
const SKY = [['#2c3268', '#8a6496', '#f2b48e'], ['#4f93bd', '#9fcdd6', '#f5e6bd'], ['#3b86bd', '#86c3dd', '#dcefdc'], ['#3d2f66', '#b4587a', '#f6a868'], ['#0c1232', '#1b2a5a', '#35508a'], ['#5a9cc0', '#bcd8cf', '#fbe3a4'], ['#4a2f62', '#c4604f', '#f7b763'], ['#141a3c', '#2a3468', '#5a5a8a'], ['#4b8fc0', '#f3c992', '#ffe3a0']];
const DARK = [0.3, 0, 0, 0.3, 0.85, 0, 0.28, 0.7, 0], SUN = [[120, 176], [130, 104], [200, 20], [40, 146], [10, 260], [130, 92], [40, 142], [120, 250], [150, 118]];
const rgb = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const mix = (a, b, k) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, n) => Math.round(lerp(v, B[n], cl(k)))).join(',')})`; };
const day = (T, d, f) => { const n = Math.min(T.length - 2, Math.max(0, Math.floor(d))); return f(T[n], T[n + 1], cl(d - n)); };
const tone = (d) => [0, 1, 2].map((k) => day(SKY, d, (a, b, u) => mix(a[k], b[k], u)));
const dark = (d) => day(DARK, d, lerp);

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOKS, 0.74), { poly, limb, box, oval, glow, fade, put, wash, lens, person, bow, blaze, oil, tree, cam, stars, ridge, flat } = S;
  /** 从别的布景切过来时，天色、稻子直接是这一刻的样子，只有镜头推过去 */
  const first = (B) => { const n = BEATS.indexOf(B); return BEATS[n - 1]?.set !== B.set || B.p.cut2 === 1; };
  const now0 = (p, B, s) => {
    if (!first(B)) return p;
    const k = ramp(s, 0, Math.min(5, B.dur - 1)), q = { ...p }; for (const key of Object.keys(START[B.set])) q[key] = B.p[key];
    q.cx = lerp(B.p.fx ?? B.p.cx ?? 200, B.p.cx ?? 200, k); q.cy = lerp(B.p.fy ?? B.p.cy ?? 146, B.p.cy ?? 146, k); q.z = lerp(B.p.fz ?? B.p.z * 0.85, B.p.z, k); if (B.p.rain) { q.rain = ramp(s, 0.3, 1.8); q.lodge = ramp(s, 1, 4); }
    if (B.p.flip) q.flip = ramp(s, 0.8, 2.4) - ramp(s, 4.2, 5.8); // 翻过来，又翻过去
    if (B.p.shoots) q.shoots = ramp(s, 0.6, 5); if (B.p.vine) q.vine = ramp(s, 0.2, 5); if (B.p.burn) q.burn = q.smoke = ramp(s, 0.2, 3);
    return q;
  };

  const ROWS = [204, 213, 223, 235, 249, 265, 284, 308], big = (y) => 0.55 + ((y - 204) / 80) * 0.75;
  /** 一排一排的稻子，从远到近；between(y) 在 y 这一排之前画人 */
  function crops(q, now, { rows = ROWS, xl = (y) => lerp(-60, -190, (y - 196) / 104), xr = (y) => lerp(232, 256, (y - 196) / 104), size = big, between } = {}) {
    let last = 0;
    for (const y of rows) {
      between?.(last, y); last = y;
      const k = size(y), H = (5 + 27 * q.grow) * k, a = xl(y), b = xr(y), step = 11.5 * k, blades = [[], []], ears = [], stub = [], young = [];
      for (let x = a + step * 0.4, n = 0; x < b; x += step, n++) {
        const r = RN[(n * 7 + Math.round(y)) % 600], u = (x - a) / (b - a), wob = Math.sin(now * 1.7 - x * 0.022 + y * 0.05), bx = x + (r - 0.5) * 4 * k;
        if (q.cut > 0 && u < q.cut * 1.04 - r * 0.03) { stub.push([bx, y, bx + (r - 0.5) * 3, y - 6 * k]); stub.push([bx + 3 * k, y, bx + 4 * k, y - (4 + r * 2) * k]); if (q.shoots > 0 && r > 0.55) { const h = 13 * k * ramp(q.shoots, r - 0.5, r) + 0.1; young.push([bx + 5 * k, y, bx + 1 * k, y - h * 0.8], [bx + 5 * k, y, bx + 9 * k, y - h]); } continue; }
        const near = q.tramp > 0 && y > 218 && y < 262 ? cl(1.5 - Math.abs(x - 150) / 44) * q.tramp : 0, h = H * (0.85 + r * 0.3) * (1 - near * 0.62) * (1 - q.lodge * 0.5 * (r > 0.3 ? 1 : 0.2));
        const lean = (wob * (0.8 + 7 * q.gust) + 9 * q.gust + q.lodge * 13 * (r > 0.3 ? 1 : 0.2) + near * 16 * (r - 0.4)) * k * (0.4 + q.grow), w = (3 + 3.4 * q.grow) * k;
        blades[n % 2].push([bx, y, bx + lean, y - h], [bx, y, bx - w + lean * 0.8, y - h * 0.78], [bx, y, bx + w + lean, y - h * 0.72]);
        if (q.gold > 0.3) for (const [ox, oy] of [[0, 1], [w, 0.72], [-w, 0.78]]) ears.push([bx + ox + lean, y - h * oy, bx + ox + lean + 4.4 * k, y - h * oy + 5.5 * k]);
      }
      const run = (list, c, w) => { if (!list.length) return; g.beginPath(); for (const [x1, y1, x2, y2] of list) { g.moveTo(x1, y1); g.quadraticCurveTo(x1 + (x2 - x1) * 0.2, y1 + (y2 - y1) * 0.6, x2, y2); } g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); };
      run(blades[0], mix('#4f9d4c', '#c9973a', q.gold), 2.3 * k); run(blades[1], mix('#69b659', '#dfb04a', q.gold), 2.3 * k); run(ears, '#f6d274', 3.4 * k); run(stub, '#c9a257', 2.2 * k); run(young, '#8fd36a', 2.4 * k);
    }
    between?.(last, 999);
  }
  /** 一束抱在怀里的稻子，底在 (x, y) */
  const sheaf = (x, y, h, rot = 0) => put(x, y, h / 60, () => { for (let n = -4; n <= 4; n++) limb([[n * 1.3, 0], [n * 0.8, -24], [n * 3.4, -52]], n % 2 ? '#e0ad42' : '#f0c45c', 2.6); for (let n = -4; n <= 4; n++) limb([[n * 3.4, -52], [n * 4.4 + (n < 0 ? -4 : 4), -46], [n * 4.6 + (n < 0 ? -6 : 6), -39]], '#ffe08a', 4); limb([[-6, -23], [6, -23]], '#b8433a', 3); }, rot);
  /** 草棚：柱脚在 y，板面高 86，中间在 x */
  const hutBack = (x, y, k) => put(x, y, k, () => { limb([[-22, 0], [-20, -146]], '#5f4433', 4); limb([[22, 0], [20, -146]], '#5f4433', 4); limb([[-21, -30], [21, -74]], '#54392c', 2.6); box(-20, -106, 40, 20, 'rgba(70,46,40,.5)'); });
  const hutFront = (x, y, k) => put(x, y, k, () => {
    box(-30, -87, 60, 6, '#8a6342', 1); limb([[-30, -87], [30, -87]], '#c79a62', 1.6); limb([[-27, -84], [-27, 2]], '#7a563c', 4.4); limb([[27, -84], [27, 2]], '#7a563c', 4.4); limb([[-27, -84], [-26, -144]], '#7a563c', 3.4); limb([[27, -84], [26, -144]], '#7a563c', 3.4);
    poly([[-42, -138], [-6, -174], [6, -174], [42, -138], [34, -134], [-34, -134]], '#c39a55'); for (let n = -6; n <= 6; n++) limb([[n * 0.8, -172], [n * 6, -135]], n % 2 ? '#a9803f' : '#d9b46c', 2); limb([[-7, -174], [7, -174]], '#8d6832', 4);
    limb([[-46, 2], [-32, -86]], '#a47a4c', 3); limb([[-37, 2], [-24, -86]], '#a47a4c', 3); for (let n = 1; n < 8; n++) limb([[-46 + n * 1.75, 2 - n * 11], [-37 + n * 1.65, 2 - n * 11]], '#c79a62', 2.4);
  });
  const HX = 352, HY = 236; // 草棚一直在这里
  const bird = (x, y, k, f, up) => put(x, y, k, () => { oval(0, 0, 5, 3, '#4a3a4a', -0.2); oval(4.6, -2.4, 2.2, 2, '#4a3a4a'); poly([[6, -3], [9.5, -2], [6, -1.4]], '#f0b451'); limb([[-4, 0], [-9, 1]], '#4a3a4a', 2.4); if (up) { limb([[0, -1], [-3, -7 * f - 1], [-8, -9 * f]], '#6a566a', 2.6); limb([[1, -1], [1, -7 * f - 1], [-3, -11 * f]], '#8a7488', 2.6); } });
  const ox = (x, y, k, walk) => put(x, y, k, () => { const w = Math.sin(walk) * 4; for (const [u, q] of [[-20, 1], [16, -1]]) limb([[u, -24], [u + w * q, -2]], '#a08a78', 7); limb([[-29, -40], [-35, -22 + w]], '#a08a78', 2.6); oval(0, -36, 31, 16, '#d8c6b2'); oval(13, -50, 10, 8, '#d8c6b2'); for (const [u, q] of [[-13, -1], [23, 1]]) limb([[u, -24], [u + w * q, -2]], '#d8c6b2', 7); oval(34, -44, 11, 8.6, '#d8c6b2', 0.25); oval(42, -40, 5, 5, '#b59d8a'); limb([[30, -51], [26, -63], [31, -68]], '#5b4638', 3); limb([[36, -51], [39, -63], [35, -69]], '#5b4638', 3); poly([[28, -47], [19, -44], [27, -41]], '#bda792'); });
  const bowl = (x, y, k = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-9, -4); g.quadraticCurveTo(0, 12, 9, -4); g.closePath(); g.fillStyle = '#b5673a'; g.fill(); oval(0, -4, 9, 2.6, '#8fd0dc'); });

  /** 夹在苗中间的四棵：想要的（藤往外伸）、讨厌的（带刺）、快乐（开着花）、痛苦（垂着头，发黑） */
  function weeds(now) {
    const w = Math.sin(now * 1.3) * 1.5;
    for (const e of [-1, 1]) { limb([[60, 249], [60 + e * 4, 226], [60 + e * 15, 214 + w], [60 + e * 24, 220], [60 + e * 21, 226]], '#c2413c', 3); oval(60 + e * 8, 222, 5, 2.6, '#e06a52', e * 0.6); } limb([[60, 249], [60, 208 + w]], '#c2413c', 3); oval(60, 205 + w, 6, 7, '#f0715a');
    limb([[102, 249], [101, 226], [105, 206]], '#3e2f4a', 5); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, y = 243 - n * 6.6; limb([[102, y], [102 + e * 11, y - 7]], '#5a4468', 3); limb([[102 + e * 11, y - 7], [102 + e * 15, y - 12]], '#8d6fa0', 1.6); }
    limb([[146, 249], [146 + w, 212]], '#3f8f52', 3.4); oval(139, 232, 7, 3.2, '#59b060', 0.5); oval(153, 226, 7, 3.2, '#59b060', -0.5); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; oval(146 + w + Math.cos(t) * 8, 207 + Math.sin(t) * 8, 5.4, 3.6, '#ffd04f', t); } oval(146 + w, 207, 4.4, 4.4, '#d97b2c');
    limb([[186, 249], [185, 224], [192, 212], [201, 217], [203, 229 + w]], '#36506a', 3.6); oval(203, 234 + w, 5.4, 8, '#1f2f49'); limb([[186, 236], [176, 246]], '#4a6a86', 3); limb([[186, 230], [195, 243]], '#4a6a86', 3); oval(203, 246 + ((now * 9) % 12), 1.6, 2.4, '#8fb4d6');
  }

  /** 这一刻田边有谁。front 在 y 排稻子之前画田里的人 */
  function actors(act, s, now, p) {
    const br = Math.sin(now * 1.5) * 0.5;
    if (act === 'praise') { person('man', 316, 238, { k: 0.95, face: -1, h1: [30, -60 + Math.sin(now * 2) * 2], lean: 0.1 }); person('watcher', 268, 238, { k: 0.95, face: -1, nod: 0.12 + 0.2 * Math.max(0, Math.sin(ramp(s, 1, 2.6) * Math.PI)), breath: br }); }
    if (act === 'teacher') { box(292, 220, 34, 18, '#8b8494', 6); person('guru', 312, 238, { k: 0.95, face: -1, sit: 1, seat: 19, lean: 0.36, nod: 0.12, h1: [30, -36 + Math.sin(now * 5) * 0.7], h2: [29, -33], breath: br }); person('watcher', 256, 238, { k: 0.95, lean: 0.3, nod: 0.1, h1: [32, -42], h2: [30, -39] }); bowl(287, 200 + Math.sin(now * 5) * 0.4); }
    if (act === 'child') { const u = ramp(s, 0, 2.4), x = lerp(430, 302, u); person('watcher', 268, 238, { k: 0.95, lean: 0.24 * u, nod: 0.16 * u, h1: [lerp(8, 30, u), lerp(-40, -60, u)], breath: br }); person('child', x, 239, { k: 0.66, face: -1, step: u < 0.98 ? now * 9 : null, h1: [22, -46], h2: [18, -44] }); put(x - 16, 214, 0.9, () => { oval(0, 0, 7, 6, '#b5673a'); limb([[-6, -4], [0, -11], [6, -4]], '#e8d3a0', 1.6); }); }
    if (act === 'winnow') {
      const t = now * 1.5, up = Math.max(0, Math.sin(t)); person('farmer', 300, 239, { k: 0.95, face: -1, lean: 0.12, h1: [27, -62 - up * 10], h2: [24, -58 - up * 10] }); put(272, 181 - up * 9, 1, () => { poly([[-13, -3], [13, -5], [9, 4], [-10, 5]], '#c79a62'); limb([[-13, -3], [13, -5]], '#e8c98c', 2); });
      for (let n = 0; n < 34; n++) { const u = (now * 0.75 + RN[n]) % 1, x = 268 + (RN[n + 40] - 0.5) * 18, y0 = 178 - Math.sin(u * Math.PI) * 16; if (n % 2) oval(x, lerp(y0, 238, u * u), 2, 1.3, '#f2c65e', 0.6); else oval(x - u * 62 - 6, 178 - u * 30 + Math.sin(u * 8 + n) * 5, 2, 0.8, `rgba(255,240,205,${0.8 * (1 - u)})`, u * 6); }
      poly([[240, 241], [270, 224], [298, 241]], '#e3b145'); for (let n = 0; n < 16; n++) oval(250 + RN[n + 90] * 38, 239 - RN[n + 60] * 8, 1.9, 1.2, '#fbdc86');
    }
    if (act === 'listen') { person('granny', 262, 239, { k: 0.9, sit: 1, seat: 8, legs: 'cross', lean: 0.16, nod: 0.1, h1: [lerp(17, 25, ramp(s, 3, 4.6)), lerp(-20, -40, ramp(s, 3, 4.6))], h2: [lerp(12, 24, ramp(s, 3, 4.6)), lerp(-18, -38, ramp(s, 3, 4.6))], breath: br }); person('monk', 306, 239, { k: 0.92, face: -1, sit: 1, seat: 8, legs: 'cross', h1: [30, -46 - Math.sin(now * 1.8) * 3] }); person('man', 362, 239, { k: 0.88, face: -1, sit: 1, seat: 8, legs: 'cross', nod: 0.1 }); }
    if (act === 'life') {
      const h = Math.max(0, Math.sin(now * 2.2)) * 0.8; oval(272, 252, 46, 7, '#4d8fae'); oval(268, 251, 30, 3.4, '#8fc7d8');
      put(280, 246, 1, () => { oval(0, -6, 11, 7.6 + h * 0.5, '#5f9f3f', -0.25); oval(-8, -12, 6.4, 5.4, '#6fb44a'); oval(-10, -16.4, 2.8, 2.8, '#8fd05e'); oval(-10.6, -16.6, 1.2, 1.4, '#1c2a18'); limb([[4, -5], [12, -9], [9, 1], [15, 1]], '#4f8a34', 4); limb([[-6, -2], [-8, 2], [-12, 2]], '#4f8a34', 3); oval(-10, -8, 3.4, 1.6 + h * 1.6, '#c7e6a0'); });
      limb([[252, 262], [251, 224], [246, 184]], '#a87a2c', 3.8); limb([[246, 184], [240, 188], [237, 197]], '#f6d274', 6); put(251, 214, 1.15, () => { limb([[-1, 10], [1, -9]], '#7fae3c', 6); limb([[2, 6], [10, -4], [8, 11]], '#5d8a2c', 2.2); limb([[1, -11], [6, -20]], '#5d8a2c', 1); limb([[0, -11], [-1, -21]], '#5d8a2c', 1); oval(1.6, -10, 3.4, 3.4, '#96c750'); });
    }
  }
  function inField(act, s, now, p, y0, y1) {
    const here = (y) => y > y0 && y <= y1;
    if (act === 'weeds' && here(249)) weeds(now);
    if (act === 'ox' && here(238)) { const u = ramp(s, 1.4, 6.6), x = lerp(136, 226, u), wk = u > 0 && u < 1 ? now * 5 : 0; limb([[x + 44, 206], [x + 60, 208], [x + 72, 202]], '#e8d3a0', 1.8); ox(x, 240, 1, wk); person('watcher', x + 86, 240, { k: 0.95, step: wk || null, h1: [18, -44], h2: [-16, -40] }); }
    if (act === 'work' && here(236)) { const t = Math.sin(now * 2); person('farmer', 112, 242, { k: 0.98, lean: 0.72 + t * 0.05, nod: 0.15, h1: [36 + t * 4, -28], h2: [28, -30] }); limb([[148 + t * 4, 214], [156 + t * 4, 206], [164 + t * 4, 212]], '#dfe6ea', 3); }
    if (act === 'reap' && here(236)) for (const [w, o, q] of [['farmer', 0, 0], ['woman', -46, 1.4], ['man', -92, 2.6]]) { const x = lerp(-40, 252, ramp(s, 0.2, 7.4)) + o * 0.5 + 6, t = Math.sin(now * 5 + q); if (x > 262) continue; person(w, x, 224 + (q ? q * 8 : 0), { k: 0.86, lean: 0.62 + t * 0.06, nod: 0.12, h1: [36 + t * 6, -26], h2: [26, -28] }); limb([[x + 31 + t * 5, 200 + q * 8], [x + 40 + t * 5, 194 + q * 8], [x + 46 + t * 5, 201 + q * 8]], '#dfe6ea', 2.6); }
    if (act === 'birds') for (let n = 0; n < 13; n++) { const gy = 210 + (n % 4) * 14; if (!here(gy)) continue; const inn = ramp(s, 0.1 + RN[n] * 0.6, 1.8 + RN[n] * 0.6), out = ramp(s, 4.2 + RN[n + 9] * 0.5, 7.4), gx = 40 + n * 15 + RN[n + 20] * 8, x = lerp(lerp(gx - 260, gx, inn), gx + 330, out), y = lerp(lerp(gy - 190 - RN[n] * 40, gy - 9, inn), gy - 210 - RN[n + 3] * 50, out), fly = inn < 0.98 || out > 0.01; bird(x, y + (fly ? 0 : Math.max(0, Math.sin(now * 6 + n * 2)) * 4), big(gy) * 1.1, Math.sin(now * 16 + n), fly); }
    if (['hug', 'guard', 'look'].includes(act) && p.gold > 0.5 && here(244)) {
      const u = p.pos, HUG = 158; // 那一把长得最好的稻子
      if (u < 1.97) sheaf(HUG - 6, 246, 58);
      if (u > 1) { // 从梯子脚走到田中间
        const x = lerp(306, 172, u - 1), wk = u < 1.97 ? now * 8 : null;
        if (act === 'hug') { person('neighbor', x, 246, { k: 0.95, face: -1, step: wk, lean: u > 1.97 ? 0.2 : 0.1, nod: 0.1, h1: u > 1.9 ? [21, -50] : [28, -52], h2: [18, -38] }); if (u >= 1.97) { sheaf(HUG - 4, 242, 62, -0.06); limb([[HUG + 14, 200], [HUG, 199], [HUG - 11, 203]], '#9c6844', 6); } }
        if (act === 'guard') { const f = Math.sin(now * 2.4) > 0 ? 1 : -1; sheaf(HUG - 20, 246, 62, 0.16 + Math.sin(now * 3) * 0.05); person('neighbor', x + 4 + f * 3, 246, { k: 0.95, face: f, lean: 0.12, h1: [26, -88 + Math.sin(now * 11) * 9], h2: [-24, -74 - Math.sin(now * 11) * 9] }); for (let n = 0; n < 5; n++) { const t = now * 1.1 + n * 1.26; bird(HUG + 8 + Math.cos(t) * (46 + n * 7), 122 + Math.sin(t * 1.4) * 8 + n * 3, 1, Math.sin(now * 16 + n), 1); } }
        if (act === 'look') { sheaf(HUG - 18, 246, 58); person('neighbor', x, 246, { k: 0.95, face: 1, nod: -0.24, lean: -0.06, breath: Math.sin(now * 1.5) * 0.6 }); }
      }
    }
  }

  /** 这块田 */
  function land({ s, now, p: p0, B }) {
    const p = now0(p0, B, s), v = cam(p, now), act = B.p.act || '', man = B.p.man, d = p.day, dk = dark(d), T = tone(d), [sx, sy] = day(SUN, d, (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]), wet = p.rain;
    wash(T, -140, 196);
    if (dk > 0.4) lens(v, 0.12, () => { const a = cl(dk * 1.6 - 0.4) * (1 - p.smoke); for (let n = 0; n < 240; n++) { const x = -260 + RN[n + 200] * 940, y = n < 120 ? -190 + RN[n + 270] * 330 : 60 - (x + 260) * 0.17 + (RN[n + 270] + RN[n + 300] - 1) * 60, q = 0.5 + RN[n + 9] * 1.1; oval(x, y, q, q, `rgba(255,250,236,${a * (0.75 + 0.25 * Math.sin(now * 1.4 + n))})`); } });
    lens(v, 0.15, () => { const up = 1 - dk; glow(sx, sy, 170, 0.85 * cl(up + 0.2), '255,226,160'); oval(sx, sy, 21, 21, d > 5.5 && d < 7 || (d > 2.4 && d < 4) ? '#ffc478' : '#fff0c4'); });
    lens(v, 0.25, () => { for (const [x, y, w] of [[40, 60, 52], [270, 38, 66], [430, 84, 54], [-120, 90, 60], [600, 50, 70]]) { const q = x + Math.sin(now * 0.06 + x) * 14, a = 0.5 * (1 - dk) ; oval(q, y, w, 7, `rgba(255,250,236,${a})`); oval(q + 14, y - 6, w * 0.55, 8, `rgba(255,250,236,${a})`); } if (wet > 0.02) for (let n = 0; n < 9; n++) { oval(-260 + n * 110 + Math.sin(now * 0.2 + n) * 12, 16 + (n % 3) * 12, 110, 34, `rgba(72,88,112,${0.75 * wet})`); } });
    lens(v, 0.4, () => { ridge(182, 30, mix('#6f9fae', '#6d5a86', dk * 1.2), 0.011, 2); }); lens(v, 0.62, () => { ridge(192, 15, mix('#5f9a86', '#4a4a70', dk * 1.2), 0.019, 1); });
    // 远处的村子，看田的人的家也在那里
    lens(v, 0.8, () => { for (const [x, k] of [[96, 0.46], [128, 0.56], [162, 0.44], [190, 0.5]]) S.hut(x, 194, k, dk > 0.5 ? 0.9 : 0); for (let n = 0; n < 6; n++) { const u = (now * 0.07 + n / 6) % 1; oval(128 + Math.sin(u * 6) * 5 + u * 14, 164 - u * 46, 2 + u * 6, 2 + u * 5, `rgba(240,236,230,${0.34 * (1 - u)})`); } });
    lens(v, 1, () => {
      flat(194, '#7fae62'); poly([[-1600, 197], [-86, 197], [-216, 320], [-1600, 320]], mix('#5f9b50', '#cf9f45', p.gold * (1 - p.cut))); poly([[440, 197], [1900, 197], [1900, 330], [520, 330]], mix('#5f9b50', '#cf9f45', p.gold * (1 - p.cut))); for (let n = 0; n < 10; n++) { limb([[460 + n * 5, 206 + n * 11], [1900, 206 + n * 11]], 'rgba(255,240,170,.16)', 2); limb([[-1600, 206 + n * 11], [-100 - n * 11, 206 + n * 11]], 'rgba(255,240,170,.16)', 2); }
      poly([[-66, 193], [238, 193], [296, 420], [-344, 420]], '#a77f52'); poly([[-60, 197], [232, 197], [285, 420], [-330, 420]], mix('#7b5238', '#8a6a48', p.cut)); for (const y of ROWS) limb([[lerp(-58, -186, (y - 196) / 104), y + 3], [lerp(230, 254, (y - 196) / 104), y + 3]], 'rgba(66,40,30,.35)', 3);
      if (p.water > 0.02 || wet > 0.02) { const a = Math.max(p.water, wet * 0.5); poly([[-60, 197], [232, 197], [285, 420], [-330, 420]], `rgba(120,178,204,${0.78 * a})`); for (let n = 0; n < 16; n++) { const x = -120 + RN[n + 7] * 330, y = 206 + RN[n + 77] * 88; limb([[x, y], [x + 16 + RN[n] * 18 + Math.sin(now + n) * 3, y]], `rgba(226,244,250,${0.4 * a})`, 1.4); } }
      tree(-34, 200, 1.02, '#3f8058', '#326a48');
      if (act === 'seers') { person('elder', 0, 201, { k: 0.62, sit: 1, seat: 8, legs: 'cross', h1: [30, -56 + Math.sin(now * 1.6) * 5] }); person('monk', 34, 201, { k: 0.62, face: -1, sit: 1, seat: 8, legs: 'cross', nod: 0.1 + Math.sin(now * 1.6) * 0.08 }); person('guru', 62, 201, { k: 0.62, face: -1, sit: 1, seat: 8, legs: 'cross', h1: [28, -50 - Math.sin(now * 1.6) * 4] }); }
      if (act === 'sit') { poly([[-46, 203], [-30, 184], [28, 184], [44, 203]], '#6b8f58'); glow(2, 160, 44, 0.6); person('man', 2, 186, { k: 0.72, sit: 1, seat: 8, legs: 'cross', nod: 0.1, breath: Math.sin(now * 0.9) * 1.1, h1: [17, -14], h2: [14, -12] }); }
      hutBack(HX, HY, 1);
      if (man === 'hut') person('watcher', HX + 2, HY - 87, { k: 0.6, face: -1, sit: 1, seat: 9, legs: 'cross', nod: act === 'birds' ? 0.12 - 0.3 * ramp(s, 4.4, 6) : 0.08, breath: Math.sin(now * 1.2) * 0.7 });
      if (act === 'self') person('arjuna', HX + 2, HY - 87, { k: 0.6, face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.08, breath: Math.sin(now * 1.2) * 0.7 });
      hutFront(HX, HY, 1);
      if (man === 'path' && p.pos <= 1) { if (p.pos < 0.12) person('neighbor', HX - 6, HY - 87, { k: 0.6, a: 1, face: -1, sit: 1 - p.pos * 8, seat: 9, lean: 0.2 }); else { const u = (p.pos - 0.12) / 0.88; person('neighbor', lerp(HX - 28, HX - 46, u), lerp(HY - 84, HY + 2, u), { k: lerp(0.62, 0.95, u), face: -1, lean: 0.06, step: now * 7, h1: [12, -66], h2: [14, -54] }); } }
      crops(p, now, { between: (a, b) => inField(act, s, now, p, a, b) });
      actors(act, s, now, p);
      if (act === 'fire') { person('farmer', 286, 238, { k: 0.95, face: -1, h1: [32, -40] }); limb([[256, 200], [240, 214]], '#7a563c', 3); }
    });
    if (wet > 0.02) { g.fillStyle = `rgba(52,70,98,${0.3 * wet})`; g.fillRect(-1200, -700, 3000, 1700); g.beginPath(); for (let n = 0; n < 130; n++) { const y = ((RN[n] * 420 + now * 420) % 420) - 110, x = -420 + RN[n + 140] * 1300; g.moveTo(x, y); g.lineTo(x - 5, y + 20); } g.strokeStyle = 'rgba(216,234,246,.5)'; g.lineWidth = 1.3; g.stroke(); }
    if (p.smoke > 0.02) lens(v, 0.8, () => { for (let n = 0; n < 34; n++) { const u = (now * 0.075 + RN[n + 11]) % 1, x = -60 + RN[n + 60] * 330 + u * 90 + Math.sin(u * 5 + n) * 16, r = 14 + u * 58; oval(x, 206 - u * 290, r, r * 0.8, `rgba(${n % 2 ? '44,40,54' : '70,62,76'},${0.55 * p.smoke * Math.sin(Math.PI * cl(u * 1.05))})`); } });
    // 夜色盖上去，灯、月光、火把在它上面
    if (dk > 0.02) { g.fillStyle = `rgba(16,24,72,${0.52 * dk})`; g.fillRect(-1400, -900, 3400, 2100); }
    lens(v, 1, () => {
      if (p.lamp > 0.02) { glow(HX, HY - 100, 78, 0.75 * p.lamp, '255,206,130'); oil(HX - 21, HY - 88, 0.72, now, p.lamp); if (man === 'hut' && dk > 0.3 && p.lamp > 0.5) person('watcher', HX + 2, HY - 87, { k: 0.6, face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.08, breath: Math.sin(now * 1.2) * 0.7 }); }
      if (p.burn > 0.02) for (let n = 0; n < 9; n++) blaze(-70 + n * 37 + RN[n] * 10, 216 + (n % 3) * 20, 22, (12 + RN[n + 4] * 12) * p.burn, now + n);
      if (p.burn > 0.02) glow(80, 236, 210, 0.45 * p.burn, '255,140,70');
      if (p.gust > 0.4 && dk > 0.5) for (let n = 0; n < 12; n++) { const u = (now * 0.32 + RN[n + 5]) % 1, x = -120 + u * 460, y = 182 + RN[n + 25] * 90, a = 0.55 * Math.sin(Math.PI * u) * p.gust; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 22, y - 9, x + 40, y + 7, x + 64, y - 2); g.strokeStyle = `rgba(214,232,255,${a})`; g.lineWidth = 1.5; g.lineCap = 'round'; g.stroke(); }
      if (act === 'drum') { const a = ramp(s, 1.4, 3); fade(a, () => { glow(150, 186, 90, 0.7, '255,170,90'); for (let n = 0; n < 8; n++) { const u = ((now * 0.05 + n / 8) % 1), x = lerp(300, 168, u), y = 198; person(['man', 'woman', 'child', 'farmer'][n % 4], x, y, { k: n % 4 === 2 ? 0.2 : 0.3, face: -1, step: now * 9 + n, h1: [24, -66] }); oval(x - 8, y - 26, 2, 3, '#ffd68a'); } }); }
    });
    if (d >= 7.5) { const u = cl((d - 7.5) * 2); lens(v, 1, () => { const q = g.createLinearGradient(0, 60, 0, 300), e = cl(u * 1.1); q.addColorStop(0, `rgba(255,226,150,${0.16 * u})`); q.addColorStop(cl(e, 0.01, 1), `rgba(255,214,130,${0.12 * u})`); g.fillStyle = q; g.fillRect(-1500, 60, 3400, 700); for (let n = 0; n < 26; n++) { const x = -110 + RN[n + 31] * 350, y = 206 + RN[n + 91] * 84; oval(x, y, 1.7, 1.7, `rgba(255,250,214,${u * (0.5 + 0.5 * Math.sin(now * 2 + n))})`); } }); }
    if (B.p.cut2 && s < 0.45) { g.fillStyle = `rgba(7,12,28,${1 - ramp(s, 0, 0.45)})`; g.fillRect(-1600, -900, 3700, 2300); }
  }

  /** 一个坐着的人的身形，里面是那块田，胸口的位置是草棚 */
  function body({ s, now, p: p0, B }) {
    const p = now0(p0, B, s), v = cam(p, now), dk = dark(p.day), T = tone(p.day), shape = () => { g.beginPath(); g.ellipse(200, 58, 23, 27, 0, 0, TAU); g.moveTo(188, 76); g.lineTo(212, 76); g.quadraticCurveTo(214, 94, 232, 98); g.quadraticCurveTo(262, 104, 268, 134); g.quadraticCurveTo(274, 176, 296, 200); g.quadraticCurveTo(338, 216, 330, 238); g.quadraticCurveTo(300, 264, 200, 260); g.quadraticCurveTo(100, 264, 70, 238); g.quadraticCurveTo(62, 216, 104, 200); g.quadraticCurveTo(126, 176, 132, 134); g.quadraticCurveTo(138, 104, 168, 98); g.quadraticCurveTo(186, 94, 188, 76); g.closePath(); };
    const night = dk > 0.5, sun = B.at.startsWith('就像一个太阳'), rise = sun ? ramp(s, 0.6, 6) : 1;
    wash(sun ? [mix('#1a1c44', '#3f76a8', rise), mix('#4a3a68', '#d98f6a', rise), mix('#8a5a70', '#f7b86c', rise)] : night ? ['#080a20', '#141838', '#23264e'] : ['#2a2350', '#5d3f78', '#b8697a']);
    lens(v, 0.15, () => { stars(sun ? 0.7 * (1 - rise) : 0.7, now); if (sun) { const y = lerp(190, 40, rise); glow(318, y, 200, 0.9, '255,226,150'); oval(318, y, 23, 23, '#fff2c8'); } });
    lens(v, 0.45, () => { ridge(226, 22, sun ? mix('#2c2850', '#a8765e', rise) : night ? '#10142e' : '#3f2c5a', 0.012, 3); });
    lens(v, 1, () => {
      flat(248, sun ? mix('#241f42', '#8a6a4c', rise) : night ? '#0c0f26' : '#33244c'); glow(200, 150, 210, sun ? 0.5 * rise : 0.4, night ? '130,170,240' : '255,206,150');
      shape(); g.strokeStyle = night ? '#7f97cf' : sun ? mix('#f4cf7d', '#b8433a', rise) : '#f4cf7d'; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke();
      g.save(); shape(); g.clip();
      { const q = g.createLinearGradient(0, 30, 0, 196); T.forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q; g.fillRect(40, 20, 330, 260); }
      ridge(192, 18, mix('#6f9fae', '#4a4878', dk), 0.02, 2); flat(192, '#7fae62'); box(40, 200, 330, 90, '#7b5238');
      hutBack(200, 212, 0.62); person('watcher', 201, 212 - 87 * 0.62, { k: 0.4, face: -1, sit: 1, seat: 9, legs: 'cross' }); hutFront(200, 212, 0.62);
      crops({ grow: p.grow, gold: p.gold, cut: p.gold > 0.5 && p.grow < 0.2 ? 1 : 0, gust: 0.25, lodge: 0, tramp: 0, shoots: 0 }, now, { rows: [214, 224, 236, 250], xl: () => 50, xr: () => 350, size: (y) => 0.6 + (y - 214) / 90 });
      if (night) { g.fillStyle = `rgba(10,14,48,${0.62 * dk})`; g.fillRect(40, 0, 330, 300); }
      if (sun) { const y = lerp(20, 300, rise), q = g.createLinearGradient(0, y - 60, 0, y + 20); q.addColorStop(0, 'rgba(16,16,52,0)'); q.addColorStop(1, 'rgba(16,16,52,.72)'); g.fillStyle = q; g.fillRect(40, y - 60, 330, 400); g.fillStyle = `rgba(255,228,150,${0.16 * rise})`; g.fillRect(40, 0, 330, 300); }
      // 感官与心：从田里长上来的藤，长到手、耳朵、眼睛
      if (p.vine > 0.02) for (const e of [-1, 1]) for (const [pts, o] of [[[[30, 214], [44, 170], [26, 120], [12, 86], [14, 60]], 0], [[[60, 216], [66, 176], [54, 132], [44, 112]], 0.1], [[[76, 226], [92, 210], [112, 222]], 0.2]]) {
        const m = pts.length - 1, at = (u) => { const t = cl(u) * m, i = Math.min(m - 1, Math.floor(t)), k = t - i, P = (j, a) => pts[cl(j, 0, m)][a], q = (a) => 0.5 * (2 * P(i, a) + (P(i + 1, a) - P(i - 1, a)) * k + (2 * P(i - 1, a) - 5 * P(i, a) + 4 * P(i + 1, a) - P(i + 2, a)) * k * k + (3 * P(i, a) - P(i - 1, a) - 3 * P(i + 1, a) + P(i + 2, a)) * k * k * k); return [200 + e * q(0), q(1)]; };
        const L = ramp(p.vine, o, 0.85 + o), line = []; for (let n = 0; n <= 18; n++) line.push(at((n / 18) * L)); limb(line, '#2f7d46', 3.4);
        for (let n = 1; n < 9; n++) if (n / 9 < L) { const [x, y] = at(n / 9), f = n % 2 ? 1 : -1; oval(x + f * 5, y - 2, 5.4, 2.8, '#7ecb62', f * 0.6); } if (L > 0.9) { const [x, y] = at(1); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + 0.3; oval(x + Math.cos(t) * 4.6, y + Math.sin(t) * 4.6, 3.6, 3.6, '#ffe9a8'); } oval(x, y, 2.8, 2.8, '#e8843c'); }
      }
      g.restore();
      if (p.heart > 0.02) { glow(200, 158, 96 + Math.sin(now * 1.2) * 5, 0.95 * p.heart, '214,232,255'); glow(200, 158, 34, 0.95 * p.heart, '255,255,255'); }
      poly([[178, 42], [180, 30], [188, 36], [192, 22], [200, 32], [208, 22], [212, 36], [220, 30], [222, 42], [200, 37]], '#f4cf7d');
    });
  }

  /** 从高处看：一块田挨着一块田，每块边上都有一个草棚，棚里是一样的光；夜里每块水田里都有一个月亮 */
  function plain({ s, now, p: p0, B }) {
    const p = now0(p0, B, s), v = cam(p, now), n1 = p.night;
    wash(n1 ? ['#0a1030', '#1a2a5c', '#4a6aa0'] : ['#4f8fbb', '#a8d0d4', '#fae8bd'], -140, 112);
    lens(v, 0.1, () => { if (n1) { stars(0.8, now); glow(200, 42, 120, 0.8, '220,232,255'); oval(200, 42, 17, 17, '#f7f3df'); } else { glow(120, 60, 130, 0.7, '255,236,180'); oval(120, 60, 18, 18, '#fff3cc'); } });
    lens(v, 0.4, () => ridge(114, 18, n1 ? '#26386e' : '#7fa9b4', 0.014, 2));
    lens(v, 1, () => {
      flat(112, n1 ? '#22345c' : '#a98d5c');
      const Y = (j) => 114 + 210 * Math.pow(j / 9, 1.9), W = (y) => 13 + (y - 112) * 0.62, X = (i, y) => 200 + (i - 9.5) * W(y);
      for (let j = 0; j < 10; j++) for (let i = 0; i < 19; i++) {
        const y0 = Y(j) + 0.6, y1 = Y(j + 1) - (Y(j + 1) - Y(j)) * 0.1, a = X(i, y0), b = X(i + 0.93, y0), c = X(i + 0.93, y1), d = X(i, y1), r = RN[(j * 19 + i) % 600]; if (c < -330 || d > 730) continue;
        poly([[a, y0], [b, y0], [c, y1], [d, y1]], n1 ? mix('#2f4f86', '#3d65a0', r) : mix('#5f9f4f', '#8fbf5a', r)); const h = y1 - y0; for (let m = 1; m < 5; m++) { const y = lerp(y0, y1, m / 5); limb([[lerp(a, d, m / 5) + 1, y], [lerp(b, c, m / 5) - 1, y]], n1 ? 'rgba(120,170,190,.28)' : 'rgba(46,110,58,.4)', Math.min(2.4, h * 0.07)); }
        if (n1) { const mx = lerp(a, c, 0.42), my = (y0 + y1) / 2, q = h * 0.19; oval(mx, my, q * 2.1, q * 1.25, 'rgba(210,228,255,.25)'); oval(mx + Math.sin(now * 1.5 + i + j) * q * 0.1, my, q * 1.15, q * 0.8, '#fbf6e0'); }
      }
      for (let j = 0; j < 9; j++) for (let i = 0; i < 19; i++) { const y = Y(j + 1) - (Y(j + 1) - Y(j)) * 0.12, x = X(i + 0.84, y), k = W(y) / 190; if (x < -330 || x > 730) continue; const hy = y - 100 * k; if (k > 0.1) { hutBack(x, y, k); if (k > 0.2) person('watcher', x, y - 87 * k, { k: 0.6 * k, face: -1, sit: 1, seat: 9, legs: 'cross' }); hutFront(x, y, k); } else poly([[x - 40 * k, y - 118 * k], [x, y - 168 * k], [x + 40 * k, y - 118 * k], [x + 26 * k, y], [x - 26 * k, y]], n1 ? '#7a6a5a' : '#a9803f'); for (const [r, a] of [[46, 0.16], [26, 0.3], [8, 0.95]]) oval(x, hy - 4 * k, r * k, r * k, `rgba(232,244,255,${a * (0.88 + 0.12 * Math.sin(now * 1.4))})`); }
    });
  }

  /** 从阿周那自己的眼睛看下去：膝盖上的两只手 */
  function hands({ s, now, p: p0, B }) {
    const p = now0(p0, B, s), v = { cx: 200, cy: 150, z: p.z }, jit = (o) => p.shake * (Math.sin(now * 34 + o) * 1.7 + Math.sin(now * 23 + o * 2) * 1.2);
    wash(['#4a2430', '#6d3436', '#8f4a3e'], -40, 240);
    lens(v, 0.8, () => { for (let n = -9; n < 16; n++) box(n * 46, -300, 43, 800, n % 2 ? '#8a4238' : '#93493c'); limb([[-1400, 12], [1800, 12]], '#f0b451', 5); oval(200, 78, 190, 16, 'rgba(40,14,22,.3)'); bow(200, 70, 250); });
    lens(v, 1, () => {
      // 白裤子盖着的两个膝盖
      for (const e of [-1, 1]) { put(200, 0, 1, () => { g.beginPath(); g.moveTo(10, 420); g.quadraticCurveTo(14, 150, 62, 122); g.quadraticCurveTo(130, 102, 172, 150); g.quadraticCurveTo(236, 260, 260, 420); g.closePath(); g.fillStyle = '#efe5d0'; g.fill(); for (const [a, b] of [[60, 150], [104, 138], [150, 168]]) limb([[a, b], [a + 14, b + 60], [a + 10, b + 170]], '#d9ccb0', 3); }, 0, e); }
      for (const e of [-1, 1]) put(200 + jit(e), jit(e + 5) + (e > 0 ? 3 : 0), 1, () => {
        const f = p.fist, pf = ramp(p.flip, 0.15, 0.85), c0 = Math.cos(pf * Math.PI), turn = Math.sign(c0 || 1) * Math.max(0.2, Math.abs(c0)), palm = pf > 0.5, skin = palm ? '#cf9468' : '#b67a50', line = palm ? '#a86c48' : '#96603c', X = (x) => 88 + (x - 88) * turn;
        limb([[168, 330], [104, 214]], '#b67a50', 40); limb([[122, 246], [150, 230]], '#f4cf7d', 11); limb([[128, 256], [156, 240]], '#c9883a', 6);
        poly([[X(64), 200], [X(62), 164], [X(72), 150], [X(106), 148], [X(116), 162], [X(114), 206], [X(92), 222]], skin); limb([[X(66), 200], [X(66), 160], [X(108), 158], [X(108), 200], [X(90), 212], [X(66), 200]], skin, 13);
        for (let n = 0; n < 4; n++) { const x = 66 + n * 14.4, len = [30, 38, 36, 26][n] * (1 - f * 0.72), w = 12.6 + f * 2; limb([[X(x), 156], [X(x - 2 + n * 1.6), 156 - len]], line, w + 2.2); limb([[X(x), 156], [X(x - 2 + n * 1.6), 156 - len]], skin, w); if (!palm && f < 0.5) oval(X(x - 2 + n * 1.6), 154 - len, 3.8, 4.6, '#e6b48c'); if (palm) limb([[X(x - 4), 158 - len * 0.5], [X(x + 4), 158 - len * 0.5]], line, 1.2); if (f > 0.5) limb([[X(x - 4), 153], [X(x + 4), 153]], line, 1.8); }
        const th = [[X(70), 190], [X(lerp(48, 66, f)), lerp(176, 172, f)], [X(lerp(38, 88, f)), lerp(156, 168, f)]]; limb(th, line, 16); limb(th, skin, 13.6); if (palm) { limb([[X(70), 176], [X(92), 168], [X(110), 172]], line, 1.6); limb([[X(72), 184], [X(92), 184], [X(100), 204]], line, 1.6); limb([[X(80), 168], [X(78), 188], [X(88), 208]], line, 1.6); }
      }, 0, e);
    });
  }

  /** 两只手捧着一把田里的水，月亮在里面；天上还有一个 */
  function cup({ s, now }) {
    const z = lerp(1.0, 1.28, ramp(s, 0.4, 5)), v = { cx: 200, cy: lerp(120, 146, ramp(s, 0.4, 5)), z };
    wash(['#0a1030', '#1c2d60', '#3d5c96'], -120, 130); lens(v, 0.1, () => { stars(0.9, now); glow(200, 46, 110, 0.8, '220,232,255'); oval(200, 46, 14, 14, '#f8f4e2'); }); lens(v, 0.4, () => ridge(122, 18, '#22336a', 0.013, 1));
    lens(v, 0.7, () => { flat(118, '#29467e'); for (let n = 0; n < 22; n++) { const y = 124 + n * 6; limb([[-300 + RN[n] * 800, y], [-270 + RN[n] * 800 + n * 3, y]], 'rgba(170,204,240,.3)', 1.6); } });
    lens(v, 1, () => {
      for (let n = 0; n < 46; n++) { const x = -330 + n * 23 + RN[n] * 10, h = 38 + RN[n + 50] * 24, y = 170 + (n % 3) * 26, q = Math.sin(now * 1.1 + n) * 2.4; if (x > 96 && x < 304 && y > 160) continue; limb([[x, y], [x + q, y - h]], '#2f6a68', 3); limb([[x, y], [x + 9 + q, y - h * 0.75]], '#3f8078', 3); limb([[x, y], [x - 8 + q, y - h * 0.7]], '#2f6a68', 3); }
      const up = lerp(26, 0, ramp(s, 0.2, 2.2));
      put(0, up, 1, () => {
        for (const e of [-1, 1]) put(200, 0, 1, () => { limb([[96, 330], [84, 236]], '#8a5b3e', 44); poly([[-4, 214], [40, 224], [88, 226], [104, 190], [96, 158], [78, 152], [66, 176], [30, 196], [-4, 200]], '#9c6844'); for (let n = 0; n < 4; n++) { const y = 192 + n * 10; limb([[84 - n * 3, y + 6], [40, y + 7 + n * 1.5], [e > 0 ? -16 + n * 3 : 2 + n * 3, y + 3]], '#7f5236', 13); limb([[84 - n * 3, y + 5], [40, y + 6 + n * 1.5], [e > 0 ? -16 + n * 3 : 2 + n * 3, y + 2]], '#a8724c', 10.6); } limb([[90, 196], [92, 166], [80, 150]], '#a8724c', 17); }, 0, e);
        oval(200, 176, 82, 25, '#7f5236'); oval(200, 175, 77, 22, '#2f5798'); oval(200, 176, 70, 18.4, '#3a68ac');
        const w = Math.sin(now * 1.6) * 1.8; glow(200, 176, 60, 0.7, '214,230,255'); oval(200 + w, 175, 15, 9.6, '#fbf7e4'); for (const [x, y, r] of [[-44, 4, 14], [36, -6, 16], [40, 8, 12], [-30, -8, 12]]) limb([[200 + x - r + w, 175 + y], [200 + x + r + w, 175 + y]], 'rgba(214,232,255,.5)', 1.6);
        for (let n = 0; n < 4; n++) { const u = (now * 0.55 + n / 4) % 1; oval(172 + n * 18, 236 + u * u * 80, 2.2, 3.6, `rgba(190,220,250,${0.9 * (1 - u)})`); }
      });
    });
  }

  /** 一块田又一块田：换了身体，还是抱着；一点光从这个人走到下一个 */
  function again({ s, now }) {
    const u = ramp(s, 0.4, 8.6) * 4, i0 = Math.min(3, Math.floor(u)), f = u - i0, X = i0 * 210 + 210 * ramp(f, 0.35, 0.9), v = { cx: 60 + X, cy: 158, z: 1.45 };
    wash(['#3f2f66', '#b0607a', '#f4b070']); lens(v, 0.15, () => { glow(230, 150, 170, 0.7, '255,214,150'); oval(230, 150, 20, 20, '#ffd9a0'); }); lens(v, 0.4, () => ridge(196, 26, '#7a4a72', 0.012, 2));
    lens(v, 1, () => {
      flat(204, '#8a6a48');
      ['neighbor', 'woman2', 'smith', 'child', 'king2'].forEach((w, i) => {
        const x = 60 + i * 210, a = x - 92, b = x + 92, G = [1, 0.8, 1, 0.9, 1][i], here = cl(1 - Math.abs(X - i * 210) / 90), k = w === 'child' ? 0.78 : 1; box(a, 206, 184, 700, ['#7b5238', '#6d5444', '#7d4a34', '#6f5a3c', '#7b5238'][i]); const q = { grow: 0.8, gold: G, cut: 0, gust: 0.25, lodge: 0, tramp: 0, shoots: 0 };
        crops(q, now + i, { rows: [212, 224], xl: () => a + 4, xr: () => b - 4 }); glow(x, 184, 62, 0.75 * here, '255,236,180');
        person(w, x, 240, { k, lean: 0.16, nod: 0.16, breath: Math.sin(now * 1.4 + i) * 0.5, h1: [22, -46], h2: [18, -36] }); sheaf(x + 20 * k, 238, 60 * k, 0.08); limb([[x + 8 * k, 240 - 66 * k], [x + 17 * k, 240 - 52 * k], [x + 27 * k, 240 - 49 * k]], ['#9c6844', '#2e7f86', '#5d463c', '#a87048', '#2f6b6a'][i], 6.4 * k); oval(x + 28 * k, 240 - 49 * k, 4, 4, '#a06a46');
        crops(q, now + i, { rows: [250, 268], xl: () => a + 4, xr: () => b - 4 });
      });
      box(-1500, 206, 1468, 700, '#8a6a48'); const hop = Math.sin(Math.PI * ramp(f, 0.35, 0.9)) * 46, lx = 60 + X, ly = 186 - hop; glow(lx, ly, 40, 0.95, '255,240,190'); oval(lx, ly, 4.4, 4.4, '#fffbe6');
    });
  }

  return {
    field: ({ s, now, p, B, half }) => { const q = { ...p }; if (B.p.fz) { q.z = lerp(B.p.fz, B.p.z, ramp(s, 0.6, 5)); } const j = (Math.sin(now * 34) + Math.sin(now * 23)) * 0.075 * q.shake; q.palm += j; q.chest = Math.max(0, q.chest + j * 0.4); S.field({ s, now, p: q, B, half }); },
    land, body, plain, hands, cup, again,
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
