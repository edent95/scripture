// 《马太福音》第 1 章，「讲成故事」的写法：木匠约瑟在做一扇门，未婚妻有了孩子，他打算悄悄分开；梦里有声音叫他大卫的子孙；他把门装上，把她娶回来，给孩子取了名字。
// 使者只画成光，婴儿只画一点光。木工棚、家里、街上的那扇门在本章里画（第 2 章是同一扇门）；人物长相在 bible-stage.js。p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C0 = { cx: 200, cy: 150, z: 1 };
const DREAM = { ...C0, lit: 0, anc: 0, up: 0 };
const START = {
  shop: { ...C0, stop: 0 }, teach: C0, rope: { ...C0, cx: 60, z: 1.1 }, ruth: C0, david: { ...C0, cx: 70, z: 1.3 }, shopKing: { ...C0, stop: 1 }, exile: { ...C0, cx: 260 }, ropeEnd: { ...C0, cx: -60, z: 1.1 },
  book: { ...C0, k: 0, lift: 0 }, meet: { ...C0, off: 0 }, halt: { ...C0, drop: 0 }, square: C0, write: { ...C0, k: 0 }, vigil: { ...C0, sleep: 0 },
  dream: DREAM, maryNight: C0, dreamName: { ...DREAM, lit: 1, up: 1 }, prophet: C0, town: { ...C0, on: 0 }, after: { ...DREAM, lit: 1 },
  dawn: { ...C0, up: 0, bars: 0 }, fetch: { ...C0, come: 0 }, street: { ...C0, go: 0, shut: 0 }, streetIn: { ...C0, go: 1, shut: 0 }, moons: C0, birth: { ...C0, give: 0 }, ropeBabe: { ...C0, cx: 120 }, porch: C0, east: C0,
};
export const BEATS = chain(START, [
  ['约瑟在做一扇门', 'shop', 6, { cx: 196, cy: 156, z: 1.2 }],
  ['门装上去，屋子就算好了', 'shop', 6, { cx: 296, cy: 164, z: 1.9 }],
  ['小时候，父亲就是这样教他的', 'teach', 6, { cx: 186, cy: 172, z: 1.7 }],
  ['像一条很长的绳子', 'rope', 9, { cx: 330, cy: 164, z: 1.4 }],
  ['有路得，从摩押来的寡妇', 'ruth', 7, { cx: 196, cy: 178, z: 1.7 }],
  ['路得的曾孙放过羊', 'david', 8, { cx: 392, cy: 156, z: 1.4 }],
  ['约瑟总要停一下', 'shopKing', 6, { cx: 158, cy: 160, z: 2.2 }],
  ['王宫没有了', 'exile', 8, { cx: 150, cy: 158, z: 1.2 }],
  ['就没有什么人认得了', 'ropeEnd', 7, { cx: 60, cy: 172, z: 1.8 }],
  ['念到最后就是他自己', 'ropeEnd', 7, { cx: 318, cy: 166, z: 1.6 }],
  ['句子忽然变了', 'book', 8, { k: 1, cx: 212, cy: 168, z: 1.4 }],
  ['没有写约瑟生了他', 'book', 6, { k: 1, lift: 1, cx: 196, cy: 182, z: 2.6 }],
  ['马利亚已经许配给约瑟了', 'meet', 7, { cx: 204, cy: 160, z: 1.25 }],
  ['就在这段日子里', 'meet', 6, { cx: 270, cy: 176, z: 2.5 }],
  ['孩子不是他的', 'meet', 6, { off: 1, cx: 112, cy: 154, z: 2 }],
  ['锤子停了', 'halt', 6, { drop: 1, cx: 258, cy: 182, z: 1.7 }],
  ['谁都会说他对', 'square', 6, { cx: 200, cy: 150, z: 0.85 }],
  ['她一个人站在中间', 'square', 7, { cx: 204, cy: 164, z: 2 }],
  ['那就「悄悄地解除婚约」', 'write', 7, { k: 1, cx: 206, cy: 176, z: 1.9 }],
  ['主意打定了，他却睡不着', 'vigil', 6, { cx: 206, cy: 154, z: 1.1 }],
  ['她以后怎么办', 'vigil', 5, { cx: 262, cy: 176, z: 2.7 }],
  ['后来他实在太累', 'vigil', 6, { sleep: 1, cx: 268, cy: 180, z: 1.8 }],
  ['梦里很亮', 'dream', 5, { lit: 0.6, cx: 220, cy: 160, z: 1.2 }],
  ['木屑中间立着一道光', 'dream', 6, { lit: 1, cx: 170, cy: 150, z: 1.4 }],
  ['大卫的子孙约瑟，', 'dream', 7, { up: 1, anc: 1, cx: 200, cy: 134, z: 0.95 }],
  ['他是个满手木刺的人', 'dream', 6, { cx: 288, cy: 186, z: 3 }],
  ['不要怕把你的妻子马利亚娶过来', 'dream', 7, { anc: 0.3, cx: 208, cy: 154, z: 1.5 }],
  ['他没有对谁说过他在怕', 'dream', 5, { anc: 0, cx: 284, cy: 146, z: 2.6 }],
  ['她要生一个儿子', 'maryNight', 8, { cx: 214, cy: 172, z: 1.7 }],
  ['约瑟听见了这个你字', 'dreamName', 7, { cx: 240, cy: 160, z: 1.9 }],
  ['先知就说过这样的话', 'prophet', 8, { cx: 214, cy: 156, z: 1.25 }],
  ['以马内利，意思是', 'town', 8, { on: 1, cx: 204, cy: 146, z: 1.3 }],
  ['光退了下去', 'after', 6, { lit: 0, cx: 230, cy: 168, z: 1.4 }],
  ['手里抓着一把木屑', 'dawn', 6, { cx: 262, cy: 196, z: 2.7 }],
  ['没有人能替他作证', 'dawn', 5, { cx: 196, cy: 154, z: 1.05 }],
  ['拿过那两根横木', 'dawn', 7, { up: 1, bars: 2, cx: 296, cy: 166, z: 1.8 }],
  ['门装好了，他去接马利亚', 'fetch', 6, { come: 1, cx: 226, cy: 166, z: 1.6 }],
  ['街上有人看着他们', 'street', 8, { go: 0.8, cx: 176, cy: 160, z: 1.25 }],
  ['门在他们身后关上了', 'streetIn', 6, { shut: 1, cx: 300, cy: 164, z: 1.7 }],
  ['孩子出生以前', 'moons', 6, { cx: 216, cy: 150, z: 1.1 }],
  ['后来，孩子生下来了', 'birth', 7, { give: 1, cx: 214, cy: 178, z: 1.6 }],
  ['约瑟给孩子取名叫耶稣', 'birth', 7, { give: 1, cx: 246, cy: 172, z: 2.7 }],
  ['绳子的这一头', 'ropeBabe', 7, { cx: 250, cy: 158, z: 1.15 }],
  ['靠在自己做的那扇门边', 'porch', 7, { cx: 240, cy: 164, z: 1.6 }],
  ['很远很远的东方', 'east', 8, { cx: 206, cy: 130, z: 1.15 }],
]);

const MORE = { ...GOSPEL_FOLK, boyj: { ...GOSPEL_FOLK.boy, top: '#8a6a48', cloth: '#8a6a48', shade: '#6b5036' }, fatherj: { ...GOSPEL_FOLK.zebedee, wrap: undefined, top: '#7a7355', cloth: '#7a7355', shade: '#5c573f' }, writer: { ...GOSPEL_FOLK.jbrother2, top: '#7a5f8f', cloth: '#7a5f8f', shade: '#5d486e' } };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, ridge, sheep, oil, dust, stars } = S, { tone, mix } = X, { little, crowd, pillar } = X.A;
  const Y = 244, wrapN = (n, m) => ((n % m) + m) % m, HILLS = { day: ['#b3a58c', '#a39a6c'], dawn: ['#9a7a8c', '#8c7076'], dusk: ['#7a5a78', '#64485f'], night: ['#2c3160', '#232650'] };
  /** 约瑟做的那扇门：下边中点 (x, y)，高 128 宽 62；bars 钉上了几根横木（0–2，另有一根早就在） */
  const plank = (x, y, bars = 2, t = 'day', rot = 0, w = 1) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(w, 1); for (let n = 0; n < 4; n++) { box(-31 + n * 15.5, -128, 15, 128, tone(n % 2 ? '#c08a56' : '#b07c4a', t)); limb([[-25 + n * 15.5, -118], [-24 + n * 15.5, -70], [-26 + n * 15.5, -12]], tone('#94643a', t), 1); } const bar = (yy) => { box(-31, yy - 6, 62, 12, tone('#8a5a34', t), 1); for (const u of [-22, -7, 8, 23]) oval(u, yy, 2, 2, tone('#e0b478', t)); }; bar(-106); if (bars > 0.02) put(lerp(-60, 0, cl(bars * 1.4)), 0, 1, () => bar(-64)); if (bars > 1.02) put(lerp(-60, 0, cl((bars - 1) * 1.4)), 0, 1, () => bar(-22)); g.restore(); };
  const curls = (t, seed = 0, n = 26, x0 = 90, x1 = 330) => { for (let q = 0; q < n; q++) { const x = lerp(x0, x1, RN[q + seed]), y = 242 + RN[q + seed + 40] * 26, r = 3 + RN[q + seed + 80] * 3; g.beginPath(); g.arc(x, y, r, 0.4 + q, 4.6 + q); g.strokeStyle = tone(q % 3 ? '#ecc98c' : '#d9ab68', t); g.lineWidth = 2; g.stroke(); } };
  /** 木工棚：左边敞着看得见外面，长凳 x 100–210，门靠在右边 x = 306 */
  function shed(v, now, t, { bars = 0, lamp = 0, prop = 1 } = {}) {
    sky(t, v, now, { sun: t === 'night' ? [30, 24, 11] : t === 'dawn' ? [36, 150, 18] : t === 'dusk' ? [36, 146, 18] : [40, 20, 15], hills: HILLS[t], y: 192 }); lens(v, 0.7, () => { flat(210, tone('#b8a670', t)); for (const [x, k] of [[-40, 0.7], [40, 0.6], [-190, 0.8]]) house(x, 214, k, t === 'night' ? 0.5 : 0, tone('#d8bd92', t), tone('#b99b70', t)); });
    lens(v, 1, () => {
      const W = tone('#cfa57a', t); box(78, -400, 1900, 640, W); for (let n = 0; n < 40; n++) box(90 + RN[n + 8] * 900, 40 + RN[n + 48] * 160, 18, 2.6, 'rgba(110,70,50,.16)', 1); box(78, 206, 1900, 34, tone('#ad8059', t)); box(66, -400, 15, 640, tone('#8a5d3f', t)); box(-1600, -400, 3600, 432, tone('#7a5038', t)); for (let n = -20; n < 26; n++) box(n * 70, 24, 12, 16, tone('#5f3d2b', t)); box(-126, 30, 13, 214, tone('#8a5d3f', t)); box(-1600, 30, 1474, 640, W);
      flat(238, tone('#b8905f', t)); box(-1600, 238, 3600, 3, 'rgba(60,34,34,.25)'); for (let n = -20; n < 26; n++) oval(n * 66 + RN[n + 60] * 40, 256 + RN[n + 90] * 40, 15, 2.4, 'rgba(90,56,40,.14)');
      // 墙上挂的工具、靠着的木料
      box(122, 78, 124, 5, tone('#8a5d3f', t)); limb([[138, 84], [138, 112]], tone('#7a4f30', t), 4); poly([[126, 108], [152, 108], [152, 118], [126, 118]], tone('#8f9aa0', t)); poly([[166, 88], [204, 96], [204, 104], [166, 112]], tone('#a9b3b6', t)); limb([[166, 88], [166, 112]], tone('#7a4f30', t), 5); limb([[226, 84], [226, 116]], tone('#7a4f30', t), 4); box(217, 84, 18, 11, tone('#94643a', t), 2);
      for (const [x, h, r] of [[372, 160, 0.06], [386, 150, 0.09], [401, 170, 0.12]]) { g.save(); g.translate(x, 240); g.rotate(r); box(-5, -h, 10, h, tone('#a97848', t)); g.restore(); }
      if (prop) plank(306, 240, bars, t, 0.035);
      curls(t); if (lamp > 0.02) { box(236, 150, 26, 5, tone('#8a5d3f', t)); oil(248, 150, 0.9, now, lamp); glow(248, 160, 210, 0.42 * lamp, '255,190,110'); }
    });
  }
  const bench = (t, wood = 1) => { box(98, 202, 112, 8, tone('#9a6d47', t), 2); for (const u of [106, 192]) box(u, 209, 8, 34, tone('#6b4a32', t)); if (wood) { box(110, 193, 92, 9, tone('#d0a066', t), 1); limb([[112, 196], [200, 196]], tone('#e6c08a', t), 1.6); } };
  const adze = (x, y, r) => put(x, y, 1, () => { limb([[0, 0], [0, -26]], '#7a4f30', 4); poly([[-3, -29], [14, -27], [17, -19], [12, -22], [-3, -22]], '#a9b3b6'); }, r);
  const carve = (now, t, o = {}) => { const u = o.still ? 0 : Math.sin(now * 3.4), hx = 31 + u * 5, hy = -58 + Math.max(0, u) * -9; bench(t); person('josephn', 124, Y + 6, { lean: 0.2, nod: 0.2, h1: [hx, hy], h2: [24, -52], ...o.p }); if (!o.still) { adze(124 + hx, Y + 6 + hy, 1.1 + u * 0.35); if (u < -0.2) for (let n = 0; n < 3; n++) oval(168 + n * 7, 188 - n * 5, 2, 2, '#ecc98c'); } };
  /** 一条很长的绳子，经过一个个人的手 */
  const row = (list, x0, gap, now, { a = 1, y = 246, end = 0, tail = 1 } = {}) => { const at = (n) => [x0 + n * gap + 17, y - 60]; list.forEach(([who, k = 1], n) => person(who, x0 + n * gap, y + (n % 2) * 2, { k, h1: [17, -60 / k + (n % 2) * -2], h2: [12, -57 / k], nod: 0.04 * (n % 3), breath: Math.sin(now * 1.2 + n) * 0.6, a })); const L = []; for (let n = tail ? -9 : 0; n < list.length + (end ? 0 : 6); n++) { const [x, yy] = at(n); L.push([x, yy]); if (n < list.length - 1 + (end ? 0 : 6)) for (const u of [0.25, 0.5, 0.75]) L.push([x + gap * u, yy + 11 * Math.sin(Math.PI * u) + Math.sin(now * 1.1 + n) * 0.8]); } limb(L, '#7a5a34', 5); limb(L, '#e0bd7c', 3); list.forEach((_, n) => { const [x, yy] = at(n); oval(x, yy, 4.4, 4.4, '#a26a44'); }); return at(list.length - 1); };
  const ropeland = (v, now, t) => { sky(t, v, now, { sun: t === 'dusk' ? [250, 140, 22] : [90, 130, 20], hills: HILLS[t], y: 206 }); lens(v, 1, () => { flat(236, tone('#b99a68', t)); for (let n = 0; n < 60; n++) oval(-800 + RN[n] * 2000, 246 + RN[n + 60] * 60, 9, 2, tone('#a08355', t)); }); };
  /** 马利亚娘家的门口：门在 x = 292 */
  function yard(v, now, t, lit = 0) {
    sky(t, v, now, { sun: t === 'night' ? [70, 26, 12] : [70, 20, 15], hills: HILLS[t], y: 192 }); lens(v, 0.65, () => { flat(208, tone('#b3a868', t)); for (const [x, k] of [[-60, 0.9], [30, 0.7], [110, 0.8]]) house(x, 214, k, lit * 0.6, tone('#d8bd92', t), tone('#b99b70', t)); X.olive(170, 216, 0.6, now, t); });
    lens(v, 1, () => { flat(232, tone('#cbb07c', t)); box(222, 40, 1700, 196, tone('#d9b98c', t)); box(212, 30, 1700, 14, tone('#9a7450', t)); for (let n = 0; n < 26; n++) box(232 + RN[n] * 420, 60 + RN[n + 30] * 150, 17, 2.6, 'rgba(110,70,50,.16)', 1); box(262, 108, 60, 128, mix(tone('#4a352c', t), '#ffcf82', lit * 0.75)); for (const x of [256, 322]) box(x, 102, 7, 134, tone('#8a5d3f', t)); box(252, 97, 82, 9, tone('#8a5d3f', t)); box(352, 116, 26, 28, mix(tone('#4a352c', t), '#ffcf82', lit), 1); if (lit) glow(292, 180, 120, 0.5 * lit); jar(352, 246, 1.1, tone('#c2713f', t)); jar(376, 248, 0.8, tone('#b0633a', t)); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1600, 244 + RN[n + 60] * 60, 10, 2, tone('#b39a68', t)); });
  }
  /** 约瑟的家门前：门洞在 x = 300；shut 0 开着 → 1 关上 */
  function front(v, now, t, { shut = 0, lit = 0, sun } = {}) {
    sky(t, v, now, { sun: sun ?? (t === 'night' ? null : [70, 22, 15]), hills: HILLS[t], y: 192 }); lens(v, 0.65, () => { flat(208, tone('#b3a868', t)); for (let n = -7; n < 5; n++) house(-30 + n * 68, 214, 0.75 + RN[n + 20] * 0.3, t === 'night' ? 0.35 : 0, tone(n % 2 ? '#d8bd92' : '#cbab7c', t), tone('#b08e62', t)); });
    lens(v, 1, () => { flat(232, tone('#cdb384', t)); box(222, 46, 1700, 190, tone('#d2ad80', t)); box(212, 36, 1700, 14, tone('#8a6242', t)); for (let n = 0; n < 26; n++) box(232 + RN[n + 5] * 420, 60 + RN[n + 35] * 150, 17, 2.6, 'rgba(110,70,50,.16)', 1); box(268, 106, 64, 130, mix(tone('#4a352c', t), '#ffcf82', lit * 0.8)); if (lit) glow(300, 178, 130, 0.5 * lit * (1 - shut * 0.7)); if (shut > 0.02) { g.save(); g.beginPath(); g.rect(268, 106, 64, 130); g.clip(); plank(332 - 31 * shut, 236, 2, t, 0, shut); g.restore(); } else box(328, 106, 5, 130, tone('#8a5a34', t)); for (const x of [261, 332]) box(x, 100, 7, 136, tone('#7a5038', t)); box(257, 95, 86, 9, tone('#7a5038', t)); box(364, 118, 26, 28, mix(tone('#4a352c', t), '#ffcf82', lit), 1); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1600, 244 + RN[n + 60] * 60, 10, 2, tone('#b39a68', t)); });
  }
  const shop = ({ now, p }) => { const v = cam(p, now); shed(v, now, 'day'); lens(v, 1, () => carve(now, 'day', p.stop > 0.4 ? { still: 1, p: { nod: -0.05, lean: 0.04, h1: [26, -56], h2: [18, -50] } } : {})); };
  const dream = ({ now, p }) => {
    const v = cam(p, now), q = p.lit; shed(v, now, 'night', { lamp: 1 - q }); box(-1600, -900, 3600, 2200, `rgba(120,134,196,${0.3 * q})`);
    lens(v, 1, () => { glow(160, 130, 320, 0.8 * q, '226,234,255'); if (p.anc > 0.02) fade(p.anc, () => { for (let n = 0; n < 15; n++) { const x = -190 + n * 50; little(x, 118 - Math.abs(n - 7) * 1.5, 1.9, '#dfe4fb', { skin: '#c9d1f2', wrap: '#f1f3ff', arm: 0 }); } limb(Array.from({ length: 57 }, (_, n) => [-190 + n * 12.5, 98 - Math.abs(n / 4 - 7) * 1.5 + Math.abs(Math.sin((n / 4) * Math.PI)) * 5]), '#fff3c8', 2.4); });
      X.angel(160, 246, now, { a: q, h: 132 }); const u = p.up, bow = (1 - u) * 0.2; if (u < 0.5) person('josephn', 268, 254, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.5, -0.1, u * 2), lean: bow - 0.1, rim: 0.7 * q, rimC: '220,230,255' }); else person('josephn', 282, 250, { face: -1, sit: 1 - ramp(u, 0.5, 1), seat: 12, nod: -0.08, h1: [15, -56], h2: [10, -52], rim: 0.7 * q, rimC: '220,230,255' });
      for (let n = 0; n < 12; n++) { const m = wrapN(RN[n] + now * 0.04, 1); g.beginPath(); g.arc(80 + RN[n + 20] * 240, 246 - m * 170, 3.4, n, n + 4); g.strokeStyle = `rgba(255,240,206,${q * 0.9 * Math.sin(Math.PI * m)})`; g.lineWidth = 1.8; g.stroke(); } });
  };
  const vigil = (v, now, sl) => { shed(v, now, 'night', { lamp: 1 }); lens(v, 1, () => { bench('night', 1); box(128, 187, 30, 5, '#d8cba8'); person('josephn', 268, 254, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: lerp(0.18, -0.13, sl), nod: lerp(0.34 + 0.03 * Math.sin(now), 0.5, sl), h1: sl > 0.5 ? undefined : [16, -26], breath: Math.sin(now * (1.3 - 0.5 * sl)) * 0.9, rim: 0.3, rimC: '255,196,120' }); curls('night', 200, 14, 236, 300); }); };
  /** 屋里：左边是那扇关着的门 x = 60 */
  function home(v, now, t, lit) {
    S.wash([tone('#cfa57a', t), tone('#cfa57a', t)]); lens(v, 1, () => { box(-1600, -400, 3600, 440, tone('#7a5038', t)); for (let n = -20; n < 26; n++) oval(n * 78, 42, 9, 9, tone('#5f3d2b', t)); for (let n = 0; n < 40; n++) box(-500 + RN[n + 8] * 1400, 60 + RN[n + 48] * 130, 18, 2.6, 'rgba(110,70,50,.16)', 1); box(-1600, 206, 3600, 34, tone('#ad8059', t)); plank(60, 238, 2, t); for (const x of [21, 92]) box(x, 102, 7, 137, tone('#7a5038', t)); box(17, 98, 86, 9, tone('#7a5038', t)); flat(238, tone('#b38a60', t)); box(-1600, 238, 3600, 3, 'rgba(60,34,34,.25)'); box(318, 116, 32, 30, t === 'night' ? '#1a2350' : '#cfe0d6'); box(313, 145, 42, 6, tone('#e2c08f', t), 1); jar(352, 246, 1, tone('#c2713f', t)); jar(376, 248, 0.8, tone('#b0633a', t)); box(140, 120, 28, 5, tone('#8a5d3f', t)); oil(153, 120, 0.9, now, lit); glow(180, 160, 260, 0.35 * lit, '255,190,110'); });
  }
  const seat = (who, x, y, o = {}) => person(who, x, y, { sit: 1, seat: 12, legs: 'cross', ...o });
  return {
    shop, get shopKing() { return this.shop; },
    /** 小时候：父亲教他做木工，念祖先的名字 */
    teach({ now, p }) { const v = cam(p, now); shed(v, now, 'day', { prop: 0 }); lens(v, 1, () => { bench('day'); const u = Math.sin(now * 2.2); person('fatherj', 122, Y + 4, { lean: 0.16, nod: 0.24, h1: [34, -55], h2: [24, -54] }); person('boyj', 226, Y + 6, { k: 0.66, face: -1, nod: -0.16, h1: [30, -62 + u * 4], h2: [24, -58] }); box(176, 188, 26, 6, '#d9ab68', 1); adze(204, 206 + u * 2, -0.8); }); },
    rope({ now, p }) { const v = cam(p, now); ropeland(v, now, 'dawn'); lens(v, 1, () => row([['abraham'], ['isaac'], ['jacobold'], ['judah'], ['brother2'], ['man'], ['elder']], 40, 78, now, { tail: 0 })); },
    ropeEnd({ now, p }) { const v = cam(p, now); ropeland(v, now, 'dusk'); lens(v, 1, () => { const [x, y] = row([['man2'], ['farmer'], ['brother'], ['hired'], ['man'], ['fatherj'], ['josephn']], -120, 76, now, { end: 1 }); limb([[x, y], [x + 7, y + 18], [x + 4, y + 40]], '#e0bd7c', 3); }); },
    ropeBabe({ now, p }) { const v = cam(p, now); ropeland(v, now, 'dawn'); lens(v, 1, () => { const [x, y] = row([['abraham'], ['isaac'], ['davidking'], ['man2'], ['farmer'], ['fatherj'], ['josephn']], -130, 74, now, { end: 1 }); limb([[x, y], [x + 5, y + 16]], '#e0bd7c', 3); X.babe(x + 2, y - 7, now, { k: 0.95 }); }); },
    /** 路得在田里拾穗 */
    ruth({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [310, 20, 16], hills: HILLS.day }); lens(v, 0.7, () => { flat(206, '#d2ab58'); S.wheat(-400, 800, 216, 34, now); }); lens(v, 1, () => { flat(230, '#cfa75c'); S.wheat(262, 900, 244, 62, now); S.wheat(-400, 90, 244, 14, now); person('hired2', 330, 240, { k: 0.92, lean: 0.4, nod: 0.2, h1: [30, -44] }); S.wheat(300, 900, 258, 58, now); const u = Math.sin(now * 1.6); person('ruth', 178, 250, { lean: 0.72, nod: 0.2, h1: [38, -20 + u * 7], h2: [8, -40] }); for (let n = 0; n < 6; n++) limb([[176 + n * 2, 213], [164 + n * 5, 184 + (n % 2) * 5]], '#e6bd58', 2.4); for (let n = 0; n < 14; n++) limb([[70 + n * 15, 254 + (n % 3) * 5], [80 + n * 15, 251 + (n % 3) * 5]], '#e6bd58', 2.2); }); },
    /** 左边放羊的少年，右边同一个人坐在王宫里 */
    david({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [30, 22, 16], hills: HILLS.day }); lens(v, 1, () => { flat(228, '#b3b068'); for (const [x, y, f] of [[-20, 244, 1], [22, 252, -1], [116, 250, 1], [150, 242, 1]]) sheep(x, y, 1, now, '#f2ead9', f, 1); person('davidboy', 74, 248, { k: 0.84, nod: -0.04, h1: [20, -60] }); S.staff(92, 250, 88, 1); bush(196, 236, 1); box(262, -400, 1700, 640, '#cdb189'); box(262, -400, 12, 640, '#a98a62'); poly([[300, 40], [500, 40], [476, 200], [324, 200]], '#7a2f4a'); limb([[300, 40], [500, 40]], '#f0b451', 5); box(262, 236, 1700, 900, '#b7946a'); for (const x of [292, 508]) pillar(x, 240, 240, 26, '#e4d3b0'); box(340, 222, 130, 18, '#d8c39a', 2); box(372, 122, 62, 102, '#a8742f', 4); box(378, 128, 50, 60, '#8f2f3f', 3); person('davidking', 402, 224, { sit: 1, seat: 34, h1: [26, -56] }); limb([[428, 224], [428, 130]], '#f0c05c', 3); oval(428, 128, 5, 5, '#f0c05c'); }); },
    /** 被押往巴比伦的长队 */
    exile({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [20, 140, 20], hills: HILLS.dusk }); lens(v, 0.6, () => { flat(200, '#8f6a5c'); box(330, 146, 250, 56, '#6b4a50'); for (let n = 0; n < 6; n++) if (n % 3) box(330 + n * 42, 134, 26, 14, '#6b4a50'); poly([[420, 146], [440, 176], [470, 146]], '#c97a5a'); for (const x of [380, 470, 540]) for (let n = 0; n < 5; n++) { const u = wrapN(now * 0.08 + n / 5, 1); oval(x + u * 34, 146 - u * 100, 8 + u * 16, 6 + u * 10, `rgba(60,40,56,${0.4 * (1 - u)})`); } }); lens(v, 0.8, () => { flat(216, '#9c7560'); const o = wrapN(now * 5, 26); for (let n = 0; n < 24; n++) little(-160 + n * 26 - o, 226 + (n % 3) * 3, 1.05, ['#8a7a68', '#7a6a78', '#a08a6a', '#6f7a78'][n % 4], { face: -1, wrap: n % 2 ? '#c9b49a' : null }); }); lens(v, 1, () => { flat(236, '#a97f62'); const st = now * 4; person('elder', 84, 252, { face: -1, step: st, lean: 0.24, nod: 0.3, h1: [22, -48] }); limb([[62, 204], [60, 254]], '#8a5a34', 3); person('woman2', 160, 254, { face: -1, step: st + 1, lean: 0.14, nod: 0.3 }); person('child', 194, 256, { k: 0.6, face: -1, step: st + 2, nod: 0.2 }); person('man', 248, 252, { face: -1, step: st + 3, lean: 0.24, nod: 0.24, h1: [10, -72], h2: [6, -70] }); oval(254, 178, 16, 13, '#7a5a3a'); person('soldier', 336, 254, { face: -1, step: st, h1: [20, -58] }); limb([[316, 252], [316, 120]], '#8a5a34', 3); poly([[311, 122], [316, 106], [321, 122]], '#c9d0d0'); dust(262, now, 0.2); }); },
    /** 后来写书的人（字只画成笔划过的痕） */
    book({ now, p }) { const v = cam(p, now); S.wash(['#4a3440', '#7a5548', '#a97a55']); lens(v, 1, () => { box(-1600, -400, 3600, 640, '#8f684e'); box(306, 70, 44, 50, '#24305e'); box(300, 119, 56, 6, '#c79a6c'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 900, 40 + RN[n + 30] * 150, 18, 2.6, 'rgba(60,34,30,.2)'); flat(236, '#7a5540'); const hx = lerp(212, 196, p.k) - (p.k < 0.98 ? Math.sin(now * 5) * 1.6 : 0), hy = 207 - p.lift * 20; box(166, 212, 160, 8, '#9a6d47', 2); for (const u of [176, 310]) box(u, 220, 7, 40, '#6b4a32'); poly([[176, 212], [184, 199], [306, 199], [316, 212]], '#f0e2bd'); for (const u of [174, 310]) box(u, 195, 9, 18, '#dcc694', 3); for (let n = 0; n < 4; n++) limb([[300 + n, 202 + n * 2.6], [n < 3 ? 192 - n : hx + 4, 202 + n * 2.6]], 'rgba(90,60,44,.6)', 1); limb([[hx - 2, hy + 3], [hx + 9, hy - 20]], '#4a3428', 2.4); person('writer', 152, 262, { sit: 1, seat: 30, lean: 0.26, nod: 0.3, h1: [hx - 152, hy - 262], h2: [26, -52] }); oil(328, 212, 1, now); glow(300, 190, 200, 0.4, '255,190,110'); }); },
    /** 约瑟去看未婚妻；off 1 他转过身去 */
    meet({ now, p }) { const v = cam(p, now); yard(v, now, 'day'); lens(v, 1, () => { person('mary', 272, 246, { face: -1, nod: p.off > 0.5 ? 0.3 : 0.12, h1: [9, -45], h2: [5, -52], breath: Math.sin(now) * 0.8 }); const o = p.off > 0.5; person('josephn', 118, 248, { face: o ? -1 : 1, nod: o ? 0.42 : 0.02, lean: o ? 0.08 : 0, h1: o ? undefined : [20, -56] }); if (!o) { oval(140, 190, 7, 6, '#c98a4a'); oval(133, 188, 6, 5, '#a8543a'); } }); },
    maryNight({ now, p }) { const v = cam(p, now); yard(v, now, 'night', 1); lens(v, 1, () => { box(214, 224, 40, 8, '#54466a', 2); for (const u of [218, 244]) box(u, 231, 5, 14, '#40345a'); person('mary', 238, 246, { face: -1, sit: 1, seat: 24, nod: 0.12 - 0.3 * ramp(Math.sin(now * 0.5), 0, 1), h1: [12, -36], h2: [8, -33], rim: 0.4, rimC: '255,206,130' }); oil(276, 240, 0.9, now); }); },
    /** 他想得见的那个场面：所有的手都指着她 */
    square({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: HILLS.dusk }); lens(v, 0.7, () => { flat(206, '#8a6a62'); for (let n = -7; n < 11; n++) house(n * 62 + 10, 214, 0.9 + RN[n + 20] * 0.3, 0, n % 2 ? '#a8868a' : '#98787e', '#7f6470'); }); lens(v, 1, () => { flat(226, '#9a7a6c'); crowd(-150, 110, 232, 16, now, { k: 1.5, time: 'dusk', seed: 3, face: 1, arms: 1 }); crowd(290, 560, 232, 16, now, { k: 1.5, time: 'dusk', seed: 9, face: -1, arms: 1 }); const pt = (n) => Math.sin(now * 2 + n) * 3; [['scribe', 84, 1], ['woman2', 122, 1], ['elder', 292, -1], ['man', 330, -1]].forEach(([w, x, f], n) => person(w, x, 254, { face: f, lean: 0.12, h1: [38, -74 + pt(n)] })); person('mary', 206, 252, { nod: 0.46, h1: [8, -46], h2: [4, -52] }); }); },
    /** 一张休书 */
    write({ now, p }) { const v = cam(p, now); shed(v, now, 'night', { lamp: 1 }); lens(v, 1, () => { bench('night', 0); poly([[150, 201], [156, 194], [206, 194], [208, 201]], '#efe2bf'); for (let n = 0; n < 2; n++) limb([[160, 196 + n * 2.6], [lerp(160, 198, cl(p.k * 2 - n)), 196 + n * 2.6]], 'rgba(70,46,40,.7)', 1); const hx = 48 + p.k * 16 + Math.sin(now * 5) * (p.k < 0.97 ? 1.5 : 0); person('josephn', 116, 254, { sit: 0.35, lean: 0.42, nod: 0.3, h1: [hx, -58], h2: [34, -56], rim: 0.3, rimC: '255,196,120' }); limb([[116 + hx - 2, 198], [116 + hx + 8, 178]], '#4a3428', 2.4); }); },
    halt({ now, p }) { const v = cam(p, now); shed(v, now, 'dusk'); lens(v, 1, () => { bench('dusk'); person('josephn', 232, Y + 6, { nod: 0.4, h1: [10, -42], h2: [-4, -40] }); const q = ramp(p.drop, 0, 0.5); put(262, lerp(206, 252, q), 1, () => { limb([[0, 0], [28, -2]], tone('#7a4f30', 'dusk'), 4); box(24, -9, 12, 17, tone('#94643a', 'dusk'), 2); }, lerp(-0.8, 0.06, q)); for (const n of [0, 1]) box(322 + n * 4, 248 + n * 9, 60, 7, tone('#8a5a34', 'dusk'), 1); }); },
    vigil({ now, p }) { vigil(cam(p, now), now, p.sleep); },
    dream, get dreamName() { return this.dream; }, get after() { return this.dream; },
    prophet({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [300, 130, 20], hills: HILLS.dawn }); lens(v, 0.6, () => { flat(200, '#b08a74'); box(20, 158, 190, 46, '#c49a7c'); for (let n = 0; n < 5; n++) box(20 + n * 42, 148, 24, 12, '#c49a7c'); for (let n = 0; n < 5; n++) house(40 + n * 38, 162, 0.5, 0, '#d8b08c', '#b08a70'); }); lens(v, 1, () => { flat(234, '#b89468'); poly([[186, 240], [204, 206], [280, 200], [306, 240]], '#9a7a66'); poly([[250, 202], [280, 200], [306, 240], [262, 240]], '#836455'); const u = Math.sin(now * 1.1); person('isaiah', 240, 206, { face: -1, nod: -0.12, h1: [28, -86 + u * 3], h2: [16, -60] }); [['man', 60], ['woman', 104], ['child', 142]].forEach(([w, x], n) => seat(w, x, 254 + n * 2, { k: w === 'child' ? 0.68 : 0.94, nod: -0.18 })); }); },
    /** 夜里的小城：每间屋子都睡了，光落在其中一间 */
    town({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [330, 20, 11], hills: HILLS.night }); lens(v, 0.6, () => ridge(206, 40, '#2c2f5c', 0.012, 2)); lens(v, 1, () => { flat(222, '#33345c'); for (const [x, y, k] of [[-120, 222, 0.9], [-50, 214, 0.8], [30, 222, 0.95], [100, 212, 0.8], [292, 214, 0.85], [360, 224, 0.95], [440, 214, 0.8]]) house(x, y, k, 0, '#5f587c', '#4c466a'); S.above(200, 216, 0.75 * p.on, now); house(200, 238, 1.25, p.on, '#7a6a80', '#5f5272'); for (const [x, y, k] of [[80, 262, 1.1], [330, 264, 1.1]]) house(x, y, k, 0, '#4f4a70', '#403c60'); glow(200, 216, 130, 0.5 * p.on); }); },
    dawn({ now, p }) { const v = cam(p, now); shed(v, now, 'dawn', { bars: p.bars }); lens(v, 1, () => { bench('dawn', 0); const u = ramp(p.up, 0.05, 0.4), hit = p.up > 0.4 && p.up < 0.99 ? Math.max(0, Math.sin(now * 7)) : 0; if (u < 0.02) { seat('josephn', 268, 254, { face: -1, nod: 0.36, lean: 0.06, h1: [22, -30], h2: [16, -14] }); for (let n = 0; n < 8; n++) { g.beginPath(); g.arc(246 - (n % 4) * 3.6 + 5, 222 - Math.floor(n / 4) * 4, 3.2, n, n + 4.2); g.strokeStyle = n % 2 ? '#ecc98c' : '#d9ab68'; g.lineWidth = 1.8; g.stroke(); } } else { person('josephn', 246, 250, { sit: 1 - u, seat: 12, lean: 0.1, h1: [30 + hit * 7, -72 - hit * 4], h2: [32, p.bars > 1 ? -36 : -66] }); if (u > 0.9) put(278 + hit * 7, 178 - hit * 4, 1, () => { limb([[-6, 6], [6, -14]], '#7a4f30', 4); box(0, -24, 18, 11, '#94643a', 2); }); } if (p.bars < 1.05) box(322, 257, 60, 7, tone('#8a5a34', 'dawn'), 1); if (p.bars < 0.05) box(318, 248, 60, 7, tone('#8a5a34', 'dawn'), 1); }); },
    fetch({ now, p }) { const v = cam(p, now); yard(v, now, 'day'); lens(v, 1, () => { person('mary', 276, 246, { face: -1, nod: 0.1 - 0.12 * p.come, h1: p.come > 0.85 ? [22, -54] : [9, -45], h2: [5, -52] }); X.go('josephn', 40, 224, p.come, 248, now, p.come > 0.85 ? { h1: [24, -54] } : {}); }); },
    street({ now, p }) { const v = cam(p, now); front(v, now, 'day', { shut: p.shut, lit: 0.2 }); lens(v, 1, () => { const w = ramp(p.shut, 0, 0.1); if (p.go < 0.99) { [['woman2', -26, 1], ['jbrother', 8, -1]].forEach(([q, x, f]) => person(q, x, 236, { k: 0.88, face: f, lean: 0.12, h1: f > 0 ? [18, -76] : undefined })); person('elder', 366, 240, { k: 0.92, face: -1, nod: 0.06 }); const x = lerp(-60, 300, p.go); X.go('mary', -84, 280, p.go, 252, now, { nod: 0.24, h1: [9, -45], h2: [5, -52] }); X.go('josephn', -44, 322, p.go, 254, now, { h2: [-16, -48] }); void x; } else if (w < 1) glow(300, 180, 40, 0.2); }); },
    get streetIn() { return this.street; },
    moons({ now, p }) { const v = cam(p, now); front(v, now, 'night', { shut: 1, lit: 1, sun: [90, 24, 13] }); lens(v, 1, () => { box(140, 226, 74, 7, tone('#9a6d47', 'night'), 2); for (const u of [148, 200]) box(u, 232, 6, 16, tone('#6b4a32', 'night')); person('josephn', 176, 250, { sit: 1, seat: 26, nod: -0.16, breath: Math.sin(now) * 0.7, rim: 0.3, rimC: '255,206,130' }); }); },
    birth({ now, p }) { const v = cam(p, now); home(v, now, 'night', 1); lens(v, 1, () => { poly([[96, 262], [110, 246], [316, 246], [322, 262]], '#7a5a6a'); seat('mary', 168, 254, { nod: 0.24, lean: 0.08, h1: [lerp(24, 34, p.give), -34], h2: [18, -32], rim: 0.5, rimC: '255,214,130' }); person('josephn', 266, 256, { face: -1, sit: 1, seat: 18, legs: 'cross', lean: 0.24 - 0.12 * p.give, nod: 0.3, h1: [26, -40], h2: [18, -36], rim: 0.6, rimC: '255,214,130' }); X.babe(lerp(194, 244, ramp(p.give, 0.2, 0.9)), lerp(216, 214, p.give), now, { k: 0.95 }); }); },
    porch({ now, p }) { const v = cam(p, now); front(v, now, 'night', { shut: 0, lit: 1 }); lens(v, 1, () => { plank(350, 238, 2, 'night', 0, 0.55); person('josephn', 262, 250, { face: -1, nod: 0.2, h1: [20, -60], h2: [15, -56], breath: Math.sin(now) * 0.8, rim: 0.5, rimC: '255,214,130' }); X.babe(241, 185, now, { k: 0.95 }); }); },
    /** 东方：屋顶上看星的人 */
    east({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: HILLS.night, y: 214 }); lens(v, 0.2, () => { for (let n = 0; n < 60; n++) oval(-160 + RN[n + 200] * 720, -80 + RN[n + 300] * 230, 0.8 + RN[n + 400] * 0.8, 0.8 + RN[n + 400] * 0.8, 'rgba(255,244,214,.7)'); const q = 1 + 0.12 * Math.sin(now * 2); glow(300, 56, 90, 0.8, '226,240,255'); glow(300, 56, 24, 1, '255,255,255'); for (const [a, b] of [[0, 22], [Math.PI / 2, 30]]) limb([[300 - Math.cos(a) * b * q, 56 - Math.sin(a) * b * q], [300 + Math.cos(a) * b * q, 56 + Math.sin(a) * b * q]], 'rgba(255,255,255,.85)', 1.6); oval(300, 56, 4, 4, '#fff'); }); lens(v, 0.7, () => { flat(222, '#24274e'); for (let n = -8; n < 12; n++) house(n * 60, 226, 0.7 + RN[n + 20] * 0.4, n % 3 ? 0 : 0.6, '#4a4870', '#3c3a60'); }); lens(v, 1, () => { box(20, 226, 340, 500, '#5c4f6c'); box(8, 218, 364, 11, '#75658a'); for (let n = 0; n < 9; n++) box(8 + n * 42, 208, 24, 12, '#75658a'); person('magus1', 110, 220, { nod: -0.24, h1: [18, -58] }); S.staff(128, 220, 76); person('magus2', 178, 220, { nod: -0.3, h1: [32, -88] }); person('magus3', 248, 220, { nod: -0.32, h1: [12, -66] }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
