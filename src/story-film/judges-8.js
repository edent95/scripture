// 《士师记》第 8 章，「讲成故事」的写法：基甸累着、饿着追两个王，追到了才说出为什么；百姓要他作王，他推掉了，却留下了金子。
// 杀人只画灭下去的火和落在地上的冠。人物长相在 bible-stage.js 的 FOLK，这里加两个米甸王、以法莲人和老了的基甸。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const GOLDC = '#f2bd45', GOLDL = '#ffe19a', GOLDD = '#c08a26';
const MORE = {
  zebah: { ...FOLK.man, skin: '#a56b45', hair: '#1d1518', top: '#6a3a86', cloth: '#6a3a86', shade: '#4d2866', sash: '#e0a040', edge: '#f4cf7d', beard: '#1d1518', crown: 1 },
  zalmunna: { ...FOLK.man, skin: '#96603c', hair: '#4a3a34', top: '#8a3a66', cloth: '#8a3a66', shade: '#68284b', sash: '#e8cf9a', edge: '#f4cf7d', beard: '#4a3a34', crown: 1 },
  ephraim: { ...FOLK.man, top: '#6f8a4a', cloth: '#6f8a4a', shade: '#546a36', sash: '#e0b060', wrap: '#d9cf9a', band: '#546a36' },
  ephraim2: { ...FOLK.man2, top: '#8a5a3a', cloth: '#8a5a3a', shade: '#6a4229', sash: '#d9cf9a', wrap: '#c9a87a', band: '#6a4229', beard: '#3a2a22' },
  jether: { ...FOLK.gideon, hair: '#3a2a22', beard: 0, top: '#d8b070', cloth: '#d8b070', shade: '#b48c4e', sash: '#4f6f7f', gown: 0 },
  gideonyoung: { ...FOLK.gideon, beard: 0 }, gideonold: { ...FOLK.gideon, hair: '#e6dfd2', beard: 1 },
  bro1: { ...FOLK.gideon, top: '#4f7f8a', cloth: '#4f7f8a', shade: '#3a616b', sash: '#e0b860' }, bro2: { ...FOLK.gideon, beard: 0, top: '#a8543a', cloth: '#a8543a', shade: '#823d2a', sash: '#f0d9a0' },
  abiyoung: { ...FOLK.abimelech, crown: 0 },
};
const ROAD = { cx: 60, cy: 150, z: 1, gx: 40, ang: 0, part: 0, eph: 1 };
const TOWN = { cx: 200, cy: 130, z: 0.8, gx: 150, ask: 0, no: 0, back: 0, thorn: 0, kings: 0, gone: 0 };
const TOWER = { cx: 200, cy: 120, z: 0.75, fall: 0, gx: 120, up: 0 };
const TRAIL = { cx: 200, cy: 120, z: 0.8, x: 120 };
const CAMP = { cx: 200, cy: 130, z: 0.7, torch: 0, panic: 0, hand: 0, fire: 0.6 };
const TABOR = { cx: 200, cy: 150, z: 0.9, boy: 0, hilt: 0, fist: 0, rise: 0, end: 0, take: 0, nod: 0 };
const CLOAK = { cx: 200, cy: 150, z: 1, heap: 0, up: 0, ask: 0, open: 0 };
const EPHOD = { cx: 200, cy: 140, z: 1, crowd: 0, kneel: 0, night: 0, old: 0 };
const YARD = { cx: 200, cy: 140, z: 1, dusk: 0 };
const SHRINE = { cx: 200, cy: 140, z: 0.9, night: 0, bow: 0, lone: 0 };
const START = {
  road: ROAD, campR: { ...CAMP, torch: 0 }, vine: { cx: 160, cy: 140, z: 1 }, river: { cx: 100, cy: 150, z: 1, x: 20 },
  town: TOWN, townB: { ...TOWN, kings: 1, cx: 80, gx: 110 }, thresh: { cx: 200, cy: 160, z: 1.2 }, tower: TOWER, towerB: { ...TOWER, z: 0.85 },
  trail: TRAIL, trailN: { ...TRAIL, cx: 120 }, camp: CAMP, chase: { cx: 220, cy: 140, z: 0.9, near: 0 }, slope: { cx: 200, cy: 150, z: 1, x: 200 }, write: { cx: 190, cy: 170, z: 1.6 },
  tabor: TABOR, taborB: { ...TABOR, boy: 1, z: 1.3 }, taborC: { ...TABOR, boy: 1, rise: 0 }, brothers: { cx: 200, cy: 140, z: 1, gone: 0 }, shrineN: { ...SHRINE, night: 1, lone: 1 }, shrine: SHRINE,
  cloak: CLOAK, ophrah: EPHOD, yard: YARD, yardE: { ...YARD, dusk: 1 }, shech: { cx: 200, cy: 150, z: 1.1, near: 0 }, tomb: { cx: 200, cy: 140, z: 0.9 }, last: { cx: 120, cy: 150, z: 1.2, x: 60 },
};
export const BEATS = chain(START, [
  ['路上到处是米甸人逃跑时', 'road', 7, { cx: 90, cy: 158, z: 1.25, gx: 120, eph: 0 }],
  ['前面有一大群人', 'road', 6, { cx: 220, cy: 140, z: 0.8, gx: 130, eph: 1 }],
  ['有人把手按在刀上', 'road', 6, { cx: 196, cy: 142, z: 1.2, ang: 1 }],
  ['他把声音放低了', 'road', 6, { cx: 186, cy: 146, z: 2.1, gx: 150, ang: 0.5 }],
  ['以法莲捡剩下的葡萄', 'vine', 7, { cx: 205, cy: 156, z: 1.3 }],
  ['往两边让开', 'road', 7, { cx: 240, cy: 136, z: 0.85, part: 1, ang: 0, gx: 236 }],
  ['基甸和三百人过了约旦河', 'river', 8, { cx: 170, cy: 156, z: 1.2, x: 150 }],
  ['风里有烤饼的香味', 'town', 6, { cx: 240, cy: 130, z: 0.85 }],
  ['请给跟着我的人几个饼', 'town', 7, { cx: 226, cy: 146, z: 1.55, ask: 1, gx: 190 }],
  ['这些满身是土的人', 'town', 7, { cx: 292, cy: 150, z: 2, no: 1, ask: 0.3 }],
  ['有人的肚子叫了一声', 'town', 5, { cx: 60, cy: 158, z: 1.35, ask: 0 }],
  ['这一回，他的话是硬的', 'town', 7, { cx: 206, cy: 148, z: 2.1, thorn: 1 }],
  ['他打过很多年麦子', 'thresh', 6, { cx: 196, cy: 164, z: 1.5 }],
  ['下一座城叫毗努伊勒', 'tower', 6, { cx: 200, cy: 90, z: 0.68 }],
  ['把那座塔楼从下看到上', 'tower', 7, { cx: 250, cy: 20, z: 1.15, up: 1 }],
  ['三百个人空着肚子', 'trail', 6, { cx: 210, cy: 130, z: 0.95, x: 200 }],
  ['在沙漠边上扎了营', 'camp', 7, { cx: 230, cy: 134, z: 0.85 }],
  ['他走的是住帐篷的人赶羊的小道', 'trailN', 7, { cx: 220, cy: 140, z: 1.25, x: 230 }],
  ['营里的火快灭了', 'camp', 6, { cx: 250, cy: 184, z: 1.6, fire: 0.12 }],
  ['基甸举起了手', 'camp', 5, { cx: -40, cy: 110, z: 1.9, hand: 1 }],
  ['全营一下子乱了', 'camp', 6, { cx: 226, cy: 186, z: 1.5, panic: 1, fire: 0.7, hand: 0 }],
  ['基甸在后面追', 'chase', 7, { cx: 190, cy: 142, z: 1.1, near: 1 }],
  ['绳子那头是两个王', 'slope', 7, { cx: 180, cy: 140, z: 1.05, x: 210 }],
  ['把名字写下来', 'write', 7, { cx: 210, cy: 196, z: 2.3 }],
  ['看，西巴和撒慕拿在这里', 'townB', 6, { cx: 170, cy: 144, z: 1.1, gx: 180 }],
  ['他一个字一个字都记得', 'townB', 7, { cx: 270, cy: 148, z: 1.8, gx: 210, back: 1 }],
  ['他抓住城里的长老', 'townB', 6, { cx: 250, cy: 176, z: 1.5, gone: 1, thorn: 1 }],
  ['塔楼拆了，城里的人', 'towerB', 7, { cx: 250, cy: 110, z: 0.85, fall: 1 }],
  ['现在只剩下那两个王了', 'tabor', 5, { cx: 220, cy: 134, z: 0.95 }],
  ['他们和你一样', 'tabor', 7, { cx: 300, cy: 176, z: 1.9 }],
  ['基甸低头看着火', 'tabor', 5, { cx: 142, cy: 178, z: 2.2, nod: 1 }],
  ['是我母亲的儿子', 'brothers', 7, { cx: 205, cy: 150, z: 1.4, gone: 1 }],
  ['原来他心里还压着这件事', 'tabor', 6, { cx: 128, cy: 176, z: 2.7, fist: 1, nod: 0.6 }],
  ['他叫来自己的长子益帖', 'tabor', 6, { cx: 150, cy: 154, z: 1.35, boy: 1, nod: 0, fist: 0 }],
  ['益帖的手放在刀柄上', 'tabor', 7, { cx: 84, cy: 180, z: 2.7, hilt: 1 }],
  ['等到天黑了才去做', 'shrineN', 7, { cx: 200, cy: 146, z: 1.25 }],
  ['你自己起来动手杀我们', 'taborB', 6, { cx: 282, cy: 168, z: 1.7 }],
  ['自己动了手', 'taborB', 6, { cx: 215, cy: 170, z: 1.5, rise: 1, end: 1 }],
  ['他把它们摘了下来', 'taborC', 7, { cx: 386, cy: 152, z: 1.9, rise: 1, end: 1, take: 1 }],
  ['以色列人来找基甸', 'cloak', 7, { cx: 210, cy: 140, z: 0.9 }],
  ['我不管你们，我儿子也不管', 'cloak', 7, { cx: 128, cy: 138, z: 2, up: 1 }],
  ['他说完了，又开了口', 'cloak', 6, { cx: 180, cy: 148, z: 1.35, up: 0, ask: 1 }],
  ['外衣中间堆起一座小山', 'cloak', 7, { cx: 204, cy: 180, z: 1.55, open: 1, heap: 1, ask: 0 }],
  ['基甸用这些金子做了一个以弗得', 'ophrah', 7, { cx: 190, cy: 140, z: 1.75 }],
  ['他们对着它跪了下去', 'ophrah', 8, { cx: 210, cy: 136, z: 0.9, crowd: 1, kneel: 1 }],
  ['一家的圈套', 'ophrah', 6, { cx: 170, cy: 140, z: 1.3, crowd: 0, night: 1, old: 1 }],
  ['院子里从早到晚都是脚步声', 'yard', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['他还有一个妾', 'shech', 6, { cx: 190, cy: 150, z: 1.35 }],
  ['起名叫亚比米勒', 'shech', 7, { cx: 214, cy: 150, z: 2.2, near: 1 }],
  ['后来基甸老了，死了', 'tomb', 7, { cx: 215, cy: 150, z: 1.2 }],
  ['基甸一死，以色列人又转了回去', 'shrine', 7, { cx: 210, cy: 144, z: 1.05, bow: 1 }],
  ['脱离仇敌的那一位，他们忘了', 'shrine', 6, { cx: 200, cy: 90, z: 0.72 }],
  ['住着七十个失去了父亲的儿子', 'yardE', 7, { cx: 190, cy: 150, z: 1.25 }],
  ['走着另外一个', 'last', 8, { cx: 220, cy: 146, z: 1.05, x: 210 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, stars, ridge, flat, sky, house, tent, rock, bush, camel, wheat, palm } = S, cam = S.cam;
  const br = (now, k = 0) => Math.sin(now * 1.2 + k) * 0.6, mod = (x) => ((x % 1) + 1) % 1;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const CL = ['#a08358', '#8a9a8f', '#b98a4a', '#7a5a4a', '#c9b48a', '#6f7f5a'], EC = ['#6f8a4a', '#8a5a3a', '#9aa05a', '#7a6a4a'], MC = ['#6a3a56', '#8a4a3a', '#4f4a6a', '#a06a3a'];
  /** 远处的小人；go 走路 */
  const mini = (x, y, k, c, go = null, spear = 0, bow = 0) => put(x, y, k, () => { const q = go === null ? 0 : Math.sin(go) * 4; limb([[-1.5, -11], [-2 - q, -0.5]], '#6b4430', 2.6); limb([[1.5, -11], [2 + q, -0.5]], '#7d5036', 2.6); poly([[-4, -26], [4, -26], [5, -8], [-5, -8]], c); oval(1, -30, 3.8, 4.2, '#94603d'); oval(-0.4, -31.6, 4, 3.6, '#2a1c1a'); if (spear) limb([[7, -2], [7, -40]], '#c9a26a', 1.4); }, bow);
  const sword = (x, y, r, k = 1) => put(x, y, k, () => { poly([[-2, 0], [2, 0], [1.6, 30], [0, 36], [-1.6, 30]], '#c9d0d6'); limb([[-6, 0], [6, 0]], '#b98a3a', 3); limb([[0, -1], [0, -9]], '#6b4430', 3.4); }, r);
  const moonlet = (x, y, k, r = 0) => put(x, y, k, () => { g.beginPath(); g.arc(0, 0, 6, 0.35, Math.PI - 0.35); g.quadraticCurveTo(0, 5, Math.cos(0.35) * 6, Math.sin(0.35) * 6); g.fillStyle = GOLDC; g.fill(); limb([[-5.6, 2], [-5, -1]], GOLDC, 1.4); limb([[5.6, 2], [5, -1]], GOLDC, 1.4); }, r);
  const thorn = (x, y, k, r = 0, c = '#6b5a3a') => put(x, y, k, () => { for (const [a, l] of [[-0.5, 40], [0, 50], [0.45, 42]]) { const ex = Math.sin(a) * l, ey = -Math.cos(a) * l; limb([[0, 0], [ex * 0.45 + 3, ey * 0.5], [ex, ey]], c, 2.4); for (let n = 1; n < 6; n++) { const u = n / 6, px = ex * u, py = ey * u; limb([[px, py], [px + (n % 2 ? 6 : -6), py - 4]], c, 1.4); } } }, r);
  const block = (x, y, w, h, c, r = 0) => put(x, y, 1, () => box(-w / 2, -h, w, h, c, 2), r);
  const loaf = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 8, 4.4, '#c98a42'); oval(0, -1.2, 6.6, 3, '#e6b26a'); limb([[-3, -2.4], [-1, 0]], '#b5763a', 1); limb([[1, -2.8], [3, -0.4]], '#b5763a', 1); });
  /** 城墙，从 x0 往右；gx 是城门中点 */
  const wall = (x0, top, gx, c = '#cfae7c', d = '#a88559') => { box(x0, top, 1900 - x0, 234 - top, c); box(x0, top, 1900 - x0, 8, d); for (let x = x0; x < 900; x += 30) { box(x, top - 14, 18, 15, c); for (let r = 0; r < 4; r++) box(x + (r % 2) * 13, top + 18 + r * 27, 20, 9, 'rgba(110,76,46,.17)', 2); } box(gx - 46, top - 22, 92, 256 - top, d); box(gx - 52, top - 30, 104, 11, '#8f6d47'); g.beginPath(); g.moveTo(gx - 32, 234); g.lineTo(gx - 32, top + 32); g.quadraticCurveTo(gx, top + 4, gx + 32, top + 32); g.lineTo(gx + 32, 234); g.closePath(); g.fillStyle = '#5a4030'; g.fill(); };
  const smoke = (x, y, now) => { for (let n = 0; n < 6; n++) { const u = mod(now * 0.12 + n / 6); oval(x + u * 34, y - u * 70, 5 + u * 11, 4 + u * 8, `rgba(240,232,220,${0.4 * (1 - u)})`); } };
  const tired = (now, x0 = -210) => { const W = ['man', 'servant', 'man2', 'brother', 'brother2', 'servant']; for (let n = 0; n < 34; n++) mini(x0 - 60 + RN[n] * 300, 214 + RN[n + 40] * 6, 0.9, CL[n % 6], null, n % 3 === 0); for (let n = 0; n < 6; n++) { const s = n % 3 !== 1; person(W[n], x0 + 30 + n * 46, 238 + (n % 2) * 6, { sit: s ? 1 : 0, seat: 12, lean: s ? 0.35 : 0.14, nod: 0.35, breath: br(now, n), h1: s ? [24, -20] : null }); if (!s) S.staff(x0 + 30 + n * 46 + 14, 238 + 6, 76); } };
  const all = {
    road({ s, now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 15], hills: ['#a5b08a', '#8b9a70'], y: 198 });
      lens(v, 0.45, () => { S.dust(196, now, 0.25); for (let n = 0; n < 14; n++) mini(470 + n * 13 + RN[n] * 8 + now * 1.5, 200, 0.45, MC[n % 4], now * 8 + n); });
      lens(v, 1, () => {
        flat(212, '#b9a368'); poly([[-1500, 222], [1900, 222], [1900, 268], [-1500, 268]], '#d6bf8a'); for (const [x, k] of [[-40, 0.8], [90, 0.6], [470, 1], [-300, 1]]) bush(x, 218, k); rock(420, 220, 0.8);
        // 丢下的东西
        put(182, 254, 1, () => { oval(0, -6, 13, 7, '#7a5236'); limb([[11, -8], [17, -13]], '#5d3d28', 4); }); poly([[40, 250], [78, 246], [86, 256], [50, 261]], '#a8453a'); limb([[46, 253], [80, 250]], '#e8cf9a', 2); put(118, 262, 1, () => { oval(0, 0, 8, 3, '#6b4430'); limb([[-3, -1], [2, -5], [5, 0]], '#6b4430', 2); }); sword(12, 258, 1.4, 0.8);
        for (let n = 0; n < 40; n++) mini(p.gx - 330 + RN[n] * 210, 216 + RN[n + 30] * 5, 0.95, CL[n % 6], p.ang < 0.1 ? now * 5 + n : null, n % 3 === 0);
        const mv = Math.abs(B.p.gx - p.gx) > 3; const a = p.ang;
        ['man', 'servant', 'man2'].forEach((w, n) => person(w, p.gx - 58 - n * 40, 240 + (n % 2) * 4, { step: mv ? now * 6 + n : null, breath: br(now, n), h1: a > 0.3 && !mv ? [11, -44] : null, lean: 0.06 }));
        if (a > 0.3) [0, 1, 2].forEach((n) => sword(p.gx - 48 - n * 40, 200 + (n % 2) * 4, -0.5, 0.7));
        if (p.eph > 0.02) {
          const o = lerp(420, 0, p.eph), q = p.part; for (let n = 0; n < 44; n++) { const up = n % 2; mini(330 + o + RN[n + 60] * 260 + q * 20, 216 + RN[n + 90] * 5 - q * up * 6, 0.98, EC[n % 4], null, n % 4 === 0); }
          [['ephraim', 246, 0], ['ephraim2', 292, 1], ['ephraim', 338, 0], ['ephraim2', 384, 1]].forEach(([w, x, d], n) => person(w, x + o + q * (d ? 40 : 62), lerp(242 + d * 3, d ? 222 : 226, q), { face: -1, k: lerp(1, 0.92, q), breath: br(now, n + 3), step: q > 0.05 && q < 0.95 ? now * 6 : null, h1: a > 0.3 ? [26 + 3 * Math.sin(now * 5 + n), -92 + Math.sin(now * 6 + n * 2) * 7 * a] : null, lean: a * 0.12 }));
        }
        person('gideon', p.gx, 246, { step: mv ? now * 6 : null, breath: br(now), h1: a > 0.2 && p.z > 1.6 ? [25, -58] : null, h2: a > 0.2 && p.z > 1.6 ? [20, -52] : null });
      });
    },
    /** 两堆葡萄：捡剩下的，和整个收成 */
    vine({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a5b98a', '#86a070'], y: 200 });
      const bunch = (x, y, k) => put(x, y, k, () => { limb([[0, -12], [0, -4]], '#5d6a34', 2); for (let r = 0; r < 4; r++) for (let n = 0; n < 4 - r; n++) oval((n - (3 - r) / 2) * 6.4, r * 5.6, 3.8, 3.8, (n + r) % 2 ? '#7a3f7f' : '#5f2e68'); });
      const crate = (x, w, h, k) => { for (let n = 0; n < k; n++) bunch(x - w * 0.38 + (n % 5) * w * 0.19, 236 - h - 12 - Math.floor(n / 5) * 9 + (n % 2) * 3, 1); poly([[x - w / 2, 236 - h], [x + w / 2, 236 - h], [x + w * 0.4, 238], [x - w * 0.4, 238]], '#a8743f'); for (let n = 1; n < 3; n++) limb([[x - w * 0.47, 236 - h + n * h * 0.3], [x + w * 0.47, 236 - h + n * h * 0.3]], '#855827', 2); };
      lens(v, 1, () => { flat(222, '#a89058'); for (let x = -420; x < 900; x += 62) { limb([[x, 224], [x + 4, 150]], '#6b4a30', 5); limb([[x - 34, 154], [x + 34, 152]], '#6b4a30', 3); for (let n = 0; n < 6; n++) oval(x - 30 + n * 12, 150 + RN[Math.abs(x + n) % 200] * 14, 11, 9, n % 2 ? '#5f8a4a' : '#4d743c'); if (x > 210) bunch(x + 12, 172, 1); }
        crate(132, 50, 18, 5); crate(268, 104, 40, ramp(s, 0.4, 2.4) * 10 + 5); person('gideon', 78, 242, { h1: [32, -44], nod: 0.15, breath: br(now) }); person('ephraim', 344, 242, { face: -1, h1: [30, -56], breath: br(now, 2) }); });
    },
    river({ now, p, B }) {
      const v = cam(p, now), y = 206; sky('dusk', v, now, { sun: [330, 128, 17], hills: ['#7a4a68', '#5f3d5c'], y: 186 });
      lens(v, 1, () => {
        flat(190, '#6a6a52'); for (let x = -420; x < 900; x += 26) { const k = 0.7 + RN[Math.abs(x) % 180] * 0.6; if (x < -160 || x > 330) for (let n = 0; n < 3; n++) limb([[x + n * 7, 204], [x + n * 7 + Math.sin(now + x) * 3, 204 - 40 * k]], '#59694a', 2.6); }
        for (let n = 0; n < 34; n++) { const x = p.x - 170 - n * 11, wet = x > -150 && x < 330; mini(x, wet ? 210 : 203, 0.8, CL[n % 6], now * 5 + n, n % 4 === 0); }
        poly([[-1500, 204], [1900, 204], [1900, 700], [-1500, 700]], '#3f6a86'); 
        for (let n = 0; n < 34; n++) { const x = -420 + mod(RN[n] + now * 0.012) * 1260; limb([[x, 210 + RN[n + 40] * 60], [x + 22, 210 + RN[n + 40] * 60]], 'rgba(255,214,170,.35)', 1.8); }
        const W = [['gideon', 0], ['man', -48], ['servant', -94], ['man2', -142]]; for (const [w, o] of W) { const x = p.x + o, wet = ramp(x, -130, -60) * (1 - ramp(x, 300, 370)), Y = 238 + wet * 14; person(w, x, Y, { step: now * 4 + o, lean: 0.2, nod: 0.12, h1: [16, -66], h2: [12, -60] }); if (wet > 0.1) { box(x - 26, Y - 27 * wet, 60, 60, '#3f6a86'); oval(x + 4, Y - 27 * wet, 26, 3, 'rgba(226,240,240,.5)'); } }
        poly([[330, 232], [1900, 200], [1900, 800], [350, 800]], '#8a7a58');
        for (const [x, w] of [[392, 'brother'], [440, 'brother2']]) person(w, x, 240, { sit: 1, seat: 12, lean: 0.4, nod: 0.4, breath: br(now, x) });
      });
    },
    town({ now, p, B }) {
      const v = cam(p, now), k = p.kings > 0.5; sky(k ? 'dawn' : 'day', v, now, { sun: k ? [60, 120, 14] : [80, 24, 15], hills: k ? ['#a87a86', '#8a6478'] : ['#b5ab84', '#9a9068'], y: 196 });
      lens(v, 1, () => {
        flat(212, k ? '#b5946c' : '#c4ab78'); for (const [x, q] of [[400, 1.2], [480, 1], [570, 1.3], [250, 0.9]]) house(x, 128, q); smoke(410, 60, now); smoke(560, 54, now + 3); wall(230, 112, 306); poly([[270, 234], [342, 234], [250, 300], [60, 300]], k ? '#d3b184' : '#dcc698');
        if (!k) tired(now); else for (let n = 0; n < 34; n++) mini(-250 + RN[n] * 230, 216 + RN[n + 30] * 6, 0.95, CL[n % 6], null, n % 3 === 0);
        if (k) { person('zebah', p.gx - 100, 240, { h1: [18, -44], h2: [16, -42], nod: 0.15, breath: br(now, 1) }); person('zalmunna', p.gx - 142, 244, { h1: [18, -44], h2: [16, -42], nod: 0.2, breath: br(now, 2) }); limb([[p.gx - 126, 201], [p.gx - 82, 197], [p.gx - 40, 208], [p.gx - 6, 200]], '#e0c890', 2.4); }
        fade(1 - p.gone, () => { const b = p.back * 20; person('elder', 322 + b, 234, { face: -1, k: 0.97, breath: br(now, 4), h1: p.back > 0.5 ? [16, -70] : null }); person('man2', 350 + b, 240, { face: -1, breath: br(now, 5), h1: p.no > 0.05 ? [lerp(6, 24, p.no), lerp(-40, -50, p.no)] : null }); if (!k) { person('woman', 390, 238, { face: -1, h1: [22, -52], h2: [16, -50], breath: br(now, 6) }); poly([[352, 184], [384, 184], [380, 194], [356, 194]], '#a8743f'); for (const [x, y] of [[360, 182], [369, 180], [377, 182], [367, 177]]) loaf(x, y, 0.9); }
          person('brother', 282 + b, 242, { face: -1, breath: br(now, 7), lean: -0.08 * p.back, h1: p.no > 0.05 ? [lerp(6, 28, p.no), lerp(-40, -78, p.no)] : p.back > 0.5 ? [14, -66] : null, h2: p.back > 0.5 ? [18, -60] : null }); });
        const mv = Math.abs(B.p.gx - p.gx) > 3 && !(p.gone > 0.02), a = p.ask, t = p.thorn;
        if (p.gone > 0.02) fade(p.gone, () => { for (const [x, r] of [[262, 1.2], [300, 1.5], [336, 1.3], [282, 1.7]]) thorn(x, 246, 1, r); });
        person('gideon', p.gx, 244, { step: mv ? now * 6 : null, breath: br(now), h1: t > 0.05 ? [lerp(8, 27, t), lerp(-40, -56, t)] : a > 0.05 ? [lerp(6, 32, a), lerp(-40, -58, a)] : null, h2: a > 0.05 && t < 0.05 ? [lerp(-4, 27, a), lerp(-40, -52, a)] : null, nod: t * 0.1 });
        if (t > 0.05) fade(t, () => thorn(p.gx + 25, 194, 0.8, 0.25));
      });
    },
    /** 从前：在石头酒榨里打麦子 */
    thresh({ now, p }) {
      const v = cam(p, now); wash(['#6a5648', '#93765a', '#c49c6a']); lens(v, 1, () => { for (let n = 0; n < 30; n++) box(-420 + (n % 15) * 88 + (n > 14 ? 40 : 0), 60 + (n > 14 ? 62 : 0), 82, 56, n % 2 ? '#a08466' : '#977b5e', 7); flat(214, '#b08a58'); oval(210, 252, 230, 30, '#caa468');
        const t = now * 3.2, u = Math.max(0, Math.sin(t)), hx = 190 + lerp(33, 22, u), hy = 240 - lerp(44, 92, u), ex = lerp(286, 236, u), ey = lerp(240, 84, u);
        for (let n = 0; n < 26; n++) { const x = 226 + RN[n] * 110, y = 238 + RN[n + 30] * 14; limb([[x, y], [x + 16, y - 3 + RN[n + 60] * 6]], n % 2 ? '#e2b95c' : '#c4953f', 2.6); oval(x + 18, y - 2, 4.6, 2.2, '#f0cf74'); }
        limb([[hx - 6, hy + 5], [ex, ey]], '#7a5230', 4.4); person('gideonyoung', 190, 244, { lean: lerp(0.42, 0.02, u), h1: [hx - 190, hy - 244], h2: [hx - 198, hy - 238] });
        for (let n = 0; n < 16; n++) { const q = mod(now * 1.02 + n / 16); oval(262 + (RN[n] - 0.5) * 90 * (0.4 + q), 236 - Math.sin(q * Math.PI) * 44 * RN[n + 9], 1.8, 1.8, `rgba(246,220,150,${1 - q})`); } glow(260, 200, 170, 0.25); });
    },
    tower({ s, now, p, B }) {
      const f = p.fall, v = cam(p, now), sh = f > 0.03 && f < 0.95 ? Math.sin(now * 40) * 1.4 : 0; sky(B.set === 'towerB' ? 'fire' : 'dusk', v, now, { hills: ['#7a4a58', '#5f3a4c'], y: 200 });
      lens(v, 1, () => {
        flat(212, '#9a7a58'); for (const [x, k] of [[430, 1.1], [520, 1.3], [620, 1]]) house(x, 160, k, 0, '#b99470', '#94724f');
        const H = 330 * (1 - f * 0.86), x0 = 268 + sh, top = 236 - H; box(x0, top, 96, H, '#c49c70'); box(x0 + 62, top, 34, H, '#a27c54'); for (let y = 232 - 22, r = 0; y > top + 6; y -= 22, r++) for (let n = 0; n < 3; n++) box(x0 + 6 + n * 30 + (r % 2) * 8, y, 22, 12, 'rgba(90,56,36,.2)', 2);
        if (f < 0.1) { box(x0 - 8, top - 6, 112, 14, '#8f6d47', 2); for (let n = 0; n < 4; n++) box(x0 - 8 + n * 30, top - 22, 20, 18, '#b18a5f', 2); for (const y of [-40, 40, 120]) box(x0 + 40, y, 12, 28, '#4a3228', 6); mini(300, top - 6, 0.9, '#8a9a8f', null, 1); }
        wall(364, 136, 660, '#b99470', '#94724f');
        if (f > 0.02) { for (let n = 0; n < 26; n++) { const u = mod(now * 0.7 + n / 26); if (f < 0.97) block(x0 + RN[n] * 120 - 14 + u * (RN[n + 9] - 0.5) * 120, top + 20 + u * (236 - top), 20, 14, n % 2 ? '#c49c70' : '#a27c54', u * 5 + n); } for (let n = 0; n < 30; n++) { const u = RN[n + 100]; block(230 + u * 180, 244 - Math.sin(u * Math.PI) * 40 * f * RN[n + 140] + 4, 26 * f + 1, 17 * f + 1, n % 3 ? '#b58e64' : '#94704c', RN[n + 60] * 1.4 - 0.7); } for (let n = 0; n < 12; n++) { const q = mod(now * 0.1 + n / 12); oval(200 + n * 22 + q * 20, 226 - q * 90, 34 + q * 34, 18 + q * 20, `rgba(220,186,148,${0.42 * f * (1 - q)})`); } }
        for (let n = 0; n < 30; n++) mini(-250 + RN[n] * 230, 218 + RN[n + 30] * 6, 0.95, CL[n % 6], null, n % 3 === 0);
        const mv = Math.abs(B.p.gx - p.gx) > 3; person('servant', 20, 238, { lean: 0.15, nod: 0.3, breath: br(now, 2) }); person('man', 58, 242, { nod: 0.2, breath: br(now, 1) }); person('gideon', p.gx, 246, { face: B.p.gx < 100 ? -1 : 1, nod: -0.4 * p.up + (B.p.gx < 100 ? 0.25 : 0), lean: -0.06 * p.up, step: mv ? now * 5 : null, breath: br(now) });
      });
    },
    /** 三百人排成一条线，走在坡脊上 */
    trail({ now, p, B }) {
      const n0 = B.set === 'trailN', v = cam(p, now), y = (x) => 214 - 20 * Math.sin(x * 0.008) - x * 0.05; sky(n0 ? 'night' : 'dusk', v, now, { sun: n0 ? [310, 30, 13] : [90, 150, 17], hills: n0 ? ['#2f3158', '#262748'] : ['#8a5068', '#6b3f5a'], y: 190 });
      lens(v, 1, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y(cl(x, -600, 1000))]); q.push([1900, 1100]); poly(q, n0 ? '#3d3a5c' : '#a8794f'); if (n0) { tent(420, y(420) + 40, 0.8, 0, '#2d2840', '#221e33'); for (let n = 0; n < 6; n++) S.sheep(330 + n * 15, y(330) + 52 + (n % 2) * 6, 0.6, now, '#9a98b4', 1, 1); } else { bush(330, y(330) + 26, 0.8, '#7a7a4a'); rock(60, y(60) + 34, 0.8); }
        for (let n = 0; n < 40; n++) { const x = p.x - 130 - n * 12; mini(x, y(x) + 3, 0.9, n0 ? ['#4a4468', '#544c70'][n % 2] : CL[n % 6], now * 5 + n, n % 3 === 0); }
        ['man2', 'servant', 'man'].forEach((w, n) => { const x = p.x - 42 - n * 36; person(w, x, y(x) + 5, { k: 0.86, step: now * 5 + n, lean: 0.18, nod: 0.25 }); }); person('gideon', p.x, y(p.x) + 5, { k: 0.88, step: now * 5, lean: 0.14 }); S.staff(p.x + 14, y(p.x) + 5, 70); if (n0) dim(0.3); });
    },
    /** 沙漠里的营。torch 是从前那一夜的火把 */
    camp({ s, now, p }) {
      const v = cam(p, now), pn = p.panic; sky('night', v, now, { sun: p.torch > 0.01 ? null : [330, 0, 13], hills: ['#2f3158', '#262748'], y: 190 });
      lens(v, 0.8, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 196 - 66 * Math.exp(-(((x + 40) / 150) ** 2)) - 40 * Math.exp(-(((x - 520) / 170) ** 2))]); q.push([1900, 900]); poly(q, '#34325a'); });
      lens(v, 1, () => {
        const ry = (x) => 200 - 74 * Math.exp(-(((x + 50) / 130) ** 2)); { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 15) q.push([x, ry(x)]); q.push([1900, 900]); poly(q, '#413d62'); } flat(214, '#5a5070');
        if (p.torch < 0.01) { for (let n = 0; n < 16; n++) { const x = -190 + n * 9; mini(x, ry(x) + 1, 0.75, '#2a2744', null, n % 3 === 0); } person('gideon', -34, ry(-34) + 6, { k: 0.72, h1: p.hand > 0.02 ? [lerp(8, 14, p.hand), lerp(-40, -114, p.hand)] : null, breath: br(now) }); }
        for (const [x, k] of [[110, 1], [300, 1.15], [440, 0.95], [560, 1.1], [205, 0.75]]) tent(x, 222, k, 0.35 * p.fire, '#5a3a50', '#432a3e');
        for (let n = 0; n < 46; n++) { const x0 = 40 + RN[n] * 560, x = x0 + pn * Math.sin(now * (0.7 + RN[n + 9]) + n * 2) * 50, r = pn > 0.1; if (r || n % 3 === 0) mini(x, 224 + RN[n + 50] * 34, 0.85, MC[n % 4], r ? now * 11 + n : null, n % 4 === 0); }
        if (pn < 0.2) for (const [x, y] of [[286, 252], [372, 258], [168, 254]]) put(x, y, 0.8, () => { oval(0, -15, 34, 14, '#b58a58'); poly([[-16, -22], [-2, -44], [14, -22]], '#b58a58'); limb([[26, -18], [40, -20], [46, -40]], '#b58a58', 8); limb([[45, -41], [57, -38]], '#b58a58', 8); limb([[-22, -3], [18, -3]], '#94703f', 6); }); else { camel(150 + ((now * 40) % 420), 262, 0.8, now, { go: 1 }); camel(480, 256, 0.8, now, { go: 1 }); }
        limb([[214, 262], [244, 257]], '#4a3024', 5); limb([[242, 262], [216, 256]], '#4a3024', 5); blaze(229, 260, 22, 34 * p.fire + 3, now, 0.9);
        if (p.torch > 0.01) for (let n = 0; n < 34; n++) { const x = -330 + n * 32, y = x < 70 || x > 470 ? ry(x) - 2 : 200 - RN[n] * 6, on = ramp(s, 0.4 + (n % 9) * 0.12, 1 + (n % 9) * 0.12); mini(x, y, 0.8, CL[n % 6]); limb([[x + 6, y - 20], [x + 9, y - 36]], '#6b4430', 2); if (n % 2) glow(x + 9, y - 40, 26, 0.6 * on, '255,170,80'); oval(x + 9, y - 41, 3.4 * on, 6 * on, '#ffc060'); }
        if (p.hand < 0.1 && pn < 0.1) { person('zebah', 330, 250, { sit: 1, seat: 12, face: -1, k: 0.9, nod: 0.3, breath: br(now, 1) }); person('zalmunna', 134, 252, { sit: 1, seat: 12, k: 0.9, nod: 0.3, breath: br(now, 2) }); }
        dim(0.12);
      });
    },
    chase({ now, p }) {
      const v = cam(p, now), w = now * 150; sky('dawn', v, now, { sun: [200, 150, 18], hills: ['#a87a86', '#8a6478'], y: 196 });
      lens(v, 1, () => { flat(210, '#c99a6a'); for (let n = 0; n < 12; n++) { const x = -420 + mod(RN[n] - w / 1300) * 1300; if (n % 3) bush(x, 214 + n, 0.7, '#8a7a4a'); else rock(x, 218, 0.8); } for (let n = 0; n < 16; n++) { const u = mod(now * 0.9 + n / 16); oval(300 - u * 190 + (n % 2) * 90, 250 - u * 26, 12 + u * 26, 7 + u * 12, `rgba(250,222,180,${0.5 * (1 - u)})`); }
        const b = Math.abs(Math.sin(now * 5)) * 5, kx = 320 - 34 * p.near; for (const [who, x, y] of [['zalmunna', kx + 96, 236], ['zebah', kx, 246]]) { put(x - 2, y - 74 - b, 1, () => person(who, 0, 0, { sit: 1, seat: 4, k: 0.86, lean: 0.4, h1: [30, -22] })); camel(x, y - b, 1, now * 2.4, { go: 1 }); poly([[x - 16, y - 62 - b], [x + 14, y - 62 - b], [x + 18, y - 42 - b], [x - 20, y - 42 - b]], '#7a3f6a'); moonlet(x + 42, y - 60 - b, 0.8); }
        const gx = 70 + 60 * p.near; person('gideon', gx, 248, { step: now * 11, lean: 0.36, h1: [38, -72], h2: [-18, -48] }); person('man', gx - 62, 244, { step: now * 11 + 1, lean: 0.34, h1: [30, -56] }); person('servant', gx - 112, 250, { step: now * 11 + 2, lean: 0.34 }); for (let n = 0; n < 18; n++) mini(gx - 150 - n * 14, 226 + RN[n] * 10, 0.95, CL[n % 6], now * 11 + n, n % 3 === 0); });
    },
    /** 希列斯坡：绳子的一头是基甸，另一头是两个王 */
    slope({ now, p }) {
      const v = cam(p, now), y = (x) => 240 - (x - 200) * 0.09; sky('dawn', v, now, { sun: [320, 70, 15], hills: ['#a87a86', '#8a6478'], y: 190 });
      const still = p.z > 2.2, st = still ? null : now * 4.4; lens(v, 1, () => { poly([[-1500, y(-1500)], [1900, y(1900)], [1900, 1300], [-1500, 1300]], '#b58c60'); for (const [x, k] of [[-120, 1], [40, 0.6], [330, 1], [460, 1.3]]) rock(x, y(x) - 6, k); poly([[-1500, y(-1500) + 8], [1900, y(1900) + 8], [1900, y(1900) + 40], [-1500, y(-1500) + 40]], '#d3ae7c');
        for (let n = 0; n < 22; n++) { const x = p.x - 190 - n * 13; mini(x, y(x) + 12, 0.95, CL[n % 6], still ? null : now * 4.4 + n, n % 3 === 0); }
        const X = p.x + 40, a = p.x - 32, b = p.x - 86; person('zalmunna', b, y(b) + 18, { step: st, nod: 0.25, lean: 0.1, h1: [20, -47], h2: [18, -45] }); person('zebah', a, y(a) + 18, { step: st && st + 1, nod: 0.2, lean: 0.1, h1: [20, -47], h2: [18, -45] }); person('gideon', X, y(X) + 18, { step: st && st + 2, h1: null, h2: [-16, -46] });
        limb([[b + 21, y(b) - 29], [a - 6, y(a) - 20], [a + 20, y(a) - 29]], '#ead6a0', 2.6); limb([[a + 21, y(a) - 29], [(a + X) / 2 + 3, y(X) - 20], [X - 16, y(X) - 28]], '#ead6a0', 2.6); for (const x of [a, b]) for (let n = 0; n < 3; n++) limb([[x + 13 + n * 2.6, y(x) - 34], [x + 15 + n * 2.6, y(x) - 25]], '#ead6a0', 2.2); });
    },
    /** 少年人在一片陶片上写名字，只看得见一排排小点 */
    write({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#c4b088', '#a8946a'], y: 190 }); lens(v, 1, () => { flat(206, '#cdb07c'); rock(352, 226, 1.2); bush(30, 222, 0.9); const w = Math.sin(now * 7) * 2.4, m = Math.floor(ramp(s, 0.2, 5.5) * 28);
        person('gideon', 116, 244, { nod: 0.3, lean: 0.1, breath: br(now), h1: [20, -50] }); person('brother2', 72, 240, { nod: 0.25, breath: br(now, 1) });
        poly([[190, 232], [246, 226], [256, 246], [238, 258], [196, 256]], '#c2713f'); poly([[193, 234], [245, 229], [253, 246], [236, 255], [198, 253]], '#d98f5c'); for (let n = 0; n < m; n++) { const r = Math.floor(n / 7); limb([[200 + (n % 7) * 6.2, 236.6 + r * 5 - (n % 7) * 0.6], [202.4 + (n % 7) * 6.2, 236.6 + r * 5 - (n % 7) * 0.6]], '#4a2a20', 1.8); }
        person('friend1', 282, 252, { face: -1, k: 0.92, sit: 1, seat: 12, lean: 0.55, nod: 0.3, h1: [40, -22 + w * 0.4], h2: [30, -14] }); limb([[245 + w, 231], [251 + w, 220]], '#3a2a22', 2.2); });
    },
    /** 夜里，火堆两边 */
    tabor({ s, now, p, B }) {
      const v = cam(p, now), e = p.end, r = ramp(p.rise, 0.05, 0.6); sky('night', v, now, { sun: [150, 6, 14], hills: ['#2f3158', '#262748'], y: 196 });
      lens(v, 0.6, () => { g.beginPath(); g.moveTo(-60, 214); g.quadraticCurveTo(110, 40, 300, 214); g.closePath(); g.fillStyle = '#333259'; g.fill(); });
      lens(v, 1, () => {
        flat(214, '#544a62'); oval(206, 256, 260, 34, '#6b5a64'); for (let n = 0; n < 16; n++) mini(-190 + n * 14, 220 + RN[n] * 5, 0.95, ['#4a4468', '#544c70'][n % 2], null, n % 3 === 0);
        for (const [x, y] of [[492, 238], [430, 244]]) { camel(x, y, 1.05, now, { face: -1, c: '#b08856', d: '#8d6a40' }); if (x === 430) { limb([[393, 176], [400, 188], [404, 174]], GOLDD, 2); const m = B.p.take ? ramp(s, 2.6, 4) : 0; for (const [i, a] of [[388, 176], [396, 188], [404, 182]].entries()) if (i || m < 0.5) moonlet(a[0], a[1], 0.95); } else { for (const a of [[452, 172], [460, 180]]) moonlet(a[0], a[1], 0.9); } }
        const F = 40 * (1 - e * 0.62); limb([[186, 254], [222, 247]], '#3a2620', 6); limb([[220, 255], [188, 246]], '#3a2620', 6); blaze(204, 251, 30, F, now); glow(204, 220, 230, 0.35 * (1 - e * 0.5), '255,160,80');
        const o = ramp(e, 0.3, 0.75); if (o < 1) fade(1 - o, () => { person('zebah', 286, 250, { face: -1, sit: 1, seat: 13, h1: [22, -26], h2: [20, -25], breath: br(now, 1), nod: B.at.startsWith('你自己') ? -0.12 : 0.05 }); person('zalmunna', 334, 254, { face: -1, sit: 1, seat: 13, h1: [22, -26], h2: [20, -25], breath: br(now, 2) }); limb([[262, 228], [262, 220]], '#ead6a0', 2.4); limb([[310, 232], [310, 224]], '#ead6a0', 2.4); });
        if (o > 0.02) fade(o, () => { for (const [x, y, q] of [[282, 254, 0.3], [326, 258, -0.5]]) put(x, y, 1, () => { poly([[-10, 0], [10, 0], [11, -6], [5, -3], [0, -10], [-5, -3], [-11, -6]], '#f4cf7d'); oval(0, -4, 1.6, 1.6, '#c2413c'); }, q); });
        const bx = lerp(-60, 74, p.boy); if (p.boy > 0.02) { const mv = p.boy < 0.97, h = p.hilt; person('jether', bx, 248, { k: 0.8, step: mv ? now * 6 : null, breath: br(now, 5) * (1 + h), nod: 0.15 + 0.2 * h, lean: -0.05 * h, h1: h > 0.05 ? [lerp(6, 15, h) + Math.sin(now * 17) * 0.5 * h, -44] : null }); put(bx + 9, 212, 0.8, () => { limb([[-1, 2], [-13, 31]], '#5a3a2a', 7); limb([[-1, 2], [1, -9]], '#c9a04a', 3.6); limb([[-6, 0], [5, 4]], '#c9a04a', 3); }); if (h > 0.05) oval(bx + 12, 213, 3.6, 3.6, MORE.jether.skin); }
        if (p.take > 0.02) { const u = p.take, gx = lerp(300, 362, u); person('gideon', gx, 250, { step: u < 0.96 ? now * 5 : null, h1: [lerp(8, 32, u), lerp(-44, -74, u)], h2: [18, -52], breath: br(now) }); if (s > 3) moonlet(gx + 32, 178, 0.95); } else {
          const f = p.fist; if (r < 0.98 || !p.rise) rock(118, 252, 0.8, '#5f566e', '#4c4459');
          person('gideon', lerp(120, 134, r), 250, { sit: 1 - r, seat: 15, nod: 0.45 * p.nod, lean: 0.1 * p.nod + 0.05, breath: br(now) * (1 + f), h1: r > 0.4 ? [16, -46] : B.at.startsWith('他叫来') ? [-14, -44] : f > 0.05 ? [18, -26 + Math.sin(now * 15) * 0.4 * f] : null, h2: r > 0.4 ? [-8, -42] : null }); if (r > 0.4) fade(ramp(r, 0.4, 0.7), () => sword(149, 206, 0.35, 0.9)); }
        dim(0.1 + 0.16 * e);
      });
    },
    /** 他的弟兄：站在他泊山坡上，然后山坡空了 */
    brothers({ s, now, p }) {
      const v = cam(p, now), a = 1 - ramp(s, 3.2, 5.6); sky('dawn', v, now, { sun: [200, 90, 20], hills: ['#b08a78', '#94705f'], y: 204 }); lens(v, 0.5, () => { g.beginPath(); g.moveTo(-120, 230); g.quadraticCurveTo(200, 20, 520, 230); g.closePath(); g.fillStyle = '#9a7a5a'; g.fill(); });
      lens(v, 1, () => { flat(222, '#b59a62'); wheat(-420, 900, 230, 16, now); glow(200, 180, 170, 0.35 * a); if (a > 0.02) fade(a, () => { person('bro1', 160, 240, { breath: br(now), h1: [28, -70] }); person('bro2', 206, 238, { k: 1.03, breath: br(now, 1), face: -1, h1: [8, -40] }); person('gideonyoung', 252, 242, { face: -1, breath: br(now, 2), h1: [27, -72] }); }); wheat(-420, 900, 262, 14, now); });
    },
    /** 巴力的石柱。night 时是年轻的基甸在拆祭坛 */
    shrine({ s, now, p }) {
      const v = cam(p, now), n = p.night > 0.5; sky(n ? 'night' : 'dusk', v, now, { sun: n ? null : [330, 120, 17], hills: n ? ['#2f3158', '#262748'] : ['#7a4a68', '#5f3d5c'], y: 200 });
      lens(v, 1, () => {
        flat(218, n ? '#484464' : '#8a6a52'); S.tree(n ? 380 : 400, 224, 1.5, n ? '#26404c' : '#4f6a48', n ? '#1d333f' : '#3d5539');
        if (n) { const u = ramp(s, 1.4, 4), sx = 250; oval(sx, 238, 60, 9, '#3a3654'); for (const [i, q] of [[-34, -10], [-4, -10], [26, -10], [-20, -30], [12, -30], [-4, -50]].entries()) { const [x, y] = q, f = i > 2 ? u : u * 0.25; block(sx + x + 4 - f * 34, 246 + y + f * (i > 4 ? 40 : i > 2 ? 18 : 0) * 1, 30, 19, i % 2 ? '#8a80a0' : '#776e8e', -f * (0.5 + i * 0.14)); }
          person('gideonyoung', 156, 246, { lean: -0.28 - 0.06 * Math.sin(now * 3), face: 1, h1: [32, -56], h2: [28, -50] }); limb([[188, 191], [222, 194 + u * 20], [246, 200 + u * 24]], '#d8c79a', 2.8); person('servant', 108, 242, { lean: -0.2, h1: [34, -56], h2: [30, -50] }); limb([[142, 186], [188, 191]], '#d8c79a', 2.8); person('servant', 40, 238, { k: 0.95, face: -1, breath: br(now), nod: 0.1 }); dim(0.2);
        } else {
          box(262, 206, 76, 32, '#9a8068', 4); box(250, 228, 100, 14, '#7d6652', 3); g.beginPath(); g.moveTo(282, 208); g.lineTo(286, 108); g.quadraticCurveTo(300, 88, 314, 108); g.lineTo(318, 208); g.closePath(); g.fillStyle = '#b89a78'; g.fill(); poly([[304, 97], [314, 108], [318, 208], [304, 208]], '#94785a'); for (const y of [130, 184]) limb([[285, y], [316, y]], '#c2413c', 4); blaze(238, 236, 18, 24, now); blaze(362, 236, 18, 24, now);
          const b = p.bow, W = ['man', 'woman', 'elder', 'man2', 'woman2']; for (let k = 0; k < 40; k++) mini(-330 + RN[k] * 440, 222 + RN[k + 30] * 8, 0.95, CL[k % 6], null, 0, 0.35 * b); W.forEach((w, k) => { const q = ramp(b, k * 0.1, 0.5 + k * 0.1); person(w, 198 - k * 48, 246 + (k % 2) * 5, { sit: q, seat: 13, legs: 'cross', lean: 0.7 * q, nod: 0.3 * q, h1: q > 0.4 ? [38, -8] : null, h2: q > 0.4 ? [33, -6] : null }); });
          if (p.z < 1) S.above(-120, 120, 0.5 * ramp(1.04 - p.z, 0.05, 0.3), now);
        }
      });
    },
    /** 百姓、外衣、耳环 */
    cloak({ s, now, p }) {
      const v = cam(p, now), h = p.heap; sky('day', v, now, { sun: [70, 24, 15], hills: ['#a5b08a', '#8b9a70'], y: 196 });
      lens(v, 1, () => {
        flat(212, '#b9a570'); oval(210, 250, 420, 34, '#cfba86'); for (let n = 0; n < 50; n++) mini(210 + RN[n] * 420, 218 + RN[n + 40] * 8, 0.95, [...CL, ...EC][n % 10], null, n % 4 === 0); for (const [x, k] of [[-120, 1.2], [-220, 1]]) house(x, 218, k);
        if (h > 0.5) fade(ramp(h, 0.5, 0.9), () => { oval(82, 252, 24, 9, '#6a3a86'); poly([[60, 250], [74, 236], [94, 238], [106, 252]], '#7d4a9a'); for (const [x, y] of [[66, 262], [82, 264], [98, 261]]) moonlet(x, y, 0.9); });
        if (p.open > 0.02) { const o = p.open; poly([[204 - 74 * o, 244], [204 + 54 * o, 239], [204 + 62 * o, 262], [204 - 56 * o, 270]], '#8c3f3a'); limb([[204 - 74 * o, 244], [204 + 54 * o, 239], [204 + 62 * o, 262], [204 - 56 * o, 270], [204 - 74 * o, 244]], '#e8cf9a', 2); }
        const H = Math.max(0, h - 0.08) * 1.08; if (H > 0.02) { g.beginPath(); g.moveTo(204 - 46 * H, 257); g.quadraticCurveTo(204 - 14 * H, 256 - 60 * H, 206, 256 - 34 * H); g.quadraticCurveTo(204 + 24 * H, 256 - 46 * H, 204 + 48 * H, 256); g.closePath(); g.fillStyle = GOLDD; g.fill(); glow(204, 236, 90 * H, 0.45); put(203, 256, 1, () => { g.beginPath(); g.moveTo(-40 * H, 0); g.quadraticCurveTo(-14 * H, -52 * H, 0, -34 * H); g.quadraticCurveTo(14 * H, -40 * H, 34 * H, 0); g.closePath(); g.fillStyle = GOLDC; g.fill(); }); }
        const hoop = (x, y, k, r) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, 0, 5, 4, 0, 0.4, 5.9); g.strokeStyle = GOLDC; g.lineWidth = 2.2; g.stroke(); limb([[-3, -2.4], [0, -3.8]], GOLDL, 1.2); }, r);
        if (p.open > 0.4) { const m = Math.round(3 + H * 74); for (let n = 0; n < m; n++) { const u = RN[n + 20] * 2 - 1, q = Math.max(0, 1 - Math.abs(u) ** 1.4); hoop(204 + u * (30 + 18 * H), 255 - RN[n + 120] * q * 44 * H + RN[n + 50] * 5, 0.95, RN[n] * 6); }
          const rate = h > 0.3 ? 8 : 1; for (let n = 0; n < rate; n++) { const u = rate === 1 ? cl((s - 1.3) / 0.6) : mod(now * 1.1 + n / rate); if (u > 0 && u < 1) hoop(lerp(255 - n * 6, 206 + (n % 3) * 6, u), lerp(188, 252 - 30 * H, u * u), 1, u * 7); } }
        ['ephraim', 'woman', 'man2', 'servant', 'ephraim2', 'elder'].forEach((w, n) => person(w, 292 + n * 36 - (n ? 0 : 6 * p.open), 244 + (n % 2) * 6 - (n > 3 ? 6 : 0), { face: -1, breath: br(now, n), h1: p.open > 0.4 ? (n < 2 ? [30, -54 + Math.sin(now * 3 + n) * 3] : [18, -56]) : p.up < 0.2 && p.ask < 0.2 ? [28, -80 + Math.sin(now * 2.4 + n) * 5] : null, h2: p.open < 0.1 && p.up < 0.2 && p.ask < 0.2 && n % 2 ? [22, -74] : null }));
        const u = p.up, a = p.ask; person('gideon', 118, 248, { breath: br(now), nod: h > 0.02 ? 0.25 : -0.15 * u, h1: u > 0.03 ? [lerp(8, 18, u), lerp(-42, -112, u)] : a > 0.03 ? [lerp(8, 33, a), lerp(-42, -56, a)] : null, h2: a > 0.03 ? [lerp(-4, 28, a), lerp(-42, -50, a)] : null });
      });
    },
    /** 俄弗拉：金子做的以弗得 */
    ophrah({ s, now, p }) {
      const v = cam(p, now), n = p.night; sky('noon', v, now, { hills: ['#b5b088', '#9a9a6c'], y: 196 }); if (n > 0.01) fade(n, () => sky('night', v, now, { hills: ['#2f3158', '#262748'], y: 196 }));
      lens(v, 1, () => {
        flat(212, n > 0.5 ? '#5a5268' : '#c4ab78'); for (const [x, k, l] of [[-90, 1.5, 0], [40, 1.7, 1], [430, 1.4, 0], [520, 1.2, 1]]) house(x, 224, k, n > 0.5 ? l * 0.8 : 0, n > 0.5 ? '#7d7288' : undefined, n > 0.5 ? '#62586e' : undefined);
        if (n > 0.3) poly([[186, 250], [216, 250], [120, 300], [-160, 300], [-110, 262]], 'rgba(10,8,30,.4)');
        box(166, 236, 68, 14, '#8f7a62', 3); box(176, 224, 48, 13, '#a89078', 3); limb([[200, 226], [200, 128]], '#6b4430', 5); limb([[174, 140], [226, 140]], '#6b4430', 5); glow(200, 170, 130 + 8 * Math.sin(now), 0.5 + 0.15 * n, '255,206,110');
        poly([[178, 136], [190, 132], [200, 142], [210, 132], [222, 136], [226, 206], [174, 206]], GOLDC); poly([[208, 134], [222, 136], [226, 206], [212, 206]], GOLDD); box(172, 178, 56, 8, '#8c3f6a', 2); for (let y = 150; y < 172; y += 8) for (let x = 188; x < 212; x += 8) box(x, y, 5.6, 5.6, ['#c2413c', '#2f7fa0', '#3f8f5a', '#e8dcc0'][(x + y) / 2 % 4 | 0], 1); for (let k = 0; k < 9; k++) oval(177 + k * 5.8, 208, 2.2, 3, GOLDL); limb([[179, 137], [175, 205]], GOLDL, 1.6);
        const c = p.crowd; if (c > 0.02) { const o = (1 - c) * 160; for (let k = 0; k < 40; k++) { const L = k % 2; mini(L ? -250 + RN[k] * 300 - o : 330 + RN[k] * 300 + o, 222 + RN[k + 30] * 8, 0.95, [...CL, ...EC][k % 10], null, 0, (L ? 0.3 : -0.3) * p.kneel); } const q = ramp(p.kneel, 0.7, 1); [['man', 126, 1], ['woman', 80, 1], ['elder', 34, 1], ['ephraim', 278, -1], ['woman2', 326, -1], ['man2', 374, -1]].forEach(([w, x, f], k) => person(w, x - f * o, 250 + (k % 2) * 5, { face: f, step: c < 0.9 ? now * 6 + k : null, sit: q, seat: 13, legs: 'cross', lean: 0.62 * q, nod: 0.25 * q, h1: q > 0.4 ? [37, -10] : null, h2: q > 0.4 ? [32, -8] : null })); }
        else person(p.old > 0.5 ? 'gideonold' : 'gideon', p.old > 0.5 ? 104 : 142, 250, { breath: br(now), nod: 0.08, h1: p.old > 0.5 ? [12, -44] : [31, -72] }); if (n > 0.5) { for (const x of [28, 60, 6]) person('jether', x - 20, 246, { k: 0.66, breath: br(now, x) }); dim(0.12); }
      });
    },
    yard({ now, p }) {
      const d = p.dusk > 0.5, v = cam(p, now); sky(d ? 'dusk' : 'day', v, now, { sun: d ? [340, 110, 16] : [320, 20, 14], hills: d ? ['#7a4a68', '#5f3d5c'] : ['#a5b08a', '#8b9a70'], y: 190 });
      lens(v, 1, () => {
        flat(206, d ? '#8f6f5c' : '#cdb58a'); box(-1500, 110, 3400, 110, d ? '#a07c68' : '#d8bd92'); box(-1500, 104, 3400, 9, d ? '#7d5d4e' : '#b99b70'); for (let n = -6; n < 12; n++) { const x = n * 74; box(x, 146, 26, 74, d ? (n % 3 === 0 ? '#ffcf82' : '#4a3238') : '#5a4030', 3); box(x + 38, 140, 16, 18, d && n % 2 ? '#ffcf82' : '#5a4030', 2); if (d && n % 3 === 0) glow(x + 13, 184, 50, 0.4); }
        palm(420, 226, 1.1, now); const CT = ['#d8b070', '#7a9a8a', '#c2713f', '#8f7aa0', '#b0a060'];
        if (!d) { for (let n = 0; n < 16; n++) { const u = mod(now * (0.045 + RN[n] * 0.03) + RN[n + 20]), f = n % 2 ? 1 : -1, x = f > 0 ? lerp(-260, 660, u) : lerp(660, -260, u); mini(x, 230 + (n % 5) * 8, 0.95 + (n % 4) * 0.18, CT[n % 5], now * 12 + n); } for (let n = 0; n < 5; n++) { const u = mod(now * 0.07 + n / 5), x = lerp(-140, 540, u); person('jether', x, 252 + (n % 2) * 8, { k: 0.5 + (n % 3) * 0.1, step: now * 11 + n, lean: 0.24, h1: [24, -70], h2: [-20, -60] }); } person('gideon', 92, 244, { nod: 0.2, breath: br(now), h1: [18, -58] }); person('child', 128, 246, { k: 0.5, face: -1, h1: [18, -86] }); person('woman2', 322, 240, { face: -1, breath: br(now, 2) }); }
        else { box(60, 226, 78, 8, '#6b4a38', 2); limb([[68, 234], [68, 248]], '#6b4a38', 5); limb([[130, 234], [130, 248]], '#6b4a38', 5); S.staff(142, 248, 62); for (let n = 0; n < 48; n++) mini(-330 + RN[n] * 950, 226 + RN[n + 30] * 8, 1, CT[n % 5]); [['bro1', 196, -1, 0], ['jether', 236, -1, 1], ['bro2', 284, -1, 0], ['jether', 20, 1, 0], ['bro1', -30, 1, 1], ['bro2', 332, -1, 1]].forEach(([w, x, f, q], n) => person(w, x, 252 + (n % 2) * 4, { face: f, k: w === 'jether' ? 0.82 : 0.98, sit: q, seat: 12, nod: 0.28, breath: br(now, n) })); dim(0.14); }
      });
    },
    /** 示剑：一间屋子，一个婴孩 */
    shech({ now, p }) {
      const v = cam(p, now), r = Math.sin(now * 1.1) * 2; wash(['#6b4a48', '#94694f', '#b08460']); lens(v, 1, () => { box(-1600, 230, 3600, 700, '#6f4c3a'); for (let k = 0; k < 36; k++) box(-600 + RN[k] * 1500, -60 + RN[k + 40] * 270, 24, 4, 'rgba(70,40,30,.2)', 2); box(-1600, 40, 3600, 14, '#5a3d2e');
        g.save(); g.beginPath(); g.roundRect(56, 88, 74, 74, 6); g.clip(); const q = g.createLinearGradient(0, 88, 0, 162); q.addColorStop(0, '#2f2352'); q.addColorStop(1, '#df7f58'); g.fillStyle = q; g.fillRect(50, 80, 90, 90); poly([[40, 170], [60, 124], [84, 142], [112, 116], [140, 170]], '#4a3358'); for (let n = 0; n < 5; n++) box(60 + n * 14, 148 + (n % 2) * 4, 11, 20, '#7d5a62'); g.restore(); g.beginPath(); g.roundRect(56, 88, 74, 74, 6); g.strokeStyle = '#4a3226'; g.lineWidth = 6; g.stroke();
        S.jar(364, 232, 1.1); box(280, 160, 52, 6, '#4a3226', 1); glow(306, 150, 170, 0.5, '255,190,110'); S.oil(306, 160, 0.9, now); box(130, 230, 180, 7, '#8f3f3a', 3);
        person('woman', 190, 238, { sit: 1, seat: 24, legs: 'front', nod: 0.35, lean: 0.1, breath: br(now), h1: [28, -46 + r * 0.3], h2: [24, -36 + r * 0.3] }); put(214, 197 + r * 0.3, 1, () => { oval(0, 0, 17, 9.5, '#f0e4cc', -0.25); limb([[-9, -6], [-4, 8]], '#8c2f3a', 3); limb([[2, -8], [7, 6]], '#8c2f3a', 3); oval(15, -7, 6.6, 6.4, FOLK.child.skin); oval(17, -10, 5.6, 3.6, '#1d1518', 0.4); });
        if (p.near > 0.02) { const x = lerp(400, 272, p.near); person('gideon', x, 240, { face: -1, step: p.near < 0.95 ? now * 5 : null, lean: 0.16 * p.near, nod: 0.3 * p.near, h1: [lerp(8, 36, p.near), lerp(-42, -50, p.near)] }); } });
    },
    tomb({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 130, 17], hills: ['#7a4a68', '#5f3d5c'], y: 196 }); lens(v, 1, () => { flat(216, '#8f7258'); poly([[190, 224], [214, 130], [262, 96], [350, 84], [450, 110], [560, 224]], '#a58468'); poly([[340, 224], [360, 86], [450, 110], [560, 224]], '#8a6a52'); g.beginPath(); g.moveTo(258, 226); g.lineTo(258, 172); g.quadraticCurveTo(284, 144, 310, 172); g.lineTo(310, 226); g.closePath(); g.fillStyle = '#2a1c22'; g.fill(); const x = lerp(362, 286, ramp(s, 0.8, 3.6)); put(x, 200, 1, () => { oval(0, 0, 32, 32, '#bfa083'); oval(0, 0, 26, 26, '#cdb091'); for (let n = 0; n < 5; n++) oval(-14 + RN[n] * 28, -14 + RN[n + 5] * 28, 3, 2, '#a5876b'); }, (x - 286) / 32);
        for (let n = 0; n < 40; n++) mini(-330 + RN[n] * 420, 220 + RN[n + 30] * 8, 0.95, ['#6a5a5a', '#7a6a5f', '#5a5064'][n % 3]); [['bro1', 196], ['jether', 158], ['woman2', 118], ['bro2', 74], ['elder', 30]].forEach(([w, u], n) => person(w, u, 246 + (n % 2) * 5, { nod: 0.42, lean: 0.08, breath: br(now, n), k: w === 'jether' ? 0.9 : 1, h1: [12, -46], h2: [8, -44] })); S.tree(-120, 226, 1.3, '#4f5f48', '#3d4c39'); });
    },
    /** 往示剑去的路 */
    last({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [306, 142, 18], hills: ['#7a4a68', '#5f3d5c'], y: 200 }); lens(v, 0.6, () => { for (const [a, b, h] of [[-20, 330, 90], [250, 640, 80]]) { g.beginPath(); g.moveTo(a, 224); g.quadraticCurveTo((a + b) / 2, 224 - h * 2, b, 224); g.closePath(); g.fillStyle = '#5a3a58'; g.fill(); } for (let n = 0; n < 9; n++) house(256 + n * 17, 216 - (n % 3) * 5, 0.42, n % 2, '#a57a6a', '#7d5a54'); });
      lens(v, 1, () => { flat(222, '#6f5048'); poly([[298, 222], [316, 222], [260, 320], [-60, 320]], '#b08a68'); poly([[-1500, 236], [230, 236], [280, 262], [-1500, 272]], '#b08a68'); bush(20, 232, 0.9, '#4d5238'); thorn(350, 246, 1, 0, '#4a3830'); thorn(364, 248, 0.8, 0.3, '#4a3830'); poly([[p.x - 8, 254], [p.x + 6, 254], [p.x - 70, 268], [p.x - 96, 264]], 'rgba(30,12,30,.35)'); person('abiyoung', p.x, 254, { step: now * 5, lean: 0.06 }); });
    },
  };
  return { ...all, campR: all.camp, townB: all.town, towerB: all.tower, trailN: all.trail, taborB: all.tabor, taborC: all.tabor, shrineN: all.shrine, yardE: all.yard };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
