// 《创世记》第 41 章，「讲成故事」的写法：被忘在牢里两年的约瑟，一天之内站到法老面前，说「这不在我」，又戴着法老的戒指走出来。
// 梦里的牛和后来真的荒年用同一种画法：绿的金的从左往右，被干裂的地一段一段吞掉。镜头：p 里的 cx、cy、z。大殿、牢房、粮仓在 egypt-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const E0 = EGYPT_FOLK.scribe;
const MORE = {
  ...EGYPT_FOLK, ...BROTHERS,
  joejail: { ...FOLK.joseph, top: '#8b7c6c', cloth: '#8b7c6c', shade: '#6c6054', sash: '#5a4a40', beard: '#241a1a', edge: '#8b7c6c' },
  mage: { ...E0, hair: '#17131a', top: '#e8b25a', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#7a4a86' }, mage2: { ...E0, hair: '#e6dfd2', skin: '#a56b45', top: '#c9d6d2', cloth: '#c9d6d2', shade: '#a3b4b0', sash: '#b8433a', beard: '#e6dfd2' },
  asenath: { ...FOLK.egyptwoman, sash: '#e0805a', top: '#fbf3df', cloth: '#fbf3df', shade: '#dccfae' },
};

const START = {
  nile: { cx: 160, cy: 140, z: 0.75, fat: 0, thin: 0, eat: 0 },
  bed: { cx: 190, cy: 150, z: 1.1, up: 0, dawn: 0 },
  grain: { cx: 200, cy: 130, z: 0.9, fat: 0, thin: 0, eat: 0 },
  court: { cx: 150, cy: 140, z: 0.75, mx: 0, shake: 0, cup: 0, cf: 0, jx: -330, lord: 0, jt: 0, jb: 0, js: 0, pl: 0, pt: 0, pf: -1, ps: 0, up: 0, dress: 0, down: 0 },
  cell: { cx: 180, cy: 150, z: 1.2, then: 0, door: 0, men: 0, up: 0, head: 0, out: 0 },
  yard: { cx: 170, cy: 170, z: 1.5, shave: 1, x: 170, shade: 0 },
  land: { cx: 200, cy: 150, z: 0.8, dry: 0, cows: 0, reap: 0 },
  five: { cx: 180, cy: 180, z: 1.2, take: 0 },
  ring: { on: 0, cx: 200, cy: 138, z: 1 },
  robe: { cx: 200, cy: 150, z: 1.1 },
  street: { cx: 170, cy: 150, z: 0.9 },
  house: { cx: 200, cy: 150, z: 1.1, kids: 0, hold: 0, nod: 0 },
  silos: { cx: 200, cy: 140, z: 0.8, jx: 60, heap: 0, open: 0, dry: 0 },
  road: { cx: 300, cy: 150, z: 0.8 },
  gate: { cx: 200, cy: 140, z: 0.8 },
  market: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['两年过去了', 'cell', 6, { cx: 226, cy: 134, z: 0.86 }],
  ['酒政还是天天给法老斟酒', 'court', 8, { cx: 330, cy: 158, z: 1.6, mx: -520, cup: 1 }],
  ['约瑟还在牢里', 'cell', 5, { cx: 134, cy: 184, z: 2 }],
  ['他站在尼罗河边，水面动了', 'nile', 6, { cx: 30, cy: 150, z: 1.05 }],
  ['七头母牛一头接一头走上来', 'nile', 7, { cx: 150, cy: 160, z: 0.95, fat: 1 }],
  ['又上来七头', 'nile', 7, { cx: 330, cy: 164, z: 0.95, thin: 1 }],
  ['把肥牛一头一头吃掉了', 'nile', 7, { cx: 210, cy: 170, z: 0.88, eat: 1 }],
  ['法老一下子醒了', 'bed', 5, { cx: 186, cy: 160, z: 1.5, up: 1 }],
  ['这回是麦子', 'grain', 7, { fat: 1, cx: 150, cy: 120, z: 1.05 }],
  ['细穗子把饱满的穗子吞了下去', 'grain', 8, { thin: 1, eat: 1, cx: 215, cy: 128, z: 0.92 }],
  ['他又醒了', 'bed', 5, { cx: 200, cy: 142, z: 2, up: 1, dawn: 1 }],
  ['天亮了，他还是放不下', 'court', 7, { cx: 190, cy: 126, z: 0.72, pt: 1 }],
  ['一个接一个摇头', 'court', 6, { cx: 40, cy: 158, z: 1.4, shake: 1, pt: 0 }],
  ['他的手停住了', 'court', 5, { cx: 410, cy: 172, z: 2.7, shake: 0, cup: 0.4 }],
  ['梦。牢房。一个年轻人', 'cell', 6, { then: 1, cx: 216, cy: 178, z: 1.8 }],
  ['我今天要提起我的过错', 'court', 6, { cx: 290, cy: 160, z: 1.6, cup: 0, cf: 1, mx: -120 }],
  ['从前他和膳长一起关在牢里', 'cell', 7, { then: 1, cx: 156, cy: 156, z: 1.25 }],
  ['这句话，约瑟等了两年', 'cell', 6, { then: 0, cx: 150, cy: 176, z: 2.3, head: 0.4 }],
  ['牢门响了', 'cell', 5, { door: 1, cx: 306, cy: 144, z: 0.98, head: -0.35 }],
  ['拉起他就往外走', 'cell', 7, { door: 1, men: 1, up: 1, cx: 306, cy: 160, z: 1.4, head: 0 }],
  ['他剃了须发', 'yard', 6, { cx: 162, cy: 186, z: 2 }],
  ['外面的太阳很亮', 'yard', 7, { shave: 0, x: 330, shade: 1, cx: 330, cy: 146, z: 1.15 }],
  ['大殿的尽头坐着法老', 'court', 7, { walk: 1, jx: 130, cx: 170, cy: 134, z: 0.85, mx: -70, cf: 0 }],
  ['他只要说一声是', 'court', 5, { jx: 150, cx: 142, cy: 158, z: 2.1, mx: -70 }],
  ['这不在我', 'court', 7, { cx: 168, cy: 136, z: 1.5, jt: 1, up: 0.5 }],
  ['法老往前倾了倾身子', 'court', 6, { cx: 318, cy: 154, z: 1.9, jt: 0, up: 0, pl: 1, pt: 1 }],
  ['却看不出它们吃进了肚子', 'nile', 7, { fat: 1, thin: 1, eat: 1, cx: 330, cy: 170, z: 1.2 }],
  ['他讲完了，等约瑟', 'court', 6, { jx: 150, mx: -70, cx: 240, cy: 150, z: 1.25, pl: 1, down: 0, shake: 0 }],
  ['法老的梦是同一个梦', 'court', 5, { cx: 160, cy: 148, z: 2, jt: 1 }],
  ['田里金黄一片', 'land', 8, { cows: 1, cx: 180, cy: 150, z: 0.85 }],
  ['后面跟上来的瘦牛和空穗子', 'land', 8, { dry: 0.62, cx: 300, cy: 154, z: 0.85 }],
  ['像瘦牛吞下肥牛', 'land', 8, { dry: 1, cx: 190, cy: 190, z: 1.35 }],
  ['为什么同一夜做了两回', 'court', 7, { jx: 150, mx: -70, cx: 220, cy: 112, z: 1.1, jt: 1, up: 1, pl: 0.5 }],
  ['梦解完了', 'court', 6, { cx: 120, cy: 128, z: 0.72, up: 0, jt: 0, pl: 0 }],
  ['物色一个又精明又有智慧的人', 'court', 6, { cx: 176, cy: 156, z: 2.1, jt: 1 }],
  ['每收五袋粮食', 'five', 8, { take: 1, cx: 200, cy: 170, z: 1.05 }],
  ['他没有提自己', 'court', 6, { jx: 150, mx: -70, cx: 156, cy: 160, z: 2.4, jt: 0, jb: 1 }],
  ['像这样的人', 'court', 6, { cx: 350, cy: 154, z: 1.8, pt: 1, pf: 1 }],
  ['你来掌管我的家', 'court', 7, { cx: 214, cy: 152, z: 1.6, ps: 1, pf: -1, jx: 178, jb: 0, pt: 1 }],
  ['法老摘下手上的印戒', 'ring', 7, { on: 1, cx: 190, cy: 142, z: 1.1 }],
  ['有人给他穿上细麻布衣服', 'court', 7, { jx: 178, mx: -70, ps: 1, lord: 1, dress: 1, cx: 190, cy: 154, z: 1.9 }],
  ['约瑟摸了摸袖口', 'robe', 7, { cx: 158, cy: 160, z: 1.35 }],
  ['坐自己的第二辆车', 'street', 7, { cx: 190, cy: 156, z: 1 }],
  ['街两边的人一排一排跪下去', 'street', 6, { cx: 92, cy: 146, z: 1.9 }],
  ['法老给他起了一个埃及名字', 'house', 7, { cx: 190, cy: 154, z: 1.5 }],
  ['丰年真的来了', 'land', 7, { cows: 0, reap: 1, cx: 200, cy: 160, z: 1.05 }],
  ['约瑟一座城一座城地走', 'silos', 7, { jx: 210, cx: 200, cy: 132, z: 0.85, heap: 0.3 }],
  ['起先有人在旁边记数', 'silos', 7, { jx: 300, cx: 384, cy: 170, z: 1.5, heap: 1 }],
  ['老大叫玛拿西', 'house', 7, { kids: 1, hold: 1, cx: 168, cy: 150, z: 1.9 }],
  ['他抱着孩子', 'house', 6, { cx: 156, cy: 140, z: 2.8, nod: 0.35 }],
  ['老二叫以法莲', 'house', 7, { kids: 2, hold: 1, nod: 0.1, cx: 206, cy: 146, z: 1.05 }],
  ['第八年，地裂开了', 'land', 6, { cows: 0, dry: 1, cx: 150, cy: 206, z: 2 }],
  ['各地都有饥荒，埃及全地却有粮食', 'road', 7, { cx: 430, cy: 146, z: 0.9 }],
  ['到法老门前喊着要粮食', 'gate', 8, { cx: 200, cy: 148, z: 1.05 }],
  ['约瑟叫人打开仓门', 'silos', 7, { jx: 190, heap: 0, dry: 1, open: 1, cx: 262, cy: 176, z: 1.55 }],
  ['来的人一天比一天多', 'market', 8, { cx: 60, cy: 154, z: 1.05 }],
  ['看着一张张脸从面前走过去', 'market', 6, { cx: 312, cy: 162, z: 1.75 }],
  ['买粮的路很长', 'road', 8, { cx: -400, cy: 150, z: 1.2 }],
]);

/** 换了布景再回来时，这几样直接摆成这一刻的样子，不从头走一遍（镜头照样推）；walk 1 是真的要走进来；梦第一次出现（前 12 刻）要看着它长出来 */
const SNAP = { court: ['jx', 'mx', 'lord', 'ps', 'cf', 'dress'], land: ['cows', 'reap'], nile: ['fat', 'thin'], grain: ['fat', 'thin'], house: ['kids', 'hold'], silos: ['dry', 'heap'], bed: ['dawn'], cell: ['then'] };
const settle = (p, B) => { const n = BEATS.indexOf(B); if (B.p.walk || BEATS[n - 1]?.set === B.set || ((B.set === 'nile' || B.set === 'grain') && n < 12)) return p; const q = { ...p }; for (const k of SNAP[B.set] ?? []) q[k] = B.p[k]; return q; };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = egyptStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, cam, stars, flat, sky, above, tent, palm, bush, wheat, donkey, camel, dust, ridge } = S;
  const m1 = (x) => ((x % 1) + 1) % 1;
  /** 牛，头朝右。fat 1 肥 0 瘦；graze 1 低头吃草 */
  const cow = (x, y, k, now, { fat = 1, face = 1, graze = 0, go = 0 } = {}) => put(x, y, k, () => {
    const c = fat > 0.5 ? '#b0613a' : '#8f8379', d = fat > 0.5 ? '#8a4628' : '#6c625c', w = lerp(4, 8, fat), h = lerp(9.5, 19, fat), q = (i) => (go ? Math.sin(now * 5 + i * 1.7) * 6 : 0);
    limb([[-22, -34], [-24 + q(0) / 2, -16], [-23 + q(0), 0]], d, w); limb([[20, -34], [21 + q(1) / 2, -16], [20 + q(1), 0]], d, w);
    limb([[-34, -46], [-41, -32], [-39 + Math.sin(now * 1.6 + x) * 3, -14]], d, 2.6);
    oval(0, -40, 35, h, c); if (fat < 0.5) { poly([[-34, -44], [-26, -57], [-14, -47], [12, -47], [22, -56], [34, -44], [26, -34], [-28, -34]], c); for (let n = 0; n < 5; n++) limb([[-10 + n * 6, -47], [-12 + n * 6, -33]], d, 1.8); oval(-26, -50, 4, 4, '#a3978c'); } else { oval(-10, -44, 11, 9, '#f0e0c4'); oval(14, -36, 7, 6, '#f0e0c4'); oval(-12, -21, 8, 5, '#e0a090'); }
    limb([[-16, -34], [-15 + q(2) / 2, -16], [-16 + q(2), 0]], c, w); limb([[26, -34], [27 + q(3) / 2, -16], [27 + q(3), 0]], c, w);
    const hx = lerp(50, 53, graze), hy = lerp(-58, -12, graze) + Math.sin(now * 1.4 + x) * 1.2; limb([[27, -44], [hx - 4, hy]], c, lerp(8, 14, fat)); put(hx, hy, 1, () => { oval(4, 1, 11, 6.6, c, 0.35); oval(11, 4, 5, 4.2, fat > 0.5 ? '#f0cdb0' : '#a3978c'); limb([[-4, -5], [-9, -8]], d, 4); g.beginPath(); g.moveTo(-1, -6); g.quadraticCurveTo(-8, -16, 1, -23); g.strokeStyle = '#efe4cb'; g.lineWidth = 2.8; g.stroke(); g.beginPath(); g.moveTo(3, -6); g.quadraticCurveTo(12, -14, 6, -23); g.stroke(); oval(3, -1, 1.3, 1.3, '#2a1c1a'); }, graze * 0.7);
  }, 0, face);
  /** 梦的天：紫的，一轮很大的月亮 */
  const dream = (v, now) => { wash(['#1b1446', '#4a2f74', '#8a5a94', '#c98a9a'], -140, 220); lens(v, 0.12, () => stars(0.9, now)); lens(v, 0.16, () => { glow(300, 44, 170, 0.5, '240,220,255'); oval(300, 44, 30, 30, '#f6ead8'); oval(291, 38, 6, 6, 'rgba(200,170,190,.4)'); oval(310, 54, 4, 4, 'rgba(200,170,190,.4)'); }); };
  const reeds = (x, y, k, now, n = 6, c = '#3f7a5e') => { for (let i = 0; i < n; i++) { const w = Math.sin(now * 1.1 + x + i) * 2.4, u = (i - n / 2) * 5 * k, h = (38 + RN[i + Math.abs(Math.round(x)) % 200] * 24) * k; limb([[x + u, y], [x + u + w * 0.4, y - h * 0.6], [x + u * 1.5 + w, y - h]], c, 2.4 * k); if (i % 2) oval(x + u * 1.5 + w, y - h - 3 * k, 2.6 * k, 7 * k, '#7a4f36', 0.1); } };
  /** 一个麦穗：从 (x, y) 朝 rot 的方向；fat 1 饱满 0 枯瘦；k 大小 */
  const ear = (x, y, k, rot, fat) => { if (k < 0.03) return; put(x, y, k, () => { const c = fat > 0.5 ? '#f0c250' : '#9a8468', d = fat > 0.5 ? '#d19a30' : '#75624e', w = fat > 0.5 ? 1 : 0.42; for (let n = 0; n < 6; n++) for (const s of [-1, 1]) oval(s * 7 * w, -8 - n * 9, 7 * w + 1, 7.4, n % 2 ? c : d, s * 0.5); oval(0, -62, 5.4 * w + 0.6, 9, c); for (const s of [-1, 0, 1]) limb([[s * 4 * w, -60], [s * 10 * w, -84]], c, 1.3); }, rot); };
  const step = (a, b, now, f = 7) => (Math.abs(a - b) > 2.5 ? now * f : null);
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  return {
    nile({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now); dream(v, now); lens(v, 0.4, () => { ridge(196, 12, '#3b2a62', 0.012, 2); for (let n = -6; n < 9; n++) palm(n * 120 + 50, 204, 0.55, now); });
      lens(v, 1, () => {
        box(-1600, 192, 3600, 300, '#4b4f9a'); for (let n = 0; n < 44; n++) { const x = -620 + n * 41 + Math.sin(now * 0.7 + n) * 9, y = 196 + ((n * 7) % 5) * 5; limb([[x, y], [x + 24, y]], `rgba(214,200,250,${0.2 + 0.18 * Math.sin(now * 1.3 + n)})`, 1.6); } for (let n = 0; n < 9; n++) limb([[262 - n * 3 + Math.sin(now + n) * 6, 195 + n * 3], [330 + n * 3 + Math.sin(now + n) * 6, 195 + n * 3]], 'rgba(250,236,220,.45)', 1.6);
        for (let n = -5; n < 14; n++) reeds(n * 84 + 20, 222, 0.8, now, 5, '#35506e');
        const bank = [[-1600, 900]]; for (let x = -1600; x <= 2000; x += 40) bank.push([x, 219 + Math.sin(x * 0.02) * 4]); bank.push([2000, 900]);
        const herd = []; for (let i = 0; i < 7; i++) {
          const uf = cl(p.fat * 2.1 - i * 0.16), ut = cl(p.thin * 2.1 - i * 0.16), e = cl(p.eat * 2.2 - i * 0.17), back = i % 2, y1 = back ? 238 : 264;
          if (uf > 0.01 && e < 0.98) herd.push([y1, uf, 50 + i * 37, 1, i, e]); if (ut > 0.01) herd.push([y1 + 4, ut, 300 + i * 37 - e * 118, 0, i, e]);
        }
        // 从水里上来：先只露出半截，再走上岸
        const inWater = herd.filter((h) => h[1] < 0.5), out = herd.filter((h) => h[1] >= 0.5).sort((a, b) => a[0] - b[0]);
        g.save(); g.beginPath(); g.rect(-1600, -900, 3600, 900 + 214); g.clip(); for (const [, u, x, f, i] of inWater) { cow(x + (f ? -14 : 14), 266 - u * 2 * 52, 0.72, now, { fat: f, face: f ? 1 : -1 }); } g.restore(); for (const [, u, x, f] of inWater) limb([[x - 44, 214], [x + 44, 214]], 'rgba(230,220,255,.6)', 2.4);
        poly(bank, '#4a3a58'); poly(bank.map(([x, y]) => [x, y + (y < 800 ? 7 : 0)]), '#5d4a5e');
        for (const [y1, u, x, f, i, e] of out) { const w = (u - 0.5) * 2, k = lerp(0.72, back2(y1), w); if (f) fade(1 - e * 0.2, () => cow(x + e * 60, lerp(214, y1, w), k * (1 - e), now, { fat: 1, graze: w > 0.95 && e < 0.1 ? 0.5 + 0.5 * Math.sin(now * 0.6 + i * 2) : 0, go: w < 0.97 })); else cow(x, lerp(214, y1, w), k, now, { fat: 0, face: -1, graze: e > 0.02 && e < 0.98 ? 0.4 : 0, go: w < 0.97 }); }
        person('pharaoh', -34, 250, { face: 1, breath: br(now), nod: 0.05, h1: [10, -46] });
        for (let n = -4; n < 12; n++) reeds(n * 110 - 70, 292, 1.1, now, 6, '#2f3f5c');
      });
      function back2(y) { return y < 245 ? 0.78 : 0.95; }
    },
    bed({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), d = p.dawn; wash(d > 0.5 ? ['#3a3f70', '#6a5a86', '#a8788a'] : ['#12143a', '#1f2454', '#2c2f62']);
      lens(v, 0.62, () => { E.frieze(-1500, 1900, 40, 1); for (let n = -6; n < 11; n++) E.column(n * 170 + 20, 236, 300, 28, d > 0.5 ? '#b58c74' : '#5d567e', d > 0.5 ? '#946f62' : '#48426a'); });
      lens(v, 1, () => {
        box(-1600, 228, 3600, 900, d > 0.5 ? '#8a6a66' : '#3a3560'); box(330, 60, 62, 96, d > 0.5 ? '#f6b98a' : '#232a62', 2); if (d < 0.5) for (let n = 0; n < 7; n++) oval(338 + RN[n] * 46, 68 + RN[n + 9] * 74, 1.2, 1.2, '#f0ecff'); else glow(361, 110, 130, 0.5, '255,200,150'); limb([[361, 60], [361, 156]], '#8a6a52', 3);
        // 床：狮子脚，矮矮的；左边高起来的是枕头
        for (const x of [92, 276]) { box(x, 212, 9, 26, '#b87c2c', 2); poly([[x - 4, 240], [x - 1, 233], [x + 12, 233], [x + 14, 240]], '#b87c2c'); } box(82, 204, 210, 11, '#e0a040', 3); poly([[82, 206], [76, 168], [84, 166], [92, 206]], '#e0a040'); box(90, 194, 196, 11, '#e9dcc0', 4); box(92, 186, 34, 10, '#b8433a', 4);
        const u = ramp(p.up, 0.05, 0.9); person('pharaoh', 158, 196, { sit: 1, seat: 3, lean: lerp(-1.5, 0.22, u), nod: lerp(-0.62, 0.1, u), h1: u > 0.6 ? [24, -9] : null, h2: u > 0.6 ? [-13, -4] : null, breath: Math.sin(now * (u > 0.5 ? 3.4 : 1.2)) * 0.9 });
        g.beginPath(); g.moveTo(144, 197); g.bezierCurveTo(156, 176, 172, 170, 186, 178); g.bezierCurveTo(212, 188, 250, 182, 284, 190); g.lineTo(288, 204); g.lineTo(142, 204); g.closePath(); g.fillStyle = '#3f6f9a'; g.fill(); for (const [a, b] of [[176, 180], [212, 188], [250, 187]]) limb([[a, b], [a + 8, 202]], '#325a80', 2.4); limb([[144, 203], [288, 203]], '#f0b451', 2);
        box(38, 208, 26, 5, '#b87c2c', 1); limb([[51, 212], [51, 238]], '#b87c2c', 4); oil(51, 208, 1, now, 1 - d * 0.6); if (d < 0.5) glow(110, 180, 190, 0.35, '255,190,110');
      });
    },
    grain({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now); dream(v, now); lens(v, 0.45, () => ridge(214, 14, '#3b2a62', 0.012, 2));
      lens(v, 1, () => {
        flat(236, '#4a3a58'); for (let n = 0; n < 60; n++) limb([[-500 + n * 24, 240 + (n % 4) * 9], [-492 + n * 24, 238 + (n % 4) * 9]], 'rgba(230,200,220,.2)', 2);
        // 左边一根麦秆，七个好穗；右边七个枯穗弯过来
        const fan = (bx, on, fat, bend, eat) => { g.beginPath(); g.moveTo(bx, 262); g.quadraticCurveTo(bx + bend * 0.2, 200, bx + bend * 0.5, 158); g.strokeStyle = fat ? '#8fa84e' : '#7d6c58'; g.lineWidth = fat ? 8 : 4; g.lineCap = 'round'; g.stroke(); if (fat) for (const [u, y] of [[-1, 214], [1, 196]]) { g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(bx + u * 26, y - 24, bx + u * 46, y - 2); g.quadraticCurveTo(bx + u * 22, y - 12, bx, y + 8); g.fillStyle = '#7f9a48'; g.fill(); } for (let i = 0; i < 7; i++) { const t = (i - 3) / 3, u = cl(on * 1.9 - i * 0.14), w = Math.sin(now * 1.2 + i) * 0.05, rx = bx + bend * 0.5 + t * 58 + bend * 0.5, ry = 112 + Math.abs(t) * 34, e = eat ? cl(eat * 2 - i * 0.15) : 0; if (u < 0.03) continue; limb([[bx + bend * 0.5, 160], [lerp(bx + bend * 0.5, rx, 0.6 * u), 132 + Math.abs(t) * 20], [lerp(bx + bend * 0.5, rx, u), lerp(160, ry, u)]], fat ? '#8fa84e' : '#7d6c58', fat ? 3.6 : 2.4); if (fat) ear(lerp(rx, 262 + t * 40, e), lerp(ry, 96, e), 0.72 * u * (1 - e), t * 0.75 + w, 1); else ear(lerp(bx, rx, u), lerp(160, ry, u), 0.72 * u, t * 0.75 - 0.55 + w * 2 - p.eat * 0.3, 0); } };
        fan(120, p.fat, 1, 0, p.eat); fan(318, p.thin, 0, -20 - p.eat * 50, 0);
        if (p.thin > 0.02) for (let n = 0; n < 26; n++) { const u = m1(RN[n] - now * 0.22), x = -160 + u * 820; limb([[x, 40 + RN[n + 40] * 190], [x + 26, 38 + RN[n + 40] * 190]], `rgba(250,206,150,${0.35 * p.thin})`, 1.6); }
      });
    },
    court({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), t = B.p; E.hall(v, now, { royal: 1 });
      lens(v, 1, () => {
        const F = HALL.floor;
        person('guard', 452, F - 4, { face: -1, breath: br(now, 2) }); limb([[438, F - 4], [438, 104]], '#8a5a34', 3); poly([[433, 106], [438, 90], [443, 106]], '#d8b777');
        // 法老：坐着；ps 站起来走下台子
        const ps = p.ps; person('pharaoh', lerp(HALL.seat, 238, ps), lerp(HALL.dais, F, ps), { face: p.pf < 0 ? -1 : 1, sit: 1 - ps, seat: HALL.sitH, lean: 0.24 * p.pl, nod: 0.04, h1: ps > 0.5 ? (p.dress > 0.4 ? [24, -76] : [28, -62 - 2 * Math.sin(now * 2)]) : p.pt > 0.05 ? [lerp(17, 28, p.pt), lerp(-38, -62, p.pt) + Math.sin(now * 2) * 2 * p.pt] : null, step: ps > 0.03 && ps < 0.97 ? now * 6 : null, breath: br(now) });
        // 酒政：站在宝座右边，手里的酒杯
        const front = p.cf > 0.5, cxp = front ? 248 : 412, hy = lerp(-62, -56, p.cup); person('cupman', cxp, front ? F + 6 : F, { face: front ? 1 : -1, lean: 0.34 * p.cf, nod: p.cf * 0.22 + 0.12 * (1 - p.cup), h1: front ? [27, -58 - Math.sin(now * 1.8) * 2] : [25, hy - Math.sin(now * 1.4) * p.cup * 1.5], h2: front ? [12, -50] : [20, hy + 3], breath: br(now, 1) });
        if (!front) put(cxp - 27, F + hy + 2, 0.85, () => { limb([[-6, 0], [6, 0]], '#c98a2c', 3); limb([[0, 0], [0, -7]], '#f0b451', 3.4); g.beginPath(); g.moveTo(-10, -20); g.quadraticCurveTo(-9, -6, 0, -6); g.quadraticCurveTo(9, -6, 10, -20); g.closePath(); g.fillStyle = '#f0b451'; g.fill(); oval(0, -20, 10, 3, '#c98a2c'); oval(0, -20, 8.4, 2.3, '#8a2348'); limb([[-8, -14], [8, -14]], '#2f7f8a', 2); }); // 和 40 章同一只杯
        // 术士和智者
        [['mage', 0], ['mage2', 1], ['mage', 2], ['scribe', 3], ['mage2', 4]].forEach(([w, i]) => { const x = 176 - i * 52 + p.mx, sh = Math.sin(now * 3.2 + i * 1.4) * 0.16 * p.shake; person(w, x, F + (i % 2) * 9, { face: i === 1 && p.shake > 0.5 ? -1 : 1, nod: 0.06 + sh + 0.34 * p.down, lean: 0.04, h1: p.shake > 0.5 && i % 2 === 0 ? [17, -58 + sh * 14] : null, step: step(p.mx, t.mx, now), breath: br(now, i) }); if (w === 'mage') { const hx = x + (i ? -7 : 14); limb([[hx, F + 6], [hx, F - 82]], '#6d4530', 2.8); oval(hx, F - 85, 4, 4, '#f0b451'); } });
        // 约瑟
        if (p.jx > -320) {
          const y = F + 8, o = { step: step(p.jx, t.jx, now), lean: 0.05 + 0.36 * p.jb, nod: 0.04 + 0.42 * p.jb, h1: p.dress > 0.4 ? [23, -50] : p.jt > 0.05 ? [lerp(10, 28, p.jt), lerp(-42, -62, p.jt) + Math.sin(now * 1.8) * 2 * p.jt] : p.jb > 0.5 ? [12, -46] : null, h2: p.jb > 0.5 ? [9, -44] : p.dress > 0.4 ? [20, -46] : null, breath: br(now, 3) };
          above(p.jx + 10, 214, p.up * 0.8, now); if (p.lord > 0.5) E.lord(p.jx, y, o); else person('joseph', p.jx, y, o);
          if (p.dress > 0.5) { person('steward', p.jx - 50, F + 2, { face: 1, h1: [30, -70], h2: [26, -58], breath: br(now, 5) }); }
        }
      });
    },
    /** 监牢：then 1 是两年前三个人坐着说梦（和 40 章一样的位置）；men 1 兵从石阶上下来，up 1 他被拉起来往上走 */
    cell({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), jj = B.p.then > 0.5; E.cell(v, now, { door: p.door, sun: 1, marks: jj ? 11 : 98 });
      lens(v, 1, () => {
        const y = 246, u = p.up, x = lerp(150, 262, u), stoop = B.at.startsWith('两年') || B.at.startsWith('约瑟还');
        if (jj) { person('baker', 66, y, { sit: 1, seat: 12, lean: 0.1, nod: 0.12, h1: [26, -30], breath: br(now, 2) }); person('cupman', 134, y, { sit: 1, seat: 12, nod: 0.02, h1: [28, -40 + Math.sin(now * 1.8) * 2], breath: br(now, 1) }); person('josephp', 236, y + 2, { face: -1, sit: 1, seat: 12, nod: 0.06, h1: [30, -44 - Math.sin(now * 1.6) * 2], breath: br(now) }); return; }
        const guard = (d, o) => { const gx = lerp(d ? 470 : 436, d ? 350 : 300, p.men), on = p.men > 0.03 && p.men < 0.98; person('guard', gx, E.STEP(gx) + (gx <= 324 ? 6 : 0), { face: -1, step: on ? now * 6 + d * 2 : null, breath: br(now, 4 + d), ...o }); };
        if (p.men > 0.03) guard(1, { h1: [22, -70 + Math.sin(now * 5) * 2] });
        person('joejail', x, y, { sit: 1 - u, seat: 13, legs: u < 0.5 ? 'cross' : 'front', lean: lerp(0.14, 0.1, u), nod: stoop ? 0.42 : p.head, h1: u > 0.4 ? [24, -58] : null, step: u > 0.05 && u < 0.98 ? now * 6 : null, breath: br(now) });
        if (p.men > 0.03) guard(0, { lean: 0.12, h1: [20, -58] });
      });
    },
    yard({ s, now, p, B }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [250, 26, 22], hills: null }); lens(v, 0.6, () => { box(-1500, 96, 3400, 200, '#e2c391'); E.frieze(-1500, 1900, 96, 0.8); for (let n = -5; n < 9; n++) { box(n * 210, 150, 44, 90, '#a87e56', 2); } });
      lens(v, 1, () => {
        flat(228, '#ecd6a4'); palm(470, 232, 1.25, now); palm(-60, 230, 1.1, now); const sh = p.shave > 0.5;
        if (sh) {
          box(196, 208, 52, 30, '#b58a5c', 2); oval(222, 208, 30, 7, '#c2713f'); oval(222, 207, 25, 5, '#6fb0c4'); limb([[214, 206 + Math.sin(now * 2)], [230, 206 + Math.sin(now * 2)]], '#d8f0f4', 1.6);
          person(s > 3.4 ? 'joseph' : 'joejail', 150, 240, { face: 1, sit: 1, seat: 24, lean: 0.12, nod: 0.02, breath: br(now) }); box(134, 216, 26, 22, '#9a6a42', 2);
          person('steward', 108, 238, { face: 1, lean: 0.16, h1: [35 + Math.sin(now * 3) * 3, -64], h2: [20, -60] }); const hx = 108 + 37 + Math.sin(now * 3) * 3; poly([[hx, 174], [hx + 13, 171], [hx + 14, 176], [hx + 2, 178]], '#d8a85a');
          poly([[258, 242], [266, 230], [292, 228], [306, 236], [312, 243]], '#8b7c6c'); limb([[268, 233], [300, 238]], '#6c6054', 2.4); for (let n = 0; n < 12; n++) limb([[128 + n * 5, 244 + (n % 3) * 3], [132 + n * 5, 242 + (n % 3) * 4]], '#241a1a', 2.2);
        } else {
          const x = p.x; person('guard', x + 74, 238, { face: 1, step: now * 6 }); oval(x + 4, 246, 26, 4, 'rgba(120,84,50,.25)'); person('joseph', x, 244, { face: 1, step: step(x, B.p.x, now, 6) ?? now * 5, lean: 0.1, nod: 0.16, h1: [18, -98] }); person('guard', x - 78, 240, { face: 1, step: now * 6 + 1 });
        }
      });
    },
    land({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), d = p.dry; sky('day', v, now, { hills: null, sun: [310, 34, 16] }); fade(d, () => { wash(['#c98a52', '#e8b878', '#f3dca8'], -140, 200); lens(v, 0.14, () => { glow(310, 34, 190, 0.7, '255,240,200'); oval(310, 34, 22, 22, '#fff6d8'); }); }); E.skyline(v, now, 196, { river: d < 0.6 });
      lens(v, 1, () => {
        flat(212, '#a9a24e'); const bx = lerp(900, -520, d);
        for (let r = 0; r < 3; r++) wheat(-420, Math.min(860, bx), 226 + r * 15, 34 + r * 7, now);
        poly([[bx, 212], [2000, 212], [2000, 900], [bx - 60, 900], [bx - 24, 250]], '#c09a6a'); E.cracks(212, 1, bx + 10, 1500);
        for (let n = 0; n < 40; n++) { const x = -400 + n * 32; if (x > bx + 10) limb([[x, 232 + (n % 3) * 14], [x + 3, 218 + (n % 3) * 14], [x + 9 + Math.sin(now * 2 + n) * 1.5, 212 + (n % 3) * 14]], '#8f7450', 2); }
        if (p.cows > 0.5) { for (let i = 0; i < 7; i++) { const x = 392 - i * 62; if (x < bx - 10) cow(x + Math.sin(now * 0.3 + i) * 4, 256 + (i % 2) * 14, 0.72, now, { face: -1, graze: i % 3 === 1 ? 0.8 : 0 }); } for (let i = 0; i < 7; i++) { const x = bx + 74 + i * 62 + (d > 0.9 ? 560 : 0); if (x < 900) cow(x, 256 + (i % 2) * 14, 0.72, now, { fat: 0, face: -1, go: d < 0.98 ? 1 : 0 }); } }
        if (p.reap > 0.5) [[96, 'egyptman'], [196, 'servant'], [306, 'egyptman']].forEach(([x, w], i) => { const q = Math.sin(now * 2.6 + i * 2); person(w, x, 262, { face: 1, lean: 0.5 + q * 0.1, nod: 0.1, h1: [32 + q * 6, -38], h2: [30, -46], breath: 0 }); g.beginPath(); g.arc(x + 39 + q * 6, 224, 9, -1.2, 1.6); g.strokeStyle = '#d8c0a0'; g.lineWidth = 2.8; g.stroke(); put(x - 34, 268, 0.7, () => { for (let k = 0; k < 8; k++) limb([[(k - 4) * 2.4, 0], [(k - 4) * 5, -46]], k % 2 ? '#e6bd58' : '#cf9f3c', 4); limb([[-9, -22], [9, -22]], '#8a5a34', 4); }); });
        if (d > 0.9) dust(250, now, 0.14);
      });
    },
    five({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { hills: null, sun: [80, 40, 15] }); E.skyline(v, now, 196);
      lens(v, 1, () => {
        flat(222, '#dcc08a'); E.silo(420, 240, 1.15); E.silo(530, 238, 1.15); person('guard', 484, 252, { face: -1 }); limb([[470, 252], [470, 140]], '#8a5a34', 3); poly([[465, 142], [470, 126], [475, 142]], '#d8b777');
        for (let i = 0; i < 4; i++) E.sack(40 + i * 46, 250, 1.05); const x = lerp(224, 340, p.take); person('egyptman', x - 4, 250, { face: 1, step: p.take > 0.02 && p.take < 0.98 ? now * 6 : null, lean: 0.2, h1: [14, -86], h2: [2, -82] }); put(x + 2, 170, 1, () => E.sack(0, 0, 1.05, { c: '#d9a94e', d: '#b98636', tie: '#b8433a' }), 0.1);
        oval(224, 252, 20, 4, 'rgba(120,84,50,.25)');
      });
    },
    ring({ now, p }) {
      const v = cam(p, now); wash(['#22305e', '#36588a', '#5d8aa0']); lens(v, 0.4, () => { E.frieze(-1500, 1900, 6, 1.6); for (let n = -4; n < 8; n++) E.column(n * 210 + 10, 380, 460, 54, '#a98866', '#8c6d50'); });
      lens(v, 1, () => {
        const t = p.on, u = lerp(256, 199, t), f = (a, b, c, w) => limb([a, b], c, w), sk = '#b57c55', sk2 = '#9a623f', y = 158;
        // 约瑟的手：手背朝上，从左边伸过来
        limb([[-260, 214], [70, 172]], '#3f8f8a', 74); limb([[-10, 183], [96, 168]], sk, 46); limb([[56, 176], [66, 174]], '#e8cf9a', 52); f([124, 184], [186, 214], '#9d6946', 17); const tip = [[244, 128], [254, 151], [244, 175], [218, 196]]; for (const i of [3, 0, 2, 1]) f([130, 150 + i * 10], tip[i], i === 1 ? sk : ['#a9734d', '', '#a9734d', '#9d6946'][i], 15.5); oval(122, 165, 36, 27, sk, -0.1);
        // 法老的手：捏着戒指，从右上伸下来
        const o = u - 199, X = 226 + o; f([X + 330, y - 160], [X + 100, y - 46], sk2, 48); f([X + 130, y - 61], [X + 146, y - 69], '#f0b451', 54); f([X + 166, y - 79], [X + 174, y - 83], '#2f7fa0', 54); for (let i = 2; i >= 1; i--) f([X + 66, y - 34 + i * 8], [X + 26 + i * 12, y + 14 + i * 3], '#875433', 14); oval(X + 82, y - 36, 34, 25, sk2, -0.45);
        const q = y - 3; glow(u, q, 44, 0.5, '255,220,140'); g.beginPath(); g.ellipse(u, q - 4, 5.4, 11.5, 0, t > 0.75 ? -1.7 : 0, t > 0.75 ? 1.7 : TAU); g.strokeStyle = '#ffd277'; g.lineWidth = 5; g.stroke(); poly([[u - 9, q - 23], [u + 9, q - 23], [u + 11, q - 13], [u - 11, q - 13]], '#ffe19a'); oval(u, q - 18, 5.6, 3, '#2f7fa0');
        f([X + 64, y - 42], [X + 2, y - 8], sk2, 15); f([X + 74, y - 18], [X + 4, y + 14], '#a86c47', 15);
      });
    },
    robe({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 17], hills: ['#7a5a7a', '#5d4562'], y: 206 });
      lens(v, 1, () => {
        flat(222, '#8a6450'); oval(326, 262, 62, 13, '#6b4a3c'); oval(326, 262, 52, 9.4, '#1d1420'); for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; oval(326 + Math.cos(a) * 60, 262 + Math.sin(a) * 12, 9, 5, n % 2 ? '#a08068' : '#8c6e5a'); }
        person('dan', 330, 232, { face: -1, h1: [22, -58] }); person('simeon', 26, 246, { face: 1, h1: [33, -88], h2: [28, -80] }); person('judah', 160, 240, { face: -1, h1: [30, -84], h2: [26, -76] });
        E.robe(94, 246, 1.06, { sway: Math.sin(now * 1.7) * 3 }); // 举着的彩衣
        person('josephp', 222, 252, { k: 0.92, face: -1, lean: 0.3, nod: 0.05, h1: [36, -72 + Math.sin(now * 3) * 2], h2: [30, -62] }); person('levi', 262, 246, { face: -1, h1: [24, -62], h2: [18, -56] });
      });
    },
    street({ now, p }) {
      const v = cam(p, now), o = now * 62; sky('noon', v, now, { hills: null, sun: [330, 30, 18] }); lens(v, 0.4, () => { for (const [x, w, h] of [[60, 90, 74], [390, 70, 58]]) { poly([[x - w, 200], [x, 200 - h], [x + w, 200]], '#dcbd90'); poly([[x + w * 0.16, 200], [x, 200 - h], [x + w, 200]], '#c09c74'); } });
      lens(v, 1, () => {
        const W = 1260, at = (x, f = 1) => ((((x - o * f + 520) % W) + W) % W) - 520; for (let n = 0; n < 9; n++) { const x = at(n * 140, 0.6), h = 74 + (n % 3) * 20; box(x, 224 - h, 128, h + 6, n % 2 ? '#e6c896' : '#d6b27e'); box(x - 4, 220 - h, 136, 9, '#f0dab0'); for (const u of [22, 78]) box(x + u, 240 - h, 22, 26, '#7a5a44', 2); if (n % 2) { E.frieze(x, x + 128, 226 - h, 0.5); } limb([[x + 64, 220 - h], [x + 64, 176 - h]], '#8a5a34', 3); const q = Math.sin(now * 4 + n) * 4; poly([[x + 64, 177 - h], [x + 94, 182 - h + q], [x + 64, 192 - h]], ['#b8433a', '#2f7f8a', '#f0b451'][n % 3]); }
        flat(226, '#ecd3a0'); limb([[-1600, 229], [1900, 229]], '#c9a873', 3); for (let n = 0; n < 9; n++) { const x = at(n * 140); limb([[x, 280], [x + 46, 280]], 'rgba(150,110,70,.3)', 3); }
        const who = ['egyptman', 'egyptwoman', 'steward', 'egyptman', 'woman2', 'scribe', 'egyptman', 'egyptwoman', 'interp'];
        who.forEach((w, n) => { const x = at(n * 140 + 20); if (x > -330 && x < 640) E.bowing(w, x, 240 + (n % 2) * 4, ramp(330 - x, 0, 90), { face: -1 }); });
        E.chariot(80, 268, 1, now, { riders: () => { person('egyptman', 14, 0, { h1: [28, -54], h2: [25, -50], lean: 0.1 }); E.lord(-10, 0, { h1: [25, -52], breath: br(now), nod: 0.04 }); } });
        person('guard', 262, 272, { face: 1, step: now * 9, lean: 0.18, h1: [16, -92], h2: [-14, -50] });
        who.slice(0, 7).forEach((w, n) => { const x = at(n * 180 + 90); if (x > -330 && x < 640) E.bowing(who[(n + 3) % 9], x, 304, ramp(360 - x, 0, 90), { face: -1 }); });
      });
    },
    house({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), k = p.kids; sky(k ? 'dawn' : 'dusk', v, now, { hills: null, sun: k ? [320, 110, 16] : [300, 130, 18] }); E.skyline(v, now, 196);
      lens(v, 1, () => {
        flat(226, '#c99a6a'); for (let n = -8; n < 14; n++) limb([[n * 70, 228], [(n * 70 - 200) * 1.6 + 200, 340]], 'rgba(120,76,50,.22)', 1.6); box(-1600, 200, 3600, 28, '#e6cba0'); box(-1600, 194, 3600, 8, '#f4dfb8'); for (let n = -14; n < 22; n++) box(n * 60 + 10, 206, 26, 16, n % 2 ? 'rgba(47,127,138,.5)' : 'rgba(184,67,58,.45)', 2);
        for (const x of [-60, 420]) E.column(x, 232, 270, 34); box(-1600, -52, 3600, 20, '#e0bd86'); E.frieze(-1500, 1900, -32, 0.8);
        for (const x of [16, 372]) { S.jar(x, 236, 1.1, '#3f8f9a'); bush(x, 206, 1.1, '#5f8f5a'); for (let n = 0; n < 4; n++) oval(x - 12 + n * 8, 194 - (n % 2) * 8, 3.4, 3.4, '#e0805a'); }
        const kid = (x, y, kk, c) => put(x, y, kk, () => { oval(0, 0, 17, 10, c, -0.25); oval(13, -9, 7.4, 7.6, '#b57c55'); oval(11, -13, 7, 4.6, '#241a1a', -0.3); limb([[-10, -5], [6, 6]], '#f7f2e4', 2); });
        if (k < 0.5) { E.lord(150, 240, { face: 1, h1: [27, -56], breath: br(now) }); person('asenath', 208, 240, { face: -1, h1: [27, -56], breath: br(now, 1) }); }
        else {
          const h = p.hold; person('asenath', h > 0.5 && k < 1.5 ? 252 : 232, 240, { face: -1, nod: 0.18, sit: 0, h1: h > 0.5 ? (k > 1.5 ? [19, -56] : [18, -48]) : [19, -56], h2: h > 0.5 && k < 1.5 ? null : [16, -50], breath: br(now, 1) });
          E.lord(150, 240, { face: 1, nod: 0.1 + p.nod, h1: h > 0.5 ? [21, -58] : [22, -60], h2: h > 0.5 ? [18, -52] : null, breath: br(now) });
          if (h > 0.5) kid(168, 176, 0.95, '#e9b44c'); else kid(216, 178, 0.95, '#e9b44c'); if (k > 1.5) kid(216, 180, 0.85, '#7fb0a8');
        }
      });
    },
    silos({ now, p: p0, B }) {
      const p = settle(p0, B), v = cam(p, now), d = p.dry; if (d > 0.5) { wash(['#c98a52', '#e8b878', '#f3dca8'], -140, 200); lens(v, 0.14, () => { glow(90, 34, 170, 0.6, '255,240,200'); oval(90, 34, 20, 20, '#fff6d8'); }); E.skyline(v, now, 196, { river: 0 }); } else { sky('day', v, now, { hills: null, sun: [90, 34, 16] }); E.skyline(v, now, 196); }
      lens(v, 1, () => {
        flat(222, d > 0.5 ? '#cba473' : '#e0c48c'); if (d > 0.5) E.cracks(226, 0.7); else for (let r = 0; r < 1; r++) wheat(-420, -90, 236, 36, now);
        for (let n = 0; n < 5; n++) E.silo(-20 + n * 112, 238, 1.25, { open: n === 2 ? p.open : 0 });
        if (d < 0.5) { // 梯子，扛粮的人，往仓顶倒
          limb([[126, 240], [98, 104]], '#8a5a34', 4); limb([[140, 240], [110, 104]], '#8a5a34', 4); for (let n = 1; n < 9; n++) limb([[126 - n * 3.1, 240 - n * 15], [140 - n * 3.3, 240 - n * 15]], '#8a5a34', 3); for (let n = 0; n < 2; n++) { const u = m1(now * 0.09 + n * 0.5); person('egyptman', lerp(136, 106, u), lerp(238, 122, u), { k: 0.8, face: -1, step: now * 4 + n, lean: 0.12, h1: [6, -82], h2: [0, -80] }); put(lerp(134, 104, u), lerp(178, 62, u), 1, () => E.sack(0, 0, 0.62), 1.4); } for (let n = 0; n < 12; n++) { const u = m1(now * 1.5 + n / 12); oval(92 + RN[n] * 5, 78 + u * 18, 1.6, 2.4, '#e2b95c'); }
          // 数不过来的一堆，旁边记数的人
          const h = p.heap; g.beginPath(); g.moveTo(396 - 130 * h - 20, 252); g.quadraticCurveTo(396 - 40 * h, 250 - 6 * h, 400, 240 - 88 * h); g.quadraticCurveTo(410 + 40 * h, 250 - 6 * h, 430 + 130 * h, 252); g.closePath(); g.fillStyle = '#e2b95c'; g.fill(); for (let n = 0; n < 40 * h; n++) { const u = RN[n] * 2 - 1; oval(402 + u * 95 * h, 250 - (1 - Math.abs(u)) * 62 * h * RN[n + 60], 2.2, 1.2, n % 2 ? '#f6dc94' : '#bd8d38', 0.4); } if (h > 0.5) for (let n = 0; n < 16; n++) { const u = m1(now * 1.3 + n / 16); oval(400 + (RN[n] - 0.5) * 12, 70 + u * 84, 1.7, 2.6, '#f0cf74'); }
          if (h > 0.5) poly([[388, 58], [416, 54], [412, 74], [394, 76]], '#b8925e'); const tired = h > 0.9 ? 1 : 0; person('scribe', 354, 262, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: 0.12 - tired * 0.25, h1: tired ? [14, -18] : [24, -26 + Math.sin(now * 5) * 1.5], h2: [18, -20] }); poly([[362, 246], [386, 240], [388, 244], [364, 250]], '#f1e4c0'); for (let n = 0; n < 6; n++) limb([[366 + n * 3.4, 246 - n * 0.9], [367 + n * 3.4, 243.6 - n * 0.9]], '#5a3a2a', 1);
        }
        if (p.open > 0.03) { const q = p.open; g.beginPath(); g.moveTo(190, 240); g.quadraticCurveTo(204, 238 - 34 * q, 216, 238 - 30 * q); g.quadraticCurveTo(240, 236 - 12 * q, 204 + 116 * q, 258); g.lineTo(204 - 60 * q, 258); g.closePath(); g.fillStyle = '#e2b95c'; g.fill(); for (let n = 0; n < 26; n++) { const u = m1(now * 0.9 + n / 26); oval(204 + (RN[n] - 0.3) * 110 * u * q, 214 + u * 40, 2, 1.5, n % 2 ? '#f6dc94' : '#c99a40'); } person('egyptman', 268, 250, { face: -1, lean: 0.24, h1: [30, -40], h2: [26, -34] }); E.sack(300, 260, 0.95, { open: 1 }); E.sack(332, 262, 0.95, { open: 1 }); person('woman2', 372, 254, { face: -1, h1: [24, -54], h2: [20, -46] }); person('child', 398, 258, { k: 0.62, face: -1, h1: [18, -66] }); }
        E.lord(p.jx - (p.open > 0.03 ? 48 : 0), 254, { face: 1, step: step(p.jx, B.p.jx, now), h1: p.open > 0.03 ? [30, -64] : p.heap > 0.5 ? [28, -66] : null, breath: br(now) });
      });
    },
    road({ now, p }) {
      const v = cam(p, now); wash(['#4a3560', '#b06a5e', '#eeb070', '#f7dca0'], -140, 210); lens(v, 0.16, () => { glow(150, 120, 170, 0.6); oval(150, 120, 20, 20, '#fff0c8'); }); lens(v, 0.5, () => { ridge(196, 26, '#a87058', 0.012, 1); ridge(206, 14, '#8f5e4c', 0.02, 3); });
      lens(v, 1, () => {
        flat(216, '#b98a5e'); E.cracks(222, 0.7); g.beginPath(); g.moveTo(-1500, 226); g.bezierCurveTo(-500, 222, -200, 262, 120, 244); g.bezierCurveTo(260, 236, 380, 250, 640, 246); g.lineTo(640, 268); g.bezierCurveTo(380, 274, 260, 258, 120, 268); g.bezierCurveTo(-200, 288, -500, 240, -1500, 240); g.closePath(); g.fillStyle = '#dcb584'; g.fill();
        // 埃及：粮仓那边还亮着
        glow(560, 190, 200, 0.5, '255,214,130'); for (let n = 0; n < 5; n++) E.silo(470 + n * 74, 232, 0.8, { open: n === 1 ? 1 : 0 }); palm(436, 232, 0.9, now); palm(850, 232, 1, now);
        const w = ['man', 'woman', 'man2', 'elder', 'woman2', 'man', 'man2']; for (let n = 0; n < 9; n++) { const u = m1(n / 9 + now * 0.008), x = lerp(-280, 440, u), y = 256 + Math.sin(n * 2) * 4; if (n % 3 === 1) camel(x, y, 0.62, now, { go: 1, load: 1 }); else if (n % 3 === 2) donkey(x, y, 0.74, now, { go: 1, load: 1 }); else { person(w[n % 7], x, y, { k: 0.62, step: now * 5 + n, lean: 0.08 }); person(w[(n + 2) % 7], x - 26, y + 3, { k: 0.62, step: now * 5 + n + 1, lean: 0.1 }); } }
        tent(-440, 246, 1, 0.55); person('jacobold', -350, 250, { k: 0.9, face: 1, nod: 0.05, h1: [16, -44], breath: br(now) }); S.staff(-335, 250, 62, 1); limb([[-520, 240], [-524, 206], [-538, 184]], '#6a4a3a', 5); limb([[-524, 206], [-510, 186]], '#6a4a3a', 4);
      });
    },
    gate({ now, p }) {
      const v = cam(p, now); wash(['#c98a52', '#e8b878', '#f3dca8'], -140, 200);
      lens(v, 1, () => {
        poly([[20, 240], [40, -40], [150, -40], [152, 240]], '#d9b27e'); poly([[250, 240], [252, -40], [362, -40], [382, 240]], '#d9b27e'); poly([[122, 240], [124, -40], [150, -40], [152, 240]], '#b98f5e'); poly([[352, 240], [336, -40], [362, -40], [382, 240]], '#b98f5e'); box(148, 60, 106, 180, '#c9a06c'); box(168, 146, 66, 94, '#5a3a2c'); limb([[201, 146], [201, 240]], '#3f281f', 3); box(-1600, 120, 1625, 130, '#cda673'); box(378, 120, 1600, 130, '#cda673'); E.frieze(-1500, 26, 112, 0.7); E.frieze(376, 1900, 112, 0.7);
        for (const x of [66, 316]) { limb([[x, 200], [x, -20]], '#8a5a34', 5); const q = Math.sin(now * 3 + x) * 4; poly([[x, -20], [x + 40, -12 + q], [x + 38, 4 + q], [x, 6]], '#b8433a'); } E.frieze(148, 254, 62, 0.8);
        person('pharaoh', 206, 134, { k: 0.86, face: 1, h1: [32, -66 + Math.sin(now * 1.6) * 2], breath: br(now) }); box(144, 110, 114, 26, '#e6c896', 1); box(140, 105, 122, 8, '#f4dfb8', 1); for (let n = 0; n < 5; n++) poly([[150 + n * 21, 114], [160 + n * 21, 132], [170 + n * 21, 114]], n % 2 ? '#2f7f8a' : '#b8433a');
        flat(238, '#d8b680'); E.cracks(240, 0.5);
        ['egyptman', 'egyptwoman', 'egyptman', 'servant', 'egyptwoman', 'egyptman', 'servant', 'egyptman'].forEach((w, n) => { const l = n < 4, x = 26 + n * 50, y = 262 + (n % 2) * 14, q = Math.sin(now * 3.4 + n * 1.3) * 5; person(w, x, y, { k: 0.9, face: l ? 1 : -1, nod: -0.2, h1: [18, -104 + q], h2: n % 3 ? [10, -100 - q] : null, breath: br(now, n) }); });
      });
    },
    market({ now, p }) {
      const v = cam(p, now); wash(['#c98a52', '#e8b878', '#f3dca8'], -140, 200); E.skyline(v, now, 196, { river: 0 });
      lens(v, 1, () => {
        flat(222, '#d2ab78'); E.cracks(228, 0.45); for (let n = 0; n < 4; n++) E.silo(430 + n * 104, 236, 1.2, { open: n === 0 ? 1 : 0 });
        limb([[262, 240], [262, 90]], '#8a5a34', 4); limb([[400, 240], [400, 90]], '#8a5a34', 4); poly([[244, 96], [270, 72], [394, 72], [418, 96]], '#2f7f8a'); for (let n = 0; n < 6; n++) poly([[244 + n * 29, 95], [258 + n * 29, 106], [273 + n * 29, 95]], n % 2 ? '#f0b451' : '#f7f2e4');
        E.chair(338, 242, 27); E.lord(338, 242, { face: -1, sit: 1, seat: 27, nod: 0.04 + Math.sin(now * 0.7) * 0.05, h1: [18, -38], breath: br(now) }); person('interp', 384, 246, { face: -1, h1: [18, -52] });
        E.sack(262, 262, 1, { open: 1 }); E.sack(296, 266, 1, { open: 1 });
        // 一条走不完的队：每个人手里一只空口袋
        const w = ['man', 'woman2', 'man2', 'egyptman', 'elder', 'captain', 'woman', 'interp', 'man']; for (let n = 0; n < 9; n++) { const u = m1(n / 9 + now * 0.012), x = lerp(-330, 232, u), y = 250 + (n % 2) * 8; person(w[n], x, y, { face: 1, step: now * 3 + n * 1.7, lean: 0.06, nod: 0.08, h1: [17, -46], breath: 0 }); put(x + 20, y - 44, 1, () => { const q = Math.sin(now * 2 + n) * 1.6; poly([[-6, 0], [6, 0], [8 + q, 28], [-5 + q, 30]], n % 2 ? '#b8925e' : '#a27c50'); limb([[-6, 1], [6, 1]], '#6b4a30', 2.2); }); }
      });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
