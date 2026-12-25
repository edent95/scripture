// 《但以理书》第 7 章，「讲成故事」的写法：一辈子替王解梦的但以理，自己做了一个梦。他看见四只兽从海里上来，问了旁边的一位，听完还是怕，把它放在心里。
// 兽照字面画，不指是哪一国，也不吓人；年岁极老的、像人子的、旁边回答的那一位都只画成光。人物长相在 bible-stage.js，屋子在 babylon-stage.js。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, babylonStage } from './babylon-stage.js';

const START = {
  room: { cx: 200, cy: 145, z: 1, up: 0, lamp: 1, day: 1.6, blow: 0 },
  wake: { cx: 150, cy: 160, z: 1.3, up: 1, lamp: 0, day: 1.6, hand: 0 },
  desk: { cx: 160, cy: 160, z: 1.4, day: 1.6, roll: 0 },
  court0: { cx: 200, cy: 130, z: 0.8 },
  sea: { cx: 160, cy: 140, z: 0.9, storm: 0.3, all: 0, a: 0, pluck: 0, b: 0, c: 0, turn: 0, d: 0, horn: 0, burn: 0 },
  sea4: { cx: 560, cy: 110, z: 0.95, storm: 0.3, all: 0, a: 0, pluck: 0, b: 0, c: 0, turn: 0, d: 1, horn: 1.4, burn: 0 },
  upright: { cx: 200, cy: 130, z: 1.1, r: 0 },
  shore: { cx: 200, cy: 150, z: 1 },
  court: { cx: 200, cy: 120, z: 0.8, seats: 0, sit: 0, river: 0, host: 0, books: 0, come: 0, give: 0 },
  ask: { cx: 200, cy: 150, z: 1.1, x: 60, lit: 0.8 },
  kings: { cx: 200, cy: 140, z: 0.9, r: 0 },
  saints: { cx: 200, cy: 140, z: 0.9, sun: 0 },
  lamps: { cx: 200, cy: 150, z: 1, on: 1, sh: 0, light: 0 },
  ten: { cx: 200, cy: 150, z: 1, small: 0, down: 0, empty: 0 },
};
export const BEATS = chain(START, [
  ['伯沙撒刚作王的那一年', 'room', 7, { cx: 200, cy: 162, z: 1.6, blow: 1, lamp: 0 }],
  ['宫里还有人记得', 'court0', 7, { cx: 180, cy: 150, z: 1.25 }],
  ['做梦的是他自己', 'wake', 7, { cx: 120, cy: 176, z: 1.9, up: 0 }],
  ['四周全是黑的', 'sea', 8, { cx: 120, cy: 140, z: 0.95, storm: 0.45 }],
  ['黑水底下，有东西在往上走', 'sea', 7, { cx: 300, cy: 150, z: 0.85, storm: 0.6, all: 0.4 }],
  ['四只大兽从海里上来', 'sea', 8, { cx: 344, cy: 136, z: 0.56, storm: 0.45, all: 1 }],
  ['第一只像狮子', 'sea', 7, { cx: 150, cy: 124, z: 1.05, storm: 0.25, all: 0, a: 1 }],
  ['直到它的翅膀被拔掉', 'sea', 7, { cx: 140, cy: 110, z: 1.35, pluck: 1 }],
  ['像人一样用两只脚站着', 'upright', 7, { cx: 200, cy: 128, z: 1.15, r: 1 }],
  ['第二只像熊', 'sea', 7, { cx: 268, cy: 128, z: 1.15, a: 0, b: 1, pluck: 1, storm: 0.2 }],
  ['起来，吃很多肉', 'sea', 6, { cx: 322, cy: 122, z: 1.8, b: 1, a: 0 }],
  ['第三只像豹子', 'sea', 8, { cx: 400, cy: 122, z: 1.05, b: 0, c: 1, turn: 1 }],
  ['又得了统治的权柄', 'sea', 6, { cx: 430, cy: 108, z: 1.5, c: 1, turn: 1 }],
  ['海静了一会儿', 'sea', 7, { cx: 330, cy: 146, z: 0.8, a: 0, b: 0, c: 0, storm: 0 }],
  ['他说不出了', 'sea', 8, { cx: 520, cy: 112, z: 0.8, d: 1, storm: 0.5 }],
  ['它有很大的铁牙', 'sea', 7, { cx: 610, cy: 104, z: 1.5, d: 1 }],
  ['数到了十', 'sea', 7, { cx: 574, cy: 62, z: 1.55, d: 1 }],
  ['中间又冒出一只小的', 'sea', 7, { cx: 590, cy: 54, z: 2.1, d: 1, horn: 1 }],
  ['还有一张嘴，说大话', 'sea', 7, { cx: 596, cy: 46, z: 3, d: 1, horn: 1.4 }],
  ['声音却盖过了海', 'sea', 6, { cx: 380, cy: 126, z: 0.7, d: 1, horn: 1.4, storm: 0.7 }],
  ['海的上面，也有了动静', 'court', 8, { cx: 200, cy: 118, z: 0.82, seats: 1 }],
  ['一位年岁极老的', 'court', 7, { cx: 200, cy: 78, z: 1.35, sit: 1 }],
  ['宝座的轮子是烧着的火', 'court', 7, { cx: 200, cy: 104, z: 1.9, sit: 1 }],
  ['有一条火的河流出来', 'court', 8, { cx: 200, cy: 146, z: 0.8, river: 1, host: 1 }],
  ['法庭坐定了', 'court', 7, { cx: 200, cy: 96, z: 1.1, books: 1 }],
  ['小角还在说大话', 'sea4', 6, { cx: 580, cy: 60, z: 1.9 }],
  ['直到那只兽被杀', 'sea4', 8, { cx: 520, cy: 126, z: 0.85, d: 0, horn: 0, burn: 1 }],
  ['它们都伏了下来', 'shore', 7, { cx: 212, cy: 158, z: 0.88 }],
  ['有一位从天上来', 'court', 7, { cx: 40, cy: 70, z: 1.1, seats: 1, sit: 1, river: 1, host: 1, books: 0, come: 0.35 }],
  ['有一位像人子的', 'court', 8, { cx: 84, cy: 84, z: 1.3, come: 0.6 }],
  ['他被带到宝座跟前', 'court', 8, { cx: 180, cy: 100, z: 1.2, come: 1, give: 1 }],
  ['各民族、各国、说各种语言的人', 'saints', 8, { cx: 200, cy: 140, z: 0.85, sun: 1 }],
  ['但以理站在自己的梦里', 'ask', 7, { cx: 90, cy: 156, z: 1.5, lit: 0 }],
  ['旁边站着一位', 'ask', 8, { cx: 170, cy: 142, z: 1.1, x: 130, lit: 1 }],
  ['就是有四个王要从地上兴起', 'kings', 8, { cx: 200, cy: 146, z: 1, r: 1 }],
  ['并且持有这王权，直到永远', 'saints', 7, { cx: 200, cy: 172, z: 1.5, sun: 1 }],
  ['但以理没有走开', 'ask', 6, { cx: 160, cy: 156, z: 1.7, x: 130, lit: 1 }],
  ['他放不下第四只', 'sea4', 7, { cx: 610, cy: 92, z: 1.3 }],
  ['这只角与圣者们打仗', 'lamps', 7, { cx: 200, cy: 130, z: 0.9, sh: 1, on: 0.75 }],
  ['像风吹过一排灯', 'lamps', 7, { cx: 230, cy: 184, z: 1.5, sh: 1, on: 0 }],
  ['一直黑到', 'lamps', 8, { cx: 200, cy: 138, z: 0.95, sh: 0, on: 1, light: 1 }],
  ['那一位这才回答他', 'ask', 7, { cx: 206, cy: 146, z: 1.3, x: 130, lit: 1 }],
  ['十只角，是十个王', 'ten', 7, { cx: 200, cy: 150, z: 0.95, small: 1, down: 1 }],
  ['他要说话反对至高者', 'ten', 7, { cx: 206, cy: 140, z: 1.6, small: 1.6, down: 1 }],
  ['直到一段时期、几段时期', 'lamps', 7, { cx: 200, cy: 160, z: 1.2, sh: 1, on: 0.2 }],
  ['但以理等着他说出名字', 'ask', 7, { cx: 134, cy: 146, z: 2.1, x: 130, lit: 1 }],
  ['但法庭要坐定', 'ten', 7, { cx: 200, cy: 146, z: 1.05, small: 0, down: 1, empty: 1 }],
  ['他的王国是永远的王国', 'saints', 8, { cx: 200, cy: 118, z: 0.75, sun: 1.3 }],
  ['但以理醒了', 'wake', 6, { cx: 170, cy: 150, z: 1.15, up: 1 }],
  ['他摸了摸自己的脸', 'wake', 7, { cx: 116, cy: 166, z: 2.2, up: 1, hand: 1 }],
  ['铺开书卷', 'desk', 8, { cx: 150, cy: 170, z: 1.7 }],
  ['他的心没有定下来', 'desk', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['天亮了，他把书卷卷好', 'desk', 8, { cx: 190, cy: 150, z: 1.25, day: 0, roll: 1 }],
  ['两年以后，它又来了', 'sea', 8, { cx: 120, cy: 128, z: 0.8, storm: 0.15 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, BABYLON_FOLK), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, above } = S;
  const old = (x, y, o) => person('danielold', x, y, o);
  const NIGHT = ['#2b466b', '#243b5e', '#1d3150', '#172742', '#111d34'];
  const wave = (k, now, storm) => S.sea(k, now, { storm: storm * 0.6, base: 190, c: NIGHT[k] });
  /** 一扇翅膀，从 (x, y) 往后上方张开，n 根羽毛；left 还剩几成 */
  const wing = (x, y, s, c, d, now, left = 1, tilt = 0) => { for (let n = 0; n < 8; n++) { if (n / 8 >= left) continue; const t = -2.75 + n * 0.17 + tilt + Math.sin(now * 1.1) * 0.05, l = s * (0.62 + n * 0.055), ex = x + Math.cos(t) * l, ey = y + Math.sin(t) * l, px = -Math.sin(t) * s * 0.07, py = Math.cos(t) * s * 0.07; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(t) * l * 0.6 + px * 1.7, y + Math.sin(t) * l * 0.6 + py * 1.7, ex, ey); g.quadraticCurveTo(x + Math.cos(t) * l * 0.5 - px, y + Math.sin(t) * l * 0.5 - py, x, y); g.fillStyle = n % 2 ? c : d; g.fill(); } if (left > 0.5) oval(x - s * 0.12, y - s * 0.12, s * 0.2, s * 0.13, d, 0.7); };
  const paws = (us, y0, c, w, now, foot = c) => us.forEach((u, i) => { const q = Math.sin(now * 0.9 + i * 2) * 1.5; limb([[u, y0], [u + q, y0 * 0.5], [u + 1, -5]], c, w); limb([[u, -4], [u + w * 0.6, -4]], foot, w * 0.8); });
  const bear = (x, y, k, now) => put(x, y, k, () => { const c = '#7f5236', d = '#643e28', w = Math.sin(now * 1.2) * 1.4; paws([-42, 28], -46, d, 20, now); oval(-8, -66, 58, 30, d); oval(20, -84 + w * 0.5, 38, 36, c); oval(-22, -62, 44, 28, c); paws([-30, 42], -46, c, 21, now + 1); put(68, -92 + w, 1, () => { oval(-4, 0, 25, 23, c); oval(-14, -20, 8, 8, d); oval(6, -21, 8, 8, c); oval(6, -21, 4, 4, d); poly([[8, -8], [36, 0], [36, 10], [6, 16]], '#a5764f'); oval(35, 1, 5, 4, '#2a1c1a'); limb([[8, -6], [13, -6]], '#2a1c1a', 3); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(14 + n * 8, 24); g.quadraticCurveTo(8 + n * 8, 9, 18 + n * 8, -7); g.strokeStyle = '#f1e6cc'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[8, 10], [34, 8]], '#4a2a20', 2.4); }); });
  /** 豹子的一只翅膀：一整片，边上三根羽毛，朝 a 的方向张开 */
  const plume = (x, y, s, a, c, d, now) => put(x, y, s / 100, () => { g.beginPath(); g.moveTo(0, 13); g.quadraticCurveTo(38, 30, 60, 17); g.lineTo(56, 11); g.quadraticCurveTo(74, 16, 84, 8); g.lineTo(78, 3); g.quadraticCurveTo(94, 4, 102, -8); g.quadraticCurveTo(56, -26, 0, -12); g.closePath(); g.fillStyle = c; g.fill(); for (const [u, v, w, h] of [[14, 6, 56, 14], [22, 0, 78, 5], [30, -6, 92, -5]]) limb([[u, v], [w, h]], d, 2.6); }, a + Math.sin(now * 1.1) * 0.05);
  const leopard = (x, y, k, now, turn) => put(x, y, k, () => { const c = '#dda84a', d = '#b98434', s = '#6b4424'; g.beginPath(); g.moveTo(-54, -56); g.quadraticCurveTo(-92, -50, -86, -96 + Math.sin(now) * 5); g.strokeStyle = d; g.lineWidth = 7; g.lineCap = 'round'; g.stroke(); plume(-26, -70, 92, -1.98, '#8fa6c4', '#6f86a8', now); plume(24, -72, 88, -1.08, '#8fa6c4', '#6f86a8', now + 1); paws([-44, 30], -40, d, 13, now); oval(-6, -60, 54, 22, c); paws([-34, 40], -40, c, 13, now + 1);
    for (let n = 0; n < 18; n++) oval(-48 + (n % 6) * 15 + (n % 2) * 4, -72 + Math.floor(n / 6) * 11, 3.4, 2.6, s); plume(-32, -66, 96, -2.5, '#c4d4e6', '#8fa6c4', now + 0.5); plume(14, -68, 92, -1.53, '#c4d4e6', '#8fa6c4', now + 1.4);
    [[34, -110, -0.45], [52, -98, -0.12], [64, -80, 0.14], [66, -58, 0.42]].forEach(([hx, hy, r], i) => { limb([[30, -64], [(30 + hx) / 2 + 4, (hy - 64) / 2 - 4], [hx, hy]], i % 2 ? c : d, 13); put(hx, hy, 0.82, () => { oval(0, 0, 14, 12, c); oval(-6, -11, 4.6, 4.6, d); oval(5, -11, 4.6, 4.6, d); oval(12, 4, 8, 6, '#f1dcae'); oval(18, 1, 3, 2.4, '#2a1c1a'); limb([[4, -3], [8, -2.6]], '#2a1c1a', 2); for (const [u, v] of [[-7, -3], [-4, 5], [0, -7]]) oval(u, v, 1.9, 1.6, s); }, r * turn + Math.sin(now * 0.8 + i * 2) * 0.12, i === 0 && turn > 0.5 && Math.sin(now * 0.6) > 0.3 ? -1 : 1); }); });
  const HX = [-38, -29, -20, -11, -2, 12, 21, 30, 39, 48];
  /** 第四只：什么也不像。铁灰的身子，铁牙铜爪，十只角；horn 小角长出多少（到 1 时前面三只倒下），大于 1 张嘴说话 */
  const fourth = (x, y, k, now, horn) => put(x, y, k, () => { const c = '#58637c', d = '#434c62', e = '#7d8aa6', w = Math.sin(now * 1.1) * 1.6; g.beginPath(); g.moveTo(-80, -86); g.bezierCurveTo(-130, -80, -128, -20, -152, -34 + w * 4); g.strokeStyle = d; g.lineWidth = 15; g.lineCap = 'round'; g.stroke(); paws([-62, 30], -60, d, 26, now, '#a8733a'); oval(-14, -92, 82, 42, c); for (let n = 0; n < 7; n++) poly([[-84 + n * 20, -114 - Math.sin(n * 0.5 + 0.3) * 18], [-74 + n * 20, -136 - Math.sin(n * 0.5 + 0.3) * 14], [-62 + n * 20, -114 - Math.sin(n * 0.5 + 0.6) * 18]], d); paws([-46, 48], -60, c, 28, now + 1, '#c98f4a'); for (let n = 0; n < 5; n++) limb([[-60 + n * 22, -118], [-54 + n * 22, -84], [-60 + n * 22, -62]], 'rgba(30,36,52,.25)', 3);
    limb([[48, -104], [66, -134]], c, 46); put(74, -152 + w, 1, () => { poly([[-42, -16], [-20, -34], [38, -32], [84, -4], [86, 8], [20, 14], [-34, 22]], c); poly([[-34, 20], [20, 16], [74, 18 + Math.abs(w) * 2], [66, 32 + Math.abs(w) * 2], [-10, 40]], d); for (let n = 0; n < 8; n++) { poly([[14 + n * 9, 9 - n * 0.3], [22 + n * 9, 9 - n * 0.3], [18 + n * 9, 21 - n * 0.4]], '#d9e2ee'); if (n < 7) poly([[16 + n * 8, 27 + Math.abs(w) * 2], [23 + n * 8, 27 + Math.abs(w) * 2], [19.5 + n * 8, 17 + Math.abs(w) * 2]], '#b7c3d4'); } limb([[34, -12], [46, -9]], '#ffd58a', 4); oval(80, -2, 4, 3, d);
      HX.forEach((u, n) => { const gone = n > 4 && n < 8 ? cl(horn) : 0, h = 40 + (n % 3) * 7 + (n > 2 && n < 7 ? 8 : 0); if (gone > 0.97) return; put(u, -30 + Math.abs(u - 5) * 0.12 + gone * 30, 1, () => { g.beginPath(); g.moveTo(-4.6, 2); g.quadraticCurveTo(-7, -h * 0.6, 3 + (n - 4.5) * 1.6, -h); g.quadraticCurveTo(3, -h * 0.55, 4.6, 2); g.closePath(); g.fillStyle = n % 2 ? '#e6d6b0' : '#cfba8c'; g.fill(); limb([[-4, -h * 0.25], [3.6, -h * 0.25]], '#a08a60', 1.6); }, gone * 1.3); });
      if (horn > 0.02) { const q = cl(horn), t = horn > 1 ? Math.abs(Math.sin(now * 5)) : 0; put(21, -32, q, () => { glow(2, -18, 34, 0.4, '255,190,110'); g.beginPath(); g.moveTo(-9, 3); g.quadraticCurveTo(-12, -22, 3, -40); g.quadraticCurveTo(9, -20, 9, 3); g.closePath(); g.fillStyle = '#d98a4a'; g.fill(); limb([[-5, -18.6], [-2, -17.6]], '#fff0c0', 1.8); limb([[2.4, -17.6], [5.2, -18.6]], '#fff0c0', 1.8); oval(0.4, -9, 3, 0.9 + t * 1.8, '#5a241c'); }); if (horn > 1.05) for (let n = 0; n < 3; n++) { const u = (((now * 0.6 + n / 3) % 1) + 1) % 1; limb([[34 + u * 26, -46 - n * 6 - u * 8], [42 + u * 30, -47 - n * 7 - u * 10]], `rgba(255,206,140,${0.7 * (1 - u)})`, 2); } } }); });
  const shade = Y.shade;
  const rock = (x, y, k, now) => { poly([[x - 60 * k, 420], [x - 48 * k, y + 8], [x - 20 * k, y - 1], [x + 26 * k, y], [x + 46 * k, y + 14], [x + 58 * k, 420]], '#2a2c44'); poly([[x + 10 * k, y + 2], [x + 26 * k, y], [x + 46 * k, y + 14], [x + 58 * k, 420], [x + 24 * k, 420]], '#1f2138'); };
  const crowd = (y, n, seed, c1, c2, bow = 0) => { for (let i = 0; i < n; i++) { const x = -560 + i * 31 + RN[(i + seed) % 500] * 14, h = 30 + RN[(i * 3 + seed) % 500] * 8, c = i % 3 ? c1 : c2; if (bow) { oval(x, y - 7, 15, 9, c); oval(x + 14, y - 5, 5, 5, '#7a4c36'); } else { box(x - 6, y - h, 12, h, c, 6); oval(x, y - h - 6, 5.6, 6.4, '#8a5a40'); } } };

  return {
    room({ now, p }) {
      const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: p.lamp, dream: 1 - p.lamp }); lens(v, 1, () => old(252, 246, { face: -1, lean: 0.14 + 0.12 * p.blow, nod: 0.14 + 0.1 * p.blow, h1: [18, -52], h2: [14, -50] }));
      Y.dim(0.12 * (1 - p.lamp));
    },
    wake({ now, p }) { const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: p.lamp, dream: 1 - p.up }); lens(v, 1, () => { if (p.up < 0.05) glow(60, 180, 90, 0.16, '200,190,255'); Y.sleeper('danielold', 112, 202, { up: p.up, now, light: 0.12, ...(p.hand > 0.3 ? { h1: [lerp(24, 11, p.hand), lerp(-20, -48, p.hand)] } : {}), nod: p.hand * 0.2 }); }); },
    /** 天没亮，在矮桌上写 */
    desk({ now, p }) {
      const v = cam(p, now); Y.upper(v, now, { day: p.day, bed: 1, lamp: 0 }); lens(v, 1, () => { Y.scrollDesk(now, p.day, { roll: p.roll }); });
    },
    /** 从前：王叫他去讲解 */
    court0({ now, p }) { const v = cam(p, now); Y.hall(v, now); lens(v, 1, () => { person('nebuchadnezzar', 322, 214, { face: -1, sit: 1, seat: 27, lean: 0.2, h1: [30, -66] }); person('daniel', 160, 240, { h1: [28, -66 + Math.sin(now * 1.5) * 2] }); person('wise1', 90, 242, { nod: 0.2 }); person('wise2', 46, 240, { nod: 0.2 }); }); Y.dim(0.16, '120,80,60'); },
    sea4(q) { this.sea(q); },
    sea({ now, p }) {
      const v = cam(p, now), st = p.storm; wash(['#0a0d26', '#151d42', '#2c3766']); lens(v, 0.12, () => S.stars(0.7 * (1 - st), now)); lens(v, 0.3, () => { for (let n = 0; n < 9; n++) { const x = -420 + ((n * 173 + now * (6 + st * 26)) % 1500); oval(x, 20 + (n % 3) * 26, 110, 17, `rgba(120,134,186,${0.1 + 0.12 * st})`); } });
      if (st > 0.2) for (let n = 0; n < 12; n++) { const u = (((now * 0.35 + n * 0.21) % 1) + 1) % 1, s = n % 2 ? 1 : -1, x = 200 - s * 420 + s * u * 760, y = 40 + (n % 6) * 24; limb([[x, y], [x + s * 26, y + 3], [x + s * 60, y + 1]], `rgba(200,214,246,${0.3 * st * Math.sin(Math.PI * u)})`, 2); }
      lens(v, 0.8, () => { wave(0, now, st); });
      lens(v, 1, () => {
        wave(1, now, st); if (p.burn > 0.02) { glow(560, 190, 260, 0.6 * p.burn, '255,150,80'); }
        const up = (r) => lerp(400, 246, r), all = p.all * 0.62;
        const D = Math.max(p.d, all * 0.95); if (D > 0.02) fourth(540, lerp(470, 262, D), 0.92, now, p.horn);
        const C = Math.max(p.c, all); if (C > 0.02) leopard(400, up(C), 1.12, now, p.turn);
        const B = Math.max(p.b, all); if (B > 0.02) bear(256, up(B), 1.06, now);
        const A = Math.max(p.a, all); if (A > 0.02) { const y = up(A); wing(112, y - 88, 132, '#a9815a', '#8a6242', now, 1 - p.pluck, 0.4); Y.beast(130, y, 2, now, { low: -0.25 }); wing(120, y - 82, 136, '#d9b27a', '#b88a54', now + 0.4, 1 - p.pluck, 0); for (let n = 0; n < 10; n++) { const u = cl(p.pluck * 1.5 - n * 0.05); if (u > 0.02 && p.a > 0.5) put(60 + n * 13 + Math.sin(u * 7 + n) * 12, lerp(70 + (n % 4) * 16, 222, u * u), 1, () => { oval(0, 0, 11, 3.2, n % 2 ? '#d9b27a' : '#b88a54', Math.sin(u * 6 + n)); }); } }
        if (p.burn > 0.02) { blaze(560, 236, 200 * p.burn, 120 * p.burn, now, 1); blaze(470, 238, 90 * p.burn, 60 * p.burn, now + 1, 1); }
        wave(2, now, st); wave(3, now + 1, st); wave(4, now + 2, st * 0.7); rock(4, 236, 1, now); old(6, 240, { nod: -0.12, lean: -0.04, h1: st > 0.4 ? [22, -66] : null });
      });
    },
    /** 狮子像人一样站起来 */
    upright({ now, p }) {
      const v = cam(p, now), y = lerp(330, 246, p.r); wash(['#0a0d26', '#1a2350', '#3d4a80']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.8, () => wave(0, now, 0.1)); lens(v, 1, () => { wave(1, now, 0.1); glow(200, y - 110, 170, 0.35, '255,220,160');
        put(200, y, 1.5, () => { const c = '#c98f4a', d = '#a87236', m = '#7a4326', w = Math.sin(now * 1.1) * 1.2; limb([[-10, -46], [-28, -30], [-34, -10]], d, 5); limb([[-9, -50], [-12, -26], [-9, -3]], d, 15); limb([[-9, -3], [0, -3]], d, 8); limb([[9, -50], [13, -26], [11, -3]], c, 16); limb([[11, -3], [21, -3]], c, 9); limb([[-12, -92], [-26, -74], [-20, -56]], d, 11); oval(0, -72, 20, 32, c); oval(3, -68, 12, 23, '#dcab68'); glow(4, -84, 26, 0.75, '255,150,120'); oval(4, -84, 4, 4.6, '#d9604a'); limb([[14, -92], [30, -78 + w], [27, -60 + w]], c, 12); oval(1, -114, 23, 24, m); for (let n = 0; n < 11; n++) { const t = n * TAU / 11; oval(1 + Math.cos(t) * 19, -114 + Math.sin(t) * 20, 7, 7, m); } oval(-9, -130, 5, 5, d); oval(9, -131, 5, 5, d); oval(5, -113, 13.6, 13, c); oval(14, -109, 8.4, 6.4, '#dcab68'); oval(21, -112, 2.8, 2.4, '#3a2220'); limb([[8, -117], [12, -116.6]], '#3a2220', 1.8); limb([[11, -105], [20, -106.4]], '#8a5a30', 1.5); });
        wave(2, now, 0.1); wave(3, now + 1, 0.1); });
    },
    shore({ now, p }) { const v = cam(p, now); wash(['#0d1130', '#27305c', '#6a5a7c']); lens(v, 0.12, () => S.stars(0.6, now)); lens(v, 0.8, () => { wave(0, now, 0); wave(1, now, 0); }); lens(v, 1, () => { flat(222, '#4a4a68'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1300, 236 + RN[n + 40] * 60, 12, 2, '#3c3c58');
      put(352, 252, 0.8, () => { const c = '#dda84a', d = '#b98434'; oval(0, -20, 54, 20, c); limb([[30, -8], [66, -5]], c, 12); limb([[-40, -6], [-10, -5]], d, 13); for (let n = 0; n < 14; n++) oval(-40 + (n % 7) * 12, -28 + Math.floor(n / 7) * 11, 3.2, 2.4, '#6b4424'); for (const [x, y] of [[44, -40], [62, -30], [76, -18], [52, -20]]) { oval(x, y, 12, 10, c); oval(x - 5, y - 9, 3.6, 3.6, d); oval(x + 9, y + 3, 6, 4.6, '#f1dcae'); oval(x + 14, y + 1, 2.2, 1.8, '#2a1c1a'); } });
      put(188, 254, 0.86, () => { const c = '#7f5236'; oval(0, -26, 58, 28, c); oval(-34, -14, 26, 17, '#643e28'); limb([[34, -8], [64, -6]], '#643e28', 17); oval(58, -26, 23, 20, c); oval(46, -44, 7, 7, '#643e28'); oval(64, -44, 7, 7, c); oval(76, -20, 13, 9, '#a5764f'); oval(87, -23, 4, 3.2, '#2a1c1a'); limb([[62, -30], [68, -29]], '#2a1c1a', 2.4); });
      Y.beast(46, 262, 1.5, now, { lie: 1, low: 0.6 }); }); },
    court({ now, p }) {
      const v = cam(p, now), sit = p.sit; wash(['#0b0f30', '#28306a', '#6a5c94']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 0.5, () => above(200, 150, 0.35 + 0.55 * sit, now));
      lens(v, 1, () => {
        glow(200, 80, 260, 0.25 + 0.4 * sit, '255,236,196'); for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) oval(-560 + n * 108 + r * 40, 168 + r * 24 + Math.sin(now * 0.4 + n + r) * 3, 84, 21, ['#5b5f9a', '#4d5088', '#3f4276'][r]);
        for (const [x, k] of [[-86, 0.8], [-10, 0.9], [66, 1], [334, 1], [410, 0.9], [486, 0.8]]) { const a = ramp(p.seats, 0, 0.7), y = lerp(200, 160, a); fade(a, () => put(x, y, k, () => { glow(0, -30, 56, 0.4); box(-15, -74, 6, 74, '#e6bd62', 2); box(-15, -26, 34, 7, '#f4d58a', 2); box(13, -24, 6, 24, '#e6bd62', 2); box(-14, -70, 5, 44, '#fbe9b8', 2); oval(-12, -78, 5, 5, '#fbe9b8'); limb([[-10, -44], [15, -42]], '#f4d58a', 4); }, 0, x < 200 ? 1 : -1)); }
        // 火焰的宝座：两只轮子、一圈往上的火，中间只有白光
        const t = ramp(p.seats, 0.3, 1); if (t > 0.02) { glow(200, 120, 130, 0.45, '255,150,80'); for (const s of [-1, 1]) put(200 + s * 46, 146, t, () => { glow(0, 0, 44, 0.6, '255,160,80'); g.beginPath(); g.arc(0, 0, 21, 0, TAU); g.strokeStyle = '#f5a044'; g.lineWidth = 6; g.stroke(); for (let n = 0; n < 8; n++) { const q = now * 0.9 * s + (n * TAU) / 8; limb([[0, 0], [Math.cos(q) * 19, Math.sin(q) * 19]], '#ffd58a', 2.6); } for (let n = 0; n < 9; n++) { const q = now * 1.4 * s + (n * TAU) / 9; oval(Math.cos(q) * 24, Math.sin(q) * 24, 4.6, 7.6, n % 2 ? '#f08a3c' : '#ffce74', q); } }); }
        if (sit > 0.02) { g.save(); g.translate(200, 82); g.scale(0.6, 1); glow(0, 0, 110, 0.8 * sit, '255,252,240'); glow(0, 0, 78, sit, '255,255,255'); g.restore(); }
        if (t > 0.02) for (const [q, c] of [[1, '#e8602c'], [0.7, '#f7a63f'], [0.4, '#ffe19a']]) for (let n = -5; n <= 5; n++) { const x = 200 + n * 9.4, h = (22 + Math.abs(n) * 9 + (n & 1) * 7) * q * t * (0.88 + 0.12 * Math.sin(now * 5 + n * 2)), b = 154, w = 9 * q; g.beginPath(); g.moveTo(x - w, b); g.quadraticCurveTo(x - w * 1.1, b - h * 0.45, x + Math.sin(now * 3 + n) * 3, b - h); g.quadraticCurveTo(x + w * 1.1, b - h * 0.4, x + w, b); g.closePath(); g.fillStyle = c; g.fill(); }
        if (p.river > 0.02) { const q = p.river, L = [], R = [], I = [], J = []; for (let n = 0; n <= 14; n++) { const u = (n / 14) * q, y = 156 + u * 260, w = 13 + u * 72, c = 200 + Math.sin(u * 7 + 0.4) * 24 * u; L.push([c - w + Math.sin(now * 3 + n) * 3, y]); R.unshift([c + w + Math.sin(now * 3 + n * 1.3) * 3, y]); I.push([c - w * 0.5 + Math.sin(now * 4 + n) * 4, y]); J.unshift([c + w * 0.45 + Math.sin(now * 4 + n * 2) * 4, y]); } glow(200, 220, 180, 0.5 * q, '255,150,70'); poly([...L, ...R], '#e8602c'); poly([...I, ...J], '#f7a63f'); for (const [o, c, lw] of [[-0.3, '#ffce74', 3], [0.05, '#ffe9b0', 3.6], [0.34, '#ffce74', 2.6]]) { const W = []; for (let n = 0; n <= 26; n++) { const u = (n / 26) * q; W.push([200 + Math.sin(u * 7 + 0.4) * 24 * u + o * (13 + u * 72) + Math.sin(u * 22 - now * 4 + o * 9) * (1.5 + u * 8), 157 + u * 258]); } limb(W, c, lw); } for (let n = 0; n < 22; n++) { const s = n % 2 ? 1 : -1, u = (Math.floor(n / 2) + 0.6) / 11, w = 13 + u * 72, x = 200 + Math.sin(u * 7 + 0.4) * 24 * u + s * w, y = 160 + u * 258, h = (9 + u * 22) * (0.8 + 0.2 * Math.sin(now * 6 + n * 2)); if (u < q) for (const [z, c] of [[1, '#e8602c'], [0.55, '#ffb850']]) { g.beginPath(); g.moveTo(x - h * 0.4 * z, y); g.quadraticCurveTo(x - h * 0.4 * z, y - h * 0.5 * z, x + Math.sin(now * 4 + n) * 2, y - h * z); g.quadraticCurveTo(x + h * 0.42 * z, y - h * 0.4 * z, x + h * 0.4 * z, y); g.closePath(); g.fillStyle = c; g.fill(); } } }
        if (p.host > 0.02) for (let n = 0; n < 150; n++) { const s = n % 2 ? 1 : -1, r = Math.floor(n / 2) % 5, k = Math.floor(n / 10), x = 200 + s * (66 + r * 6 + k * 36), y = 176 + r * 17 + (k % 2) * 4; oval(x, y, 2.6, 5.4, `rgba(255,244,210,${p.host * (0.55 + 0.35 * Math.sin(now * 1.6 + n))})`); }
        if (p.books > 0.02) for (const s of [-1, 1]) fade(p.books, () => put(200 + s * 92, 136, 1, () => { glow(0, -10, 50, 0.7); poly([[-24, -22], [24, -22], [21, 4], [-21, 4]], '#fbf0cf'); limb([[-25, -22], [-22, 5]], '#d9a84a', 7); limb([[25, -22], [22, 5]], '#d9a84a', 7); for (let n = 0; n < 4; n++) limb([[-15, -16 + n * 5], [14 - (n % 2) * 6, -16 + n * 5]], 'rgba(120,84,50,.45)', 1.5); }));
        if (p.come > 0.02) { const u = p.come, x = lerp(-240, 118, u), y = lerp(-30, 142, u * u); for (let n = 0; n < 7; n++) oval(x - 46 + n * 17 + Math.sin(now * 0.7 + n) * 3, y + 6 + (n % 2) * 6, 27, 13, `rgba(226,232,255,${0.62})`); Y.shining(x, y + 2, 92, 1, now); for (let n = 0; n < 5; n++) oval(x - 34 + n * 18, y + 13 + (n % 2) * 4, 23, 9, `rgba(246,246,255,${0.8})`); if (p.give > 0.4) glow((x + 200) / 2, y - 48, 90, 0.7 * p.give, '255,226,150'); }
      });
    },
    ask({ now, p }) {
      const v = cam(p, now); wash(['#0d1130', '#262f60', '#5a5684']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.6, () => { wave(0, now, 0.05); wave(1, now, 0.05); }); lens(v, 1, () => { flat(228, '#3c3e60'); for (let n = 0; n < 26; n++) oval(-500 + RN[n] * 1300, 240 + RN[n + 40] * 50, 13, 2.2, '#30324f'); if (p.lit > 0.02) { oval(270, 246, 90, 12, `rgba(255,240,200,${0.3 * p.lit})`); Y.shining(270, 248, 128, p.lit, now); } const go = p.x > 62 && p.x < 128; old(p.x, 248, { step: go ? now * 5 : null, nod: p.lit > 0.4 ? -0.08 : 0.16, h1: p.lit > 0.4 ? [28, -62 + Math.sin(now * 1.3) * 2] : [18, -50], h2: p.lit > 0.4 ? null : [15, -48] }); });
    },
    kings({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [200, 140, 26], hills: ['#5a3a5c', '#43304e'], y: 196 }); lens(v, 1, () => { for (const [n, x] of [[0, 62], [1, 154], [2, 246], [3, 338]]) { const u = ramp(p.r, n * 0.2, n * 0.2 + 0.4); shade(x, lerp(370, 226, u), 1.16, '#241c38', n % 2 ? -1 : 1); } flat(218, '#33284a'); for (const x of [62, 154, 246, 338]) { oval(x, 220, 40, 7, '#46365e'); limb([[x - 34, 224], [x - 12, 219], [x + 9, 226], [x + 32, 220]], '#1c152c', 2.6); } for (let n = 0; n < 26; n++) oval(-500 + RN[n] * 1300, 240 + RN[n + 40] * 50, 13, 2.2, '#291f3e'); }); },
    saints({ now, p }) { const v = cam(p, now), a = cl(p.sun); sky('dawn', v, now, { sun: null, hills: ['#a98a9a', '#8f7a8c'], y: 196 }); lens(v, 0.4, () => above(200, 160, a, now)); lens(v, 1, () => { flat(212, '#b99a78'); glow(200, 190, 240, 0.5 * a); crowd(226, 38, 3, '#5a7f94', '#c98a5a'); crowd(246, 38, 90, '#7a5f8f', '#d9b46a'); crowd(270, 38, 170, '#4f7f6a', '#b8604f'); for (let n = 0; n < 26; n++) glow(-560 + n * 46, 214 + (n % 3) * 20, 22, 0.35 * a); }); },
    /** 一排灯：圣者们。sh 墙上那只角的影子 */
    lamps({ now, p }) { const v = cam(p, now); wash(['#0e0c1c', '#1d1830']); lens(v, 1, () => { box(-1500, -800, 3400, 1010, '#2c2640'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1600, -80 + RN[n + 70] * 270, 26, 6, 'rgba(0,0,0,.14)', 2); if (p.light > 0.02) above(200, 200, p.light, now); if (p.sh > 0.02) fade(p.sh * 0.8, () => { const w = Math.sin(now * 0.9) * 6; g.beginPath(); g.moveTo(96, 208); g.bezierCurveTo(60, 90, 150 + w, 0, 292 + w, -40); g.bezierCurveTo(246 + w, 40, 262, 120, 300, 208); g.closePath(); g.fillStyle = '#120e1e'; g.fill(); }); box(-1500, 206, 3400, 12, '#5a4048', 2); box(-1500, 216, 3400, 600, '#221c32'); for (let n = -8; n < 17; n++) { const x = n * 44 + 24, k = ((n % 9) + 9) % 9, on = cl((p.on * 1.12 - k / 9) * 9); oil(x, 205, 1.15, now, on); if (on < 0.4 && on > 0.01) limb([[x + 8, 190], [x + 11 + Math.sin(now * 2 + n) * 3, 170]], 'rgba(200,200,220,.35)', 2); } }); },
    /** 十个王的影子；后来的那一个从矮变高 */
    ten({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [200, 150, 22], hills: ['#5a3a5c', '#43304e'], y: 196 }); lens(v, 1, () => { flat(214, '#33284a'); for (let n = 0; n < 11; n++) { if (n === 5) continue; const f = n > 5 && n < 9 ? ramp(p.down, 0.2 + (n - 6) * 0.2, 0.6 + (n - 6) * 0.2) : 0; if (f < 0.99) shade(-20 + n * 44, 234 + f * 6, 0.78 * (1 - f * 0.55), '#2b2142', n < 5 ? 1 : -1); if (f > 0.6) limb([[-32 + n * 44, 238], [0 + n * 44, 236]], '#1c152c', 4); } if (p.small > 0.02) { const k = 0.4 + p.small * 0.62; shade(200, 246, k, '#160f24', 1); const y = 246 - 92 * k; glow(214, y, 40, 0.35, '255,140,90'); for (let n = 0; n < 3; n++) { const u = (((now * 0.5 + n / 3) % 1) + 1) % 1; limb([[218 + u * 26, y - 2 - n * 7 - u * 9], [230 + u * 34, y - 4 - n * 8 - u * 12]], `rgba(255,190,130,${0.7 * (1 - u)})`, 2.4); } } if (p.empty > 0.02) { above(200, 210, p.empty, now); put(200, 244, 1, () => { poly([[-13, 0], [13, 0], [15, -10], [-15, -10]], '#c99a4a'); poly([[-15, -9], [-11, -20], [-6, -10], [0, -25], [6, -10], [11, -20], [15, -9]], '#b5853c'); }, 0.35 * p.empty); } }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
