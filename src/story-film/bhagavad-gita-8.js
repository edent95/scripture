// 《薄伽梵歌》第 8 章，「讲成故事」的写法：阿周那一口气问了七个问题，最怕的是最后一个：人死的时候怎么办。
// 贯穿全章的是河边小屋里的老人和窗边那盏灯；平静地讲，不画死，只画灯、窗、守着的家人、叠好的床。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD,
  foe: { cx: 230, cy: 150, z: 1 },
  sprout: { cx: 200, cy: 190, z: 1.9, grow: 0, open: 0, fall: 0 },
  altar: { cx: 200, cy: 150, z: 1.1 },
  river: { cx: 190, cy: 140, z: 0.95 },
  home: { cx: 200, cy: 150, z: 1.05, lamp: 0, wind: 0, shut: 0, day: 0, beam: 0, gone: 0, up: 0, say: 0, water: 1 },
  vat: { cx: 200, cy: 150, z: 1.2 },
  shoot: { cx: 120, cy: 150, z: 1.4 },
  cave: { cx: 200, cy: 150, z: 0.95, shut: 0, up: 0, om: 0, out: 0 },
  worlds: { cx: 200, cy: 150, z: 1.1, u: 0, back: 0 },
  ages: { cx: 200, cy: 120, z: 0.95 },
  day: { cx: 200, cy: 150, z: 1, day: 0, beyond: 0 },
  paths: { cx: 200, cy: 160, z: 1.3, b: 0, d: 0 },
};
export const BEATS = chain(START, [
  ['黑天刚才说了一长串词', 'field', 6, { cx: 226, cy: 152, z: 1.5, tell: 1, nod: 0 }],
  ['弓还横在两个人中间', 'field', 7, { cx: 200, cy: 150, z: 0.9, tell: 0 }],
  ['他忍不住了，一口气全问出来', 'field', 6, { cx: 190, cy: 156, z: 1.9, palm: 1, nod: -0.06, lean: 0.24 }],
  ['他扳着手指', 'field', 6, { cx: 188, cy: 182, z: 2.9, nod: 0.35, lean: 0.16 }],
  ['对面有人在试弓弦', 'foe', 6, { cx: 190, cy: 160, z: 1.6 }],
  ['一支箭飞过来', 'field', 6, { cx: 215, cy: 146, z: 0.75, palm: 0, nod: -0.02, lean: 0 }],
  ['他的声音低了下去', 'field', 6, { cx: 172, cy: 158, z: 2.4, nod: 0.4, lean: 0.26, dusk: 0.7 }],
  ['阿周那伸着六根手指', 'field', 6, { cx: 246, cy: 150, z: 2, tell: 1, nod: 0.05, lean: 0.12, dusk: 0 }],
  ['像一场雨落下去', 'sprout', 6, { grow: 0.35, z: 2.1, cy: 200 }],
  ['芽会长高，会开花', 'sprout', 8, { grow: 1, open: 1, fall: 1, z: 1.15, cy: 150 }],
  ['只剩祭祀之主', 'altar', 7, { cx: 232, cy: 172, z: 1.5 }],
  ['好像里面坐着一位客人', 'field', 7, { cx: 166, cy: 168, z: 2.6, tell: 0, nod: 0.24, lean: 0.12, spark: 1 }],
  ['第七个，黑天讲得最久', 'field', 5, { cx: 214, cy: 156, z: 1.35, spark: 0, nod: 0, lean: 0.14 }],
  ['河边有一间小屋', 'river', 9, { cx: 214, cy: 158, z: 1.35 }],
  ['后来他病了', 'home', 7, { cx: 214, cy: 160, z: 1.25 }],
  ['孙女踮起脚', 'home', 6, { cx: 92, cy: 158, z: 1.9, lamp: 1, up: 1 }],
  ['老人的嘴唇动了动', 'home', 6, { cx: 240, cy: 172, z: 2.2, up: 0, say: 1 }],
  ['那还不容易', 'field', 5, { cx: 176, cy: 146, z: 2.1, nod: -0.12, lean: -0.06 }],
  ['布在染缸里泡得够久', 'vat', 8, { cx: 190, cy: 150, z: 1.35 }],
  ['这些年，阿周那泡在什么里面', 'field', 6, { cx: 174, cy: 154, z: 2.3, nod: 0.16, lean: 0.18, tangle: 0.6 }],
  ['所以，你要时时刻刻忆念我', 'field', 6, { cx: 226, cy: 152, z: 1.6, nod: 0, lean: 0.1, tell: 1, tangle: 0 }],
  ['他的箭，就是从小', 'shoot', 7, { cx: 188, cy: 156, z: 1.02 }],
  ['比微尘更微细', 'home', 7, { cx: 112, cy: 176, z: 1.8, beam: 1, lamp: 1, shut: 1, day: 0.35 }],
  ['窗一推开，满屋子都亮了', 'home', 7, { cx: 194, cy: 150, z: 1, beam: 0, shut: 0, day: 1 }],
  ['最后一口气来的时候', 'field', 5, { cx: 200, cy: 152, z: 1.25, tell: 0, nod: 0.1, lean: 0.16, dusk: 0.4 }],
  ['先关门', 'cave', 7, { cx: 200, cy: 176, z: 1.7, shut: 1 }],
  ['夜里起了风', 'home', 8, { cx: 196, cy: 148, z: 1, wind: 1, day: 0, lamp: 1, shut: 1, beam: 0 }],
  ['灯火站直了', 'home', 6, { cx: 76, cy: 146, z: 2.7, wind: 0, shut: 1 }],
  ['山洞里有一个瑜伽士', 'cave', 8, { cx: 200, cy: 168, z: 2.3, shut: 1, up: 1 }],
  ['他念了一个音', 'cave', 6, { cx: 200, cy: 172, z: 1.25, up: 1, om: 1 }],
  ['这样舍弃身体离去的人', 'cave', 8, { cx: 200, cy: -150, z: 0.95, out: 1 }],
  ['阿周那想起河边那个老人', 'river', 7, { cx: 236, cy: 176, z: 2.1 }],
  ['我是很容易得到的', 'field', 6, { cx: 252, cy: 146, z: 2.1, tell: 1, aura: 0.7, nod: 0, lean: 0.1, dusk: 0 }],
  ['阿周那没有想到会听见', 'field', 6, { cx: 184, cy: 150, z: 1.7, tell: 0, aura: 0.2, nod: -0.1, lean: 0 }],
  ['世界一层叠着一层', 'worlds', 9, { u: 1 }],
  ['住得再高，也还要下来', 'worlds', 9, { u: 1, back: 1 }],
  ['人间的王国起来了', 'ages', 9, { z: 1.12, cy: 134 }],
  ['他的天亮了', 'day', 8, { day: 1 }],
  ['他的天黑了', 'day', 7, { day: 0, z: 1.15 }],
  ['同样这一群众生', 'day', 8, { day: 1, z: 0.8, cy: 140 }],
  ['为了一个王国', 'field', 7, { cx: 200, cy: 148, z: 0.68, nod: 0, lean: 0.05, tell: 0 }],
  ['山没有了，河没有了', 'day', 8, { day: 0, beyond: 1, z: 1, cy: 150 }],
  ['那里车到不了', 'field', 6, { cx: 280, cy: 172, z: 1.5, tell: 1, nod: 0 }],
  ['这一切都由他遍布', 'day', 8, { day: 1, beyond: 1, z: 0.9 }],
  ['阿周那看看旗', 'field', 8, { cx: 214, cy: 128, z: 0.95, souls: 1, tell: 0, nod: -0.1, lean: 0 }],
  ['床铺已经叠好了', 'home', 8, { cx: 150, cy: 154, z: 1.25, gone: 1, lamp: 1, day: 0.35, shut: 0, water: 0, wind: 0 }],
  ['黑天说，有两条路', 'paths', 6, { z: 0.62, cy: 130 }],
  ['认识梵的人走上这一条', 'paths', 8, { cx: 560, cy: 116, z: 1.15, b: 1 }],
  ['另一条是暗的', 'paths', 7, { cx: 40, cy: 150, z: 1.15, b: 1, d: 0.35 }],
  ['走这一条的人也走得很远', 'paths', 9, { cx: -150, cy: 126, z: 1.15, d: 1 }],
  ['要是今天倒下的是他', 'field', 7, { cx: 268, cy: 120, z: 1.3, near: 1, souls: 0, nod: -0.3, lean: -0.1 }],
  ['没有一个会迷惑', 'field', 6, { cx: 222, cy: 156, z: 1.75, near: 0, tell: 1, nod: 0, lean: 0.12 }],
  ['那就是现在也算', 'field', 5, { cx: 204, cy: 178, z: 2.2, tell: 0, nod: 0.25 }],
  ['学着河边那个老人', 'field', 7, { cx: 170, cy: 158, z: 2.5, join: 1, nod: 0.35, lean: 0.12, spark: 0.7 }],
  ['对面又有人在试弓弦', 'foe', 5, { cx: 300, cy: 150, z: 0.95 }],
  ['旗还在，马还在，他也还在', 'field', 7, { cx: 206, cy: 142, z: 0.95, join: 0, spark: 0, nod: 0, lean: 0.06 }],
]);

const LOOKS = {
  gramps: { skin: '#a8714a', hair: '#ece6da', top: null, edge: '#e8d3a0', cloth: '#dccba4', shade: '#bda983', sash: '#5f8f7a', beard: 1 },
  grampsYoung: { skin: '#a8714a', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#dccba4', shade: '#bda983', sash: '#5f8f7a' },
  grampsMid: { skin: '#a8714a', hair: '#8d8686', top: null, edge: '#e8d3a0', cloth: '#dccba4', shade: '#bda983', sash: '#5f8f7a', beard: '#8d8686' },
  young: { skin: '#b67a50', hair: '#1d1722', top: '#e0b05a', edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a', bun: 1 },
  girl: { skin: '#a87048', hair: '#1f1820', top: '#d98a3c', edge: '#f4cf7d', cloth: '#d98a3c', shade: '#b56d2a', sash: '#b23d5b', bun: 1 },
  foe: { skin: '#9a623f', hair: '#1a151c', top: '#7d3340', edge: '#e0a060', cloth: '#a5463c', shade: '#7f332e', sash: '#2a2030', turban: '#652836', armour: 1 },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOKS, 0.45), { poly, limb, box, oval, glow, fade, put, wash, lens, person, heldBow, blaze, oil, tree, hut, soldier, banner, cam, stars, ridge, flat } = S;
  const mod = (x, m = 1) => ((x % m) + m) % m, mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], cl(k)))).join(',')})`;
  /** 一粒灯火，会被风吹歪；底在 (x, y) */
  const wick = (x, y, h, now, lean = 0, a = 1) => { if (a <= 0.02) return; const w = lean * h * (0.7 + 0.35 * Math.sin(now * 9)), H = h * (1 - 0.25 * lean) * (0.96 + 0.04 * Math.sin(now * 5)); glow(x, y - h * 0.4, h * (5 - lean * 1.4 + 0.5 * lean * Math.sin(now * 11)), 0.8 * a); for (const [k, c] of [[1, '#f59a3a'], [0.72, '#ffd27a'], [0.4, '#fff3cf']]) fade(a, () => { g.beginPath(); g.moveTo(x - h * 0.2 * k, y); g.quadraticCurveTo(x - h * 0.3 * k + w * 0.2, y - H * 0.5 * k, x + w * k, y - H * k); g.quadraticCurveTo(x + h * 0.3 * k + w * 0.3, y - H * 0.4 * k, x + h * 0.2 * k, y); g.closePath(); g.fillStyle = c; g.fill(); }); };
  const dish = (x, y, k) => put(x, y, k, () => { poly([[-13, -6], [15, -7], [9, 2], [-8, 2]], '#c07a45'); limb([[-13, -6], [15, -7]], '#f0b451', 1.6); box(-7, 1, 14, 3, '#8f5534', 1); });
  const deer = (x, y, k, f = 1) => put(x, y, k, () => { for (const u of [-13, -8, 9, 14]) limb([[u, -20], [u, -1]], '#8a5636', 3); oval(0, -26, 18, 8.4, '#b5764a'); limb([[13, -29], [21, -44]], '#b5764a', 6); oval(25, -47, 7, 4.4, '#b5764a', 0.25); limb([[20, -50], [16, -62], [21, -68]], '#7a4a30', 1.8); limb([[17, -60], [11, -65]], '#7a4a30', 1.6); for (const u of [-8, 0, 7]) oval(u, -29, 1.5, 1.5, '#ecd2a8'); }, 0, f);
  const cloud = (x, y, k, c) => { for (const [u, v, r] of [[-40, 4, 22], [-14, -4, 28], [18, -2, 26], [44, 5, 20]]) oval(x + u * k, y + v * k, r * 1.2 * k, r * 0.62 * k, c); box(x - 62 * k, y + 2 * k, 124 * k, 14 * k, c, 7 * k); };
  /** 月亮：ph 0 全黑 → 1 满；side 1 亮在右边（渐盈）、-1 亮在左边（渐亏） */
  const moon = (x, y, r, ph, side, a = 1) => fade(a, () => { oval(x, y, r, r, '#38335e'); g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, side < 0); g.ellipse(x, y, Math.max(0.01, Math.abs(1 - 2 * ph) * r), r, 0, Math.PI / 2, -Math.PI / 2, (ph < 0.5) === (side > 0)); g.closePath(); g.fillStyle = '#f4ead0'; g.fill(); });

  return {
    field: (o) => S.field(o),
    /** 对面的兵：一个人在试弓弦 */
    foe({ s, now, p }) {
      const v = cam(p, now); wash(['#3a2350', '#7d3f68', '#dd7a55', '#f7bd74']);
      lens(v, 0.12, () => { glow(80, 150, 170, 0.6, '255,214,140'); }); lens(v, 0.3, () => ridge(196, 26, '#7a3d5c', 0.012, 2));
      lens(v, 0.6, () => { flat(206, '#8f5443'); for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) soldier(-160 + n * 22 + RN[n + r * 40] * 8, 214 + r * 8, 1.15 + r * 0.14, r % 2 ? '#7d3340' : '#652836', '#b98768'); for (let n = 0; n < 8; n++) banner(-130 + n * 92, 212, 74 + RN[n] * 16, '#e07a62', now); });
      lens(v, 1, () => {
        flat(238, '#74433f'); for (let n = 0; n < 40; n++) limb([[-400 + RN[n] * 1200, 246 + RN[n + 50] * 70], [-388 + RN[n] * 1200, 246 + RN[n + 50] * 70]], '#643937', 2);
        for (const [x, i] of [[60, 0], [330, 1], [408, 2], [486, 3], [-20, 4]]) { person('foe', x, 238 + (i % 2) * 4, { k: 1.04, face: -1, h1: [18, -56], breath: Math.sin(now * 1.3 + i) * 0.6 }); limb([[x - 18, 240], [x - 19, 112]], '#d8b777', 3); poly([[x - 23, 114], [x - 19, 98], [x - 15, 114]], '#e6edf6'); }
        // 试弦：拉开，放手，弦自己抖
        const t = mod(now, 2.6), pull = t < 1.1 ? ramp(t, 0, 0.9) : 0, buzz = t >= 1.1 ? Math.exp(-(t - 1.1) * 2.6) * Math.sin((t - 1.1) * 70) * 5 : 0;
        const X = 218, Y = 240, hx = X - 38, hy = Y - 72, sx = hx + 9 + 26 * pull + buzz;
        person('foe', X, Y, { k: 1.16, face: -1, lean: -0.04, nod: 0.08, h1: [34, -63], h2: [lerp(22, 3, pull), -62] });
        put(hx, hy, 1, () => { g.beginPath(); g.moveTo(9, -56); g.bezierCurveTo(-8, -46, -11, -20, 0, 0); g.bezierCurveTo(-11, 20, -8, 46, 9, 56); g.strokeStyle = '#3a1c20'; g.lineWidth = 7.6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#e8a34c'; g.lineWidth = 4.2; g.stroke(); });
        limb([[hx + 9, hy - 56], [sx, hy], [hx + 9, hy + 56]], '#fbf5e6', 1.5);
      });
    },
    /** 雨、芽、花、落花 */
    sprout({ s, now, p }) {
      const v = cam(p, now), dry = p.open, G = p.grow; wash([mix([44, 62, 92], [96, 150, 190], dry), mix([78, 104, 122], [168, 200, 200], dry), mix([120, 140, 134], [246, 224, 176], dry)]);
      lens(v, 0.35, () => ridge(212, 24, mix([62, 92, 96], [110, 156, 140], dry), 0.013, 2));
      lens(v, 1, () => {
        flat(226, '#5d4030'); box(-1600, 226, 3600, 5, '#6f4e39'); for (let n = 0; n < 50; n++) oval(-300 + RN[n] * 1000, 238 + RN[n + 60] * 60, 3 + RN[n + 9] * 4, 1.8, '#4c3327');
        const h = 118 * ramp(G, 0.06, 1) + 10 * ramp(G, 0, 0.15), sway = Math.sin(now * 1.1) * 3 * G, tx = 200 + sway, ty = 227 - h;
        oval(200, 227, 13, 4, '#4c3327'); g.beginPath(); g.moveTo(200, 228); g.quadraticCurveTo(200 + 8 * G, 227 - h * 0.5, tx, ty); g.strokeStyle = '#4f9a57'; g.lineWidth = lerp(3.4, 5, G); g.lineCap = 'round'; g.stroke();
        for (const [u, d] of [[0.3, 1], [0.48, -1], [0.66, 1]]) { const a = ramp(G, u, u + 0.25); if (a > 0.02) put(200 + 4 * G + sway * u, 227 - h * u, a, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(16, -18, 40, -11); g.quadraticCurveTo(20, 4, 0, 0); g.fillStyle = '#5fae62'; g.fill(); }, 0, d); }
        const bud = 1 - ramp(G, 0.5, 0.8); if (bud > 0) for (const d of [-1, 1]) put(tx, ty, bud * (0.35 + G), () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(6, -13, 21, -13); g.quadraticCurveTo(16, 1, 0, 0); g.fillStyle = '#7cc46d'; g.fill(); }, 0, d);
        // 花瓣一片一片掉
        const o = ramp(p.open, 0.4, 1); if (o > 0.02) { for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU - 0.6, st = 2.4 + n * 0.36, f = p.fall > 0.5 && n % 5 !== 2 ? Math.max(0, s - st) : 0, y = f * f * 7 + f * 14, land = 224 + (n % 3) * 5; const px = tx + Math.cos(t) * 6 + (n % 2 ? 1 : -1) * (16 + n * 7) * ramp(f, 0, 2.8) + Math.sin(f * 2.4 + n) * Math.min(f, 1.4) * 8, py = Math.min(land, ty + Math.sin(t) * 6 + y); put(px, py, o, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-13, -17, 0, -33); g.quadraticCurveTo(13, -17, 0, 0); g.fillStyle = n % 2 ? '#e8798c' : '#f29aa8'; g.fill(); }, t + Math.PI / 2 + (py >= land ? 0 : f * 1.5)); } oval(tx, ty, 9 * o, 9 * o, '#f0b451'); }
        if (dry < 0.95) for (let n = 0; n < 60; n++) { const y = mod(RN[n] * 420 + now * 330, 420) - 180; if (y < 222) limb([[-160 + RN[n + 80] * 720, y], [-163 + RN[n + 80] * 720, y + 14]], `rgba(206,230,240,${0.5 * (1 - dry)})`, 1.4); }
      });
    },
    /** 火坛：祭司跪着倒酥油；主人的座位空着 */
    altar({ now, p }) {
      const v = cam(p, now); wash(['#160f30', '#33204c', '#6a3a4e']); lens(v, 0.4, () => { for (let n = -4; n < 9; n++) { box(-30 + n * 92, -160, 18, 400, '#2c1c40'); box(-35 + n * 92, -20, 28, 8, '#40295a'); } });
      lens(v, 1, () => {
        flat(230, '#43293a'); const b = 0.5 + 0.5 * Math.sin(now * 1.8); for (let n = 0; n < 3; n++) box(150 - n * 7, 206 + n * 9, 50 + n * 14, 9, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(175, 206, 40, 46 + b * 24, now);
        person('priest', 90, 232, { sit: 1, seat: 12, k: 1.08, lean: 0.2, h1: [40, -46 - b * 5], h2: [30, -36] }); limb([[116, 188], [164, 174 + b * 5]], '#c9975a', 4); oval(167, 175 + b * 5, 8, 4.4, '#e0b060'); if (b > 0.4) limb([[170, 178 + b * 5], [172, 194]], '#ffe08a', 2.8);
        // 空着的座位：铺好的垫子，前面有一碗花
        box(268, 214, 82, 18, '#8a4838', 4); limb([[268, 214], [350, 214]], '#f4cf7d', 2.6); box(276, 200, 66, 14, '#c94a68', 6); box(276, 205, 66, 3, '#f0b451'); poly([[330, 200], [336, 140], [352, 136], [348, 214]], '#8f3b38'); limb([[330, 200], [336, 140], [352, 136]], '#f4cf7d', 2.6);
        poly([[232, 224], [256, 224], [250, 233], [238, 233]], '#d8a045'); for (const u of [-7, 0, 7]) oval(244 + u, 221 - (u ? 0 : 3), 4.4, 4, u ? '#e8736a' : '#f3e6c0');
      });
    },
    /** 河边的小屋：天黑一次点一次灯，树换了颜色，人的头发白了 */
    river({ s, now, B }) {
      const old = B.at.startsWith('阿周那想起'), p = B.p, v = cam({ cx: lerp(190, p.cx, old ? 1 : ramp(s, 0, 8)), cy: lerp(140, p.cy, old ? 1 : ramp(s, 0, 8)), z: lerp(old ? p.z * 0.8 : 0.95, p.z, ramp(s, 0, old ? 5 : 8)) }, now);
      const T = old ? 2.75 : Math.min(2.8, (s / 8.2) * 2.8), yr = Math.min(2, Math.floor(T)), f = T - yr, night = ramp(f, 0.12, 0.42) * (yr < 2 ? 1 - ramp(f, 0.86, 1) : 1), lit = ramp(f, 0.4, 0.55) * (yr < 2 ? 1 - ramp(f, 0.88, 1) : 1);
      wash([mix([92, 130, 176], [16, 16, 48], night), mix([170, 190, 200], [46, 42, 90], night), mix([248, 214, 160], [106, 78, 116], night)]);
      lens(v, 0.15, () => stars(night, now)); lens(v, 0.4, () => ridge(196, 34, mix([112, 140, 150], [44, 40, 82], night), 0.012, 4));
      lens(v, 1, () => {
        flat(226, mix([104, 130, 84], [44, 56, 66], night)); poly([[-1500, 250], [-60, 244], [120, 262], [190, 330], [200, 900], [-1500, 900]], mix([98, 152, 176], [38, 54, 104], night)); for (let n = 0; n < 9; n++) { const x = -200 + n * 36, y = 266 + (n % 4) * 9, w = 12 + 5 * Math.sin(now + n); limb([[x - w, y], [x + w, y]], mix([170, 206, 214], [92, 104, 160], night), 1.8); }
        const leaf = [['#5c9a58', '#48804a'], ['#d29a45', '#b57c35'], ['#8fae9a', '#75957f']][yr]; tree(96, 232, lerp(1.05, 1.5, yr / 2), ...leaf);
        // 小屋；窗很大，看得见里面的人
        box(168, 132, 170, 98, mix([176, 126, 90], [104, 72, 78], night)); box(168, 222, 170, 9, mix([130, 90, 66], [72, 50, 62], night)); poly([[148, 136], [186, 88], [320, 88], [358, 136]], mix([150, 106, 62], [82, 58, 60], night)); for (let n = 0; n < 9; n++) limb([[160 + n * 23, 134], [192 + n * 15, 92]], mix([124, 84, 48], [66, 46, 52], night), 2);
        box(296, 164, 30, 66, '#4a3038', 3);
        box(196, 148, 78, 62, mix([70, 48, 52], [40, 26, 46], lit)); if (lit > 0.02) { glow(232, 190, 130, 0.6 * lit); fade(lit, () => box(196, 148, 78, 62, '#e0a050')); }
        g.save(); g.beginPath(); g.rect(196, 148, 78, 62); g.clip(); person(['grampsYoung', 'grampsMid', 'gramps'][yr], 250, 236, { k: 0.74, face: -1, lean: 0.04 + 0.05 * yr, nod: 0.1 + 0.05 * yr, h1: [lerp(16, 28, ramp(f, 0.25, 0.45)), lerp(-42, -40, ramp(f, 0.25, 0.45))] }); g.restore();
        limb([[196, 148], [274, 148], [274, 210], [196, 210], [196, 148]], '#6b4638', 4); box(188, 208, 94, 7, '#7d5442', 2); dish(214, 206, 0.7); wick(215, 201, 13, now, 0, lit);
        for (const [u, d] of [[182, 1], [288, -1]]) limb([[u, 152], [u + d * 4, 206]], '#7d5442', 9);
      });
    },
    /** 小屋里面 */
    home({ s, now, p, B }) {
      const v = cam(p, now), D = p.day, warm = p.lamp * (1 - D * 0.7), gust = p.wind * (1 - ramp(s, 4.4, 6.2)), storm = B.at === '夜里起了风', still = B.at === '灯火站直了', kid = B.at === '孙女踮起脚';
      const seq = storm ? [ramp(s, 1.6, 3), ramp(s, 3, 4.4), ramp(s, 4.4, 5.8)] : [p.shut, p.shut, p.shut], open = B.at === '窗一推开，满屋子都亮了' ? ramp(s, 0.6, 2) : null;
      wash([mix([44, 30, 52], [168, 122, 96], D), mix([72, 46, 62], [208, 160, 118], D)], -100, 230);
      lens(v, 1, () => {
        box(-1600, -900, 3600, 940, mix([34, 24, 44], [130, 90, 74], D)); for (let n = -9; n < 14; n++) box(-20 + n * 90, 30, 12, 200, mix([58, 38, 54], [176, 128, 98], D)); box(-1600, 34, 3600, 10, mix([30, 20, 38], [116, 78, 62], D));
        // 三扇窗
        [[34, 72, 0], [138, 52, 1], [318, 52, 2]].forEach(([x, w, i]) => {
          const h = 74, y = 86, sh = open === null ? seq[i] : 1 - open; box(x - 5, y - 5, w + 10, h + 10, '#6b4638', 3);
          g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); { const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, mix([18, 20, 54], [240, 206, 150], D)); q.addColorStop(1, mix([62, 56, 104], [255, 236, 190], D)); g.fillStyle = q; g.fillRect(x, y, w, h); } if (D < 0.6) for (let n = 0; n < 9; n++) oval(x + RN[n + i * 20] * w, y + RN[n + 9 + i * 20] * h * 0.7, 1, 1, `rgba(240,232,255,${0.8 * (1 - D * 1.6)})`); poly([[x, y + h], [x, y + h - 16], [x + w * 0.5, y + h - 23 - i * 3], [x + w, y + h - 14], [x + w, y + h]], mix([34, 34, 70], [170, 176, 120], D)); g.restore();
          const cw = (w / 2) * sh; if (cw > 0.5) { const c = mix([112, 74, 58], [158, 108, 74], D), slit = p.beam > 0.3 && i === 0 ? 2 : 0; box(x, y, cw - slit, h, c); box(x + w - cw + slit, y, cw - slit, h, c); for (let n = 1; n < 5; n++) { limb([[x + 1, y + n * 15], [x + Math.max(1, cw - slit - 1), y + n * 15]], '#5a3a32', 1.6); limb([[x + w - Math.max(1, cw - slit - 1), y + n * 15], [x + w - 1, y + n * 15]], '#5a3a32', 1.6); } }
          if (sh < 0.98) for (const d of [-1, 1]) { const bx = d < 0 ? x - 5 : x + w + 5, r = 15 * (1 - sh); poly([[bx, y - 2], [bx + d * r, y + 3 + (gust > 0.1 ? Math.sin(now * 13 + i) * 2 : 0)], [bx + d * r, y + h - 3], [bx, y + h + 2]], mix([112, 74, 58], [158, 108, 74], D)); }
          if (gust > 0.05 && sh < 0.9) for (let n = 0; n < 4; n++) { const u = mod(now * 1.1 + n * 0.27); g.beginPath(); g.moveTo(x + u * 90, y + 14 + n * 15); g.quadraticCurveTo(x + 24 + u * 90, y + 6 + n * 15, x + 46 + u * 90, y + 16 + n * 15); g.strokeStyle = `rgba(206,220,250,${0.5 * gust * (1 - sh) * Math.sin(Math.PI * u)})`; g.lineWidth = 1.8; g.lineCap = 'round'; g.stroke(); }
        });
        box(20, 161, 100, 8, '#8a5a44', 2); // 窗台
        flat(232, mix([52, 34, 46], [138, 92, 70], D)); for (let n = -8; n < 14; n++) limb([[n * 70, 232], [n * 70 - 40, 420]], mix([42, 27, 40], [118, 76, 60], D), 2);
        if (D > 0.6) { fade((D - 0.6) * 1.1, () => { poly([[34, 90], [106, 90], [250, 300], [110, 300]], 'rgba(255,240,190,.5)'); poly([[138, 90], [190, 90], [330, 300], [240, 300]], 'rgba(255,240,190,.4)'); }); }
        // 床：头在右边
        box(188, 212, 128, 14, '#7d4f3a', 3); for (const x of [194, 302]) box(x, 224, 8, 12, '#5d3a30'); poly([[306, 226], [306, 164], [316, 160], [318, 226]], '#7d4f3a'); box(190, 204, 118, 10, '#e4d6b8', 4);
        const G = B.at === '床铺已经叠好了' ? 1 : p.gone;
        if (G < 0.5) {
          put(294, 190, 1, () => box(-9, -20, 20, 34, '#f0e6cf', 8), 0.25);
          person('gramps', 278, 206, { face: -1, sit: 1, seat: 7, k: 0.92, lean: -0.26, nod: 0.24 + 0.03 * p.say * Math.sin(now * 2), breath: Math.sin(now * 0.9) * 0.9, h1: [15, -14], h2: [19, -12] });
          g.beginPath(); g.moveTo(276, 207); g.quadraticCurveTo(268, 188, 250, 191); g.quadraticCurveTo(232, 182, 214, 193); g.quadraticCurveTo(196, 194, 192, 208); g.lineTo(190, 221); g.lineTo(278, 221); g.closePath(); g.fillStyle = '#4a7a86'; g.fill(); for (const x of [212, 234, 256]) limb([[x, 196], [x - 3, 219]], '#6fa0a6', 2.4);
          if (p.say > 0.4) for (let n = 0; n < 4; n++) { const u = mod(now * 0.22 + n / 4); oval(262 - u * 46, 156 - u * 12 + Math.sin(now * 1.4 + n * 2) * 3, 1.9, 1.9, `rgba(255,222,150,${0.9 * Math.sin(Math.PI * u) * p.say})`); }
        } else { box(262, 192, 40, 12, '#f0e6cf', 6); for (let n = 0; n < 3; n++) box(204, 197 - n * 7, 46, 7, n % 2 ? '#6fa0a6' : '#4a7a86', 3); }
        // 守着的人
        box(150, 212, 28, 20, '#6b4638', 3);
        person('man', 164, 232, { k: 0.94, sit: 1, seat: 22, face: 1, lean: G > 0.5 ? 0.08 : 0.2, nod: G > 0.5 ? 0.36 : 0.22, h1: G > 0.5 ? [18, -33] : [33, -34], breath: Math.sin(now * 1.2) * 0.5 });
        if (storm) { const st = [[70, 1.6, 3], [164, 3, 4.4], [344, 4.4, 5.8]], x = lerp(lerp(116, 200, ramp(s, 2.8, 3.4)), 352, ramp(s, 4.2, 5)), mv = (s > 2.8 && s < 3.4) || (s > 4.2 && s < 5), last = s > 4.8; person('woman', x, 238, { k: 0.98, face: last ? -1 : mv ? 1 : -1, step: mv ? now * 8 : null, h1: mv || s > 6 ? undefined : [30, -84], h2: mv || s > 6 ? undefined : [24, -78] }); }
        else if (G > 0.5) person('woman', 122, 240, { k: 0.96, face: -1, nod: 0.3, lean: 0.12, h1: [26, -48] });
        else if (!still && D < 0.6 && p.beam < 0.3) { person('woman', 344, 236, { k: 0.96, face: -1, nod: 0.22, h1: [27, -50], h2: [22, -48] }); poly([[304, 184], [326, 184], [321, 195], [309, 195]], '#d8a045'); limb([[304, 184], [326, 184]], '#cfe8ee', 2.4); }
        else if (!still) person('woman', 344, 236, { k: 0.96, face: -1, nod: 0.1 });
        const tip = kid ? ramp(s, 0.5, 1.6) * (1 - ramp(s, 4.2, 5.2)) : 0;
        if (kid) { for (const d of [18, 24]) limb([[d, 226], [d + 6, 226]], '#6b4638', 1); }
        if (!still) person('girl', G > 0.5 ? 92 : kid ? 34 : 24, 238 - tip * 5, { k: 0.7, face: G > 0.5 ? 1 : 1, nod: G > 0.5 ? -0.3 : kid ? -0.15 : 0.05, h1: kid ? [lerp(12, 31, tip), lerp(-40, -84, tip)] : G > 0.5 ? [22, -58] : undefined });
        if (kid && tip > 0.05) { const hx = 34 + lerp(12, 31, tip) * 0.7, hy = 233 - lerp(40, 84, tip) * 0.7; limb([[hx, hy], [hx + 12, hy - 9]], '#d8b777', 2); wick(hx + 12, hy - 9, 6, now, 0, 1 - ramp(s, 3.4, 4)); }
        const on = kid ? ramp(s, 1.8, 2.6) : p.lamp; dish(74, 159, 1); wick(76, 152, 18, now, gust, on * (1 - 0.3 * gust * (0.5 + 0.5 * Math.sin(now * 7))));
        if (on * warm > 0.02) glow(90, 150, 190, 0.32 * on * (1 - D) * (1 - 0.4 * gust), '255,190,110');
        if (p.beam > 0.02) fade(p.beam, () => { poly([[69, 90], [72, 90], [214, 262], [158, 262], [69, 158]], 'rgba(255,236,176,.28)'); limb([[70.5, 88], [70.5, 158]], '#fff3c8', 2.4); for (let n = 0; n < 46; n++) { const u = RN[n], w = RN[n + 60], x = lerp(72, lerp(158, 214, w), u) + Math.sin(now * 0.5 + n) * 4, y = lerp(lerp(92, 156, 1 - w), 260, u) + Math.sin(now * 0.37 + n * 2) * 5; oval(x, y, 0.8 + RN[n + 90] * 0.9, 0.8 + RN[n + 90] * 0.9, `rgba(255,246,214,${0.45 + 0.4 * Math.sin(now * 0.9 + n)})`); } });
        if (D > 0.6) glow(150, 130, 260, 0.45 * (D - 0.5) * 2, '255,236,180');
      });
    },
    /** 染缸：白布放进去，泡着，捞起来是蓝的；旁边那块只沾了一下 */
    vat({ s, now, p }) {
      const v = cam(p, now); wash(['#6f9fb8', '#b9cfc4', '#f4dfb2']); lens(v, 0.4, () => ridge(204, 26, '#8db0a0', 0.012, 1));
      lens(v, 1, () => {
        flat(228, '#b08a62'); for (const x of [-60, 60, 372, 500]) limb([[x, 230], [x, 90]], '#7d5442', 5); limb([[-60, 96], [60, 96]], '#7d5442', 2); limb([[372, 96], [500, 96]], '#7d5442', 2);
        const hang = (x, w, c, c2) => { const q = Math.sin(now * 1.4 + x) * 4; g.beginPath(); g.moveTo(x, 96); g.lineTo(x + w, 96); g.quadraticCurveTo(x + w + q, 140, x + w - 2 + q, 178); g.lineTo(x + 2 + q, 182); g.quadraticCurveTo(x + q, 140, x, 96); g.fillStyle = c; g.fill(); limb([[x + w * 0.5, 98], [x + w * 0.5 + q, 178]], c2, 1.6); };
        hang(-50, 44, '#2f5a9a', '#244a80'); hang(4, 44, '#3b6bb0', '#2f5a9a'); hang(384, 46, '#eef0ea', '#d5dcdc'); hang(440, 46, '#2f5a9a', '#244a80');
        const up = ramp(s, 4.4, 5.8), dn = ramp(s, 0.6, 1.6), y = lerp(lerp(152, 214, dn), 146, up), stir = dn * (1 - up) * Math.sin(now * 2.4) * 9, X = 206 + stir, c = up > 0 ? '#2b55a0' : '#f3f1e6';
        person('woman2', 128, 232, { k: 1.08, face: 1, lean: 0.14 + 0.12 * dn * (1 - up), nod: 0.2, h1: [38, lerp(lerp(-74, -58, dn), -80, up)], h2: [32, lerp(lerp(-70, -54, dn), -76, up)] });
        oval(214, 184, 58, 13, '#6b3f30'); oval(214, 185, 51, 10, '#1f3f7c'); limb([[180 + stir, 185], [204 + stir, 187]], '#4a74b8', 2);
        const hy = 232 + lerp(lerp(-74, -58, dn), -80, up) * 1.08, bot = Math.min(188, y + 40); poly([[168, hy], [176 + 0.4 * stir, hy + 2], [X + 24, bot - 4], [X + 6, bot + 2], [X - 10, bot - 2]], c); if (up > 0.2) for (let n = 0; n < 5; n++) { const u = mod(now * 0.9 + n / 5); oval(X - 6 + n * 6, bot + u * u * 30, 1.8, 2.8, '#2b55a0'); }
        g.beginPath(); g.moveTo(156, 185); g.quadraticCurveTo(144, 214, 172, 240); g.lineTo(256, 240); g.quadraticCurveTo(284, 214, 272, 185); g.quadraticCurveTo(214, 208, 156, 185); g.fillStyle = '#b8694a'; g.fill(); limb([[160, 208], [214, 220], [268, 208]], '#d98f63', 3);
        // 只沾了一下的那一块
        const t = ramp(s, 5.2, 6.4); person('child', 318, 234, { k: 0.8, face: -1, nod: 0.3, h1: [26, -58], h2: [20, -56] }); poly([[288, 188], [304, 188], [306, 226], [286, 226]], '#f3f1e6'); fade(0.4, () => poly([[287, 214], [305, 214], [306, 226], [286, 226]], '#9db8dc')); if (t > 0) glow(296, 208, 30, 0.25 * t, '255,255,240');
      });
    },
    /** 小时候练箭：草捆做的靶，一支一支，越来越准 */
    shoot({ s, now, p }) {
      const v = cam(p, now); wash(['#5a86b4', '#a9c6c4', '#f6e2b0']); lens(v, 0.35, () => ridge(200, 30, '#86ac9c', 0.012, 3)); lens(v, 0.6, () => { for (const x of [-120, 40, 330, 470]) tree(x, 222, 1.1, '#5d9a68', '#4b8457'); });
      lens(v, 1, () => {
        flat(228, '#8aa45e'); const per = 1.7, k = Math.floor(s / per), f = s / per - k, pull = ramp(f, 0.05, 0.5) * (f < 0.62 ? 1 : 0), Y = 174;
        for (const x of [318, 350]) limb([[x, 232], [334, 130]], '#7d5442', 5); box(304, 136, 60, 72, '#d9b45a', 14); for (let n = 0; n < 9; n++) limb([[310 + n * 6, 142], [309 + n * 6, 202]], '#c49a42', 1.6); for (const y of [152, 192]) limb([[304, y], [364, y]], '#8a5a34', 4); box(324, 162, 20, 20, '#c2413c', 4);
        const HIT = [[238, 230, 0.5], [316, 146, 0.1], [312, 200, -0.06], [322, 168, 0.02], [322, 176, 0]];
        const arrow = (x, y, r, a = 1) => fade(a, () => put(x, y, 1, () => { limb([[0, 0], [-44, 0]], '#8a5a34', 2.4); poly([[-44, 0], [-52, -5], [-40, -1]], '#f3f1e6'); poly([[-44, 0], [-52, 5], [-40, 1]], '#f3f1e6'); }, r));
        HIT.forEach(([x, y, r], i) => { if (i < k) arrow(x, y, r); else if (i === k && f > 0.62) { const u = ramp(f, 0.62, 0.86); arrow(lerp(150, x, u), lerp(Y - 6, y, u) - Math.sin(Math.PI * u) * 8, r * u); } });
        person('young', 90, 234, { k: 0.86, face: 1, lean: -0.03, h1: [38, -68], h2: [lerp(30, -3, pull), -66] });
        const hx = 90 + 38 * 0.86, hy = 234 - 68 * 0.86; put(hx, hy, 1, () => { g.beginPath(); g.moveTo(-9, -44); g.bezierCurveTo(7, -36, 10, -16, 0, 0); g.bezierCurveTo(10, 16, 7, 36, -9, 44); g.strokeStyle = '#4a2320'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#ffd277'; g.lineWidth = 3.2; g.stroke(); }); const sx = lerp(hx - 9, 88, pull); limb([[hx - 9, hy - 44], [sx, hy + 1], [hx - 9, hy + 44]], '#fbf5e6', 1.2); if (f < 0.62 && k < 5) arrow(sx + 46, hy + 1, 0);
        person('drona', 24, 236, { k: 1.02, face: 1, nod: 0.08, h2: [14, -42] });
      });
    },
    /** 山洞里的修行人：外面的声色都停在门外；气息往上走；一声唵；光从洞顶出去 */
    cave({ s, now, p, B }) {
      const go = B.at.startsWith('这样舍弃'), r = go ? ramp(s, 0.6, 7) : 0, v = cam({ cx: 200, cy: go ? lerp(172, -150, ramp(s, 1, 7)) : p.cy, z: go ? lerp(1.25, 0.95, ramp(s, 1, 6)) : p.z }, now);
      wash(['#0b0c2c', '#1c2258', '#3f3f7e'], -460, 60); lens(v, 0.5, () => { for (let n = 0; n < 90; n++) oval(-300 + RN[n] * 1000, -330 + RN[n + 90] * 330, 0.7 + RN[n + 180], 0.7 + RN[n + 180], `rgba(240,234,255,${0.5 + 0.35 * Math.sin(now * 1.3 + n)})`); });
      lens(v, 1, () => {
        // 山，中间是洞，洞顶有一个口子
        poly([[-1600, 700], [-700, 60], [-420, 20], [-250, -40], [-90, -70], [40, -128], [176, -150], [186, -60], [168, 20], [90, 60], [38, 130], [24, 232], [376, 232], [362, 130], [310, 60], [232, 20], [216, -60], [226, -146], [330, -110], [470, -50], [640, 10], [900, 70], [1900, 700]], '#2b2750');
        poly([[176, -150], [186, -60], [168, 20], [90, 60], [38, 130], [24, 234], [376, 234], [362, 130], [310, 60], [232, 20], [216, -60], [226, -146]], '#171538'); poly([[180, -150], [222, -146], [258, 234], [142, 234]], 'rgba(150,170,240,.13)');
        limb([[-420, 20], [-250, -40], [-90, -70], [40, -128], [176, -150]], '#4a4680', 3); limb([[226, -146], [330, -110], [470, -50], [640, 10]], '#4a4680', 3);
        flat(232, '#231f45'); for (const [x, h] of [[62, 34], [84, 20], [330, 38], [350, 22]]) poly([[x - 9, 233], [x, 233 - h], [x + 9, 233]], '#2b2750');
        oval(200, 262, 150, 15, '#2f4784'); oval(200, 261, 146, 12.6, '#3b589a'); const om = p.om * (go ? 1 - ramp(s, 1, 3) : 1); if (om > 0.02) for (let n = 0; n < 3; n++) { const u = mod(now * 0.22 + n / 3); g.beginPath(); g.ellipse(200, 261, 20 + u * 122, 1.6 + u * 10.6, 0, 0, TAU); g.strokeStyle = `rgba(226,236,255,${0.8 * om * Math.sin(Math.PI * u)})`; g.lineWidth = 1.6; g.stroke(); }
        box(150, 226, 100, 12, '#3a3566', 5); limb([[152, 226], [248, 226]], '#6a649e', 2);
        // 外面的东西：越来越慢，停在他身外，最后散掉
        const k = 1.18, hx = 200 - 4 * k, hy = 226 - 61 * k; if (p.shut < 1 || B.at === '先关门') for (let n = 0; n < 34; n++) { const d = n % 2 ? 1 : -1, sh = ramp(s, 2.6, 4.6), u = mod(now * 0.32 + RN[n]), near = lerp(8, 78, sh), x = hx + d * lerp(210, near, u), y = hy + (RN[n + 40] - 0.5) * lerp(130, 40, u); oval(x, y, 2.6, 2.6, ['rgba(244,170,90,', 'rgba(232,115,130,', 'rgba(130,206,170,', 'rgba(180,160,240,'][n % 4] + Math.min(1, u * 4) * Math.min(1, (1 - u) * 5) * (B.at === '先关门' ? 1 - 0.75 * ramp(s, 4.8, 6.6) : 1 - p.shut) + ')'); }
        person('monk', 200, 226, { k, sit: 1, seat: 11, legs: 'cross', breath: Math.sin(now * 0.8) * (0.9 - 0.5 * p.shut), h1: [18, -17], h2: [12, -14], a: go ? 1 - 0.65 * ramp(s, 3, 6) : 1 });
        // 气息：胸口 → 两眉之间 → 头顶
        const rise = B.at.startsWith('山洞里') ? ramp(s, 1.6, 6.6) : p.up, pts = [[199, 226 - 34 * k], [204, 226 - 50 * k], [205, 226 - 64 * k], [199, 226 - 84 * k]], q = rise * 3, i = Math.min(2, Math.floor(q)); let bx = lerp(pts[i][0], pts[i + 1][0], q - i), by = lerp(pts[i][1], pts[i + 1][1], q - i); if (go) { by = lerp(by, -190, r); bx += Math.sin(r * 5) * 5; }
        if (p.shut > 0.5) { if (go) limb([[199, Math.min(by + 90, 127)], [bx, by]], 'rgba(255,232,180,.35)', 4); glow(bx, by, 46 + 30 * om, 0.85, '255,226,160'); oval(bx, by, 4, 5.4, '#fff3cf'); }
      });
    },
    /** 一层叠一层的世界：上去，再下来 */
    worlds({ s, now, p, B }) {
      const back = B.at.startsWith('住得'), u = back ? 1 - 0.86 * ramp(s, 1.4, 8.4) : ramp(s, 0.6, 7.8), LV = [[200, 226], [285, 96], [125, -34], [262, -164], [196, -300]];
      const on = (t) => { const q = cl(t) * 4, i = Math.min(3, Math.floor(q)), f = q - i; return [lerp(LV[i][0], LV[i + 1][0], f), lerp(LV[i][1], LV[i + 1][1], f), LV[i + 1][0] - LV[i][0]]; }, [x, y, dx] = on(u), v = cam({ cx: lerp(200, x, 0.5), cy: y - 34, z: 1.12 }, now);
      { const h = cl((226 - y) / 526); wash([mix([40, 44, 100], [122, 78, 140], h), mix([96, 90, 150], [240, 168, 130], h), mix([200, 150, 150], [255, 226, 160], h)]); }
      lens(v, 0.2, () => stars(0.6, now));
      lens(v, 1, () => {
        flat(228, '#4c6a58'); poly([[-1500, 900], [-300, 232], [60, 222], [340, 222], [800, 234], [1900, 900]], '#5a7c62'); hut(80, 230, 1, 1); tree(330, 230, 0.9);
        for (let i = 0; i < 4; i++) { const [a, b] = [LV[i], LV[i + 1]]; for (let n = 1; n < 17; n++) { const f = n / 17; limb([[lerp(a[0], b[0], f) - 13, lerp(a[1], b[1], f) + 3], [lerp(a[0], b[0], f) + 13, lerp(a[1], b[1], f) + 3]], '#ffe9b4', 3); } }
        LV.slice(1).forEach(([cx, cy], i) => { const c = ['#c9c4e6', '#e6c9dc', '#f6d6c0', '#fff0cc'][i], w = i === 3 ? 2.1 : 1.45; cloud(cx, cy + 12, w, c); cloud(cx + (i % 2 ? -170 : 190), cy + 46, 0.9, c);
          if (i < 3) { const d = i % 2 ? 1 : -1, X = cx + d * 58; tree(X + d * 12, cy + 4, 0.62, ['#6fae8c', '#7fb8a4', '#e0a86a'][i], ['#578f73', '#669c8a', '#c98d50'][i]); box(X - d * 22 - 12, cy - 30, 24, 34, ['#8f86c4', '#c486ac', '#d98f63'][i]); poly([[X - d * 22 - 17, cy - 29], [X - d * 22, cy - 50], [X - d * 22 + 17, cy - 29]], '#f4cf7d'); person(['woman', 'king2', 'woman2'][i], cx - d * 46, cy + 6, { k: 0.5, face: d, breath: Math.sin(now + i) }); }
          else { glow(cx, cy - 60, 200, 0.6, '255,236,180'); for (const [u0, h] of [[-92, 74], [-56, 96], [56, 96], [92, 74]]) { box(cx + u0 - 6, cy - h, 12, h + 6, '#fff6dc'); poly([[cx + u0 - 14, cy - h], [cx + u0, cy - h - 24], [cx + u0 + 14, cy - h]], '#e8a34c'); } poly([[cx - 66, cy - 98], [cx, cy - 150], [cx + 66, cy - 98]], '#e8a34c'); limb([[cx - 66, cy - 98], [cx + 66, cy - 98]], '#c9783a', 5); limb([[cx, cy - 150], [cx, cy - 170]], '#e8a34c', 3); oval(cx, cy - 172, 4, 4, '#fff6dc'); } });
        const mv = back ? s > 1.5 && s < 8.3 : s > 0.7 && s < 7.7; person('king', x, y + 4, { k: 0.72, face: (back ? -dx : dx) >= 0 ? 1 : -1, step: mv ? now * 7 : null, nod: back ? 0.3 : -0.12, lean: back ? 0.05 : 0.1 });
      });
    },
    /** 他的一个白天有多长：太阳几乎不动，底下的王国起了又倒 */
    ages({ s, now, p }) {
      const v = cam(p, now); wash(['#4f8ab8', '#a5cbd0', '#fbe2a8']); lens(v, 0.12, () => { const x = 120 + s * 3.4; glow(x, 66, 130, 0.8, '255,240,190'); oval(x, 66, 27, 27, '#fff3c4'); });
      lens(v, 0.4, () => { for (let n = 0; n < 7; n++) cloud(mod(n * 190 + now * 60, 1300) - 420, 60 + (n % 3) * 26, 0.6, 'rgba(255,255,255,.55)'); ridge(204, 32, '#7fa8a0', 0.012, 2); });
      lens(v, 1, () => {
        const life = (o) => { const t = mod(s * 0.42 + o, 1); return [ramp(t, 0, 0.35), ramp(t, 0.55, 0.85), Math.floor(s * 0.42 + o)]; };
        flat(230, '#7f9a60');
        [[80, 0.1, 1], [206, 0.45, 1.25], [336, 0.8, 1], [-70, 0.6, 0.9], [470, 0.3, 0.9], [-220, 0.2, 1], [610, 0.7, 1]].forEach(([x, o, k], i) => { const [up, dn, gen] = life(o), h = up * (1 - dn), c = [['#c9785a', '#a85c44'], ['#b98ab0', '#946a8e'], ['#d8ae62', '#b58b44']][(gen + i) % 3];
          const T = dn * (1 - ramp(mod(s * 0.42 + o, 1), 0.92, 1)); if (T > 0.05) tree(x + 30 * k, 232, 0.7 * T * k); if (h > 0.02) put(x, 232, k, () => { g.save(); g.beginPath(); g.rect(-70, -170, 140, 170); g.clip(); g.translate(0, (1 - h) * 128); box(-46, -52, 92, 52, c[0]); box(-52, -58, 104, 8, c[1]); for (const u of [-38, 38]) { box(u - 10, -84, 20, 84, c[1]); poly([[u - 14, -83], [u, -104], [u + 14, -83]], '#f4cf7d'); } box(-15, -92, 30, 40, c[0]); poly([[-21, -91], [0, -124], [21, -91]], '#f4cf7d'); box(-9, -26, 18, 26, '#4a3038', 8); g.restore(); if (dn > 0.02 && dn < 0.98) for (let n = 0; n < 7; n++) oval(-52 + n * 17, -4 - RN[n] * 9, 15 * Math.sin(Math.PI * dn), 8 * Math.sin(Math.PI * dn), 'rgba(236,216,180,.6)'); }); });
        flat(233, '#8aa66a'); for (let n = 0; n < 40; n++) limb([[-360 + RN[n] * 1120, 244 + RN[n + 40] * 50], [-358 + RN[n] * 1120, 239 + RN[n + 40] * 50]], '#74905a', 2);
      });
    },
    /** 梵天的天亮与天黑：一样一样生出来，一样一样化回去 */
    day({ s, now, p, B }) {
      const loop = B.at.startsWith('同样这一群'), d = loop ? 0.5 - 0.5 * Math.cos((Math.min(s, 7.2) / 7.2) * TAU * 1.5) : B.at === '他的天亮了' ? ramp(s, 0, 6) : B.at === '他的天黑了' ? 1 - ramp(s, 0.2, 6.4) : p.day, v = cam(p, now), b = p.beyond;
      const sun = ramp(d, 0, 0.8); const nb = (a, c) => a.map((q, i) => lerp(q, c[i], b)); wash([mix(nb([9, 9, 26], [34, 34, 92]), [84, 140, 186], sun), mix(nb([15, 14, 40], [146, 116, 168]), [178, 206, 204], sun), mix(nb([26, 22, 56], [255, 224, 168]), [252, 222, 164], sun)], -120, 250);
      if (b < 0.98 && d < 0.4) for (let n = 0; n < 60; n++) oval(-260 + RN[n + 100] * 920 + Math.sin(now * 0.3 + n) * 8, 60 + RN[n + 200] * 210 + Math.cos(now * 0.24 + n) * 7, 1.5, 1.5, `rgba(176,170,220,${(0.25 + 0.2 * Math.sin(now * 0.9 + n)) * (1 - d * 2.5) * (1 - b)})`);
      if (b > 0.01) { const q = g.createLinearGradient(0, -60, 0, 300); q.addColorStop(0, 'rgba(255,246,220,0)'); q.addColorStop(0.62, `rgba(255,240,204,${0.3 * b})`); q.addColorStop(1, `rgba(255,232,188,${0.16 * b})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); }
      // 第 i 样东西：出来多少；半路上是一团细点
      const part = (i, x, y, w, h, c, f) => { const a = ramp(d, 0.1 + i * 0.105, 0.34 + i * 0.105); fade(a * a, f); const m = Math.sin(Math.PI * a); if (m > 0.03) for (let n = 0; n < 26; n++) oval(x + (RN[n + i * 26] - 0.5) * w * (1.6 - 0.6 * a), y - RN[n + i * 26 + 30] * h - (1 - a) * 26 * RN[n + 7], 1.7, 1.7, `rgba(${c},${m * 0.9})`); };
      lens(v, 0.15, () => { if (sun > 0.02) { glow(300, lerp(230, 70, sun), 150, 0.75 * sun, '255,236,180'); oval(300, lerp(230, 70, sun), 24, 24, `rgba(255,243,196,${sun})`); } });
      lens(v, 0.5, () => part(0, 200, 206, 620, 90, '214,206,240', () => { poly([[-1500, 260], [-300, 210], [-120, 150], [-10, 190], [90, 96], [170, 164], [260, 80], [380, 176], [500, 140], [700, 210], [1900, 260]], '#6f8fa6'); poly([[62, 122], [90, 96], [116, 118], [100, 128], [88, 116]], '#f3f1ea'); poly([[232, 107], [260, 80], [290, 104], [270, 116], [256, 102]], '#f3f1ea'); }));
      lens(v, 1, () => {
        part(1, 200, 250, 600, 40, '170,214,160', () => { flat(222, '#7c9f66'); poly([[-1600, 236], [-200, 228], [200, 220], [600, 228], [2000, 236], [2000, 900], [-1600, 900]], '#86aa6c'); });
        part(2, 150, 262, 260, 46, '150,206,236', () => { g.beginPath(); g.moveTo(196, 221); g.bezierCurveTo(140, 236, 236, 244, 160, 262); g.bezierCurveTo(90, 280, 60, 320, 20, 900); g.lineTo(330, 900); g.bezierCurveTo(230, 330, 190, 290, 222, 262); g.bezierCurveTo(268, 244, 176, 236, 206, 221); g.closePath(); g.fillStyle = '#5f9cc0'; g.fill(); for (let n = 0; n < 5; n++) limb([[158 + (n % 2) * 14, 254 + n * 10], [180 + (n % 2) * 14, 254 + n * 10]], '#a5d0e0', 2); });
        part(3, 60, 232, 150, 120, '140,206,140', () => { tree(24, 240, 1.35, '#4f8f5c', '#3f774c'); tree(-70, 236, 1.1, '#5d9a68', '#4b8457'); tree(470, 236, 1.2, '#5d9a68', '#4b8457'); });
        part(4, 108, 248, 60, 60, '232,184,130', () => { deer(108, 250, 0.95, 1); deer(66, 256, 0.8, 1); });
        part(5, 316, 240, 140, 90, '255,206,140', () => { hut(364, 238, 1.15, 0.4); blaze(290, 250, 18, 18, now); box(279, 226, 22, 12, '#5a4a46', 5); limb([[276, 226], [304, 226]], '#8a7a70', 2); person('woman', 326, 252, { k: 0.86, face: -1, lean: 0.2, nod: 0.12, h1: [34, -36] }); person('child', 256, 254, { k: 0.58, face: 1 }); });
        if (b > 0.02 && d > 0.3) for (const [x, y, r] of [[90, 130, 90], [260, 120, 90], [24, 150, 70], [108, 222, 46], [326, 200, 60], [180, 260, 70]]) glow(x, y, r, 0.5 * b * d, '255,244,206');
      });
      if (b > 0.02 && d < 0.6) { for (let n = 0; n < 30; n++) { const u = mod(now * 0.03 + RN[n]); oval(-200 + RN[n + 50] * 800, 260 - u * 240, 1.3, 1.3, `rgba(255,246,220,${0.6 * b * (1 - d) * Math.sin(Math.PI * u)})`); } }
    },
    /** 两条路：往右越走越亮；往左走进月亮的光，再回来 */
    paths({ s, now, p, B }) {
      // 镜头跟着走亮路的人
      const walk = B.at.startsWith('认识梵') ? ramp(s, 0.2, 7.4) : 0, v = cam(walk > 0 ? { cx: Math.min(p.cx, 270 + 330 * walk), cy: Math.max(p.cy, 160 - 44 * walk), z: p.z } : p, now); wash(['#141233', '#2a2454', '#5c4470']);
      lens(v, 1, () => {
        { const q = g.createLinearGradient(-240, 0, 720, 0); q.addColorStop(0, 'rgba(16,14,42,1)'); q.addColorStop(0.38, 'rgba(44,36,84,1)'); q.addColorStop(0.58, 'rgba(160,104,120,1)'); q.addColorStop(0.78, 'rgba(250,196,130,1)'); q.addColorStop(1, 'rgba(255,240,200,1)'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 1800); }
        for (let n = 0; n < 60; n++) oval(-420 + RN[n] * 560, -130 + RN[n + 70] * 270, 1.1, 1.1, `rgba(236,230,255,${0.4 + 0.3 * Math.sin(now * 1.2 + n)})`);
        glow(690, 60, 260, 0.95, '255,250,224');
        { const q = g.createLinearGradient(-240, 0, 720, 0); q.addColorStop(0, '#1d1a3e'); q.addColorStop(0.45, '#3f3358'); q.addColorStop(1, '#d9ab78'); g.beginPath(); g.moveTo(-1600, 210); g.lineTo(-330, 150); g.lineTo(-120, 196); g.lineTo(200, 232); g.lineTo(420, 196); g.lineTo(690, 118); g.lineTo(2000, 60); g.lineTo(2000, 900); g.lineTo(-1600, 900); g.closePath(); g.fillStyle = q; g.fill(); }
        const RB = [[200, 262], [300, 236], [400, 214], [520, 176], [610, 146], [690, 118]], RDk = [[200, 262], [90, 246], [-20, 224], [-130, 200], [-220, 176], [-300, 158]];
        const on = (r, t) => { const q = cl(t) * (r.length - 1), i = Math.min(r.length - 2, Math.floor(q)); return [lerp(r[i][0], r[i + 1][0], q - i), lerp(r[i][1], r[i + 1][1], q - i)]; };
        limb(RB, '#ffe9b4', 17); limb(RDk, '#6e6596', 17); poly([[191, 254], [209, 254], [262, 480], [96, 480]], '#a8917f');
        // 亮的一边：火、渐盈的月、越来越高的太阳
        blaze(292, 220, 26, 34, now); [0.12, 0.35, 0.6, 0.85, 1].forEach((ph, i) => moon(310 + i * 52, 78 - i * 7, 14, ph, 1)); oval(690, 58, 30, 30, '#fffdf0');
        // 暗的一边：烟、渐亏的月、大月亮
        for (let n = 0; n < 11; n++) { const u = mod(now * 0.1 + n / 11); oval(96 + Math.sin(u * 6 + n) * (4 + u * 16), 232 - u * 150, 4 + u * 17, 4 + u * 14, `rgba(150,140,176,${0.42 * (1 - u)})`); } for (const u of [-10, 0, 10]) limb([[96 + u, 236], [96 - u * 0.6, 228]], '#4a3540', 5);
        [0.95, 0.75, 0.5, 0.28, 0.1].forEach((ph, i) => moon(56 - i * 46, 62 + i * 3, 14, ph, -1)); glow(-318, 92, 150, 0.7, '206,216,255'); oval(-318, 92, 46, 46, '#eee8d6'); for (const [x, y, r] of [[-334, 82, 8], [-306, 104, 11], [-300, 76, 5]]) oval(x, y, r, r, '#d8d0c0');
        const mvB = B.at.startsWith('认识梵'), ret = B.at.startsWith('走这一条'), go = B.at.startsWith('另一条');
        const tb = mvB ? ramp(s, 0.2, 7.4) * 0.97 : p.b * 0.97, [bx, by] = on(RB, 0.05 + tb * 0.95); person('monk', bx + (tb < 0.02 ? 14 : 0), by + 4, { k: lerp(0.86, 0.6, tb), face: 1, step: mvB ? now * 6 : null }); glow(bx + 4, by - 34, 90, 0.95 * ramp(tb, 0.55, 0.95), '255,252,232'); 
        const td = ret ? (s < 4.2 ? lerp(0.35, 0.93, ramp(s, 0, 3.6)) : lerp(0.93, 0.42, ramp(s, 4.8, 9))) : go ? 0.35 * ramp(s, 0.6, 6.4) : p.d >= 0.99 ? 0.42 : p.d, [dx, dy] = on(RDk, 0.05 + td * 0.95); person('man', dx - (td < 0.02 ? 14 : 0), dy + 4, { k: 0.8, face: ret && s > 4.5 ? 1 : -1, step: (go && s < 6.4) || (ret && (s < 3.6 || s > 4.8)) ? now * 6 : null });
        if (ret) glow(dx, dy - 40, 60, 0.4 * ramp(s, 1.6, 3.4), '206,216,255');
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
