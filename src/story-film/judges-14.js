// 《士师记》第 14 章，「讲成故事」的写法：参孙要娶一个非利士女子；路上的狮子和蜜，他谁也没有说；他把秘密做成谜语，七天后又从妻子的眼泪里漏了出去。
// 参孙的辫子和 13–16 章的人物长相在 samson-stage.js。狮子只画扑过来和扬起的尘土；亚实基伦那一段只画城和他走过去的背影。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { SAMSON, beards, samsonStage } from './samson-stage.js';

const HOME = { cx: 200, cy: 150, z: 1.1, ask: 0, stop: 0, down: 0 };
const VINES = { cx: 200, cy: 150, z: 1.1, sx: 60, shake: 0, lion: 0, hold: 0, dust: 0, look: 0 };
const ROAD = { cx: 200, cy: 150, z: 1.1, go: 0, sx: 130, give: 0, hide: 0 };
const FEAST = { cx: 200, cy: 150, z: 1, up: 0, cup: 0, tap: 0, glum: 0, laugh: 0, shade: 0, dusk: 0, men: 0, turn: 0, heap: 0, say: 0 };
const ROOM = { cx: 200, cy: 150, z: 1.1, plead: 0, soft: 0, lean: 0 };
const START = {
  street: { cx: 200, cy: 150, z: 0.9, sx: 20, see: 0 }, home: HOME, over: { cx: 200, cy: 130, z: 0.8, light: 0 },
  road: { ...ROAD, go: 1 }, roadB: ROAD, roadC: { ...ROAD, go: 1 }, vines: VINES, vinesB: { ...VINES, sx: 160 }, vinesC: { ...VINES, sx: 330 },
  talk: { cx: 210, cy: 150, z: 1.1 }, bones: { cx: 200, cy: 150, z: 1 }, bonesB: { cx: 210, cy: 170, z: 1.5 }, honey: { cx: 200, cy: 140, z: 1.1 },
  feast: FEAST, clothes: { cx: 200, cy: 150, z: 1 }, clothesB: { cx: 160, cy: 150, z: 1.6 }, feastB: { ...FEAST, dusk: 1, men: 1, glum: 0 }, feastC: { ...FEAST, dusk: 1, heap: 0, up: 1 },
  yard: { cx: 200, cy: 150, z: 1.1, near: 0, tell: 0 }, yardB: { cx: 220, cy: 160, z: 1.4, near: 0, tell: 1 }, window: { cx: 200, cy: 140, z: 1 }, room: ROOM,
  plow: { cx: 200, cy: 150, z: 1 }, sea: { cx: 200, cy: 130, z: 0.8, sx: 110 }, climb: { cx: 200, cy: 150, z: 0.9 }, late: { cx: 200, cy: 150, z: 1 }, top: { cx: 180, cy: 160, z: 1.6 },
};
export const BEATS = chain(START, [
  ['走进了亭拿', 'street', 7, { cx: 170, cy: 158, z: 1.25, sx: 118 }],
  ['一个女子抬起头', 'street', 6, { cx: 214, cy: 162, z: 1.75, sx: 146, see: 1 }],
  ['他掉头就回家', 'home', 7, { cx: 206, cy: 158, z: 1.4, ask: 1 }],
  ['父亲手里的饼停在半空', 'home', 8, { cx: 256, cy: 180, z: 2.2, stop: 1, ask: 0 }],
  ['母亲看着儿子头上那七条辫子', 'home', 6, { cx: 146, cy: 156, z: 2.3 }],
  ['参孙只看着父亲', 'home', 6, { cx: 196, cy: 158, z: 1.7, ask: 1 }],
  ['父亲母亲拗不过他', 'over', 9, { cx: 214, cy: 146, z: 1.05, light: 1 }],
  ['三个人一起下山', 'road', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['葡萄叶子忽然全都抖了起来', 'vines', 6, { cx: 172, cy: 164, z: 1.5, sx: 150, shake: 1 }],
  ['吼叫着朝他冲过来', 'vines', 5, { cx: 222, cy: 160, z: 1.2, lion: 1 }],
  ['他手里什么也没有', 'vines', 5, { cx: 168, cy: 182, z: 2.8, lion: 1 }],
  ['两只手抓住了狮子', 'vines', 6, { cx: 196, cy: 166, z: 1.7, hold: 1 }],
  ['像撕开一只小山羊一样', 'vines', 6, { cx: 200, cy: 150, z: 1.05, dust: 1 }],
  ['才把手在葡萄叶子上擦了擦', 'vinesB', 7, { cx: 170, cy: 158, z: 2.1, look: 1 }],
  ['他没有说狮子的事', 'roadB', 6, { cx: 190, cy: 164, z: 1.6, hide: 1 }],
  ['他和那女子坐下说话', 'talk', 7, { cx: 200, cy: 164, z: 1.6 }],
  ['他拐了进去，想看看那头狮子', 'vinesC', 7, { cx: 230, cy: 158, z: 1.35, sx: 214 }],
  ['狮子只剩一副骨架', 'bones', 6, { cx: 206, cy: 160, z: 1.25 }],
  ['是一群蜜蜂', 'bones', 6, { cx: 214, cy: 176, z: 2.3 }],
  ['蜜从指头缝里往下滴', 'honey', 7, { cx: 200, cy: 150, z: 1.35 }],
  ['把蜜分给他们', 'roadB', 7, { cx: 206, cy: 160, z: 1.45, give: 1, hide: 0 }],
  ['他没有告诉他们，蜜是从哪里来的', 'roadB', 6, { cx: 142, cy: 156, z: 2.5, give: 1, hide: 0 }],
  ['现在他有两个秘密了', 'roadC', 7, { cx: 160, cy: 162, z: 1.55 }],
  ['参孙在亭拿摆了宴席', 'feast', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['三十张脸围着他', 'feast', 7, { cx: 316, cy: 166, z: 1.8 }],
  ['参孙喝了一口水', 'feast', 6, { cx: 204, cy: 166, z: 2.3, cup: 1 }],
  ['三十件麻布衣和三十套衣服', 'clothes', 8, { cx: 206, cy: 158, z: 1.2 }],
  ['三十个人笑起来', 'feast', 5, { cx: 104, cy: 166, z: 1.7, cup: 0, laugh: 1 }],
  ['从吃东西的里出来了吃的', 'feast', 9, { cx: 214, cy: 128, z: 1.25, laugh: 0, up: 1, shade: 1 }],
  ['第三天，酒也不喝了', 'feast', 8, { cx: 200, cy: 158, z: 1.1, up: 0, shade: 0, glum: 1 }],
  ['手指在桌边轻轻地敲', 'feast', 6, { cx: 214, cy: 184, z: 2.9, tap: 1 }],
  ['在后院拦住了她', 'yard', 7, { cx: 206, cy: 162, z: 1.4 }],
  ['免得我们用火烧你', 'yard', 7, { cx: 178, cy: 150, z: 2.1, near: 1 }],
  ['她回头看父亲的家', 'window', 7, { cx: 206, cy: 146, z: 1.4 }],
  ['她又去找参孙，在他面前哭', 'room', 7, { cx: 196, cy: 162, z: 1.5, plead: 1 }],
  ['难道要告诉你吗', 'room', 6, { cx: 236, cy: 164, z: 2.1, plead: 0.4 }],
  ['别人在前面唱歌，他在后面听她哭', 'room', 7, { cx: 186, cy: 146, z: 0.95, plead: 0 }],
  ['她哭得更厉害', 'room', 6, { cx: 162, cy: 172, z: 2.2, plead: 1 }],
  ['不知道往哪里放', 'room', 6, { cx: 236, cy: 192, z: 2.9, soft: 1 }],
  ['他说了。葡萄园，狮子，骨头里的蜜', 'bonesB', 6, { cx: 214, cy: 164, z: 1.9 }],
  ['她擦干了眼泪，走出门去', 'yardB', 7, { cx: 200, cy: 164, z: 1.6 }],
  ['一个个都站得很直', 'feastB', 6, { cx: 190, cy: 156, z: 1.1 }],
  ['有什么比蜜更甜', 'feastB', 6, { cx: 104, cy: 158, z: 2, say: 1 }],
  ['参孙慢慢转过头，看着他的妻子', 'feastB', 7, { cx: 262, cy: 162, z: 1.6, turn: 1, say: 0 }],
  ['用我的小母牛耕了地', 'plow', 9, { cx: 206, cy: 166, z: 1.35 }],
  ['他欠下三十套衣服', 'clothesB', 5, { cx: 206, cy: 168, z: 2 }],
  ['他下到海边的亚实基伦', 'sea', 9, { cx: 214, cy: 156, z: 1.25, sx: 214 }],
  ['一套一套扔在猜出谜语的人面前', 'feastC', 7, { cx: 176, cy: 168, z: 1.35, heap: 1 }],
  ['一个人上山，回父亲的家去了', 'climb', 7, { cx: 206, cy: 156, z: 1.35 }],
  ['宴席撤了，灯还亮着', 'late', 8, { cx: 206, cy: 158, z: 1.4 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, SAMSON)), { samson } = samsonStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, blaze, cam, flat, sky, house, jar, bush, rock } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, AMB = '#e8a02e', AMB2 = '#ffd271';
  const town = (x, y, k, lit = 0, c = '#cba77c', d = '#dcbd92', e = '#b99769') => put(x, y, k, () => { box(-92, -30, 184, 30, c); for (let n = 0; n < 12; n++) box(-92 + n * 16, -36, 9, 7, c); for (const [u, h, w] of [[-78, 50, 22], [-44, 40, 26], [-10, 58, 24], [22, 44, 28], [58, 52, 22]]) { box(u, -h, w, h - 24, d); box(u + w * 0.62, -h, w * 0.38, h - 24, e); box(u + 6, -h + 9, 5, 7, lit ? '#ffd58c' : '#6b4d3a'); } box(-10, -20, 20, 20, '#5b4232', 3); });
  const cluster = (x, y, k) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++) oval(x + (c - (3 - r) / 2) * 5 * k, y + r * 4.4 * k, 2.9 * k, 3 * k, (r + c) % 2 ? '#6a2f5c' : '#86407a'); };
  /** 一行葡萄：矮架子，叶子会抖 */
  const vrow = (y, k, now, sh, o, c = '#5f8f4a', d = '#4a7540', x0 = -560, x1 = 980) => { limb([[x0, y - 58 * k], [x1, y - 58 * k]], '#7a5a40', 3 * k); for (let n = 0, x = x0; x < x1; n++, x += 56 * k) { const j = sh * Math.sin(now * 26 + n * 2) * 2.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 9 * k, y - 30 * k, x + 2 * k, y - 58 * k); g.strokeStyle = '#6b4a34'; g.lineWidth = 6 * k; g.lineCap = 'round'; g.stroke(); for (let m = 0; m < 5; m++) { const i = (n * 5 + m + o) % 400; oval(x + (m - 2) * 13 * k + j * (m % 2 ? 1 : -1), y - (58 + (RN[i] - 0.4) * 20) * k + j * 0.6, 13 * k, 10 * k, m % 2 ? c : d, RN[i + 30] - 0.5); } if (n % 2 === o % 2) cluster(x + 18 * k + j * 0.6, y - 45 * k, k); cluster(x - 16 * k + j * 0.6, y - 40 * k, k * 0.8); } };
  /** 少壮的狮子，头朝右；leap 0 站 → 1 扑；roar 张嘴 */
  const lion = (x, y, k, now, { face = 1, leap = 0, roar = 0, rot = 0 } = {}) => put(x, y, k, () => {
    const C = '#d39a4e', D = '#ad7836', M = '#7a4524', f = (a, b) => lerp(a, b, leap);
    g.beginPath(); g.moveTo(-28, -38); g.bezierCurveTo(-48, -36, f(-52, -58), -58, f(-44, -66), f(-66, -52)); g.strokeStyle = D; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); oval(f(-44, -66), f(-67, -53), 5, 5, M);
    limb([[-20, -28], [f(-26, -36), f(-14, -16)], [f(-20, -46), f(0, -5)]], D, 8); limb([[20, -28], [f(20, 40), f(-14, -30)], [f(24, 58), f(0, -30)]], D, 8);
    oval(0, -34, 32, 13, C); oval(-20, -33, 14, 13, C); limb([[-22, -28], [f(-28, -30), f(-12, -10)], [f(-24, -40), f(0, 2)]], C, 9); limb([[-24 - f(0, 16), f(0, 2)], [-18 - f(0, 18), f(0, 3)]], C, 7); limb([[24, -28], [f(26, 44), f(-14, -40)], [f(30, 62), f(0, -42)]], C, 9); limb([[f(30, 62), f(0, -42)], [f(36, 66), f(0, -40)]], C, 7);
    for (const [u, w, r] of [[22, -46, 13], [30, -57, 12], [40, -61, 9], [28, -36, 12], [24, -54, 11]]) oval(u, w, r, r, M);
    put(40, -48, 1, () => { oval(0, 0, 11.4, 10.4, C); oval(-3, -10, 4, 4, C); oval(-3, -10, 2, 2, M); if (roar > 0.05) { poly([[4, 0], [21, -1 - 2 * roar], [19, 5 + 7 * roar], [4, 8]], '#4a1c1c'); limb([[5, 9], [17, 7 + 7 * roar]], C, 5); poly([[17, 1], [18, 6], [20, 0.5]], '#fbf1da'); poly([[14, 6 + 6 * roar], [15, 2 + 5 * roar], [17, 6 + 6 * roar]], '#fbf1da'); } oval(12, -1.4 - roar * 2, 9, 5.4, C); oval(19.6, -3.4 - roar * 2, 2.6, 2.2, M); limb([[4, -4.6], [8, -4]], M, 1.8); }, -0.14 * roar);
  }, rot, face);
  /** 草里的骨架，里面是蜂巢 */
  const frame = (x, y, k, now, near = 0) => put(x, y, k, () => {
    oval(0, 2, 78, 10, 'rgba(70,60,30,.28)'); const B1 = '#efe6cf', B2 = '#cfc2a2';
    g.beginPath(); g.moveTo(-40, -6); g.bezierCurveTo(-42, -40, 34, -44, 36, -6); g.closePath(); g.fillStyle = '#7a4a1c'; g.fill();
    for (let r = 0; r < 4; r++) for (let c = 0; c < 9 - r; c++) { const u = -30 + c * 7.6 + r * 3.8, w = -9 - r * 6.6, h = 3.9; g.beginPath(); for (let q = 0; q < 6; q++) { const t = (q * Math.PI) / 3 + Math.PI / 6; q ? g.lineTo(u + Math.cos(t) * h, w + Math.sin(t) * h) : g.moveTo(u + Math.cos(t) * h, w + Math.sin(t) * h); } g.closePath(); g.fillStyle = (r * 3 + c) % 4 === 0 ? '#c67c1e' : (r + c) % 3 ? AMB : AMB2; g.fill(); }
    for (const [u, w] of [[-14, -4], [8, -5], [24, -4]]) { const l = 6 + 3 * Math.sin(now * 0.7 + u); limb([[u, w], [u, w + l]], AMB, 3.4); oval(u, w + l, 2.4, 3, AMB2); }
    limb([[-66, -18], [-46, -34], [-10, -46], [26, -44], [46, -34]], B1, 6); for (let n = 0; n < 6; n++) { const u = -44 + n * 15; g.beginPath(); g.moveTo(u, -36 - Math.sin((n + 1) * 0.5) * 8); g.quadraticCurveTo(u - 13, -20, u - 3, 0); g.strokeStyle = n % 2 ? B1 : B2; g.lineWidth = 3.4; g.stroke(); }
    limb([[-66, -18], [-80, -4]], B2, 4); poly([[46, -36], [58, -42], [72, -34], [82, -24], [80, -16], [62, -16], [48, -24]], B1); oval(62, -31, 3.6, 3.2, '#6b5a44'); limb([[60, -11], [78, -11]], B2, 4);
    for (let n = 0; n < 16; n++) { const t = now * (1.2 + RN[n]) + n * 2.1, r = 22 + RN[n + 20] * 38, bx = Math.cos(t) * r * 1.3, by = -36 + Math.sin(t * 1.4) * r * 0.6; oval(bx, by, 2.5, 1.7, '#e6a427'); oval(bx - 0.6, by, 0.8, 1.7, '#3a2418'); oval(bx - 0.4, by - 2, 2, 1.1, 'rgba(255,255,255,.75)', 0.5); }
    for (let n = 0; n < 16; n++) limb([[-84 + n * 11.4, 8], [-86 + n * 11.4 + Math.sin(now + n) * 2, -4 - RN[n] * 9]], n % 2 ? '#8a9a4c' : '#a9b35e', 2.2);
  });
  const PC = [['#3f8f93', '#c2563a', '#9a623f'], ['#d9b46a', '#2e6e72', '#a56b45'], ['#a8485a', '#e0b060', '#8f5a3a'], ['#6f8a5a', '#d8c9a8', '#a2683f'], ['#7a6aa0', '#c98a3c', '#9a623f']];
  /** 坐在桌子后面的客人，只画上半身 */
  const guest = (x, y, n, now, laugh, glum) => { const [c, t, sk] = PC[n % 5], b = laugh * Math.abs(Math.sin(now * 7 + n)) * 3, f = x < 200 ? 1 : -1, gl = glum * (n % 3 ? 1 : 0.5); g.beginPath(); g.roundRect(x - 12, y - 40 - b, 24, 46, 9); g.fillStyle = c; g.fill(); const hx = x + f * (1 + 4 * gl), hy = y - 51 - b + 5 * gl; oval(hx - f * 3, hy, 8.6, 9.4, '#1d1518'); oval(hx + f * 1.6, hy + 0.8, 7.6, 8.8, sk); oval(hx, hy - 7, 10, 5, t, f * -0.1 + laugh * 0.15 * f); if (gl > 0.6) { limb([[x + f * 9, y - 18], [x + f * 13, y - 34], [hx + f * 6, hy + 7]], sk, 4.6); } else if (laugh > 0.3 && n % 3 === 0) limb([[x + f * 8, y - 30], [x + f * 18, y - 44 - b], [x + f * 16, y - 62 - b]], sk, 4.6); };
  const cloths = (x, y, k, n0 = 5) => put(x, y, k, () => { const c = ['#f1ead8', '#3f8f93', '#f1ead8', '#c2563a', '#e0b060', '#f1ead8', '#7a6aa0']; for (let n = 0; n < n0; n++) { box(-24 + (n % 2) * 2, -9 - n * 9, 46, 9, c[n % 7], 4); limb([[-20 + (n % 2) * 2, -2 - n * 9], [18, -2 - n * 9]], 'rgba(60,40,40,.22)', 1.4); } });
  /** 一件衣服：摊开的短袍，q 压扁多少 */
  const robe = (x, y, k, c, q, rot = 0) => { g.save(); g.translate(x, y); g.scale(k, k * q); g.rotate(rot); poly([[-9, -20], [-4, -17], [4, -17], [9, -20], [25, -8], [19, 1], [11, -5], [14, 20], [-14, 20], [-11, -5], [-19, 1], [-25, -8]], c); limb([[-12, 3], [12, 3]], 'rgba(60,40,40,.35)', 2.4); g.restore(); };
  const cup = (x, y) => { poly([[x - 5, y - 11], [x + 5, y - 11], [x + 3, y], [x - 3, y]], '#c98f5a'); oval(x, y - 11, 5, 1.6, '#a9d6de'); };

  const road = ({ now, p, B }) => {
    const v = cam(p, now), go = p.go > 0.5; sky(B.set === 'roadC' ? 'dusk' : 'day', v, now, { sun: B.set === 'roadC' ? [96, 140, 17] : [320, 30, 14], hills: B.set === 'roadC' ? ['#a0677a', '#76506c'] : ['#a5b49a', '#8fa37c'], y: 196 });
    lens(v, 1, () => { const dk = B.set === 'roadC'; flat(214, dk ? '#86704f' : '#b4aa6a'); const X = (n, w) => ov(n * 0.21 + RN[n] * 0.1 - (go ? now * 0.045 : 0)) * w - w / 2 + 200; for (let n = 0; n < 6; n++) (n % 2 ? tree : bush)(go ? X(n, 1600) : [-60, 20, 372, 470, 640, 720][n], 224, n % 2 ? 0.8 : 1.2, dk ? '#4f6a4a' : '#5f8a5a', '#4d7549'); poly([[-1500, 232], [1900, 232], [1900, 266], [-1500, 266]], dk ? '#b08c68' : '#dcc48c'); for (let n = 0; n < 14; n++) rock(X(n + 40, 1400), 274, 0.28);
      if (go) { const st = now * 4.6; person('manoahwife', dk ? 280 : 262, 250, { face: 1, step: st, breath: br(now) }); person('manoah', dk ? 238 : 210, 252, { face: 1, step: st + 1, h1: [18, -56] }); S.staff((dk ? 238 : 210) + 18, 252, 74); S.staff((dk ? 238 : 210) + 18, 196, 18); samson(dk ? 146 : 142, 253, { face: 1, step: st + 2, now, nod: dk ? 0.14 : 0 }); if (!dk) S.donkey(76, 252, 1, now, { load: 1, go: 1 }); }
      else { const gv = p.give; person('manoahwife', 262, 250, { face: -1, h1: gv > 0.02 ? [lerp(10, 20, gv), lerp(-44, -80 - Math.abs(Math.sin(now * 2)) * 3, gv)] : [13, -46], h2: [10, -44], breath: br(now) }); if (gv > 0.5) oval(262 - 21, 250 - 82, 3.4, 3, AMB); person('manoah', 218, 252, { face: -1, h1: gv > 0.02 ? [lerp(10, 33, gv), lerp(-44, -56, gv)] : [27, -60 + Math.sin(now * 1.7) * 3], breath: br(now, 1) }); samson(138, 253, { face: 1, now, nod: 0.1 * p.hide, h1: gv > 0.02 ? [lerp(8, 36, gv), lerp(-42, -52, gv)] : [6, -40], h2: gv > 0.02 ? [lerp(4, 28, gv), lerp(-40, -48, gv)] : [-14, -44], breath: br(now) }); if (gv > 0.3) { glow(178, 194, 30, 0.5, '255,206,110'); oval(177, 195, 9, 4.6, AMB); oval(175, 193.6, 5, 2, AMB2); for (let n = 0; n < 2; n++) { const u = ov(now * 0.5 + n / 2); oval(173 + n * 8, 200 + u * 40, 1.5, 2.6, AMB); } } } });
  };
  const vines = ({ s, now, p, B }) => {
    const v = cam(p, now), mv = Math.abs(p.sx - B.p.sx) > 3; sky('noon', v, now, { sun: [330, 24, 14], hills: ['#a9b795', '#93a67a'], y: 190 });
    lens(v, 1, () => { flat(206, '#b9a566'); vrow(222, 0.8, now, p.shake, 0, '#79a35c', '#628c4e'); poly([[-1500, 234], [1900, 234], [1900, 1000], [-1500, 1000]], '#c9ab72'); for (let n = 0; n < 30; n++) oval(-300 + n * 34, 244 + RN[n] * 24, 7, 1.6, 'rgba(120,84,48,.2)');
      const L = p.lion, H = p.hold, D = p.dust, ls = B.at.startsWith('吼叫') ? ramp(s, 0.3, 2.4) : L;
      if (D < 0.82) {
        if (L > 0.01) { const x = lerp(lerp(470, 268, ls), 215, H), hop = H < 0.05 ? Math.abs(Math.sin(ls * Math.PI * 2.5)) * 14 * (1 - ls * 0.4) : 0; lion(x, 252 - hop, 1.12, now, { face: -1, leap: cl(0.35 + 0.65 * Math.abs(Math.sin(ls * Math.PI * 2.5)) * (1 - H) + 0.2 * H), roar: 0.7 + 0.3 * Math.sin(now * 9), rot: lerp(0.06, 0.62, H) }); }
        const q = H * Math.sin(now * 11) * 1.4, open = L > 0.5 && H < 0.05; glow(p.sx + 6, 190, 110, 0.45 * H, '255,240,190'); samson(p.sx, 252, { face: 1, now, step: mv ? now * 5 : null, lean: 0.02 + 0.2 * H - 0.07 * (L > 0.3 && H < 0.1 ? 1 : 0), nod: p.look * 0.42, sway: 1 + 2 * H, h1: p.look > 0.02 ? [lerp(8, 27, p.look), lerp(-40, -58, p.look)] : H > 0.02 ? [lerp(20, 38, H) + q, lerp(-46, -76, H)] : open ? [22, -47] : null, h2: p.look > 0.02 ? [lerp(4, 22, p.look), lerp(-40, -50, p.look)] : H > 0.02 ? [lerp(14, 37, H) - q, lerp(-42, -54, H)] : open ? [-14, -46] : null, breath: p.look > 0.02 ? Math.sin(now * 3.4) * 1.5 : br(now) });
      }
      if (D > 0.02) { const a = D * (1 - 0.45 * ramp(s, 3.6, 6)); for (let n = 0; n < 26; n++) { const t = now * 1.1 + n * 1.7, r = 34 + RN[n] * 60; oval(204 + Math.cos(t) * r, 216 + Math.sin(t * 1.2) * r * 0.5, 26 + RN[n + 9] * 20, 18 + RN[n + 19] * 12, `rgba(${n % 2 ? '226,200,146' : '204,172,116'},${0.8 * a})`); } for (let n = 0; n < 18; n++) { const u = ov(now * 0.5 + RN[n]); oval(204 + (RN[n + 40] - 0.5) * (80 + 320 * u), 220 - Math.sin(Math.PI * u) * (60 + RN[n + 50] * 80), 6, 3.2, n % 2 ? '#6f9a50' : '#4a7540', now * 3 + n); } }
      if (B.set === 'vinesC') { put(118, 262, 0.8, () => frame(0, 0, 1, now)); }
      vrow(306, 1.15, now, p.shake, 1); });
  };
  const bones = ({ now, p, B }) => {
    const v = cam(p, now); wash(['#8fa860', '#aebb6c', '#c4b36c']);
    lens(v, 1, () => { vrow(150, 1, now, 0, 0, '#79a35c', '#628c4e'); poly([[-1500, 146], [1900, 146], [1900, 1000], [-1500, 1000]], '#bba862'); for (let n = 0; n < 70; n++) { const x = -300 + n * 15, y = 168 + RN[n] * 90; limb([[x, y], [x + Math.sin(now + n) * 2, y - 12 - RN[n + 9] * 8]], n % 2 ? '#8a9a4c' : '#d0c47c', 2.2); } glow(206, 190, 150, 0.45, '255,216,120'); frame(206, 226, 1.45, now); if (B.set === 'bonesB') glow(206, 180, 240, 0.4, '255,226,150'); });
  };
  const feast = ({ s, now, p, B }) => {
    const v = cam(p, now), D = p.dusk, C = B.set === 'feastC'; wash(['#4a2c3c', '#7a4646', '#a3684c']);
    lens(v, 1, () => {
      for (let k = -6; k < 11; k++) box(k * 118 - 28, -400, 15, 640, '#6a3c3c'); box(-1600, 30, 3600, 13, '#54303a'); for (let k = -6; k < 9; k++) poly([[k * 118 - 13, 43], [k * 118 + 90, 43], [k * 118 + 78, 58], [k * 118 + 40, 66], [k * 118 + 4, 58]], k % 2 ? '#a83f55' : '#d29a4a');
      box(-1600, 226, 3600, 700, '#6b4238'); if (D) { box(300, 74, 66, 58, '#f0935a', 5); glow(333, 118, 120, 0.6, '255,176,96'); oval(333, 122, 11, 11, '#ffe1a0'); box(300, 132, 66, 6, '#54303a'); poly([[300, 132], [366, 132], [250, 280], [120, 280]], 'rgba(255,176,96,.16)'); }
      if (p.shade > 0.02) fade(p.shade * 0.5, () => { put(280, 170, 1.5, () => { const M = '#2f1420'; oval(-14, -34, 30, 12, M); for (const u of [-34, -26, 2, 10]) limb([[u, -28], [u, 0]], M, 7); oval(18, -48, 17, 17, M); oval(30, -45, 10, 8, M); limb([[-42, -38], [-58, -52], [-54, -64]], M, 4); }); for (let n = 0; n < 5; n++) { const t = now * 1.6 + n * 1.3; oval(150 + Math.cos(t) * 26, 84 + Math.sin(t * 1.5) * 14, 4, 2.8, '#2f1420'); } });
      for (const x of [60, 130, 262, 400, -40, 480]) { limb([[x, 43], [x, 70]], '#3f2630', 1.6); oil(x, 82, 0.85, now, 1); }
      // 三十个客人：后排十六个，前排十四个
      const gN = C ? 0 : 1; for (let n = 0; n < 16; n++) { const x = 200 + (n < 8 ? -1 : 1) * (48 + (n % 8) * 33); if (B.set === 'feastB' && (n < 3 || n === 10)) continue; guest(x, 200, n + 1, now, p.laugh, p.glum); } void gN;
      const wife = D && !C; if (wife) person('timnahwife', 322, 236, { face: -1, nod: 0.3, h1: [13, -42], h2: [11, -40], breath: br(now) });
      const up = p.up, tp = p.tap * Math.max(0, Math.sin(now * 7)) * 3; if (!C) samson(200, lerp(240, 236, up), { face: p.turn > 0.5 ? 1 : D ? -1 : 1, now, sit: 1 - up, seat: 26, nod: 0.06 * p.turn, h1: p.cup > 0.02 ? [lerp(20, 17, p.cup), lerp(-40, -62, p.cup)] : up > 0.02 ? [lerp(20, 32, up), lerp(-40, -72 - Math.sin(now * 1.6) * 3, up)] : [27, -34 - tp], h2: [22, -32], breath: br(now) }); if (!C) cup(p.cup > 0.02 ? 200 + 21 * 1.1 : 176, p.cup > 0.02 ? 240 - 60 * 1.1 : 208);
      box(-330, 206, 1060, 9, '#8f5a3c', 3); box(-330, 214, 1060, 16, '#74452f'); for (let n = 0; n < 13; n++) { const x = -300 + n * 82; if (Math.abs(x - 200) < 26) continue; oval(x, 205, 16, 4, '#c2713f'); oval(x, 203, 12, 3.4, n % 3 ? '#e0b26a' : '#a84f3a'); jar(x + 30, 207, 0.5, '#a8543a'); } if (p.tap > 0.02 && !C) { for (let n = 0; n < 4; n++) limb([[228, 202], [234 + n * 3, 206 - (n % 2 ? tp : 3 - tp)]], SAMSON.samsonboy.skin, 3); }
      if (!C) { for (let n = 0; n < 14; n++) { const x = 200 + (n < 7 ? -1 : 1) * (84 + (n % 7) * 40); if (B.set === 'feastB' && x < 330 && x > 40) continue; guest(x, 272, n + 3, now + 1, p.laugh, p.glum); } }
      if (B.set === 'feastB') [['phil2', 62], ['phil3', 92], ['phil1', 126]].forEach(([w, x], n) => person(w, x, 254 - n * 2, { face: 1, breath: br(now, n), nod: -0.06, h1: n === 2 && p.say > 0.02 ? [lerp(8, 30, p.say), lerp(-42, -60 - Math.sin(now * 1.8) * 3, p.say)] : null }));
      if (C) { for (const [w, x, n] of [['phil3', 44, 0], ['phil2', 78, 1], ['phil1', 112, 2]]) person(w, x, 252, { face: 1, lean: -0.08, breath: br(now, n), nod: 0.12 }); samson(262, 254, { face: -1, now, lean: 0.12, h1: [36, -48 - 8 * Math.max(0, Math.sin(now * 2.4))], h2: [26, -52], sway: 2, breath: Math.sin(now * 3) }); const h = B.at.startsWith('一套') ? Math.min(9, s * 1.9) : 9, col = ['#f1ead8', '#3f8f93', '#c2563a', '#f1ead8', '#e0b060', '#7a6aa0', '#f1ead8', '#a8485a', '#6f8a5a']; for (let n = 0; n < Math.floor(h); n++) { const x = 178 + (RN[n + 5] - 0.5) * 50 * (1 - n * 0.07), y = 260 - n * 4.6; robe(x, y, 1.15, col[n], 0.42, (RN[n] - 0.5) * 2.4); } const fl = h % 1; if (h < 9) { const n = Math.floor(h); robe(lerp(226, 178, fl), lerp(196, 260 - n * 4.6, fl) - Math.sin(Math.PI * fl) * 14, 1.05, col[n], 0.8, now * 4); } } });
  };
  const yard = ({ now, p, B }) => {
    const v = cam(p, now), T = p.tell > 0.5, nx = p.near * 12; sky('dawn', v, now, { hills: ['#a87f92', '#8a6a80'], y: 196 });
    lens(v, 1, () => { flat(222, '#6a4a4c'); box(-1500, 116, 1640, 122, '#8a6458'); box(-1500, 108, 1640, 11, '#6d4a44'); box(286, 70, 1500, 168, '#a07860'); box(280, 60, 1500, 13, '#7d5a4a'); box(306, 134, 52, 104, T ? '#ffc878' : '#4a2f30', 3); if (T) glow(330, 190, 90, 0.4); box(388, 104, 34, 30, '#ffc878', 3); glow(405, 120, 60, 0.4); jar(272, 240, 0.8);
      const tx = 144 + nx, flick = Math.sin(now * 9) * 1; if (!T) { glow(tx + 26, 136, 170, 0.5, '255,150,70'); }
      person('phil3', 64, 246, { face: 1, breath: br(now), nod: T ? 0.12 : 0 }); person('phil2', 104 + nx * 0.5, 248, { face: 1, breath: br(now, 1), lean: 0.05, h1: T ? null : [26, -58] }); person('phil1', tx, 250, { face: 1, lean: T ? 0.12 : 0.1, breath: br(now, 2), h1: T ? [10, -42] : [26, -72 + flick] }); if (!T) { limb([[tx + 27, 184], [tx + 29, 142]], '#6b4630', 5); blaze(tx + 29, 145, 17, 34, now); }
      person('timnahwife', T ? 200 : 226 + nx * 0.4, 250, { face: -1, lean: T ? 0.08 : -0.12, nod: T ? 0.16 : 0.04, h1: T ? [20, -72] : [18, -62], h2: T ? [9, -44] : [15, -50], breath: T ? br(now) : Math.sin(now * 5) * 1.1 }); });
  };
  const room = ({ now, p }) => {
    const v = cam(p, now), sob = Math.sin(now * 5) * 1.2; wash(['#33243c', '#553a4c', '#735048']);
    lens(v, 1, () => { box(-1600, 232, 3600, 700, '#4a3034'); for (let k = -6; k < 10; k++) box(k * 150 - 50, -400, 14, 640, '#452f40'); box(-1600, 40, 3600, 13, '#3d2836');
      // 左边门帘后面是宴席的亮光和人影
      box(36, 84, 78, 150, '#f0b060', 3); glow(75, 160, 120, 0.4, '255,186,100'); for (let n = 0; n < 3; n++) { const b = Math.abs(Math.sin(now * 3 + n)) * 3, x = 52 + n * 22; oval(x, 142 - b, 7, 8, '#a8623c'); box(x - 9, 151 - b, 18, 80, '#a8623c', 7); limb([[x + 6, 164 - b], [x + 13, 150 - b]], '#a8623c', 4); } fade(0.62, () => { for (let n = 0; n < 6; n++) box(36 + n * 13, 84, 8, 150, n % 2 ? '#c96a4c' : '#b8573f'); }); limb([[30, 84], [120, 84]], '#2f1f2a', 6);
      box(280, 206, 40, 30, '#5f3f3c', 3); oil(300, 205, 1.1, now, 1); glow(290, 188, 150, 0.35); box(128, 234, 210, 7, '#8f3f4c', 3); for (let n = 0; n < 10; n++) limb([[140 + n * 20, 235], [140 + n * 20, 240]], '#e0b060', 2); box(236, 220, 40, 24, '#5f3f3c', 3);
      person('timnahwife', 168, 246, { face: 1, sit: 1, seat: 13, lean: 0.16 + 0.12 * p.plead, nod: lerp(0.4, 0.12, p.plead), h1: [lerp(21, 38, p.plead), lerp(-56, -44, p.plead)], h2: [20, -57], breath: sob });
      const q = p.soft * Math.sin(now * 1.4) * 2; samson(256, 246, { face: -1, now, sit: 1, seat: 26, lean: 0.08 + 0.1 * p.soft, nod: 0.12 + 0.12 * p.soft, h1: p.soft > 0.02 ? [lerp(17, 33, p.soft) + q, lerp(-37, -44, p.soft) + q * 0.6] : null, h2: p.soft > 0.02 ? [lerp(12, 28, p.soft) - q, lerp(-34, -34, p.soft)] : null, breath: br(now) });
      if (p.plead > 0.3) for (let n = 0; n < 2; n++) { const u = ov(now * 0.45 + n / 2); fade(p.plead * Math.sin(Math.PI * u), () => oval(184 + n * 2, 188 + u * 34, 1.3, 2.3, '#cfe6f2')); } });
  };
  const clothes = ({ now, p }) => {
    const v = cam(p, now); wash(['#5a3440', '#8a5248', '#b57a54']);
    lens(v, 1, () => { box(-1600, 226, 3600, 700, '#6b4238'); glow(200, 150, 220, 0.4); for (let k = -4; k < 9; k++) cloths(-150 + k * 74 + 40, 214, 1.1, 5 + (((k % 3) + 3) % 3)); box(-1600, 212, 3600, 18, '#8f5a3c', 2); for (let k = -3; k < 7; k++) cloths(-10 + k * 78, 262, 1.2, 4 + (((k * 2) % 3) + 3) % 3); oil(204, 128, 1.1, now, 1); limb([[204, -300], [204, 118]], '#4a2c34', 2); });
  };
  return {
    street({ now, p, B }) {
      const v = cam(p, now), mv = Math.abs(p.sx - B.p.sx) > 3; sky('day', v, now, { hills: ['#a5b49a', '#8fa37c'], y: 196 });
      lens(v, 1, () => { flat(222, '#d3b98a'); for (const [x, w, h, c, d] of [[-420, 150, 130, '#d8b48a', '#b99268'], [-250, 130, 160, '#cfa27e', '#ad8060'], [-100, 150, 140, '#e0c094', '#bf9b70'], [70, 110, 166, '#cfa27e', '#ad8060'], [200, 140, 136, '#dcb88c', '#ba9468'], [360, 120, 164, '#c99a78', '#a87a5c'], [500, 160, 140, '#e0c094', '#bf9b70'], [680, 220, 156, '#cfa27e', '#ad8060']]) { box(x, 232 - h, w, h, c); box(x + w - 26, 232 - h, 26, h, d); box(x - 5, 226 - h, w + 10, 9, d, 2); box(x + 22, 176, 26, 56, '#5a3a34', 3); box(x + 64, 160, 18, 20, '#5a3a34', 2); }
        for (const [x, c, d] of [[196, '#c2486a', '#f1dcc0'], [-70, '#2e6e72', '#f1dcc0'], [380, '#d29a4a', '#f1dcc0']]) { for (let n = 0; n < 6; n++) poly([[x + n * 18, 140], [x + n * 18 + 18, 140], [x + n * 20 - 2 + 20, 162], [x + n * 20 - 4, 162]], n % 2 ? c : d); limb([[x + 2, 160], [x + 2, 236]], '#7a5438', 3); limb([[x + 112, 160], [x + 112, 236]], '#7a5438', 3); }
        const t = now * 4.4; [['phil2', 0.1, 1], ['woman2', 0.55, -1], ['phil3', 0.8, 1]].forEach(([w, o, d], n) => { const u = ov(now * 0.02 + o), [lo, hi] = n === 2 ? [390, 760] : [-330, 96], x = d > 0 ? lerp(lo, hi, u) : lerp(hi, lo, u); person(w, x, 236, { k: 0.88, face: d, step: t + n }); });
        box(238, 218, 74, 8, '#8f5a3c', 2); box(242, 226, 66, 18, '#74452f'); for (let n = 0; n < 6; n++) oval(248 + n * 11, 215, 6, 5, n % 2 ? '#c2563a' : '#e0b060'); jar(300, 219, 0.7);
        person('timnahwife', 226, 250, { face: p.see > 0.5 ? -1 : 1, nod: lerp(0.3, -0.03, p.see), lean: lerp(0.12, 0, p.see), h1: [lerp(24, 13, p.see), lerp(-38, -45, p.see)], h2: [lerp(20, 10, p.see), -42], breath: br(now) });
        samson(p.sx, 254, { face: 1, now, step: mv ? now * 5 : null, breath: br(now) }); });
    },
    home({ now, p }) {
      const v = cam(p, now); wash(['#93704f', '#bb9268', '#cda577']);
      lens(v, 1, () => { box(-1600, 230, 3600, 700, '#84603f'); limb([[-1600, 230], [1900, 230]], '#6d4d33', 3); for (let k = -6; k < 10; k++) box(k * 150 - 30, -400, 18, 456, '#7a5538'); box(-1600, 44, 3600, 14, '#6d4a31'); box(318, 92, 40, 40, '#b7dbe0', 5); g.beginPath(); g.roundRect(318, 92, 40, 40, 5); g.strokeStyle = '#6d4a31'; g.lineWidth = 5; g.stroke(); poly([[318, 132], [358, 132], [292, 244], [214, 244]], 'rgba(255,238,190,.17)'); box(20, 150, 62, 7, '#64452d', 2); jar(36, 150, 0.6, '#b0653a'); jar(64, 150, 0.5, '#c98a4a'); box(84, 233, 260, 7, '#a65a48', 3); for (let n = 0; n < 13; n++) limb([[96 + n * 20, 234], [96 + n * 20, 239]], '#eccb88', 2);
        person('manoahwife', 212, 238, { face: -1, sit: 1, seat: 18, lean: 0.04, nod: -0.14, h1: [15, -30], breath: br(now, 1) });
        const st = p.stop; person('manoah', 288, 242, { face: -1, sit: 1, seat: 18, nod: -0.1 * st, h1: [lerp(24, 27, st), lerp(-40 - Math.max(0, Math.sin(now * 1.6)) * 12, -46, st)], breath: br(now) }); const hx = 288 - lerp(24, 27, st), hy = 242 + lerp(-40 - Math.max(0, Math.sin(now * 1.6)) * 12, -46, st); oval(hx - 3, hy - 3, 8, 4.4, '#e0b26a', 0.3); oval(248, 240, 22, 5, '#c2713f'); oval(248, 237, 17, 4.4, '#e0b26a'); oval(246, 233, 14, 4, '#d2a058');
        samson(140, 244, { face: 1, now, h1: p.ask > 0.02 ? [lerp(8, 34, p.ask), lerp(-42, -62 - Math.sin(now * 1.8) * 3, p.ask)] : null, breath: br(now) }); });
    },
    /** 夜里的亭拿，上面有光。没有解释 */
    over({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#26305c', '#1e2750'], y: 204 });
      lens(v, 1, () => { flat(222, '#2f3450'); town(236, 236, 1.05, 1, '#5a5272', '#6b6284', '#4b4464'); S.above(236, 176, 0.9 * p.light, now); vrow(282, 0.7, now, 0, 0, '#34506a', '#28405a'); });
    },
    road, roadB: road, roadC: road, vines, vinesB: vines, vinesC: vines, bones, bonesB: bones,
    talk({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 128, 16], hills: ['#c08a80', '#93687a'], y: 196 });
      lens(v, 1, () => { flat(222, '#c09a74'); house(330, 236, 2.4, 1, '#d2a884', '#ac8264'); limb([[96, 240], [100, 96]], '#6b4a34', 5); limb([[262, 240], [262, 96]], '#6b4a34', 5); limb([[84, 98], [274, 98]], '#6b4a34', 5); for (let n = 0; n < 17; n++) oval(88 + n * 11.4, 96 + (RN[n] - 0.5) * 14, 12, 8, n % 2 ? '#5f8f4a' : '#77a656'); for (const x of [122, 166, 214, 248]) cluster(x, 108, 1); box(132, 224, 136, 8, '#8f6a4c', 3); box(140, 232, 10, 18, '#74523a'); box(250, 232, 10, 18, '#74523a'); jar(284, 246, 0.8);
        samson(168, 250, { face: 1, now, sit: 1, seat: 26, h1: [27, -46 - Math.sin(now * 1.7) * 3], breath: br(now) }); person('timnahwife', 232, 250, { face: -1, sit: 1, seat: 26, nod: 0.05, h1: [20, -40], breath: br(now, 1) }); });
    },
    /** 近景：一只手捧着蜜 */
    honey({ now, p }) {
      const v = cam(p, now), SK = '#a2653d', SD = '#874f2e'; wash(['#e8d79a', '#e6c77e', '#cfa75e']);
      lens(v, 1, () => { glow(200, 130, 230, 0.6, '255,232,160'); for (let n = 0; n < 12; n++) oval(-300 + n * 90, 40 + RN[n] * 60, 60, 30, 'rgba(120,150,80,.28)');
        limb([[-200, 330], [40, 232], [96, 196]], '#d08a3c', 62); limb([[30, 236], [120, 186]], SK, 44); limb([[52, 204], [72, 244]], '#e8cf9a', 9);
        for (let n = 0; n < 4; n++) limb([[190, 178 + n * 7], [258 + n * 4, 172 + n * 10], [292 - n * 4, 150 + n * 13]], n % 2 ? SD : SK, 19); g.beginPath(); g.moveTo(106, 168); g.quadraticCurveTo(190, 150, 262, 170); g.quadraticCurveTo(268, 222, 190, 226); g.quadraticCurveTo(120, 226, 100, 206); g.closePath(); g.fillStyle = SK; g.fill();
        g.beginPath(); g.moveTo(122, 168); g.quadraticCurveTo(140, 112, 200, 116); g.quadraticCurveTo(256, 118, 266, 166); g.quadraticCurveTo(200, 194, 122, 168); g.fillStyle = AMB; g.fill(); g.beginPath(); g.moveTo(142, 156); g.quadraticCurveTo(156, 124, 196, 126); g.quadraticCurveTo(166, 136, 158, 160); g.closePath(); g.fillStyle = AMB2; g.fill(); for (let n = 0; n < 7; n++) { const u = 176 + (n % 4) * 18 + (n > 3 ? 9 : 0), w = 138 + (n > 3 ? 15 : 0); g.beginPath(); for (let q = 0; q < 6; q++) { const t = (q * Math.PI) / 3 + Math.PI / 6; q ? g.lineTo(u + Math.cos(t) * 8, w + Math.sin(t) * 8) : g.moveTo(u + Math.cos(t) * 8, w + Math.sin(t) * 8); } g.closePath(); g.fillStyle = n % 3 ? '#c67c1e' : '#f4b544'; g.fill(); }
        limb([[112, 178], [140, 146], [168, 140]], SK, 19); for (const [x, y, o] of [[164, 222, 0], [204, 224, 0.4], [244, 206, 0.7], [278, 190, 0.2]]) { const u = ov(now * 0.3 + o), l = 12 + 26 * u; limb([[x, y - 26], [x, y + l]], AMB, 5); oval(x, y + l, 4.6, 6.4, AMB); const f = ov(now * 0.55 + o); oval(x, y + 36 + f * 110, 3.4, 5.2, `rgba(232,160,46,${1 - f})`); }
        for (let n = 0; n < 3; n++) { const t = now * 1.4 + n * 2; const bx = 290 + Math.cos(t) * 40 - n * 90, by = 86 + Math.sin(t * 1.5) * 16; oval(bx, by, 8, 5.4, '#e6a427'); for (const u of [-3, 2]) box(bx + u, by - 5, 2.6, 10, '#3a2418', 1); oval(bx - 1, by - 7, 7, 3.6, 'rgba(255,255,255,.75)', 0.4); } });
    },
    feast, feastB: feast, feastC: feast, clothes, clothesB: clothes, yard, yardB: yard,
    /** 从外面看：父亲在亮着的窗里添菜 */
    window({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#a87f92', '#8a6a80'], y: 196 });
      lens(v, 1, () => { box(-1600, 40, 3600, 900, '#8a6054'); box(-1600, 26, 3600, 18, '#6a4640'); for (let n = 0; n < 30; n++) box(-300 + RN[n] * 1000, 56 + RN[n + 40] * 200, 30, 6, 'rgba(60,34,36,.2)', 2); glow(214, 146, 200, 0.55, '255,190,110'); box(110, 80, 208, 130, '#5a3832', 5); g.save(); g.beginPath(); g.rect(120, 90, 188, 112); g.clip(); box(120, 90, 188, 112, '#f0b566'); box(120, 176, 188, 30, '#a5653f'); oil(276, 116, 0.8, now, 1); limb([[276, 80], [276, 108]], '#7a4a34', 2); for (const [x, n] of [[142, 1], [282, 4], [254, 2]]) guest(x, 188, n, now, 0.2, 0); const q = Math.max(0, Math.sin(now * 1.5)); person('timnahfather', 218, 250, { face: -1, lean: 0.34 + 0.12 * q, h1: [38, -56 - 6 * q], h2: [32, -54], k: 1.05 }); oval(176, 188 - 5 * q, 13, 4, '#c2713f'); oval(158, 190, 13, 4, '#c2713f'); oval(158, 187, 10, 3, '#f0d9a0'); g.restore(); limb([[214, 88], [214, 100]], '#5a3832', 4);
        person('timnahwife', 74, 262, { k: 1.2, face: 1, nod: -0.04, h1: [15, -66], h2: [12, -50], breath: Math.sin(now * 4) }); });
    },
    room,
    /** 那句比方：别人的小母牛，耕自己的地 */
    plow({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 70, 15], hills: ['#a9a08c', '#8a9470'], y: 194 });
      lens(v, 1, () => { flat(210, '#a87c4c'); for (let r = 0; r < 6; r++) limb([[-1500, 222 + r * 12], [1900, 222 + r * 12]], r % 2 ? '#8f6438' : '#bb9058', 5); const x = 214 + Math.sin(now * 0.3) * 8, w = now * 4;
        put(x + 40, 244, 1.2, () => { [[-22, 0], [16, 1.6], [-16, 3.1], [22, 4.7]].forEach(([u, o], n) => { const q = Math.sin(w + o) * 6; limb([[u, -26], [u + q * 0.4, -13], [u + q, 0]], n < 2 ? '#a06a40' : '#bd8250', 6); }); oval(0, -36, 31, 14, '#bd8250'); oval(-8, -38, 11, 8, '#e9d6b4'); limb([[24, -40], [36, -52]], '#bd8250', 13); oval(44, -53, 11, 7.4, '#bd8250', 0.3); oval(52, -50, 5, 4.4, '#e0b99a'); limb([[38, -59], [38, -67]], '#efe6cf', 3); limb([[34, -57], [27, -56]], '#a06a40', 4); limb([[-30, -42], [-38, -24], [-36, -12]], '#a06a40', 3); limb([[22, -56], [28, -36]], '#6b4630', 6); });
        limb([[x + 66, 190], [x - 24, 216], [x - 52, 250]], '#6b4630', 5); limb([[x - 40, 232], [x - 72, 196]], '#6b4630', 4.4); poly([[x - 58, 244], [x - 44, 246], [x - 40, 262]], '#c9d0d4');
        person('phil1', x - 104, 250, { face: 1, lean: 0.2, step: w * 0.9, h1: [32, -54], h2: [28, -52] }); samson(400, 226, { k: 0.6, face: -1, now, breath: br(now) }); });
    },
    /** 海边的城。只画他走过去的样子 */
    sea({ now, p, B }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 164, 20], hills: null });
      lens(v, 1, () => { box(-1600, 186, 3600, 60, '#5b4a78'); for (let n = 0; n < 26; n++) { const x = -420 + n * 46, y = 192 + RN[n] * 30; limb([[x + Math.sin(now * 0.8 + n) * 6, y], [x + 22 + Math.sin(now * 0.8 + n) * 6, y]], `rgba(255,196,140,${0.2 + 0.3 * RN[n + 9]})`, 1.8); } poly([[-1500, 246], [-60, 238], [180, 214], [420, 204], [1900, 200], [1900, 1000], [-1500, 1000]], '#7a5a58'); town(338, 218, 1.15, 1, '#8a5f5c', '#a07268', '#6f4a50'); poly([[60, 300], [130, 300], [336, 219], [324, 219]], '#a5806c'); const mv = Math.abs(p.sx - B.p.sx) > 2, u = cl((p.sx - 110) / 104); samson(p.sx, lerp(276, 250, u), { k: lerp(0.86, 0.66, u), face: 1, now, step: mv ? now * 5 : null, sway: 2, lean: 0.1 }); for (let n = 0; n < 5; n++) { const x = ov(now * 0.02 + n * 0.2) * 700 - 150, y = 70 + RN[n] * 50, w = Math.sin(now * 5 + n) * 3; limb([[x - 6, y - w], [x, y], [x + 6, y - w]], '#3f2a4a', 1.8); } });
    },
    climb({ now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#3a4456', '#303a4c'], y: 200 });
      lens(v, 1, () => { poly([[-1500, 330], [0, 290], [200, 240], [360, 190], [560, 150], [1900, 60], [1900, 1100], [-1500, 1100]], '#4a4e4a'); poly([[-60, 330], [30, 330], [220, 250], [372, 200], [364, 196], [200, 246]], '#7a7264'); tree(80, 270, 0.9, '#34504a', '#283f3c'); house(392, 194, 0.9, 1, '#7f7468', '#655c54'); for (let n = 0; n < 34; n++) { const x = -120 + n * 18, y = 296 - Math.max(0, x) * 0.24 + RN[n] * 30; limb([[x, y], [x - 9 + Math.sin(now * 4 + n) * 2, y - 11]], '#66705c', 2); }
        samson(216, 249, { k: 0.95, face: 1, now, step: now * 6.4, lean: 0.24, hang: 0.4, sway: 2, h1: [15, -44], h2: [-6, -42] }); });
    },
    late({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 20, 11], hills: ['#26305c', '#1e2750'], y: 200 });
      lens(v, 1, () => { flat(226, '#4a3a48'); box(110, 78, 260, 156, '#8a6458'); box(102, 68, 276, 13, '#6a4844', 2); box(196, 124, 88, 110, '#ffc878', 3); glow(240, 180, 150, 0.55, '255,190,110'); box(138, 116, 30, 28, '#ffc878', 3); box(312, 116, 30, 28, '#ffc878', 3); poly([[196, 234], [284, 234], [330, 300], [140, 300]], 'rgba(255,200,120,.28)'); for (const x of [120, 174, 296, 360]) oil(x, 66, 0.7, now, 1);
        person('timnahfather', 170, 244, { face: 1, h1: [26, -58], breath: br(now) }); person('timnahwife', 218, 246, { face: 1, nod: 0.34, h1: [13, -42], h2: [10, -40], breath: br(now, 1) }); person('phil1', 272, 246, { face: -1, h1: [25, -50], breath: br(now, 2) }); box(60, 230, 60, 8, '#5f3f3c', 2); box(66, 238, 6, 14, '#4a3030'); box(108, 238, 6, 14, '#4a3030'); jar(82, 230, 0.5); oval(104, 229, 9, 3, '#c2713f'); });
    },
  };
};

export const createFilm = (g, opts = {}) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
