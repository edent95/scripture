// 《路得记》第 3 章，「讲成故事」的写法：婆婆出了一个冒险的主意，路得夜里一个人走进打谷场，开了口，抱着六份大麦回来，然后只能等。
// 写得端正：两个人之间一直隔着一片衣角。镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加路得夜里披着披肩的样子。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const SHAWL = '#8d4660', SHAWL2 = '#6f344b', GRAIN = '#e2b95c', GRAIN2 = '#c4953f';
const DARK = { skin: '#1b1930', hair: '#1b1930', top: '#1b1930', edge: '#1b1930', cloth: '#1b1930', shade: '#161427', sash: '#1b1930', far: '#1b1930', wrap: '#1b1930', band: '#1b1930', gown: 1 };
const MORE = { ruthcloak: { ...FOLK.ruth, wrap: SHAWL, band: '#e8cf9a', veil: SHAWL }, nobody: DARK };

const HOME = { cx: 190, cy: 150, z: 1.2, night: 0, lamp: 0, rx: 226, rf: -1, rs: 0, nx: 130, nf: 1, ns: 0, cloak: 0, water: 0, fix: 0, load: 0, pile: 0, scoop: 0, nod: 0, talk: 0, sun: 0 };
const FLOOR = { cx: 60, cy: 150, z: 0.9, night: 1, dawn: 0, fire: 1, work: 1, lie: 0, up: 0, stand: 0, rx: 400, rl: 0, rk: 0, hold: 0, bow: 0, cloak: 1, load: 0, pour: 0, open: 0, gone: 0, swear: 0 };
const START = {
  field: { cx: 190, cy: 150, z: 1, cut: -60, bare: 0, drop: 0, rx: 150 },
  // 同一个地方分几个名字，只为了换回来时不从头演：起始样子不同，画法是同一个
  home: HOME, homeS: { ...HOME, ns: 1, rs: 1, rx: 222, nx: 134 }, homeT: { ...HOME, nx: 122, rx: 250, rf: 1, sun: 1, cx: 250 }, homeN: { ...HOME, night: 0.8, lamp: 1, rx: 312, load: 1, nx: 138 }, homeP: { ...HOME, night: 0.5, lamp: 1, pile: 1, ns: 1, nx: 146, rx: 292, z: 1.9 },
  floor: FLOOR, floorD: { ...FLOOR, night: 0, cx: 40, rx: 900 }, floorF: { ...FLOOR, fire: 0.8, work: 0, lie: 1, rx: 392, cx: 20, cy: 160, z: 1.05 }, floorE: { ...FLOOR, night: 0.75, fire: 0.4, work: 0, lie: 1, rx: 900, cx: 160, z: 1.1 }, floorL: { ...FLOOR, fire: 0.05, work: 0, lie: 1, rx: 322, cx: 262, cy: 170, z: 1.35 }, floorT: { ...FLOOR, fire: 0.04, work: 0, lie: 1, up: 1, rk: 1, rx: 276, hold: 0.4, cx: 226, cy: 168, z: 1.5 },
  slope: { cx: 120, cy: 130, z: 1, x: 90, dawn: 0, load: 0 },
  steps: { go: 0, cx: 200, cy: 150, z: 1 },
  slopeup: { cx: 330, cy: 160, z: 1.1, x: 380, dawn: 0.6, load: 1 },
  other: { cx: 260, cy: 150, z: 1, boaz: 0, near: 0 },
  back: { cx: 200, cy: 150, z: 1.1 },
  gate: { cx: 200, cy: 130, z: 0.8, sit: 0 },
};
export const BEATS = chain(START, [
  ['路得把捡麦穗的篮子挂回墙上', 'home', 6, { rx: 206, nx: 116, cx: 176, cy: 142, z: 1.45 }],
  ['她是从摩押来的外族人', 'field', 7, { cx: 170, cy: 156, z: 1.25, rx: 175, cut: 60 }],
  ['现在田里空了', 'field', 6, { cx: 230, cy: 140, z: 0.75, cut: 900, bare: 1, rx: 215 }],
  ['我不是该给你找个安稳的归宿', 'home', 6, { cx: 180, cy: 152, z: 1.55, ns: 1, rs: 1, rx: 222, nx: 134, talk: 1 }],
  ['路得等着她往下说', 'home', 5, { cx: 222, cy: 172, z: 2.3, talk: 0.4 }],
  ['故意掉几把麦穗给她捡', 'field', 7, { cx: 250, cy: 152, z: 1.3, drop: 1, cut: 330, rx: 222 }],
  ['他今夜要在打谷场上扬大麦', 'floorD', 7, { cx: -50, cy: 142, z: 1.15, night: 0, rx: 900 }],
  ['拿俄米搬来一罐水', 'homeS', 6, { cx: 170, cy: 168, z: 1.7, water: 1, rx: 222, rs: 1, nx: 128, ns: 0, talk: 0.6 }],
  ['要等他吃完，喝完，躺下', 'floorE', 8, { cx: 190, cy: 176, z: 1.5, night: 0.75, fire: 0.2, work: 0, lie: 1, rx: 900 }],
  ['路得看着门外', 'homeT', 6, { cx: 300, cy: 150, z: 1.45, rf: 1, rx: 262, nx: 120, sun: 1, nod: 0.05 }],
  ['拿俄米替她把披肩拉好', 'homeT', 6, { cx: 196, cy: 142, z: 2.1, rx: 220, rf: -1, nx: 172, fix: 1, cloak: 1, sun: 1 }],
  ['天黑了，她一个人走下坡去', 'slope', 8, { x: 330, cx: 260, cy: 150, z: 0.95 }],
  ['打谷场上还亮着火', 'floor', 7, { cx: -40, cy: 140, z: 0.95 }],
  ['路得停在暗处，没有走近', 'floor', 6, { cx: 330, cy: 158, z: 1.4, rx: 392 }],
  ['波阿斯吃了，喝了', 'floorF', 7, { cx: 150, cy: 178, z: 1.6, fire: 0.6 }],
  ['火小下去，说话声也没有了', 'floorF', 6, { cx: 170, cy: 120, z: 0.68, fire: 0.06 }],
  ['路得脱下鞋，提在手里', 'steps', 6, { go: 0, cx: 215, cy: 140, z: 1.15 }],
  ['一步。麦秆响了一声', 'steps', 7, { go: 1, cx: 190, cy: 170, z: 1.5 }],
  ['她掀开他脚边的衣角', 'floorL', 8, { cx: 232, cy: 184, z: 1.8, rx: 276, rk: 1, fire: 0.04, hold: 1, lie: 1, work: 0 }],
  ['头顶全是星星', 'floorL', 7, { cx: 240, cy: 118, z: 1.1, rl: 1, rk: 0, hold: 0 }],
  ['到了半夜，波阿斯猛地一惊', 'floorL', 5, { cx: 170, cy: 178, z: 1.75, up: 1 }],
  ['有一个人躺在他脚边', 'floorL', 5, { cx: 268, cy: 200, z: 2.5 }],
  ['太黑了，看不清是谁', 'floorL', 5, { cx: 208, cy: 172, z: 1.7, rl: 0, rk: 1 }],
  ['她的声音很小', 'floorL', 5, { cx: 266, cy: 178, z: 2.5, bow: 0.3 }],
  ['请你用你的衣角盖住你的女仆', 'floorL', 8, { cx: 218, cy: 184, z: 2, hold: 1, bow: 0 }],
  ['路得攥着那片衣角，等着', 'floorL', 6, { cx: 236, cy: 200, z: 3.1, bow: 0.4 }],
  ['他没有喊人', 'floorL', 6, { cx: 196, cy: 172, z: 1.75, bow: 0.15 }],
  ['她本来可以去找年轻人', 'field', 7, { cx: 330, cy: 152, z: 1.05, cut: 900, rx: 250, drop: -1 }],
  ['你说的一切，我都会为你做', 'floorT', 6, { cx: 232, cy: 184, z: 2.05, rk: 1, up: 1, rx: 276, lie: 1, work: 0, fire: 0.04, hold: 1 }],
  ['你是个能干又有品格的女人', 'floorT', 6, { cx: 262, cy: 172, z: 2.1, hold: 0.4, bow: -0.12 }],
  ['路得的手刚松开', 'other', 7, { cx: 280, cy: 156, z: 1.25 }],
  ['谁就排在最前面', 'other', 7, { cx: 226, cy: 150, z: 1.05, boaz: 1 }],
  ['到了早上，要先去问他', 'other', 6, { cx: 296, cy: 152, z: 1.9, boaz: 1, near: 1 }],
  ['我指着活着的耶和华发誓', 'floorT', 7, { cx: 212, cy: 158, z: 1.5, rk: 1, up: 1, rx: 276, lie: 1, work: 0, fire: 0.03, hold: 0, swear: 1 }],
  ['她往后的日子，就看那一句话', 'floorT', 6, { cx: 272, cy: 170, z: 2.4, bow: 0.35, swear: 0 }],
  ['她又在他脚边躺下', 'floorT', 7, { cx: 210, cy: 110, z: 0.8, rl: 1, rk: 0, up: 0, bow: 0, dawn: 0.12 }],
  ['天还没亮，人站在对面', 'floorT', 6, { cx: 260, cy: 162, z: 1.2, rl: 0, rk: 0, up: 1, stand: 1, dawn: 0.45, rx: 312 }],
  ['把你身上披的披肩拿来', 'floorT', 6, { cx: 262, cy: 164, z: 1.55, cloak: 0, open: 1, dawn: 0.55, rx: 300 }],
  ['路得张开披肩，抓紧两个角', 'floorT', 8, { cx: 268, cy: 188, z: 2.5, pour: 1, load: 0.5, dawn: 0.62 }],
  ['一共六份，披肩沉得往下坠', 'floorT', 6, { cx: 274, cy: 184, z: 1.9, pour: 0, load: 1, dawn: 0.7 }],
  ['他把大麦放到她身上', 'slopeup', 7, { x: 170, cx: 150, cy: 134, z: 1.1, dawn: 0.8, load: 1, dir: -1 }],
  ['拿俄米屋里的灯还亮着', 'homeN', 6, { night: 0.8, lamp: 1, nx: 140, nf: 1, rx: 292, load: 1, cx: 200, cy: 146, z: 1.25 }],
  ['你是谁，我的女儿', 'homeN', 5, { cx: 206, cy: 146, z: 1.9, rx: 236, talk: 1, nx: 164 }],
  ['大麦哗地倒了一地', 'homeN', 7, { cx: 206, cy: 184, z: 1.6, load: 0, pile: 1, talk: 0, nod: 0.2, night: 0.65, rx: 270 }],
  ['说自己就是空着手回来的', 'back', 7, { cx: 205, cy: 142, z: 1.6 }],
  ['她捧起一把大麦', 'homeP', 7, { cx: 176, cy: 188, z: 2.7, night: 0.5, lamp: 1, pile: 1, ns: 1, rs: 0, nx: 146, rx: 292, scoop: 1, nod: 0.1 }],
  ['路得坐下来。从摩押走到伯利恒', 'homeP', 7, { cx: 236, cy: 168, z: 1.6, rs: 1, rx: 278, scoop: 0.2, night: 0.25, lamp: 0.6, sun: 1, nod: 0.12 }],
  ['太阳出来了。城门口', 'gate', 8, { cx: 214, cy: 146, z: 1.15, sit: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, stars, ridge, flat, sky, house, jar, rock, wheat, bush } = S;
  const sky2 = (v, h) => { lens(v, 0.28, () => ridge(190, 30, h[0], 0.011, 1)); lens(v, 0.45, () => ridge(200, 17, h[1], 0.017, 4)); };
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const basket = (x, y, k, full = 0, rot = 0) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, -14, 17, 17, 0, Math.PI, 0); g.strokeStyle = '#7a5230'; g.lineWidth = 3; g.stroke(); if (full) oval(0, -13, 15, 7 * full + 1, GRAIN); poly([[-18, -13], [18, -13], [13, 6], [-13, 6]], '#a8743f'); for (let n = 0; n < 3; n++) limb([[-17 + n, -9 + n * 5], [17 - n, -9 + n * 5]], '#855827', 1.6); limb([[-18, -13], [18, -13]], '#d3a363', 3); }, rot);
  /** 一堆麦粒 */
  const heap = (x, y, w, h) => { if (h < 1) return; const hump = (k, c) => { g.beginPath(); g.moveTo(x - (w / 2) * k, y); g.bezierCurveTo(x - w * 0.24 * k, y - h * 0.25 * k, x - w * 0.16 * k, y - h * k, x, y - h * k); g.bezierCurveTo(x + w * 0.16 * k, y - h * k, x + w * 0.24 * k, y - h * 0.25 * k, x + (w / 2) * k, y); g.closePath(); g.fillStyle = c; g.fill(); }; hump(1, GRAIN2); hump(0.86, GRAIN); for (let n = 0; n < 26; n++) { const u = RN[n + 100] * 2 - 1, q = 1 - Math.abs(u); oval(x + u * w * 0.34, y - 2 - h * q * 0.75 * RN[n + 130], 2, 1.1, n % 2 ? '#f3d58a' : '#b98936', 0.4); } };
  const sheaf = (x, y, k) => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; limb([[u * 10, 0], [u * 4, -24], [u * 17, -56 + Math.abs(u) * 7]], n % 2 ? '#d8a83e' : '#c0913a', 4); oval(u * 18, -60 + Math.abs(u) * 8, 3, 7, '#ecc868', u * 0.5); } limb([[-7, -24], [7, -24]], '#8a5a34', 4); });
  /** 躺着：头朝左，脸朝上，脚在 x */
  const lie = (who, x, y, a, breath) => fade(a, () => put(x, y, 1, () => person(who, 0, 0, { breath, h1: [9, -58], h2: [4, -44] }), -Math.PI / 2));
  /** 盖在身上的外衣：从 x0 到 x1 */
  const cover = (x0, x1, y, h, c, d, tip = null) => { const [tx, ty] = tip ?? [x1 + 6, y]; g.beginPath(); g.moveTo(x0, y); g.bezierCurveTo(x0 - 5, y - h * 0.8, x0 + 8, y - h * 1.05, lerp(x0, x1, 0.4), y - h); g.bezierCurveTo(lerp(x0, x1, 0.7), y - h * 0.8, x1 - 4, y - h * 1.05, tx, ty); g.lineTo(lerp(x1, tx, 0.4), y); g.closePath(); g.fillStyle = c; g.fill(); for (let n = 1; n < 4; n++) limb([[lerp(x0, x1, n / 4), y - h * 0.86], [lerp(x0, x1, n / 4) + 5, y - 2]], d, 2); limb([[x0 + 1, y - 1], [lerp(x1, tx, 0.4), y - 1], [tx, ty]], '#e8cf9a', 2); };
  /** 背着的一大包：用披肩包的 */
  const pack = (x, y, f) => put(x, y, 1, () => { oval(-17, -72, 17, 21, SHAWL2, 0.2); oval(-18, -74, 14, 18, SHAWL, 0.2); poly([[-14, -90], [-2, -92], [8, -78], [2, -74]], SHAWL); limb([[-28, -66], [-8, -58]], '#e8cf9a', 1.6); }, 0, f);
  const all = {
    /** 拿俄米的屋子 */
    home({ s, now, p, B }) {
      const v = cam(p, now), n = p.night, rf = p.rf < 0 ? -1 : 1, first = B.at.startsWith('路得把捡');
      wash(['#8d6a4c', '#a9825c', '#b98f66']);
      lens(v, 1, () => {
        box(-1600, 228, 3600, 700, '#7d5a40'); limb([[-1600, 228], [1900, 228]], '#694832', 3); for (let k = 0; k < 40; k++) box(-700 + RN[k] * 1700, -60 + RN[k + 40] * 270, 24, 4, 'rgba(90,60,38,.18)', 2);
        for (let k = -5; k < 9; k++) box(k * 150 - 30, -400, 20, 460, '#7a5338'); box(-1600, 46, 3600, 15, '#6b4730');
        // 门，外面是山坡
        g.save(); g.beginPath(); g.roundRect(318, 112, 66, 118, 10); g.clip(); box(300, 100, 100, 140, '#8fc0d4'); if (p.sun > 0) fade(p.sun, () => { const q = g.createLinearGradient(0, 110, 0, 210); q.addColorStop(0, '#7d4672'); q.addColorStop(0.6, '#df7f58'); q.addColorStop(1, '#f6c27a'); g.fillStyle = q; g.fillRect(300, 100, 100, 140); oval(352, 184, 11, 11, '#ffeebd'); }); fade(n, () => { box(300, 100, 100, 140, '#1a2350'); for (let k = 0; k < 9; k++) oval(322 + RN[k] * 60, 118 + RN[k + 9] * 60, 1, 1, '#f0ecff'); }); poly([[300, 204], [340, 192], [400, 200], [400, 240], [300, 240]], '#7a7a52'); g.restore();
        g.beginPath(); g.roundRect(318, 112, 66, 118, 10); g.strokeStyle = '#5f4130'; g.lineWidth = 7; g.stroke(); poly([[320, 231], [382, 231], [350, 262], [262, 262]], `rgba(255,214,150,${0.24 * (1 - n)})`);
        box(28, 168, 62, 7, '#5f4130', 2); jar(46, 168, 0.72, '#b0653a'); jar(72, 168, 0.6, '#c98a4a'); limb([[178, 72], [178, 84]], '#4a3020', 3);
        const up = first ? 1 - ramp(s, 1.6, 2.8) : 0; const lift = first ? 1 - ramp(s, 0.3, 1.6) : 0; if (!first) basket(178, 113, 1);
        box(100, 230, 176, 7, '#9a5a4a', 3); for (let k = 0; k < 9; k++) limb([[108 + k * 20, 231], [108 + k * 20, 236]], '#e0b878', 2);
        if (p.water > 0.02) fade(p.water, () => { jar(178, 238, 1, '#c2713f'); put(200, 238, 1, () => { oval(0, -6, 6, 6.5, '#6f9a96'); box(-2, -17, 4, 7, '#6f9a96', 1); limb([[-3, -17], [3, -17]], '#e8cf9a', 2); }); });
        if (p.pile > 0.02) heap(204, 240, 88 * p.pile, 30 * p.pile);
        dim(0.42 * n); glow(108, 160, 230, 0.55 * p.lamp, '255,190,110');
        const br = Math.sin(now * 1.3) * 0.5, ns = p.ns, rs = p.rs;
        const nh = p.fix > 0.02 ? [lerp(16, 41, p.fix), lerp(-44, -74, p.fix)] : p.scoop > 0.02 ? [lerp(20, 30, p.scoop), lerp(-22, -44, p.scoop)] : p.talk > 0.02 ? [lerp(16, 30, p.talk), lerp(ns > 0.5 ? -26 : -42, (ns > 0.5 ? -46 : -62) - Math.sin(now * 1.6) * 2, p.talk)] : null;
        person('naomi', p.nx, 234, { k: 0.98, face: p.nf, sit: ns, seat: 13, lean: 0.12 + p.scoop * 0.1, nod: p.nod + p.scoop * 0.25, h1: nh, h2: p.scoop > 0.02 ? [27, -41] : p.fix > 0.02 ? [36, -66] : null, breath: br });
        if (p.scoop > 0.3) { const hx = p.nx + 31 * 0.98, hy = 234 - 46 * 0.98; heap(hx, hy + 2, 20, 7); for (let k = 0; k < 7; k++) { const u = (((now * 0.8 + k / 7) % 1) + 1) % 1; oval(hx + 2 + Math.sin(k * 3) * 4, hy + 4 + u * 36, 1.2, 1.9, GRAIN); } }
        const who = p.cloak > 0.5 ? 'ruthcloak' : 'ruth', moving = Math.abs(p.rx - B.p.rx) > 3 && rs < 0.1;
        if (p.load > 0.5) pack(p.rx, 236, rf);
        person(who, p.rx, 236, { k: 1, face: rf, sit: rs, seat: 13, nod: p.nod, lean: first ? -0.03 : 0.05 + (p.pile > 0.1 && p.pile < 0.95 ? 0.4 : 0), step: moving ? now * 7 : null, h1: first ? [lerp(8, lerp(25, 30, lift), up), lerp(-40, lerp(-116, -62, lift), up)] : p.load > 0.5 ? [12, -72] : p.pile > 0.1 && p.pile < 0.95 ? [32, -46] : null, h2: p.load > 0.5 ? [9, -66] : null, breath: br });
        if (first) basket(lerp(178, 172, lift), lerp(113, 170, lift), 1);
        if (p.pile > 0.05 && p.pile < 0.97) { poly([[p.rx - 24, 176], [p.rx - 50, 190], [p.rx - 44, 208], [p.rx - 22, 196]], SHAWL); for (let k = 0; k < 16; k++) { const u = (((now * 1.4 + k / 16) % 1) + 1) % 1; oval(p.rx - 46 + RN[k] * 9, 200 + u * 34, 1.7, 2.6, GRAIN); } }
        else if (p.pile >= 0.97) { poly([[270, 240], [284, 234], [306, 236], [318, 241]], SHAWL); limb([[270, 240], [318, 241]], '#e8cf9a', 1.6); }
        dim(0.13 * n); if (p.lamp > 0.02) { box(98, 158, 22, 5, '#5f4130', 1); oil(108, 158, 0.9, now, p.lamp); }
      });
    },
    /** 波阿斯的田：收割的时候；和收完以后。drop 仆人故意掉麦穗；-1 是年轻人们站在田边 */
    field({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 40, 15], hills: ['#9db59a', '#8aa57e'], y: 196 });
      lens(v, 1, () => {
        flat(212, '#d8b565'); wheat(-420, 900, 226, 44, now, p.cut); flat(230, '#c9a052'); for (let n = 0; n < 60; n++) { const x = -480 + RN[n] * 1300, y = 236 + RN[n + 60] * 60; limb([[x, y], [x + 2, y - 7]], '#e6c878', 2); }
        const br = Math.sin(now * 1.2) * 0.5;
        if (p.drop < -0.2) { person('ruth', p.rx, 238, { face: -1, step: now * 4.4, nod: 0.15, h1: [16, -44] }); basket(p.rx - 17, 206, 0.8, 0.6); for (const [w, x, f, h] of [['servant', 330, -1, [24, -52]], ['man2', 372, -1, null], ['josephy', 424, -1, null]]) person(w === 'josephy' ? 'jacob' : w, x, 236, { face: f, k: 1, h1: h, breath: br }); return; }
        if (p.bare > 0.5) { for (const x of [-60, 60, 350, 470]) sheaf(x, 232, 0.7); person('ruth', p.rx, 238, { face: 1, nod: 0.25, h1: [15, -42] }); basket(p.rx + 17, 208, 0.8); return; }
        const swing = Math.sin(now * 2.2);
        if (p.drop < 0.2) { person('servant', p.cut + 62, 234, { face: 1, lean: 0.62, nod: 0.1, h1: [36 + swing * 6, -40], h2: [30, -36] }); limb([[p.cut + 98 + swing * 6, 195], [p.cut + 112 + swing * 6, 200], [p.cut + 118 + swing * 6, 210]], '#cfd6da', 3); }
        else {
          person('servant', 300, 234, { face: 1, step: now * 3, h1: [22, -52], h2: [-22, -40] }); limb([[322, 182], [334, 164]], GRAIN, 7); for (let n = 0; n < 6; n++) { const u = (((now * 0.6 + n / 6) % 1) + 1) % 1; put(276 - u * 5, 196 + u * 40, 1, () => { limb([[-5, 3], [6, -4]], '#c0913a', 1.8); oval(8, -5, 2.2, 4.6, '#f0cf74', 1); }, u * 3 + n); }
          person('boaz', 372, 232, { face: -1, h1: [30, -58], breath: br }); S.staff(384, 232, 78);
        }
        person('ruth', p.rx, 238, { face: 1, lean: 0.85 + 0.12 * Math.sin(now * 1.5), nod: 0.1, h1: [40, -10 - 8 * Math.max(0, Math.sin(now * 1.5))], h2: [16, -30] }); for (let n = 0; n < 4; n++) put(p.rx + 34 + n * 8, 240 + (n % 2) * 3, 1, () => { limb([[-6, 0], [6, -2]], '#a87a2c', 2); oval(8, -2.4, 4.4, 2.2, '#f0cf74'); }); basket(p.rx - 26, 240, 0.8, 0.7);
      });
    },
    /** 打谷场。麦堆在左，波阿斯睡在麦堆右头，路得从右边来 */
    floor({ s, now, p, B }) {
      const v = cam(p, now), d = p.dawn, n = p.night, H = ['#5a5478', '#474266'], more = () => lens(v, 0.12, () => { for (let k = 0; k < 220; k++) { const q = 0.7 + RN[k + 330] * 1.1; oval(-330 + RN[k + 200] * 1060, -150 + RN[k + 70] * 330, q, q, `rgba(255,248,224,${0.5 + 0.4 * Math.sin(now * 1.1 + k)})`); } });
      if (n < 0.99) sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: 200 });
      fade(n, () => { S.wash(['#0b0f2c', '#1a2350', '#3a3f70']); more(); sky2(v, H); });
      if (d > 0.01) fade(d * d, () => sky('dawn', v, now, { hills: ['#8a6a8a', '#6d5878'], y: 200 }));
      lens(v, 0.6, () => { flat(208, d > 0.3 ? '#7d6a72' : '#4c466a'); for (const x of [-120, 40, 470, 560]) bush(x, 212, 0.9, '#3f4a58'); });
      lens(v, 1, () => {
        flat(228, '#8f7550'); oval(140, 262, 430, 34, '#a98a5e'); for (let k = 0; k < 70; k++) { const x = -330 + RN[k] * 960, y = 236 + RN[k + 70] * 54, r = RN[k + 200] * 3; limb([[x, y], [x + Math.cos(r) * 9, y - Math.sin(r) * 3]], k % 2 ? '#d9b566' : '#c49c50', 1.8); }
        heap(48, 238, 236, 84); for (const x of [405, 440, 474]) sheaf(x, 236, 1.05); sheaf(424, 246, 0.95);
        // 左边：扬麦子的人、火
        const w = p.work;
        if (p.fire > 0.02) { limb([[-150, 240], [-118, 234]], '#4a3024', 6); limb([[-120, 241], [-152, 233]], '#4a3024', 6); blaze(-135, 238, 34, 46 * p.fire, now, cl(p.fire * 3)); }
        if (w > 0.05) fade(ramp(w, 0.1, 0.6), () => {
          const t = now * 1.5, q = Math.sin(t), up = Math.max(0, q); // 一锨一锨
          person('boaz', -52, 240, { face: 1, lean: lerp(0.35, -0.1, up), h1: [lerp(34, 31, up), lerp(-34, -66, up)], h2: [lerp(20, 20, up), lerp(-30, -52, up)] }); { const hx = -52 + lerp(34, 31, up), hy = 240 + lerp(-34, -66, up); limb([[-52 + 14, hy + 14], [hx + 20, hy - 9]], '#8a5a34', 3.4); poly([[hx + 16, hy - 13], [hx + 40, hy - 22], [hx + 43, hy - 14], [hx + 20, hy - 4]], '#a8743f'); }
          for (let k = 0; k < 34; k++) { const u = (((now * 0.48 + RN[k + 10]) % 1) + 1) % 1, x0 = 26 + RN[k + 60] * 34; oval(x0 + u * 20, 160 - Math.sin(u * Math.PI) * 76 * (0.6 + 0.4 * RN[k]) + u * 30, 1.9, 1.9, '#f3d58a'); oval(x0 + u * (90 + RN[k] * 130), 150 - Math.sin(u * 2.4) * 60 - u * 20, 2.6, 1, `rgba(250,232,180,${0.7 * (1 - u)})`); }
          person('servant', -196, 242, { face: 1, sit: 1, seat: 16, h1: [28, -44 + Math.sin(now * 2) * 5] }); person('man2', -92, 246, { face: -1, sit: 1, seat: 16, k: 0.96, h1: [26, -34] }); person('man', -238, 240, { face: 1, h1: [24, -58 + Math.sin(now * 2.4) * 4], h2: [18, -50] });
        });
        const f = p.fire; glow(-135, 215, 260, 0.35 * f, '255,160,80');
        dim((0.3 - 0.1 * f) * n * (1 - d * 0.75)); if (n > 0.5 && p.lie > 0.5) glow(230, 190, 170, 0.2 * (1 - d), '170,190,255');
        // 波阿斯：躺 → 坐起来 → 站着
        if (p.lie > 0.02 && p.gone < 0.5) fade(ramp(p.lie, 0.3, 0.9), () => {
          const u = p.up, st = p.stand, br = Math.sin(now * (u > 0.5 ? 1.5 : 0.9)) * (u > 0.5 ? 0.6 : 1), Y = lerp(230, 240, u);
          if (st < 0.5) {
            const sw = p.swear, hh = [lerp(9, lerp(20, 26, sw), u), lerp(-58, lerp(-30, -74, sw), u)];
            if (u < 0.5) { oval(118, 236, 17, 7, '#c8b48a'); }
            put(lerp(232, 186, u), Y, 1, () => person('boaz', 0, 0, { sit: u, seat: 10, lean: 0.16 * u, nod: 0.1 * u, breath: br, h1: hh, h2: [lerp(4, 14, u), lerp(-44, -22, u)] }), -Math.PI / 2 * (1 - u));
            const tip = p.hold > 0.02 ? [lerp(236, 246, p.hold), lerp(240, 208, p.hold)] : null; cover(lerp(150, 186, u), 230, 242, lerp(27, 24, u) + br * 0.6, '#5a4a3a', '#46392d', tip);
          } else person('boaz', 236, 242, { face: 1, lean: p.pour * 0.12, h1: p.pour > 0.02 || p.open > 0.5 ? [32, -52 - 8 * p.pour] : null, h2: p.pour > 0.02 || p.open > 0.5 ? [28, -46 - 8 * p.pour] : null, breath: br });
        });
        // 路得
        if (p.rx < 800) {
          const who = p.cloak > 0.5 ? 'ruthcloak' : 'ruth', L = ramp(p.rl, 0.44, 0.56), kn = p.rk, br = Math.sin(now * 1.7) * 0.6;
          if (L > 0.02) { lie(who, 350, 232, L, br); fade(L, () => cover(279, 350, 242, 28 + br * 0.5, SHAWL, SHAWL2)); }
          if (L < 0.98) fade(1 - L, () => {
            const mv = Math.abs(p.rx - B.p.rx) > 4 && kn < 0.5, reach = p.hold > 0.02, op = p.open;
            person(who, p.rx, 242, { face: -1, sit: kn, seat: 13, legs: 'cross', lean: 0.1 + 0.22 * p.hold * kn, nod: p.bow, step: mv ? now * 6 : null, breath: br, h1: reach ? [lerp(16, 30, p.hold), lerp(-24, -36, p.hold)] : op > 0.02 ? [lerp(8, 30, op), lerp(-42, -57, op)] : null, h2: op > 0.02 ? [lerp(6, 11, op), lerp(-42, -52, op)] : null });
            if (op > 0.02) { // 张开的披肩：两只手抓着两个角，中间兜着麦子
              const x0 = p.rx - 34, x1 = p.rx - 6, y0 = 184, sag = 16 + p.load * 34, mx = (x0 + x1) / 2 - 2, wd = 6 + p.load * 14;
              fade(op, () => { g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 - wd, y0 + sag * 0.7, mx - wd, y0 + sag, mx, y0 + sag); g.bezierCurveTo(mx + wd, y0 + sag, x1 + wd, y0 + sag * 0.7, x1, y0 + 4); g.quadraticCurveTo(mx, y0 + 12, x0, y0); g.fillStyle = SHAWL; g.fill(); limb([[x0 - wd * 0.5, y0 + sag * 0.55], [mx, y0 + sag * 0.7], [x1 + wd * 0.5, y0 + sag * 0.55]], '#e8cf9a', 1.8); if (p.load > 0.05) oval(mx, y0 + 7, 13, 5 * p.load, GRAIN); oval(x0, y0, 4.4, 4.4, FOLK.ruth.skin); oval(x1, y0 + 3, 4.4, 4.4, FOLK.ruth.skin); });
              if (p.pour > 0.02 || p.open > 0.5) { const t = p.pour > 0.02 ? 0.55 * p.pour : 0; basket(262, 184 - 8 * p.pour, 0.8, p.pour > 0.4 ? 0.5 : 0, t); if (p.pour > 0.4) for (let k = 0; k < 26; k++) { const u = (((now * 1.7 + k / 26) % 1) + 1) % 1; oval(275 + u * 6 + Math.sin(k * 2.4) * 2.4, 170 + u * 24, 1.6, 2.4, k % 2 ? '#f3d58a' : GRAIN); } }
            }
          });
        }
        dim((0.2 - 0.08 * Math.max(0, f)) * n * (1 - d * 0.75));
      });
    },
    /** 城在坡上，路往下走到打谷场。dir -1 是天亮时背着大麦往回走 */
    slope({ now, p, B }) {
      const back = (B.p.dir ?? 1) < 0, x = p.x, y = (u) => 196 + (u - 60) * 0.17, v = cam(p, now), d = p.dawn;
      sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 214 }); if (d > 0.01) fade(d, () => sky('dawn', v, now, { hills: ['#8a6a8a', '#6d5878'], y: 214 }));
      lens(v, 1, () => {
        for (const [hx, k, l] of [[-150, 1.1, 1], [-84, 0.9, 0], [-26, 1.2, 1], [36, 0.95, 1], [-210, 1, 0]]) house(hx, y(hx) + 8, k, l, d > 0.3 ? '#cfae88' : '#8f7f86', d > 0.3 ? '#a98a6a' : '#6f6272');
        poly([[-1500, y(-1500)], [1900, y(1900)], [1900, 1200], [-1500, 1200]], d > 0.3 ? '#8f8058' : '#565273'); poly([[60, y(60) + 6], [1900, y(1900) + 10], [1900, y(1900) + 34], [40, y(40) + 26]], d > 0.3 ? '#c2a677' : '#7d7590');
        for (const [bx, k] of [[150, 0.8], [260, 1.1], [410, 0.9], [520, 1.2]]) bush(bx, y(bx) + 3, k, d > 0.3 ? '#6f8a5a' : '#3b4a5e'); for (const rx of [110, 330, 470]) rock(rx, y(rx) + 44, 0.7, d > 0.3 ? '#9a8068' : '#5f5a78', d > 0.3 ? '#7d6652' : '#4c4766');
        if (p.load > 0.5) pack(x, y(x) + 18, -1);
        person(p.load > 0.5 ? 'ruth' : 'ruthcloak', x, y(x) + 18, { k: 0.95, face: back ? -1 : 1, lean: p.load > 0.5 ? 0.3 : 0.08, nod: 0.1, step: now * 5, h1: p.load > 0.5 ? [15, -68] : [12, -52], h2: p.load > 0.5 ? [11, -62] : null });
        dim(0.22 * (1 - d));
      });
    },
    /** 近看：光着的脚踩过麦秆，手里提着鞋 */
    steps({ s, now, p }) {
      const v = cam(p, now); wash(['#141a40', '#2a2f60', '#3f3f6c']); lens(v, 0.15, () => stars(0.9, now)); lens(v, 0.5, () => { heap(-10, 214, 420, 120); });
      lens(v, 1, () => {
        flat(208, '#8a7252'); for (let k = 0; k < 90; k++) { const x = -260 + RN[k] * 900, y = 214 + RN[k + 90] * 70, r = RN[k + 180] * 3; limb([[x, y], [x + Math.cos(r) * 24, y - Math.sin(r) * 6]], k % 2 ? '#d9b566' : '#bd954a', 3); }
        const t = p.go > 0.02 ? ramp(s, 0.4, 1.6) - 0 : 0, t2 = p.go > 0.02 ? ramp(s, 3.6, 5) : 0, shift = -(t + t2) * 34; // 走一步，停住，再走一步
        const foot = (x, y, lift, c) => put(x, y - lift, 1, () => { g.beginPath(); g.moveTo(12, -58); g.lineTo(32, -58); g.lineTo(30, -16); g.quadraticCurveTo(30, 2, 20, 3); g.lineTo(-22, 4); g.quadraticCurveTo(-36, 2, -28, -6); g.quadraticCurveTo(0, -14, 12, -28); g.closePath(); g.fillStyle = c; g.fill(); for (let k = 0; k < 4; k++) oval(-29 + k * 6, 0 - k * 0.4, 3.4, 3.6, c); }, -lift * 0.012);
        const l1 = Math.sin(Math.PI * t) * 22, l2 = Math.sin(Math.PI * t2) * 22;
        foot(236 + shift - 10 - t2 * 16, 240, l2, '#8f5c3c'); foot(178 + shift - t * 14, 250, l1, FOLK.ruth.skin);
        poly([[168 + shift, -300], [296 + shift, -300], [290 + shift, 186], [250 + shift, 194], [214 + shift, 184], [170 + shift, 192]], FOLK.ruth.cloth); poly([[250 + shift, -300], [296 + shift, -300], [290 + shift, 186], [250 + shift, 194]], FOLK.ruth.shade); limb([[170 + shift, 190], [214 + shift, 183], [250 + shift, 192], [290 + shift, 184]], '#e8cf9a', 5); poly([[196 + shift, -300], [310 + shift, -300], [306 + shift, 120], [252 + shift, 132], [218 + shift, 110]], SHAWL); limb([[218 + shift, 110], [252 + shift, 132], [306 + shift, 120]], '#e8cf9a', 3);
        // 手和鞋
        const sw = Math.sin(now * 1.6) * 0.06; put(150 + shift, 96, 1, () => { limb([[64, -46], [24, -20], [0, 0]], FOLK.ruth.skin, 15); oval(-1, 2, 11, 10, FOLK.ruth.skin); for (const [u, r, c] of [[-4, 0.14, '#7a4a2c'], [7, -0.12, '#8f5a36']]) put(u, 6, 1, () => { oval(0, 40, 9, 26, c); oval(0, 40, 6.4, 22, '#a5744a'); limb([[-8, 30], [0, 40], [8, 30]], '#4a2c1c', 3); limb([[0, 40], [0, 54]], '#4a2c1c', 3); limb([[0, 0], [-8, 30]], '#4a2c1c', 2.4); limb([[0, 0], [8, 30]], '#4a2c1c', 2.4); }, r); }, sw);
        if (p.go > 0.02 && s > 1.4) { const a = 1 - ramp(s, 2, 3.4), x = 148; for (const r of [-2.4, -1.9, -1.2, -0.7]) limb([[x + Math.cos(r) * 16, 252 + Math.sin(r) * 12], [x + Math.cos(r) * 28, 252 + Math.sin(r) * 24]], `rgba(255,236,180,${a})`, 3); }
        dim(0.26);
      });
    },
    /** 另一个人：夜里的城，一扇亮着的门，门里一个影子 */
    other({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 200 });
      lens(v, 0.7, () => { for (const [x, k] of [[-120, 1.5], [10, 1.2], [120, 1.6], [470, 1.4], [600, 1.7]]) house(x, 226, k, 0, '#5d5672', '#4a445e'); });
      lens(v, 1, () => {
        flat(224, '#474264'); poly([[-900, 232], [1300, 232], [1500, 300], [-1100, 300]], '#59537a');
        box(228, 74, 180, 156, '#7a6c80'); box(360, 74, 48, 156, '#655970'); box(220, 64, 196, 14, '#655970', 2); for (let n = 0; n < 9; n++) box(238 + RN[n] * 150, 90 + RN[n + 9] * 40, 18, 4, 'rgba(40,30,60,.25)', 1);
        box(284, 126, 60, 104, '#ffcf82', 6); glow(314, 180, 130, 0.55); poly([[284, 230], [344, 230], [380, 292], [230, 292]], 'rgba(255,207,130,.35)');
        person('nobody', 314, 232, { k: 1, face: -1, breath: Math.sin(now) * 0.5, h1: p.near > 0.02 ? [lerp(6, 20, p.near), lerp(-40, -50, p.near)] : null });
        if (p.boaz > 0.02) fade(p.boaz, () => { person('boaz', 196, 238, { face: 1, breath: Math.sin(now * 1.2) * 0.5 }); person('ruthcloak', 128, 240, { face: 1, nod: 0.12, h1: [12, -52] }); });
      });
    },
    /** 拿俄米从摩押回来的那一天 */
    back({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 30, 14], hills: ['#a8a08a', '#94886a'], y: 200 });
      lens(v, 1, () => { flat(216, '#c4a878'); for (const [x, k] of [[330, 1.35], [410, 1.1], [480, 1.4], [-150, 1.1]]) house(x, 222, k); poly([[-1500, 236], [1900, 232], [1900, 280], [-1500, 290]], '#dcc394'); wheat(-420, 40, 226, 34, now);
        const br = Math.sin(now * 1.2) * 0.6; person('ruth', 128, 244, { face: 1, nod: 0.12, h1: [14, -52], breath: br }); person('naomi', 188, 246, { face: 1, lean: 0.12, nod: 0.3, h1: [28, -46 + br], h2: [22, -40 + br], breath: br }); person('woman', 272, 244, { face: -1, h1: [18, -66], breath: br }); person('woman2', 306, 240, { face: -1, k: 0.97 }); person('elder', 346, 242, { face: -1, k: 0.96 }); });
    },
    /** 清早的城门口 */
    gate({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [206, 176, 17], hills: ['#a87a86', '#8a6478'], y: 206 });
      lens(v, 1, () => {
        flat(226, '#b9966a'); poly([[150, 226], [262, 226], [330, 330], [70, 330]], '#d9bb88');
        for (const [x0, x1] of [[-1400, 118], [292, 1800]]) { box(x0, 92, x1 - x0, 138, '#c9a679'); box(x0, 82, x1 - x0, 12, '#a88559'); for (let x = Math.max(x0, -420); x < Math.min(x1, 820); x += 34) { box(x, 66, 20, 17, '#c9a679'); for (let r = 0; r < 4; r++) box(x + (r % 2) * 15, 104 + r * 31, 24, 11, 'rgba(110,76,46,.2)', 2); } }
        for (const x of [94, 268]) { box(x, 34, 48, 196, '#b99468'); box(x + 32, 34, 16, 196, '#a37f55'); box(x - 5, 26, 58, 11, '#8f6d47'); } box(136, 48, 138, 24, '#a37f55'); box(136, 70, 138, 6, '#7d5b3a');
        glow(206, 170, 150, 0.4, '255,226,160');
        box(292, 214, 116, 18, '#a88d6e', 4); box(292, 212, 116, 6, '#c9b08c', 3); box(8, 214, 84, 18, '#a88d6e', 4); box(8, 212, 84, 6, '#c9b08c', 3);
        const t = ramp(s, 0.2, 3), si = ramp(s, 3, 4.2); person('boaz', lerp(196, 322, t), lerp(244, 238, t), { face: si > 0.5 ? -1 : 1, sit: si, seat: 28, step: t < 0.98 ? now * 6 : null, breath: Math.sin(now * 1.3) * 0.5, h1: si > 0.6 ? [22, -38] : null });
        poly([[206, 240], [420, 240], [300, 300], [120, 300]], 'rgba(120,70,60,.07)');
      });
    },
  };
  return { ...all, homeS: all.home, homeT: all.home, homeN: all.home, homeP: all.home, floorD: all.floor, floorE: all.floor, floorF: all.floor, floorL: all.floor, floorT: all.floor, slopeup: all.slope };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
