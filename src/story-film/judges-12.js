// 《士师记》第 12 章，「讲成故事」的写法：堵门的火把、渡口上那一个念不准的词，然后是几位士师来了又走。
// 渡口的事只画问话、一只鞋和照样往南流的水。耶弗他的家、以法莲人的衣服和第 7、8、11 章一样。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const old = (c, d, sash, wrap) => ({ ...FOLK.elder, top: c, cloth: c, shade: d, sash, wrap, band: d });
const girl = (hair, top, shade, sash) => ({ skin: '#a86a45', hair, top, edge: '#f6e3b8', cloth: top, shade, sash, gown: 1, bun: 1 });
const MORE = {
  ephraim: { ...FOLK.man, top: '#6f8a4a', cloth: '#6f8a4a', shade: '#546a36', sash: '#e0b060', wrap: '#d9cf9a', band: '#546a36' },
  ephraim2: { ...FOLK.man2, top: '#8a5a3a', cloth: '#8a5a3a', shade: '#6a4229', sash: '#d9cf9a', wrap: '#c9a87a', band: '#6a4229', beard: '#3a2a22' },
  gil: { ...FOLK.man, hair: '#2a1a16', beard: '#2a1a16', top: '#5f6f86', cloth: '#5f6f86', shade: '#48566a', sash: '#c98a4a' },
  gil2: { ...FOLK.man2, top: '#7a6a8a', cloth: '#7a6a8a', shade: '#5d5069', sash: '#d9b98a', wrap: '#c9c2b4', band: '#5d5069' },
  e1: old('#8c97a0', '#6d7780', '#4c5560', '#e2e2da'), e2: old('#a07a58', '#7f5e42', '#5f4630', '#ead9b8'),
  ibzan: { ...FOLK.man2, top: '#a85a4a', cloth: '#a85a4a', shade: '#833f34', sash: '#f0c46a', wrap: '#ead9b8', band: '#833f34' },
  bride: { ...girl('#2a1a18', '#e6c9a8', '#c9a886', '#c2566a'), bun: 0, veil: '#f4e4d0' }, bride2: { ...girl('#2a1a18', '#d98a7c', '#b46a5e', '#f0c46a'), bun: 0, veil: '#f6dcc4' },
  g1: girl('#1d1518', '#5f9a94', '#477a75', '#f0c46a'), g2: girl('#3a241a', '#b87aa0', '#93587d', '#efe2c0'),
  abdon: { ...FOLK.elder, top: '#3f6f8f', cloth: '#3f6f8f', shade: '#2f546d', sash: '#e0b060', wrap: '#e6d9b8', band: '#2f546d' },
};
const COAT = ['#8a5a3a', '#4f6f7f', '#6b5a7a', '#a08358', '#6f7f56'], EC = ['#6f8a4a', '#8a5a3a', '#7f8a5a'], GC = ['#5f6f86', '#7a6a8a', '#6a7a80'];
const mod = (x, m = 1) => ((x % m) + m) % m;
const YARD = { cx: 200, cy: 150, z: 0.9, crowd: 0, jx: 300, up: 0, torch: 1, talk: 0, back: 0 };
const FORD = { cx: 200, cy: 150, z: 0.95, x: -70, ask: 0, say: 0, low: 0, q: 0 };
const START = {
  wall: { cx: 200, cy: 150, z: 1 }, yard: { ...YARD }, yardB: { ...YARD, crowd: 1, jx: 236 }, yardC: { ...YARD, crowd: 1, jx: 236, up: 0.4 }, gideon: { cx: 200, cy: 150, z: 1 }, alone: { cx: 200, cy: 150, z: 0.9 }, post: { cx: 200, cy: 150, z: 0.9 },
  shut: { cx: 200, cy: 150, z: 1.1 }, muster: { cx: 200, cy: 150, z: 0.95 }, fight: { cx: 200, cy: 140, z: 0.8, m: 0 },
  flee: { cx: 200, cy: 150, z: 0.9 }, ford: { ...FORD, x: -200 }, fordB: { ...FORD, x: 128 }, fordC: { ...FORD, x: 128, z: 1.6 }, line: { cx: 200, cy: 150, z: 0.9 }, ear: { cx: 200, cy: 150, z: 1.2 }, two: { cx: 200, cy: 150, z: 1 }, water: { cx: 200, cy: 160, z: 1 },
  judge: { cx: 200, cy: 150, z: 1 }, wallN: { cx: 200, cy: 150, z: 0.9 }, wallE: { cx: 200, cy: 150, z: 1 },
  wed: { cx: 200, cy: 150, z: 0.9 }, wedB: { cx: 200, cy: 150, z: 0.9 }, graveA: { cx: 200, cy: 150, z: 1 }, graveB: { cx: 200, cy: 150, z: 1 }, ride: { cx: 200, cy: 150, z: 0.85 }, graveC: { cx: 200, cy: 150, z: 1 }, tombs: { cx: 200, cy: 140, z: 0.85 }, coast: { cx: 200, cy: 140, z: 0.9, l: 0 },
};
export const BEATS = chain(START, [
  ['耶弗他的家很静', 'wall', 7, { cx: 190, cy: 146, z: 1.35 }],
  ['外面忽然吵了起来', 'yard', 8, { cx: 190, cy: 150, z: 1, crowd: 1, jx: 262 }],
  ['为什么不叫我们一起去', 'yard', 6, { cx: 110, cy: 158, z: 1.7, up: 0.6 }],
  ['从前，他们也这样堵过基甸', 'gideon', 7, { cx: 206, cy: 158, z: 1.3 }],
  ['我们要用火烧你的房子', 'yardB', 7, { cx: 136, cy: 130, z: 1.2, up: 1 }],
  ['耶弗他回头看了看那座房子', 'yardB', 7, { cx: 276, cy: 160, z: 1.7, back: 1, up: 0.4 }],
  ['我召过你们，你们没有', 'yardB', 6, { cx: 226, cy: 158, z: 2, back: 0, talk: 1 }],
  ['就把自己的命放在手掌里', 'alone', 8, { cx: 180, cy: 156, z: 1.25 }],
  ['你们今天为什么上来和我打仗', 'yardC', 6, { cx: 196, cy: 154, z: 1.35, talk: 1 }],
  ['从前对亚扪人的王，他派过', 'post', 8, { cx: 220, cy: 160, z: 1.25 }],
  ['以法莲人回了一句难听的', 'yardC', 6, { cx: 116, cy: 160, z: 2, talk: 0, up: 0.8 }],
  ['耶弗他年轻的时候', 'shut', 8, { cx: 176, cy: 160, z: 1.3 }],
  ['他召集了基列所有的人', 'muster', 7, { cx: 206, cy: 154, z: 1.15 }],
  ['河这边和河那边，本来是', 'fight', 8, { cx: 200, cy: 148, z: 1, m: 1 }],
  ['输了的人往家里跑', 'flee', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['能走过去的浅水只有几处', 'ford', 7, { cx: 250, cy: 154, z: 1.05 }],
  ['一个人跑过来，鞋丢了一只', 'ford', 8, { cx: 180, cy: 156, z: 1.25, x: 128, low: 0.6 }],
  ['你是以法莲人吗', 'fordB', 5, { cx: 224, cy: 158, z: 1.9, ask: 1 }],
  ['「不是。」', 'fordB', 5, { cx: 134, cy: 158, z: 2.2, ask: 0, say: 0.4 }],
  ['他长得和他们一样', 'fordB', 7, { cx: 176, cy: 146, z: 1.25, say: 0 }],
  ['守河的人叫他说一个词', 'ear', 7, { cx: 200, cy: 160, z: 1.5 }],
  ['那个人张开嘴，照着说了', 'fordC', 7, { cx: 134, cy: 152, z: 2.8, say: 1 }],
  ['就差这么一点点', 'water', 7, { cx: 200, cy: 176, z: 1.5 }],
  ['后面又跑来一个', 'line', 8, { cx: 190, cy: 154, z: 1.1 }],
  ['河水还是照样往南流', 'two', 8, { cx: 200, cy: 146, z: 0.9 }],
  ['耶弗他作士师，作了六年', 'judge', 7, { cx: 206, cy: 158, z: 1.3 }],
  ['他没有别的儿女', 'wallN', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['墙上那只手鼓，后来谁拿去了', 'wallE', 7, { cx: 224, cy: 132, z: 1.8 }],
  ['他家里热闹得很', 'wed', 8, { cx: 210, cy: 154, z: 1.1 }],
  ['再以后是押顿', 'ride', 9, { cx: 206, cy: 158, z: 1.05 }],
  ['山坡上的坟，多了一座', 'tombs', 7, { cx: 200, cy: 144, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { person, poly, limb, box, oval, glow, fade, put, lens, flat, sky, cam, tree, bush, rock, ridge, wash, blaze, soldier, oil, house, donkey, jar } = S;
  const veil = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(-1600, -900, 3800, 2400); } };
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  /** 远处走着的人，很小；c 衣服颜色 */
  const mini = (x, y, k, c, now, go = 1) => { const b = go ? Math.abs(Math.sin(now * 5 + x * 0.3)) * 1.2 * k : 0; for (const d of [-1, 1]) limb([[x + d * 2 * k, y - 5 * k], [x + d * 2 * k + (go ? Math.sin(now * 5 + x) * 2 * k * d : 0), y]], '#7a5238', 1.8 * k); box(x - 4 * k, y - 18 * k - b, 8 * k, 14 * k, c, 3 * k); oval(x, y - 21.5 * k - b, 3.4 * k, 3.8 * k, '#a26a44'); poly([[x - 4 * k, y - 21 * k - b], [x - 2 * k, y - 25.6 * k - b], [x + 3 * k, y - 25 * k - b], [x - k, y - 21 * k - b], [x - 4 * k, y - 16 * k - b]], '#3a2622'); };
  /** 骑驴的人，头朝右 */
  const rider = (who, x, y, k, now, o = {}) => { donkey(x, y, k * 1.1, now, { go: 1, c: '#a89a92' }); person(who, x - 2, y - 30 * k, { k: k * 0.88, sit: 1, seat: 12, breath: br(now, x), h1: [20, -36], ...o }); };
  /** 山坡上的石坟：洞口和滚石 */
  const tomb = (x, y, k, c = '#b09a84', d = '#947e6a') => put(x, y, k, () => { poly([[-76, 4], [-60, -46], [-20, -74], [26, -70], [62, -40], [80, 4]], c); poly([[26, -70], [62, -40], [80, 4], [40, 4]], d); box(-26, -38, 40, 42, '#3a2a30', 14); box(12, -36, 38, 38, '#cbb79c', 19); limb([[24, -28], [36, -10]], '#ae9880', 2); });
  /** 手鼓，和第 11 章同一只 */
  const drum = (x, y, k = 1, rot = 0) => put(x, y, k, () => { for (const [u, c] of [[-9, '#c2566a'], [-3, '#e9c878'], [3, '#6d8c79']]) limb([[u, 11], [u - 2, 21]], c, 2); oval(0, 0, 15, 15, '#7a4a2a'); oval(1, -0.6, 12.4, 12.6, '#ecd9b0'); poly([[-9, -6], [2, -11], [7, -9], [-8, 1]], 'rgba(255,250,232,.55)'); }, rot);
  const torch = (x, y, now) => { limb([[x, y + 34], [x, y]], '#6b4530', 4); blaze(x, y + 2, 15, 26, now); };
  const spear = (x, y, h) => { limb([[x, y], [x, y - h]], '#8a5a34', 2.8); poly([[x - 4, y - h + 2], [x, y - h - 15], [x + 4, y - h + 2]], '#c9d0da'); };
  /** 耶弗他家的正面：门在 x 290–346，和第 11 章一样 */
  const front = (lit) => {
    const c = '#6f6480', d = '#57506c'; box(244, 78, 270, 164, c); box(236, 68, 286, 13, d, 2); for (let n = 0; n < 16; n++) { const x = 250 + RN[n + 20] * 230, y = 98 + RN[n + 40] * 130; if (x < 262 || (x > 358 && !(x > 370 && y < 172))) box(x, y, 20, 6, 'rgba(40,30,60,.2)', 2); }
    box(384, 128, 34, 34, '#5f4a48', 2); box(388, 132, 26, 26, lit ? '#ffd28a' : '#2a2036', 1); limb([[401, 132], [401, 158]], '#5f4a48', 2.4); box(280, 112, 76, 11, '#6b4a3a', 2); box(290, 126, 56, 116, '#6b4538'); for (let n = 1; n < 4; n++) limb([[290 + n * 14, 128], [290 + n * 14, 240]], '#523328', 1.8); box(290, 146, 56, 5, '#523328'); box(290, 214, 56, 5, '#523328'); oval(299, 186, 2.8, 2.8, '#e8cf9a'); box(278, 240, 80, 6, '#7a6a78', 2);
  };
  const yard = ({ now, p }) => {
    const v = cam(p, now), c = p.crowd, o = lerp(230, 0, c), go = c > 0.02 && c < 0.97; sky('night', v, now, { sun: [330, 20, 10], hills: ['#262c52', '#1f2444'] });
    lens(v, 1, () => {
      flat(236, '#4c4660'); poly([[286, 245], [352, 245], [300, 272], [-1500, 330], [-1500, 268], [120, 256]], '#5b5470'); front(1);
      glow(60 - o, 200, 230, 0.45 * c, '255,150,80'); for (let n = 0; n < 18; n++) { const x = 60 - n * 17 - o, y = 240 + (n % 2) * 4; soldier(x, y, 2, EC[n % 3], '#8f5c3c'); if (n % 4 === 1) { oval(x + 6, y - 52, 2.6, 5, '#ffb45a'); glow(x + 6, y - 52, 18, 0.7, '255,160,80'); } }
      const u = p.up; [['ephraim2', 42], ['ephraim', 84], ['ephraim2', 126], ['ephraim', 164]].forEach(([w, x], i) => { const X = x - o, wv = Math.sin(now * 4.5 + i * 2) * 5 * u, t = i % 2 === 1; if (t) torch(X + 26, 258 - lerp(70, 104, u) - 8 + wv, now + i); person(w, X, 258 + (i % 2) * 5, { face: 1, step: go ? now * 6 + i : null, lean: 0.07 * u, breath: br(now, i), h1: t ? [26, lerp(-64, -98, u) + wv] : u > 0.3 ? [28, -72 + wv] : [16, -46] }); });
      const b = p.back > 0.5, t = p.talk; person('jephthah', p.jx, 256, { face: b ? 1 : -1, breath: br(now, 5), nod: b ? 0.02 : -0.03, h1: t > 0.05 ? [lerp(12, 31, t), lerp(-44, -62, t) + Math.sin(now * 2.2) * 3 * t] : null });
    });
  };
  const room = (now, night, d) => ({ v }) => { wash(night ? ['#2f2436', '#44303c', '#573c40'] : ['#7a5a52', '#8c6a5c', '#9c7a66']); lens(v, 1, () => { box(-1600, 236, 3600, 800, night ? '#40303a' : '#6b4a40'); for (let k = -6; k < 11; k++) box(k * 130 - 50, -400, 12, 440, night ? '#3a2a34' : '#6b4a42'); box(-1600, 34, 3600, 12, night ? '#32242e' : '#5f4038'); box(300, 88, 52, 52, '#4a342e', 3); box(305, 93, 42, 42, night ? '#1c2250' : '#e8c08a', 2); if (night) for (let k = 0; k < 7; k++) oval(308 + RN[k] * 36, 96 + RN[k + 9] * 32, 1, 1, '#f2edff'); limb([[326, 93], [326, 135]], '#4a342e', 2.4); limb([[232, 104], [232, 112]], '#3a2620', 3); if (d) put(0, 0, 1, () => { limb([[232, 108], [226, 122]], '#d9c49a', 1.6); limb([[232, 108], [239, 122]], '#d9c49a', 1.6); drum(232, 134, 1.05, 0); }); else oval(232, 134, 15, 15, night ? 'rgba(255,230,200,.07)' : 'rgba(255,236,206,.26)'); jar(372, 238, 0.95); }); };
  const cot = (x) => { box(x, 222, 84, 9, '#6b4530', 2); box(x + 6, 230, 7, 14, '#523328'); box(x + 70, 230, 7, 14, '#523328'); };
  // ── 渡口：左边是基列的岸，右边过了河是以法莲。跑的人从左来 ──
  const river = (now, x0 = 236) => { poly([[x0, 238], [1900, 230], [1900, 1100], [x0 - 60, 1100]], '#4f8a9c'); for (let n = 0; n < 22; n++) { const x = x0 + 8 + n * 22 + Math.sin(now + n) * 5, y = 246 + (n % 5) * 9; limb([[x, y], [x + 16, y]], 'rgba(230,244,242,.45)', 1.8); } for (const [x, y, k] of [[x0 + 50, 256, 0.5], [x0 + 94, 252, 0.45], [x0 + 140, 256, 0.5]]) rock(x, y, k, '#a59a8e', '#887c72'); };
  const bank = (v, now, far = 1) => { sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8a6070', '#6f4c60'] }); lens(v, 0.8, () => { if (far) { ridge(214, 9, '#8f7a5c', 0.014, 2); for (const [x, k] of [[330, 0.4], [366, 0.34]]) house(x, 212, k, 0.8, '#c9a884', '#a88a68'); } }); };
  const runner = (who, x, y, now, o = {}) => person(who, x, y, { face: 1, step: now * 8, lean: 0.28, h1: [22, -58], h2: [-16, -46], breath: br(now * 3, x), ...o });
  const ford = ({ now, p, B }) => {
    const v = cam(p, now), mv = Math.abs(p.x - B.p.x) > 4, a = p.ask, t = p.say, X = p.x; bank(v, now);
    lens(v, 1, () => {
      flat(230, '#a88a60'); river(now); for (let n = 0; n < 7; n++) S.bush(-120 + n * 40, 236, 0.6 + RN[n] * 0.3, '#7a8054');
      person('gil2', 262, 246, { face: -1, k: 0.95, breath: br(now, 1), h1: [15, -56] }); spear(247, 248, 118); person('gil2', 334, 250, { face: -1, k: 0.95, breath: br(now, 3), h1: [15, -56] }); spear(319, 252, 118);
      person('gil', 214, 260, { face: -1, breath: br(now, 2), h1: a > 0.05 ? [lerp(12, 32, a), lerp(-46, -66, a) + Math.sin(now * 2.4) * 3 * a] : [15, -56] }); if (a < 0.05) spear(199, 262, 122);
      if (X > -100) { const w = p.low * (mv ? 0 : 1); if (mv) runner('ephraim', X, 262, now); else person('ephraim', X, 262, { face: 1, lean: 0.1 + 0.2 * w, nod: 0.16 * w - 0.05 * t, breath: Math.sin(now * 4) * 1.3, h1: t > 0.6 ? [22, -52] : w > 0.1 ? [16, -30] : [14, -46], h2: w > 0.1 ? [10, -28] : null }); if (t > 0.6) for (let n = 0; n < 4; n++) { const u = mod(now * 0.7 + n / 4); oval(X + 24 + u * 26, 182 - u * 5 + Math.sin(u * 7) * 2, 1.9 * (1 - u) + 0.5, 1.5 * (1 - u) + 0.4, `rgba(255,236,200,${0.8 * (1 - u)})`); } }
      put(54, 268, 1, () => { oval(0, 0, 9, 3.6, '#7a5238'); limb([[-2, -3], [4, -4]], '#d9b98a', 1.6); }, -0.2);
    });
  };
  /** 送葬以后的一座坟，几个人站着 */
  const grave = (kind, c, d, hills, who) => ({ now, p }) => { const v = cam(p, now); sky(kind, v, now, { sun: [kind === 'dawn' ? 70 : 330, 120, 15], hills }); lens(v, 1, () => { flat(228, d); tree(c ? 350 : 40, 238, 1.25, '#7a8a5a', '#62704a'); tomb(200, 246, c ? 1.25 : 1.1, c ? '#b9a690' : '#a99a94', c ? '#9a8872' : '#8a7c78'); who.forEach(([w, x, f], i) => person(w, x, 258 + (i % 2) * 5, { face: f, nod: 0.26, breath: br(now, i), h1: [14, -46], h2: [16, -44] })); for (let n = 0; n < 5; n++) { const u = mod(now * 0.07 + n / 5); put(60 + n * 70 + Math.sin(u * 7) * 12, 120 + u * 140, 1, () => oval(0, 0, 4.4, 1.9, '#c9a05a'), now + n); } }); };

  return {
    yard, yardB: yard, yardC: yard, ford, fordB: ford, fordC: ford,
    wall({ now, p }) { const v = cam(p, now); room(now, 0, 1)({ v }); lens(v, 1, () => { cot(92); person('jephthah', 136, 252, { face: 1, sit: 1, seat: 28, nod: 0.24, breath: br(now), h1: [20, -42], h2: [24, -40] }); poly([[306, 236], [348, 236], [260, 290], [180, 290]], 'rgba(255,220,160,.16)'); }); },
    wallN({ now, p }) { const v = cam(p, now); room(now, 1, 1)({ v }); lens(v, 1, () => { cot(92); limb([[196, 244], [196, 190]], '#6b4530', 4); oil(196, 190, 0.95, now); person('jephthah', 128, 252, { face: 1, sit: 1, seat: 28, nod: 0.36, breath: br(now), h1: [22, -40], h2: [26, -38] }); box(236, 222, 46, 20, '#6b4530', 3); oval(258, 220, 11, 3.4, '#b0653a'); }); },
    wallE({ now, p }) { const v = cam(p, now); room(now, 0, 0)({ v }); lens(v, 1, () => { cot(92); poly([[306, 236], [348, 236], [260, 290], [180, 290]], 'rgba(255,220,160,.16)'); for (let n = 0; n < 12; n++) { const u = mod(now * 0.05 + RN[n]); oval(180 + n * 13 + Math.sin(u * 6) * 8, 100 + u * 130, 1.1, 1.1, 'rgba(255,240,206,.6)'); } }); },
    /** 第 8 章的那条路：基甸说完，他们往两边让 */
    gideon({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 140, 16], hills: ['#a0687a', '#83546c'] }); lens(v, 1, () => { flat(226, '#a8806a'); poly([[-1500, 250], [1900, 238], [1900, 268], [-1500, 292]], '#c9a07c'); for (let n = 0; n < 12; n++) soldier(20 - n * 16, 250 + (n % 2) * 6, 1.8, COAT[n % 5], '#8f5c3c'); person('gideon', 126, 262, { face: 1, breath: br(now), h1: [28, -56 + Math.sin(now * 2) * 3], h2: [20, -50] }); const u = 0.5 + 0.5 * Math.sin(now * 0.5); [['ephraim', 206, 0], ['ephraim2', 248, 1], ['ephraim', 292, 0], ['ephraim2', 336, 1]].forEach(([w, x, d], i) => person(w, x, d ? 278 + u * 3 : 238 - u * 3, { face: -1, k: d ? 1.04 : 0.92, breath: br(now, i), nod: 0.14 })); }); },
    /** 他一个人冲在前头 */
    alone({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [90, 90, 15], hills: ['#a0788a', '#8a6a78'] }); lens(v, 0.7, () => { flat(210, '#a08466'); for (let n = 0; n < 24; n++) soldier(210 + (n % 12) * 18, 212 + Math.floor(n / 12) * 9, 1.2, '#5a3a78', '#a0653f'); }); lens(v, 1, () => { flat(230, '#b59672'); for (let n = 0; n < 6; n++) { const x = mod(n * 130 - now * 90, 780) - 230; (n % 2 ? bush : rock)(x, 250, 0.7); } for (let n = 0; n < 9; n++) soldier(-60 - n * 14, 252 + (n % 2) * 7 - Math.abs(Math.sin(now * 7 + n)) * 3, 1.9, GC[n % 3], '#8f5c3c'); person('jephthah', 172, 264, { face: 1, step: now * 8, lean: 0.3, h1: [30, -78], h2: [-18, -48] }); put(200, 182, 1, () => { poly([[2, -2.4], [38, -3.4], [48, 0], [38, 2.6], [2, 2.4]], '#c9d0da'); limb([[1, -6], [1, 6]], '#b98a4a', 3.4); }, -0.5); S.dust(268, now * 4, 0.16); }); },
    /** 使者跑去又跑回 */
    post({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [90, 36, 13], hills: ['#a5b295', '#8fa37c'] }); lens(v, 0.6, () => ridge(206, 18, '#a9a672', 0.012, 2)); lens(v, 1, () => { flat(226, '#c4aa70'); poly([[-1500, 250], [1900, 240], [1900, 266], [-1500, 284]], '#e0c890'); person('jephthah', 88, 260, { face: 1, breath: br(now), h1: [30, -62] }); for (const [w, x, o] of [['servant', 206, 0], ['man2', 258, 1.4]]) { person(w, x, 264, { face: 1, step: now * 6 + o, lean: 0.16, h1: [18, -58] }); } limb([[224, 208], [236, 204]], '#ecd9b0', 5); for (let n = 0; n < 5; n++) box(368 + n * 26, 176, 16, 12, '#8c6f86'); box(364, 186, 300, 56, '#8c6f86'); box(400, 204, 28, 38, '#5a4258'); }); },
    /** 第 11 章的那扇门 */
    shut({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 140, 16], hills: ['#8a5570', '#6d4560'] }); lens(v, 1, () => { flat(236, '#a8866a'); box(-300, 78, 370, 164, '#cfb18a'); box(-310, 68, 388, 13, '#ad8e66', 2); box(8, 122, 56, 120, '#8a5836'); for (let n = 1; n < 4; n++) limb([[8 + n * 14, 124], [8 + n * 14, 240]], '#6d4327', 1.8); box(2, 112, 68, 11, '#8a5f3c', 2); oval(56, 184, 2.8, 2.8, '#e8cf9a'); poly([[6, 245], [70, 245], [1900, 300], [1900, 262]], '#c9a580'); for (let n = 0; n < 5; n++) { const x = mod(n * 90 - now * 50, 450) + 100; rock(x, 274, 0.4); } person('jephthah', 200, 262, { face: 1, step: now * 6.4, lean: 0.24, h1: [20, -58], h2: [-16, -46] }); }); },
    /** 基列的人都来了 */
    muster({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 100, 15], hills: ['#a0788a', '#8a6a78'] }); lens(v, 1, () => { flat(224, '#a08a62'); for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) soldier(-150 + n * 27 + r * 9, 232 + r * 7, 1.6 + r * 0.14, GC[(n + r) % 3], '#8f5c3c'); S.banner(60, 240, 92, '#c98a4a', now); S.banner(330, 240, 92, '#c98a4a', now, -1); rock(200, 256, 1.6); person('jephthah', 200, 236, { face: 1, breath: br(now), h1: [24, -88 + Math.sin(now * 2) * 3] }); [['gil', 78, 1], ['gil2', 118, 1], ['e1', 40, 1], ['gil', 284, -1], ['gil2', 326, -1], ['e2', 364, -1]].forEach(([w, x, f], i) => { person(w, x, 270 + (i % 2) * 4, { face: f, breath: br(now, i), h1: [15, -56] }); if (i !== 2 && i !== 5) spear(x + 15 * f, 270, 118); }); }); },
    /** 两边撞在一起：只画矛和尘土 */
    fight({ now, p }) { const v = cam(p, now), m = p.m; sky('dusk', v, now, { sun: [200, 120, 18], hills: ['#8a5060', '#6b3f50'] }); lens(v, 1, () => { flat(224, '#8f6a52'); for (let r = 0; r < 4; r++) for (let n = 0; n < 13; n++) { const b = Math.abs(Math.sin(now * 7 + n + r * 2)) * 3, o = lerp(150, 6, m); soldier(196 - o - n * 19 + (r % 2) * 8, 230 + r * 12 - b, 1.7 + r * 0.16, GC[(n + r) % 3], '#8f5c3c'); soldier(204 + o + n * 19 - (r % 2) * 8, 230 + r * 12 - b, 1.7 + r * 0.16, EC[(n + r) % 3], '#8f5c3c'); } for (let n = 0; n < 16; n++) { const x = 130 + n * 9 + Math.sin(now * 6 + n) * 5, a = Math.sin(now * 5 + n * 1.7) * 0.5 + (n % 2 ? 0.7 : -0.7); put(x, 240 + (n % 3) * 6, 1, () => { limb([[0, 0], [0, -62]], '#d8b777', 2); poly([[-3, -62], [0, -74], [3, -62]], '#cfd6da'); }, a * m); } S.dust(246, now * 4, 0.3 * m); S.dust(262, now * 3 + 2, 0.24 * m); }); },
    /** 往河边跑 */
    flee({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8a6070', '#6f4c60'] }); lens(v, 0.7, () => { flat(212, '#8f7458'); limb([[-600, 226], [900, 222]], '#6f98a4', 6); }); lens(v, 1, () => { flat(230, '#a88a60'); for (let n = 0; n < 6; n++) { const x = mod(n * 130 - now * 100, 780) - 230; (n % 2 ? bush : rock)(x, 246, 0.8); } for (let n = 0; n < 14; n++) soldier(-120 + n * 34, 244 - Math.abs(Math.sin(now * 8 + n)) * 3, 1.6, EC[n % 3], '#8f5c3c'); [['ephraim2', 70, 0], ['ephraim', 144, 1], ['ephraim2', 222, 2], ['ephraim', 300, 3]].forEach(([w, x, o]) => runner(w, x + Math.sin(now + o) * 5, 264 + (o % 2) * 8, now + o * 0.4)); for (const [x, r] of [[30, 1.4], [186, 1.7]]) put(x, 280, 1, () => { limb([[0, 0], [0, -60]], '#8a5a34', 2.6); poly([[-4, -60], [0, -74], [4, -60]], '#c9d0da'); }, r); S.dust(272, now * 4, 0.16); }); },
    /** 麦穗 */
    ear({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [300, 60, 16], hills: ['#b9b27a', '#a59d64'] }); lens(v, 1, () => { flat(224, '#d9b65e'); S.wheat(-460, 860, 250, 56, now); S.wheat(-460, 860, 300, 80, now + 2); put(200, 292, 1, () => { limb([[0, 0], [-3, -60], [4, -122]], '#b98f3a', 4); poly([[-1, -40], [-34, -62], [-52, -56], [-30, -52]], '#a9963f'); for (let n = 0; n < 7; n++) for (const d of [-1, 1]) { const y = -118 - n * 11, x = 4 + n * 0.9; put(x + d * 7, y, 1, () => { oval(0, 0, 5, 9, '#f0c75c'); limb([[0, -7], [d * 7, -26]], '#e0b04a', 1.3); }, d * 0.5); } oval(11, -198, 5, 10, '#f0c75c'); limb([[11, -206], [13, -228]], '#e0b04a', 1.3); }, Math.sin(now * 1.2) * 0.06); }); },
    /** 河水、一只鞋、一条头巾 */
    water({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 16], hills: ['#8a6070', '#6f4c60'] }); lens(v, 1, () => { flat(206, '#8f7458'); poly([[-1500, 218], [1900, 212], [1900, 262], [-1500, 266]], '#4f8a9c'); for (let n = 0; n < 24; n++) { const x = -260 + mod(n * 44 + now * 24, 920), y = 222 + (n % 5) * 8; limb([[x, y], [x + 20, y]], 'rgba(230,244,242,.5)', 1.8); } const X = 200 + Math.sin(now * 0.6) * 14; put(X, 236 + Math.sin(now * 2) * 1.6, 1, () => { oval(0, 0, 17, 5, '#d9cf9a'); oval(-7, -3, 9, 4.6, '#e6deb4'); oval(7, -2, 8, 4, '#cdc28a'); poly([[13, -1], [34, 2], [30, 7], [12, 3]], '#d9cf9a'); limb([[-15, 0], [0, 2.4], [16, 0.6], [31, 4]], '#546a36', 2); }); poly([[-1500, 262], [140, 256], [260, 262], [1900, 258], [1900, 1100], [-1500, 1100]], '#a88a60'); put(148, 274, 1.3, () => { oval(0, 0, 10, 4, '#7a5238'); oval(-1, -1.4, 6, 2, '#5a3a28'); limb([[-2, -3], [5, -4]], '#d9b98a', 1.8); }, -0.12); for (let n = 0; n < 5; n++) oval(180 + n * 20, 272 + (n % 2) * 6, 5, 2, '#8c7048'); for (const x of [300, 60]) { bush(x, 264, 0.8, '#7a8054'); } }); },
    /** 一个接一个，都要说那个词 */
    line({ now, p }) { const v = cam(p, now); bank(v, now); lens(v, 1, () => { flat(230, '#a88a60'); river(now, 268); person('gil2', 300, 248, { face: -1, k: 0.95, breath: br(now, 1), h1: [15, -56] }); spear(285, 250, 118); person('gil', 254, 262, { face: -1, breath: br(now, 2), h1: [30, -64 + Math.sin(now * 2.4) * 3] }); person('ephraim2', 196, 264, { face: 1, breath: Math.sin(now * 4) * 1.2, h1: [22, -52], nod: 0.08 }); person('ephraim', 146, 262, { face: 1, breath: Math.sin(now * 4 + 1) * 1.2, h1: [13, -46], nod: 0.2 }); for (const [w, x, o] of [['ephraim2', 84, 0], ['ephraim', 26, 0.7], ['ephraim2', -40, 1.5]]) runner(w, x + Math.sin(now * 0.8 + o) * 6, 264, now + o); for (let n = 0; n < 9; n++) soldier(-80 - n * 20, 252, 1.7, EC[n % 3], '#8f5c3c'); }); },
    /** 傍晚的约旦河，两边的村子都亮着灯 */
    two({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6d4c68', '#563c58'] }); lens(v, 1, () => { flat(208, '#6f5f58'); poly([[196, 206], [208, 206], [240, 236], [210, 262], [300, 330], [520, 1100], [-120, 1100], [92, 330], [140, 262], [176, 236]], '#5f8fa4'); for (let n = 0; n < 16; n++) { const u = mod(now * 0.07 + n / 16), y = 210 + u * 110, w = 6 + u * 52; limb([[200 - w * 0.6 + Math.sin(n * 3) * w * 0.4, y], [200 + Math.sin(n * 3) * w * 0.4 + w * 0.2, y]], `rgba(230,240,246,${0.5 * Math.sin(Math.PI * u)})`, 1 + u * 1.6); } for (const [x, y, k] of [[20, 236, 0.7], [66, 230, 0.55], [-60, 246, 0.9], [330, 230, 0.55], [376, 238, 0.7], [450, 248, 0.9]]) house(x, y, k, 0.8, '#8f7a78', '#756264'); person('woman', 76, 268, { face: 1, k: 0.9, breath: br(now), nod: 0.1, h1: [16, -56] }); person('woman2', 336, 268, { face: -1, k: 0.9, breath: br(now, 1), nod: 0.1, h1: [16, -56] }); person('child', 358, 270, { face: -1, k: 0.54, breath: br(now, 2) }); }); },
    /** 士师耶弗他断案 */
    judge({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [90, 36, 13], hills: ['#a5b295', '#8fa37c'] }); lens(v, 1, () => { flat(226, '#bfa56e'); for (const [x, k] of [[-40, 1], [40, 0.85], [420, 1]]) house(x, 236, k, 0, '#d9bf95', '#bb9d70'); tree(300, 238, 1.7, '#7a9468', '#617b52'); box(236, 236, 58, 18, '#a08c78', 4); person('jephthah', 262, 256, { face: -1, sit: 1, seat: 22, breath: br(now), nod: 0.08, h1: [24, -48] }); person('e2', 330, 260, { face: -1, breath: br(now, 1) }); person('man', 170, 260, { face: 1, breath: br(now, 2), h1: [26, -58 + Math.sin(now * 2) * 3] }); person('woman', 126, 262, { face: 1, breath: br(now, 3) }); person('gil', 82, 262, { face: 1, breath: br(now, 4) }); }); },
    /** 以比赞家：院子里全是孩子 */
    wed({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 36, 14], hills: ['#a5b295', '#8fa37c'] }); lens(v, 1, () => { flat(228, '#c9ab78'); box(120, 92, 260, 150, '#dcc298'); box(110, 82, 280, 13, '#bb9d70', 2); for (const x of [146, 316]) { box(x, 126, 32, 30, '#6b4a34', 2); } box(218, 148, 60, 94, '#5a3a28'); for (let n = 0; n < 9; n++) { const x = 118 + n * 34; limb([[x, 92], [x + 17, 102], [x + 34, 92]], '#c2566a', 2); poly([[x + 12, 99], [x + 22, 99], [x + 17, 108]], n % 2 ? '#f0c46a' : '#5f9a94'); } person('ibzan', 248, 246, { face: -1, breath: br(now), h1: [24, -88 + Math.sin(now * 3) * 4], h2: [14, -80] }); const T = [['child', 30, 0.6], ['g1', 64, 0.92], ['child', 98, 0.52], ['brother', 132, 0.95], ['g2', 172, 0.9], ['child', 206, 0.6], ['servant', 304, 0.95], ['child', 336, 0.54], ['g1', 368, 0.92], ['brother2', 404, 0.95]]; T.forEach(([w, x, k], i) => { const j = Math.abs(Math.sin(now * 4 + i * 1.3)) * (k < 0.7 ? 7 : 2.5); person(w, x, 266 + (i % 2) * 6 - j, { k, face: i % 2 ? -1 : 1, step: k < 0.7 ? now * 6 + i : null, breath: br(now, i), h1: i % 3 === 0 ? [18, -88] : null }); }); drum(56, 176, 0.8, Math.sin(now * 8) * 0.1); }); },
    /** 送亲的往外走，迎亲的往里进 */
    wedB({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 140, 16], hills: ['#a0687a', '#83546c'] }); lens(v, 1, () => { flat(222, '#b98f6c'); box(150, 96, 100, 142, '#d9b894'); box(142, 86, 116, 13, '#b9946e', 2); box(174, 146, 52, 92, '#ffd28a'); glow(200, 190, 90, 0.4, '255,200,120'); poly([[-1500, 246], [1900, 246], [1900, 288], [-1500, 288]], '#d9b48c'); const d = Math.sin(now * 5) * 3; [['brother', 250, 1], ['bride2', 292, 1], ['g1', 336, 1], ['servant', 380, 1]].forEach(([w, x, f], i) => person(w, x, 254, { k: 0.92, face: f, step: now * 4 + i, breath: br(now, i), h1: i === 2 ? [16, -80 + d] : null })); drum(351, 178, 0.8, 0.1); [['g2', 34, 1], ['bride', 82, 1], ['brother2', 126, 1], ['child', 158, 1]].forEach(([w, x, f], i) => person(w, x, 280, { k: w === 'child' ? 0.6 : 1, face: f, step: now * 4 + i + 1, breath: br(now, i), h1: i === 0 ? [16, -86 - d] : null })); drum(50, 192, 0.9, -0.1); torch(142, 178, now); }); },
    graveA: grave('dusk', 1, '#8f8a5c', ['#8a6478', '#6d5068'], [['g1', 60, 1], ['brother', 96, 1], ['g2', 316, -1], ['servant', 352, -1]]),
    graveB: grave('dawn', 0, '#8a9468', ['#a08a98', '#8a8a78'], [['man', 84, 1]]),
    /** 押顿的坟在远处，驴都站着，背上没有人 */
    graveC({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a5a70', '#644860'] }); lens(v, 1, () => { flat(222, '#9a8458'); tomb(330, 238, 0.7, '#a99a94', '#8a7c78'); [[20, 246, 0.8, 0], [96, 250, 0.9, 1], [180, 246, 0.85, 0], [268, 252, 0.92, 1]].forEach(([x, y, k, d], i) => donkey(x, y, k, now + i, { c: d ? '#8f8078' : '#a89a92' })); [[60, 270, 1.05, 1], [160, 274, 1.1, 0]].forEach(([x, y, k, d], i) => donkey(x, y, k, now + i, { c: d ? '#8f8078' : '#a89a92' })); person('brother2', 232, 272, { face: 1, nod: 0.24, breath: br(now), h1: [14, -46], h2: [16, -44] }); }); },
    /** 押顿家的七十头驴 */
    ride({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [90, 36, 13], hills: ['#a5b295', '#8fa37c'] }); lens(v, 0.8, () => { flat(214, '#c4aa70'); for (let n = 0; n < 11; n++) house(-150 + n * 58, 224, 0.9 + (n % 3) * 0.1, 0, n % 2 ? '#d9bf95' : '#cdb083', n % 2 ? '#bb9d70' : '#ab8c60'); }); lens(v, 1, () => { flat(234, '#d3b985'); for (let n = 0; n < 11; n++) { const x = -170 + n * 52 + mod(now * 10, 52), y = 246; donkey(x, y, 0.6, now + n, { go: 1, c: n % 2 ? '#a89a92' : '#8f8078' }); mini(x - 1, y - 12, 1.08, COAT[n % 5], now, 0); } const W = ['brother', 'joshua', 'man', 'servant', 'reuben', 'brother2']; W.forEach((w, i) => rider(w, -120 + i * 92 + Math.sin(now * 0.8 + i) * 4, 280, i % 2 ? 0.86 : 0.98, now + i)); rider('abdon', 420, 280, 1, now + 8); S.dust(284, now * 3, 0.14); }); },
    /** 山坡上一座又一座坟 */
    tombs({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 120, 16], hills: ['#8a6478', '#6d5068'] }); lens(v, 1, () => { const L = [['#8a7a62', 206], ['#93845f', 226], ['#9c8d5c', 250]]; L.forEach(([c, y], r) => { ridge(y, 9, c, 0.013, r * 2.2); for (let n = 0; n < 3; n++) tomb(50 + n * 128 + (r % 2) * 56, y + 6, 0.34 + r * 0.13, '#b9a690', '#9a8872'); }); person('elder', 116, 284, { face: 1, breath: br(now), nod: 0.14 }); S.staff(132, 230, 54); person('child', 150, 284, { face: 1, k: 0.58, breath: br(now, 1), h1: [20, -58] }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
