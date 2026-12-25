// 《创世记》第 17 章，「讲成故事」的写法：一个只有一个儿子的老人，听见自己和妻子都换了名字，明年还会有一个孩子；他脸贴着地笑了，当天就照着做。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。上帝只画成从上面来的光。以实玛利和三个旅人的长相写在 MORE。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ishmael: { ...FOLK.jacob, skin: '#9a623f', hair: '#1d1518', top: '#d98f4a', cloth: '#d98f4a', shade: '#b06f34', sash: '#5b3a2a' },
  king1: { ...FOLK.boaz, crown: 1, wrap: undefined, edge: '#f4cf7d' }, king2: { ...FOLK.judah, crown: 1, edge: '#f4cf7d' }, king3: { ...FOLK.reuben, crown: 1, edge: '#f4cf7d' },
  guest1: { ...FOLK.man, top: '#d8cdb8', cloth: '#d8cdb8', shade: '#b5a88f', sash: '#7a6a52', wrap: '#efe6d2', band: '#7a6a52' }, guest2: { ...FOLK.man, top: '#9c8a74', cloth: '#9c8a74', shade: '#7c6c58', sash: '#d8c79a', wrap: '#cbb896', band: '#5f5040' }, guest3: { ...FOLK.man, top: '#7f8f94', cloth: '#7f8f94', shade: '#637277', sash: '#d8c79a', wrap: '#c9d0cc', band: '#56666b' },
};
const CAMP = { cx: 200, cy: 150, z: 1, bx: 330, down: 0, lit: 0, noon: 0, laugh: 0, up: 0, palm: 0 };
const ROWS = { cx: 200, cy: 150, z: 0.9, out: 0, ax: 60, ish: 0 };
const DUSK = { cx: 200, cy: 150, z: 1, sx: 620, home: 0, cloak: 0, look: 0 };
const START = {
  camp: CAMP, campLit: { ...CAMP, lit: 0.8, down: 0, bx: 520 }, campDown: { ...CAMP, down: 1, lit: 1, bx: 560, noon: 0.3 }, campLate: { ...CAMP, down: 1, lit: 1, bx: 560, noon: 0.6 },
  night: { cx: 220, cy: 160, z: 1.7, look: 0 },
  nations: { cx: 110, cy: 150, z: 1.4, k: 0, kings: 0 },
  trek: { cx: 330, cy: 160, z: 1.4, go: 0 }, land: { cx: 40, cy: 140, z: 1.2 },
  baby: { cx: 200, cy: 160, z: 1.3, dream: 0 }, isaac: { cx: 190, cy: 160, z: 1.1, dream: 1 },
  rows: ROWS, rowsOut: { ...ROWS, ax: 130, out: 0.1, ish: 1 },
  mill: { cx: 190, cy: 160, z: 1.2, rest: 0 }, hill: { cx: 200, cy: 140, z: 0.9, wave: 0 },
  twelve: { cx: 90, cy: 150, z: 1.5, n: 0 }, year: { cx: 200, cy: 140, z: 1, u: 0 },
  run: { cx: 300, cy: 150, z: 1, bx: 430 },
  dusk: DUSK, duskLate: { ...DUSK, home: 1, cloak: 1 },
  noon: { cx: 120, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['亚伯兰九十九岁了', 'camp', 6, { cx: 214, cy: 192, z: 2, bx: 330 }],
  ['叫他看天上的星星', 'night', 8, { cx: 216, cy: 112, z: 1.15, look: 1 }],
  ['可是妻子撒莱一直没有生育', 'mill', 7, { cx: 176, cy: 176, z: 1.7 }],
  ['那孩子赶着羊出去', 'camp', 7, { cx: 290, cy: 156, z: 0.95, bx: 520 }],
  ['有这一个，也许就够了', 'camp', 5, { cx: 226, cy: 182, z: 2.3, bx: 580 }],
  ['耶和华向他显现', 'campLit', 7, { cx: 236, cy: 120, z: 0.8, lit: 1 }],
  ['使他的「人数多而又多」', 'campLit', 6, { cx: 226, cy: 170, z: 1.6, palm: 1 }],
  ['亚伯兰脸伏在地上', 'campLit', 6, { cx: 244, cy: 206, z: 2.4, down: 1, palm: 0 }],
  ['你要作许多国的父亲', 'nations', 8, { cx: 215, cy: 142, z: 0.92, k: 1 }],
  ['他自己的孩子', 'hill', 6, { cx: 216, cy: 168, z: 1.8 }],
  ['以后你的名字不再叫亚伯兰', 'campDown', 7, { cx: 236, cy: 130, z: 0.95 }],
  ['他往营地那边看', 'campDown', 6, { cx: 262, cy: 166, z: 1.5, down: 0.12, palm: 0 }],
  ['往后还有王', 'nations', 7, { cx: 250, cy: 168, z: 1.5, k: 1, kings: 1 }],
  ['他在这片地方住了二十四年', 'trek', 9, { cx: 280, cy: 160, z: 1.02, go: 1 }],
  ['整个迦南地都要给他', 'land', 9, { cx: 280, cy: 130, z: 0.85 }],
  ['约有两边', 'campDown', 7, { cx: 200, cy: 118, z: 0.7 }],
  ['要留一个记号在身上', 'baby', 7, { cx: 206, cy: 182, z: 2.1 }],
  ['家里生的，用银子买来的，都要受', 'rows', 7, { cx: 230, cy: 150, z: 0.8, out: 0.55, ax: -200 }],
  ['亚伯拉罕伏在地上，想到', 'campDown', 5, { cx: 256, cy: 204, z: 2.6 }],
  ['这话，要先去对谁说', 'rows', 6, { cx: 300, cy: 176, z: 1.5, out: 0.55, ax: -200 }],
  ['你不要再叫她撒莱', 'mill', 7, { cx: 200, cy: 160, z: 1.1 }],
  ['肩膀抖了起来', 'campLate', 6, { cx: 232, cy: 196, z: 2.2, laugh: 1 }],
  ['一百岁的人还能生孩子吗', 'campLate', 6, { cx: 252, cy: 210, z: 3.2, laugh: 0.6 }],
  ['用手撑一撑腰', 'mill', 7, { cx: 172, cy: 170, z: 2, rest: 1 }],
  ['以实玛利站在羊群中间', 'hill', 7, { cx: 200, cy: 138, z: 0.82, wave: 1 }],
  ['但愿以实玛利能活在你面前', 'campLate', 6, { cx: 240, cy: 150, z: 1.35, down: 0.25, palm: 1 }],
  ['你要给他起名叫以撒', 'isaac', 8, { cx: 196, cy: 168, z: 1.5 }],
  ['至于以实玛利，我听见你的话了', 'hill', 6, { cx: 218, cy: 160, z: 2.3, wave: 0 }],
  ['他要生十二个首领', 'twelve', 8, { cx: 200, cy: 146, z: 0.95, n: 12 }],
  ['可是约不在他身上', 'isaac', 7, { cx: 178, cy: 172, z: 2.4 }],
  ['这一次有了日子', 'year', 9, { cx: 200, cy: 146, z: 1.1, u: 1 }],
  ['上帝离开他，上去了', 'campLate', 7, { cx: 230, cy: 104, z: 0.8, lit: 0, noon: 0.8 }],
  ['膝盖上都是沙', 'campLate', 6, { cx: 226, cy: 176, z: 1.7, down: 0, up: 1, noon: 1 }],
  ['十三岁的孩子把羊丢在坡上', 'run', 6, { cx: 220, cy: 160, z: 1.3, bx: 232 }],
  ['一个帐篷一个帐篷地走过去', 'rows', 8, { cx: 170, cy: 158, z: 1.2, ax: 150, out: 0.35, ish: 1 }],
  ['老的，小的，站了一大片', 'rowsOut', 7, { cx: 230, cy: 150, z: 0.85, out: 1, ax: 130, ish: 1 }],
  ['亚伯拉罕给他们都行了割礼', 'rowsOut', 6, { cx: 160, cy: 172, z: 1.8 }],
  ['傍晚，营地比平常安静', 'dusk', 8, { cx: 300, cy: 150, z: 0.85, home: 1 }],
  ['以实玛利靠着父亲睡着了', 'dusk', 7, { cx: 176, cy: 198, z: 2.2, cloak: 1 }],
  ['撒拉提着水罐从面前走过', 'duskLate', 9, { cx: 220, cy: 164, z: 1.25, sx: 292, look: 1 }],
  ['这句话，要怎么对她开口呢', 'duskLate', 6, { cx: 292, cy: 158, z: 2.1, sx: 300 }],
  ['三个人站到了他的帐篷前面', 'noon', 8, { cx: 214, cy: 152, z: 1.05 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, flat, sky, above, tent, bush, rock, sheep, camel, donkey, jar, ridge, stars } = S;
  const sand = (y, c = '#cfa870', d = '#bd9560') => { flat(y, c); for (let n = 0; n < 60; n++) { const x = -700 + RN[n] * 1900, yy = y + 8 + RN[n + 60] * 80; limb([[x, yy], [x + 10 + RN[n + 9] * 16, yy]], d, 2); } };
  /** 小小的人，远处的人群用 */
  const wee = (x, y, k, c, d, now = 0) => { const b = Math.abs(Math.sin(now * 3 + x)) * k; poly([[x - 3 * k, y - 13 * k - b], [x + 3 * k, y - 13 * k - b], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); oval(x, y - 16 * k - b, 2.9 * k, 3.1 * k, d); };
  const CLOTH = ['#e9dcc0', '#c9704a', '#5f8fae', '#8fa07a', '#c98a4a', '#a86a7a', '#7a8f9a', '#d9b060'];
  /** 坐着 → 脸伏在地上。d 0 坐 1 伏 */
  const bowed = (who, x, y, d, o = {}) => person(who, x, y, { sit: 1, seat: lerp(9, 17, d), legs: 'cross', lean: lerp(0.1, 1.5, d), nod: lerp(0.02, 0.75, d), h1: [lerp(18, 53, d), lerp(-22, -3, d)], h2: [lerp(12, 48, d), lerp(-18, -2, d)], ...o });
  const bundle = (x, y, k, now) => put(x, y, k, () => { oval(0, 0, 13, 7.4, '#f4ead2', -0.15); oval(9, -3, 5, 5, '#b57c55'); g.beginPath(); g.arc(9, -3, 5.8, 2.2, 5.6); g.strokeStyle = '#f4ead2'; g.lineWidth = 3; g.stroke(); limb([[-9, 2], [2, 5 + Math.sin(now) * 0.3]], '#d8c59c', 1.6); });
  /** 帐篷里面：布顶、柱子、地毯 */
  const inside = (now) => {
    wash(['#33222c', '#523638', '#74493f']);
    for (let n = -8; n < 14; n++) limb([[200, -60], [n * 70 - 40, 240]], n % 2 ? 'rgba(60,36,40,.35)' : 'rgba(230,180,120,.1)', 7);
    flat(232, '#8a5a44'); box(40, 238, 330, 60, '#a8483f', 4); for (let n = 0; n < 12; n++) poly([[52 + n * 27, 250], [62 + n * 27, 243], [72 + n * 27, 250], [62 + n * 27, 257]], '#e0b060'); limb([[330, -100], [330, 236]], '#6b4530', 7); void now;
  };
  const campSet = ({ now, p, B }) => {
    const v = cam(p, now), bx = p.bx, go = Math.abs(bx - B.p.bx) > 2;
    sky('dawn', v, now, { hills: ['#a8869a', '#8a6f80'], y: 204 });
    if (p.noon > 0.02) fade(p.noon, () => sky('day', v, now, { hills: ['#a8a08a', '#94886a'], y: 204 }));
    lens(v, 0.14, () => { const x = lerp(300, 330, p.noon), y = lerp(150, 34, p.noon); glow(x, y, 105, 0.6, '255,226,160'); oval(x, y, 15, 15, '#ffeebd'); });
    lens(v, 0.6, () => { flat(206, '#b99a6c'); tent(330, 214, 0.42); tent(410, 216, 0.5); tent(-60, 214, 0.45); bush(262, 212, 0.6); bush(500, 214, 0.8); });
    lens(v, 1, () => {
      sand(226); tent(78, 234, 1.4); jar(168, 238, 0.7); rock(-60, 246, 1); bush(420, 238, 0.9);
      if (bx < 900) { for (let n = 0; n < 5; n++) sheep(bx + 46 + n * 27, 236 + (n % 3) * 8, 0.95, now, n === 2 ? '#8a6a50' : '#f2ead9', 1, go ? 0 : 0.8); person('ishmael', bx, 240, { k: 0.82, face: 1, step: go ? now * 9 : null, lean: go ? 0.2 : 0, h1: [24, -56], h2: go ? [-16, -48] : null }); limb([[bx + 20, 238], [bx + 20, 168]], '#8a5a34', 2.6); }
      above(236, 236, p.lit * (1 - 0.45 * cl((v.z - 1) / 1.2)), now);
      const q = Math.sin(now * 15) * p.laugh * 2.4, br = Math.sin(now * 1.2) * 0.5 + q, d = p.down;
      if (p.up > 0.02) { const u = p.up; person('abraham', 212, 240, { sit: 1 - u, seat: 10, lean: 0.12 + 0.25 * Math.sin(Math.PI * u), nod: 0.35, h1: [18, -34], h2: [12, -34], breath: br }); if (u > 0.9) { for (const [x, y] of [[214, 214], [219, 218], [210, 220], [216, 224]]) oval(x, y, 1.8, 1.3, '#f0dcae'); } }
      else bowed('abraham', 206, 240, d, { breath: br, ...(p.palm > 0.02 && d < 0.6 ? { h1: [lerp(18, 31, p.palm), lerp(-22, -40, p.palm)], h2: [lerp(12, 27, p.palm), lerp(-18, -34, p.palm)] } : {}) });
      if (p.lit > 0.3) glow(230, 216, 60, 0.25 * p.lit, '255,240,200');
    });
  };
  const rowsSet = ({ now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [330, 34, 15], hills: ['#a8a08a', '#94886a'], y: 200 });
    lens(v, 0.6, () => { flat(200, '#b99a6c'); for (const [x, k] of [[-90, 0.6], [10, 0.5], [120, 0.55], [230, 0.5], [340, 0.6], [450, 0.55], [550, 0.6]]) tent(x, 208, k); });
    lens(v, 1, () => {
      sand(222); for (const [x, k] of [[-120, 1.15], [60, 1.05], [230, 1.1], [405, 1.15], [580, 1.1]]) tent(x, 228, k, 0, x % 3 ? '#4a3a40' : '#57433f');
      const L = [['man', 200, 240, 1], ['servant', 236, 236, 0.95], ['child', 262, 244, 0.6], ['man2', 292, 238, 1], ['elder', 326, 244, 0.96], ['servant', 356, 238, 0.98], ['child', 380, 246, 0.72], ['brother2', 408, 240, 1], ['man', 440, 246, 1], ['man2', 474, 238, 0.97], ['child', 498, 246, 0.55], ['brother', 220, 256, 1.02], ['elder', 278, 260, 1], ['servant', 340, 260, 1.04], ['brother2', 394, 262, 1.02]];
      L.forEach(([w, x, y, k], i) => { const u = ramp(p.out, (i * 0.62) / L.length, (i * 0.62) / L.length + 0.16); if (u < 0.02) return; const mv = u < 0.98; if (y < 250) person(w, x + (1 - u) * 34, lerp(230, y, u), { k: k * lerp(0.86, 1, u), face: -1, step: mv ? now * 6 : null, breath: Math.sin(now * 1.2 + i) * 0.5 }); else if (u > 0.05) person(w, x + (1 - u) * 260, y, { k, face: -1, step: mv ? now * 6 : null, breath: Math.sin(now * 1.2 + i) * 0.5 }); });
      if (p.ax > -100) { const mv = Math.abs(p.ax - B.p.ax) > 2; person('abraham', p.ax, 246, { face: 1, step: mv ? now * 5 : null, h1: mv ? null : [27, -66 + Math.sin(now * 1.5) * 1.5], breath: Math.sin(now * 1.1) * 0.5 }); if (p.ish > 0.5) person('ishmael', p.ax - 34, 248, { k: 0.82, face: 1, step: mv ? now * 6 : null }); }
    });
  };
  const hold = (x, y, now) => { person('sarah', x, y, { sit: 1, seat: 15, lean: 0.14, nod: 0.3, h1: [25, -34], h2: [18, -30], breath: Math.sin(now * 1.1) * 0.6 }); bundle(x + 17, y - 38 + Math.sin(now * 1.1) * 0.6, 1.05, now); };
  const duskSet = ({ s, now, p, B }) => {
    const v = cam(p, now); sky('dusk', v, now, { sun: [60, 176, 17], hills: ['#7a4a68', '#5f3d5c'], y: 204 });
    lens(v, 0.6, () => { flat(206, '#8a5f58'); tent(320, 214, 0.5, 0.7); tent(430, 216, 0.55, 0.5); tent(-40, 214, 0.5, 0.6); });
    lens(v, 1, () => {
      sand(226, '#a3745a', '#8f634e'); tent(60, 234, 1.4, 0.8);
      if (p.home > 0.01 && B.set === 'dusk') { const x = lerp(680, 385, ramp(s, 0, 6.5)), mv = s < 6.4; for (let n = 0; n < 4; n++) sheep(x - 30 - n * 28, 236 + (n % 2) * 9, 0.95, now, n === 1 ? '#8a6a50' : '#f2ead9', -1); person('woman', x + 22, 238, { face: -1, step: mv ? now * 5 : null, h1: [20, -56] }); person('woman2', x + 62, 244, { face: -1, step: mv ? now * 5 + 1 : null }); }
      blaze(236, 250, 22, 26, now, 0.9); limb([[222, 251], [250, 247]], '#4a3024', 5); limb([[222, 247], [250, 251]], '#4a3024', 5);
      const br = Math.sin(now * 1.1) * 0.6;
      person('ishmael', 184, 250, { k: 0.82, face: 1, sit: 1, seat: 11, legs: 'cross', lean: -0.62, nod: 0.75, breath: br, h1: [6, -18], h2: [2, -16] });
      person('abraham', 142, 248, { face: 1, sit: 1, seat: 12, legs: 'cross', lean: 0.02, nod: p.look > 0.02 ? -0.06 * p.look : 0.32, breath: br, h1: [lerp(22, 38, p.cloak), lerp(-24, -33, p.cloak)] });
      if (p.cloak > 0.02) fade(ramp(p.cloak, 0.1, 0.6), () => { const e = 186 + 20 * p.cloak; g.beginPath(); g.moveTo(162, 250); g.quadraticCurveTo(158, 222, 172, 214); g.quadraticCurveTo(190, 216, e, 238); g.lineTo(e + 5, 252); g.closePath(); g.fillStyle = '#3f6f8f'; g.fill(); limb([[172, 215], [190, 220], [e, 238], [e + 5, 251]], '#e8cf9a', 2); limb([[176, 224], [172, 249]], '#335c78', 2); limb([[190, 230], [188, 250]], '#335c78', 2); });
      if (p.sx < 600) { const mv = Math.abs(p.sx - B.p.sx) > 1.5; person('sarah', p.sx, 246, { face: 1, lean: 0.34, nod: 0.12, step: mv ? now * 4 : null, h1: [26, -44], h2: [22, -40] }); jar(p.sx + 27, 215, 0.72); }
    });
  };
  return {
    camp: campSet, campLit: campSet, campDown: campSet, campLate: campSet, rows: rowsSet, rowsOut: rowsSet, dusk: duskSet, duskLate: duskSet,
    /** 看星星的那一夜 */
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 206 }); lens(v, 0.2, () => { for (let n = 0; n < 160; n++) { const u = RN[n + 200], x = -500 + u * 1400; oval(x, -210 + RN[n + 300] * 330 + (x - 200) * 0.12, 1 + RN[n + 100] * 1.7, 1 + RN[n + 100] * 1.7, `rgba(255,244,214,${0.45 + 0.5 * Math.abs(Math.sin(now * 0.9 + n * 2))})`); } });
      lens(v, 1, () => { flat(224, '#3a3558'); tent(70, 232, 1.2, 0.5, '#2c2640', '#221d34'); person('abraham', 230, 240, { face: 1, lean: -0.08 * p.look, nod: -0.4 * p.look, h1: [18, -44], h2: [-6, -40], breath: Math.sin(now) * 0.5 }); g.fillStyle = 'rgba(20,22,60,.28)'; g.fillRect(-1600, 0, 3600, 700); });
    },
    /** 一个老人，和从他往外走的一代一代人 */
    nations({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [300, 120, 18], hills: null });
      const row = (d, y, h, c, k, n0, n1, f, o) => lens(v, d, () => { ridge(y, h, c, f, o); const top = (x) => y - h * (0.6 + 0.4 * Math.sin(x * f + o) + 0.22 * Math.sin(x * f * 2.7 + o * 2)); for (let n = n0; n < n1; n++) { const x = 130 + (n - n0) * 17 * k + (((now * 3) % (17 * k)) + 17 * k) % (17 * k), a = ramp(p.k, (x - 130) / 900, (x - 130) / 900 + 0.14); if (a > 0.02) fade(a, () => wee(x, top(x) + 1.5, k, CLOTH[(n * 5) % 8], '#8a5a3c', now)); } });
      row(0.4, 180, 26, '#b98a8f', 0.55, 0, 60, 0.012, 1); row(0.55, 206, 22, '#9a7080', 0.85, 3, 48, 0.014, 3); row(0.75, 232, 16, '#80606e', 1.3, 7, 38, 0.012, 5);
      lens(v, 1, () => {
        flat(236, '#c79a68'); poly([[60, 240], [1900, 230], [1900, 280], [60, 262]], '#dcb582'); person('abraham', 84, 248, { face: 1, h1: [22, -54], breath: Math.sin(now * 1.1) * 0.5 }); S.staff(106, 248, 82);
        if (p.kings > 0.02) ['king1', 'king2', 'king3'].forEach((w, i) => person(w, 200 + i * 58 + p.kings * 20, 250, { face: 1, step: now * 3.4 + i }));
      });
    },
    /** 二十四年：跟着水和草走 */
    trek({ s, now, p }) {
      const v = cam(p, now), x = -s * 26; sky('day', v, now, { sun: [80, 40, 15], hills: null });
      const w = (d, y, h, c, f, o) => lens({ ...v, cx: v.cx - x * d }, d, () => ridge(y, h, c, f, o)); w(0.28, 192, 30, '#a8a08a', 0.011, 1); w(0.45, 204, 17, '#94886a', 0.017, 4);
      lens(v, 1, () => {
        flat(222, '#cfa870'); for (let n = 0; n < 40; n++) { const q = (((RN[n] * 1600 + x) % 1600) + 1600) % 1600 - 500; if (n % 5) limb([[q, 232 + RN[n + 40] * 60], [q + 16, 232 + RN[n + 40] * 60]], '#bd9560', 2); else bush(q, 230, 0.7); }
        tent(-40 + x * 1, 232, 1);
        camel(330, 246, 1, now, { load: 1, go: 1 }); donkey(236, 246, 0.95, now, { load: 1, go: 1 }); person('sarah', 176, 246, { face: 1, step: now * 4.4, lean: 0.12, h1: [14, -50] }); person('abraham', 412, 248, { face: 1, step: now * 4, lean: 0.08, h1: [22, -54] }); S.staff(434, 248, 80); person('servant', 126, 246, { step: now * 4.6 + 1, lean: 0.1 }); for (let n = 0; n < 5; n++) sheep(20 + n * 24, 250 + (n % 2) * 9, 0.85, now, n === 3 ? '#8a6a50' : '#f2ead9');
        S.dust(248, now, 0.12);
      });
    },
    /** 整个迦南地 */
    land({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 30, 16], hills: null });
      lens(v, 0.3, () => { ridge(150, 26, '#9fb0b4', 0.01, 2); }); lens(v, 0.42, () => { ridge(168, 22, '#8fa58a', 0.012, 5); box(-1500, 172, 3400, 7, '#7fb4c4'); });
      lens(v, 0.58, () => { ridge(196, 20, '#a5ad72', 0.012, 1); for (let n = 0; n < 16; n++) bush(-300 + n * 63, 186 + RN[n] * 12, 0.4 + RN[n + 4] * 0.3, '#5f7f4e'); poly([[60, 178], [92, 178], [140, 206], [220, 236], [120, 236], [96, 206]], '#7fb4c4'); });
      lens(v, 0.8, () => { ridge(228, 18, '#c2b066', 0.011, 3); for (const [x, k] of [[250, 0.7], [310, 0.55], [470, 0.7]]) S.palm(x, 222, k * 0.7, now); });
      lens(v, 1, () => { poly([[-1500, 252], [-60, 214], [70, 216], [190, 262], [1900, 330], [1900, 1100], [-1500, 1100]], '#a98a58'); tent(-34, 222, 0.8); person('abraham', 78, 226, { face: 1, k: 0.9, h1: [30, -64 + Math.sin(now) * 1], breath: Math.sin(now * 1.1) * 0.5 }); above(82, 226, 0.6, now); });
    },
    /** 撒莱推磨：石板、石棒 */
    mill({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 14], hills: ['#a8a08a', '#94886a'], y: 200 });
      lens(v, 1, () => {
        sand(222); tent(40, 232, 1.5); jar(262, 238, 0.95); jar(290, 242, 0.7, '#b0653a'); bush(400, 234, 1);
        const r = p.rest, t = Math.sin(now * 2.4) * (1 - r), hx = lerp(38 + t * 9, 22, r);
        poly([[186, 246], [190, 232], [252, 238], [256, 246]], '#8c7a6a'); limb([[190, 232], [252, 238]], '#b5a48f', 4); for (let n = 0; n < 9; n++) oval(224 + RN[n] * 26, 234 + RN[n + 9] * 3, 2, 1.4, '#f1e6c8'); oval(262, 246, 15, 5, '#c98a4a'); oval(262, 244, 11, 3.6, '#f4ecd4');
        put(170 + lerp(45, 45, r) + t * 9, 230 + t * 0.9, 1, () => box(-13, -5, 26, 9, '#6f6257', 4), 0.1);
        person('sarah', 170, 246, { sit: 1, seat: 16, legs: 'cross', lean: lerp(0.62 + t * 0.12, -0.02, r), nod: lerp(0.15, 0.1, r), h1: r > 0.5 ? [20, -28] : [hx + 7, -19 + t * 0.9], h2: r > 0.3 ? [lerp(38, -17, r), lerp(-20, -28, r)] : [hx + 2, -20 + t * 0.9], breath: Math.sin(now * 1.4) * 0.8 * r });
      });
    },
    /** 坡上：以实玛利和羊 */
    hill({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 15], hills: ['#a8a08a', '#94886a'], y: 220 });
      lens(v, 0.6, () => { flat(216, '#b99a6c'); tent(40, 232, 0.4); tent(80, 236, 0.45); tent(-10, 238, 0.4); });
      lens(v, 1, () => {
        g.beginPath(); g.moveTo(-1500, 420); g.quadraticCurveTo(20, 290, 160, 224); g.quadraticCurveTo(230, 196, 330, 218); g.quadraticCurveTo(600, 280, 1900, 260); g.lineTo(1900, 1200); g.lineTo(-1500, 1200); g.closePath(); g.fillStyle = '#9aa062'; g.fill(); for (let n = 0; n < 40; n++) { const x = 120 + RN[n] * 420, y = 240 + RN[n + 40] * 50; limb([[x, y], [x + 2, y - 6]], '#b9b878', 2); }
        for (const [x, y, f, c] of [[140, 244, 1], [280, 222, -1], [322, 232, 1, '#8a6a50'], [366, 240, -1], [180, 256, -1], [258, 252, 1], [420, 252, 1]]) sheep(x, y, 0.95, now, c ?? '#f2ead9', f, 0.85);
        const w = p.wave; person('ishmael', 222, 220, { k: 0.84, face: -1, h1: [lerp(20, 16, w), lerp(-52, -94, w)], nod: -0.05, breath: Math.sin(now * 1.3) * 0.6, ...(w > 0.5 ? { h1: [18 + Math.sin(now * 5) * 5, -92] } : {}), h2: [-14, -52] }); limb([[234, 226], [234, 156]], '#8a5a34', 2.8);
      });
    },
    /** 往后的男孩：母亲抱着，父亲站在旁边 */
    baby({ now, p }) {
      const v = cam(p, now);
      lens(v, 1, () => { inside(now); S.oil(96, 232, 1.2, now); person('woman', 176, 246, { sit: 1, seat: 15, lean: 0.14, nod: 0.3, h1: [25, -34], h2: [18, -30], breath: Math.sin(now * 1.1) * 0.6 }); bundle(193, 208 + Math.sin(now * 1.1) * 0.6, 1.05, now); person('man', 252, 248, { face: -1, lean: 0.22, nod: 0.25, h1: [34, -56] }); glow(200, 190, 150, 0.35, '255,210,140'); });
    },
    /** 还没有来的那一天：撒拉怀里的孩子 */
    isaac({ now, p }) {
      const v = cam(p, now);
      lens(v, 1, () => { inside(now); above(176, 240, 0.9, now); hold(160, 246, now); person('abraham', 252, 248, { face: -1, lean: 0.2, nod: 0.25, h1: [30, -50], h2: [22, -46], breath: Math.sin(now) * 0.6 }); glow(180, 200, 170, 0.4, '255,226,170'); });
    },
    /** 十二个首领 */
    twelve({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 168, 24], hills: ['#a8584f', '#8a4448'], y: 206 });
      lens(v, 0.7, () => { ridge(222, 10, '#b06a4c', 0.012, 2); for (let n = 0; n < 9; n++) tent(-120 + n * 82, 222, 0.42, 0.4); });
      lens(v, 1, () => { sand(232, '#c98a58', '#b2744a'); const W = ['man', 'brother2', 'man2', 'brother', 'judah', 'reuben'], C = ['#b8433a', '#e0a040', '#3f6f8f', '#8fa07a', '#7a4a6a', '#d9824a']; for (let n = 0; n < 12; n++) { const x = 200 + (n - 5.5) * 31, y = 246 + (n % 2) * 14, a = p.n - n; if (a > 0.05) { S.banner(x + 9, y - 2, 96 * cl(a), C[n % 6], now + n); person(W[(n * 5) % 6], x + (1 - cl(a)) * 16, y, { k: 0.74, face: 1, h1: [12, -58], a: cl(a * 2) }); } } });
    },
    /** 一年：同一棵树 */
    year({ s, now, p }) {
      const v = cam(p, now), u = p.u * 0.999, day = (s / 9) * 4, d = ((day % 1) + 1) % 1; wash(['#5a9ac8', '#b5d3d0', '#f3e3b8']);
      { const x = lerp(-40, 440, d), y = 150 - Math.sin(Math.PI * d) * 130; glow(x, y, 90, 0.6, '255,226,160'); oval(x, y, 14, 14, '#ffeebd'); g.fillStyle = `rgba(40,34,90,${0.4 * Math.pow(1 - Math.sin(Math.PI * d), 2)})`; g.fillRect(-1600, -900, 3800, 2400); }
      const y4 = cl(s / 8) * 4, mix = (a, b, k) => a.map((q, i) => Math.round(lerp(q, b[i], cl(k)))), G = [[95, 138, 78], [201, 138, 62], [201, 138, 62], [240, 190, 196], [95, 138, 78]], i = Math.min(3, Math.floor(y4)), c = `rgb(${mix(G[i], G[i + 1], y4 - i)})`, leaf = i === 1 ? 1 - (y4 - 1) : i === 2 ? y4 - 2 : 1;
      lens(v, 0.45, () => ridge(204, 18, '#94886a', 0.017, 4));
      lens(v, 1, () => {
        sand(226, i === 2 ? '#c9b58f' : '#cfa870'); tent(50, 236, 1.2);
        for (const [q, w] of [[[[252, 240], [254, 190], [250, 150]], 13], [[[253, 180], [222, 140], [210, 116]], 6], [[[252, 168], [284, 132], [298, 108]], 6], [[[250, 152], [246, 116], [252, 92]], 5], [[[284, 132], [310, 128]], 4], [[[222, 140], [196, 138]], 4]]) limb(q, '#6b4a38', w);
        if (leaf > 0.03) for (const [x, y, r] of [[206, 122, 26], [298, 118, 27], [250, 92, 32], [226, 104, 26], [276, 100, 26], [196, 140, 18], [312, 134, 18]]) oval(x, y + (1 - leaf) * 6, r * leaf, r * 0.86 * leaf, c);
        for (let n = 0; n < 12; n++) if (leaf < 0.95) oval(200 + RN[n] * 120 + Math.sin(now + n) * 6, 130 + ((((now * 0.25 + RN[n + 5]) % 1) + 1) % 1) * 108, 2.6, 1.8, c, now + n);
        person('abraham', 160, 246, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: -0.05, breath: Math.sin(now * 1.1) * 0.5 });
      }); void u;
    },
    /** 以实玛利从坡上跑下来 */
    run({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 34, 15], hills: ['#a8a08a', '#94886a'], y: 204 });
      lens(v, 1, () => {
        poly([[250, 232], [420, 200], [620, 170], [1900, 150], [1900, 400], [250, 400]], '#9aa062'); for (const [x, y, f] of [[400, 206, 1], [440, 200, -1], [480, 196, 1], [520, 190, -1]]) sheep(x, y, 0.8, now, '#f2ead9', f, 0.9);
        poly([[-1500, 226], [250, 230], [420, 236], [1900, 250], [1900, 1200], [-1500, 1200]], '#cfa870'); tent(40, 234, 1.3);
        const mv = Math.abs(p.bx - B.p.bx) > 3, y = 246 - cl((p.bx - 260) / 160) * 40;
        person('abraham', 168, 246, { face: 1, h1: mv ? [30, -72] : [34, -58], h2: mv ? null : [30, -52], breath: Math.sin(now * 1.2) * 0.5 }); person('ishmael', p.bx, y, { k: 0.84, face: -1, step: mv ? now * 11 : null, lean: mv ? 0.28 : 0, h1: mv ? [18, -58] : [16, -44], h2: mv ? [-20, -50] : null, nod: mv ? 0 : -0.15, breath: Math.sin(now * 5) * 0.9 });
      });
    },
    /** 下一章的中午 */
    noon({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [210, 0, 17], hills: ['#cbb995', '#bda77f'], y: 202 });
      lens(v, 1, () => {
        sand(222, '#e6cd98', '#d6b880'); tent(40, 234, 1.5);
        poly([[372, 244], [380, 150], [402, 150], [414, 244]], '#6b4a38'); for (const [x, y, r] of [[350, 122, 36], [440, 122, 40], [394, 92, 46], [370, 134, 30], [420, 138, 32]]) oval(x, y, r * 1.15, r * 0.86, x === 394 ? '#6f9058' : '#587a49'); oval(394, 250, 90, 8, 'rgba(90,70,50,.3)');
        for (let n = 0; n < 6; n++) limb([[-60 + n * 90, 216 + Math.sin(now * 2 + n) * 1.5], [-20 + n * 90, 216 + Math.sin(now * 2 + n + 1) * 1.5]], 'rgba(255,250,226,.5)', 2);
        person('abraham', 124, 244, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: -0.12, breath: Math.sin(now * 1.1) * 0.5 });
        [['guest2', 252, 244], ['guest1', 288, 248], ['guest3', 326, 244]].forEach(([w, x, y], i) => { oval(x, y + 2, 17, 3, 'rgba(120,90,60,.35)'); person(w, x, y, { face: -1, breath: Math.sin(now + i) * 0.5, h1: i === 1 ? [16, -52] : null }); if (i === 1) S.staff(272, 249, 84); });
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
