// 《约书亚记》第 14 章，「讲成故事」的写法：八十五岁的迦勒走到老朋友面前，不等抽签，要那座最难的山；四十五年前，让全营哭了一夜的就是它。
// 镜头：p 里的 cx、cy、z。约书亚在左，迦勒从右边走来；那座山一直在右边远处。迦勒的头发跟着年纪走：calebyoung → calebgrey → caleb。
// 四十五年前的事是回想：摩西、十二个人、葡萄、哭了一夜的营。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';

const col = (q, top, shade, sash, more = {}) => ({ ...q, cloth: top, top, shade, sash, ...more });
const MORE = {
  ...JOSHUA_FOLK, calebgrey: { ...FOLK.caleb, hair: '#8f867c', beard: '#8f867c' },
  chief1: col(FOLK.elder, '#7f93a0', '#61747f', '#4a4038', { wrap: '#e6e4da', band: '#4a4038' }), chief2: col(FOLK.brother2, '#8a5a6a', '#6b4351', '#e6d3a0'), chief3: col(FOLK.brother, '#b08a4a', '#8a6a36', '#5a3a2a', { wrap: '#efe3c4', band: '#8a6a36' }),
  lad1: col({ ...FOLK.man, beard: undefined }, '#a8674a', '#834d36', '#e6d3a0', { gown: 0 }), lad2: col({ ...FOLK.man, skin: '#b07850', beard: undefined, hair: '#4a3024' }, '#5f7486', '#475a69', '#d9b060', { gown: 0 }), lad3: col({ ...FOLK.brother, beard: undefined }, '#8a8a52', '#6a6a3c', '#e6d3a0', { gown: 0 }),
  son: col({ ...FOLK.man, skin: '#96603c', hair: '#3a2a22', beard: '#3a2a22' }, '#7a7a4a', '#5e5e36', '#e6d3a0', { gown: 0 }), anak: col({ ...FOLK.man, skin: '#a26a44', hair: '#1a1216', beard: '#1a1216' }, '#7a4038', '#5c2f2a', '#d9a24a', { gown: 0, turban: '#4a3a4a', edge: '#e0b060' }),
};

const FACE = { cx: 200, cy: 150, z: 1.2, plant: 0, point: 0 }, RISE = { cx: 200, cy: 150, z: 1, walk: 0, up: 0 }, LOTS = { cx: 200, cy: 150, z: 0.95 }, SAND = { cx: 200, cy: 150, z: 1 };
const START = {
  lots: LOTS, exodus: SAND, bag: { cx: 200, cy: 150, z: 1.1, draw: 0 }, east: { cx: 200, cy: 150, z: 0.95 }, lotsB: LOTS, rise: RISE, face: FACE, faceB: { ...FACE, z: 1.5 },
  twelve: SAND, giants: { cx: 200, cy: 140, z: 0.85 }, giantsB: { cx: 200, cy: 140, z: 0.85 }, grapes: SAND, report: { ...SAND, two: 0 }, weep: SAND, reportB: { ...SAND, two: 1 }, oath: { ...SAND, vow: 0 }, sole: { cx: 200, cy: 150, z: 1 },
  turn: SAND, years: SAND, empty: SAND, fire: SAND, again: SAND, lads: { ...FACE, cx: 300 }, ask: { ...FACE, plant: 0 }, hebron: { cx: 200, cy: 150, z: 0.9 }, hebronB: { cx: 200, cy: 150, z: 1.2 }, askB: { ...FACE, plant: 1, point: 1 },
  bless: { cx: 200, cy: 150, z: 1.1, hand: 0 }, trek: SAND, steep: SAND, top: { cx: 200, cy: 150, z: 1, bare: 0, kid: 0 }, bagB: { cx: 200, cy: 150, z: 1.1, draw: 0 },
};
export const BEATS = chain(START, [
  ['吉甲的营里，天刚亮', 'lots', 7, { cx: 200, cy: 148, z: 0.9 }],
  ['为了这一天，他们的父母', 'exodus', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['前面坐着三种人', 'lotsB', 7, { cx: 130, cy: 170, z: 1.6 }],
  ['地是「用抽签的办法分的」', 'bag', 7, { cx: 200, cy: 166, z: 1.4, draw: 1 }],
  ['有两个半支派已经在河东边', 'east', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['剩下的人都伸着脖子等', 'lotsB', 6, { cx: 320, cy: 172, z: 1.6 }],
  ['第一支签还没摸出来', 'rise', 6, { cx: 260, cy: 154, z: 1.1, walk: 0.3 }],
  ['走在最前面的是一个老人', 'rise', 7, { cx: 300, cy: 156, z: 2, walk: 0.45 }],
  ['那袋签就放在地上', 'rise', 6, { cx: 222, cy: 226, z: 2.5, walk: 0.75 }],
  ['约书亚认出了他', 'rise', 6, { cx: 150, cy: 160, z: 1.7, walk: 1, up: 1 }],
  ['当年从埃及出来、能打仗', 'face', 7, { cx: 200, cy: 154, z: 2.1 }],
  ['迦勒说起一件旧事', 'face', 7, { cx: 232, cy: 152, z: 1.5 }],
  ['那一年，迦勒「四十岁」', 'twelve', 7, { cx: 200, cy: 156, z: 1.2 }],
  ['他们翻过山，看见了大城', 'giants', 7, { cx: 220, cy: 142, z: 1.05 }],
  ['他们也看见了葡萄', 'grapes', 7, { cx: 200, cy: 168, z: 1.6 }],
  ['回到营里，十个人说', 'report', 7, { cx: 180, cy: 156, z: 1.2 }],
  ['那天夜里，全营都在哭', 'weep', 7, { cx: 200, cy: 152, z: 1.1 }],
  ['只有两个人说，上得去', 'reportB', 7, { cx: 300, cy: 156, z: 1.9 }],
  ['就在那一天，摩西对他起了誓', 'oath', 7, { cx: 200, cy: 146, z: 1.6, vow: 1 }],
  ['迦勒低头看了看自己的脚', 'sole', 6, { cx: 206, cy: 176, z: 1.5 }],
  ['可是百姓不肯上去', 'turn', 7, { cx: 206, cy: 152, z: 1.1 }],
  ['一年，又一年', 'years', 7, { cx: 190, cy: 150, z: 0.8 }],
  ['他认识的人越来越少', 'empty', 7, { cx: 210, cy: 164, z: 1.4 }],
  ['他的头发先是灰了', 'fire', 7, { cx: 194, cy: 186, z: 1.7 }],
  ['第二天早上，他站起来', 'again', 7, { cx: 200, cy: 156, z: 1.3 }],
  ['「耶和华照他所说的', 'faceB', 6, { cx: 214, cy: 152, z: 1.7 }],
  ['「我今天八十五岁了。」', 'faceB', 6, { cx: 256, cy: 142, z: 2.7 }],
  ['后面几个年轻人听得愣住了', 'lads', 6, { cx: 352, cy: 158, z: 1.9 }],
  ['迦勒把手杖往地上一插', 'ask', 7, { cx: 236, cy: 176, z: 1.7, plant: 1 }],
  ['然后他转过身，指着远处', 'ask', 7, { cx: 280, cy: 140, z: 1.25, point: 1 }],
  ['那是希伯仑', 'hebron', 7, { cx: 210, cy: 142, z: 1.2 }],
  ['难在哪里，他自己都说了', 'giantsB', 7, { cx: 270, cy: 150, z: 1.5 }],
  ['他也没有说一定会赢', 'askB', 7, { cx: 266, cy: 146, z: 2.4 }],
  ['或许。可是他又说', 'askB', 7, { cx: 300, cy: 138, z: 1.05 }],
  ['约书亚看着他的老朋友', 'bless', 6, { cx: 176, cy: 156, z: 2 }],
  ['他走上前，把手放在迦勒头上', 'bless', 7, { cx: 204, cy: 160, z: 1.5, hand: 1 }],
  ['迦勒拔起手杖，扛在肩膀上', 'trek', 7, { cx: 214, cy: 158, z: 1.3 }],
  ['越往上，路越陡', 'steep', 7, { cx: 214, cy: 150, z: 1.2 }],
  ['那座城从前叫基列亚巴', 'hebronB', 7, { cx: 214, cy: 136, z: 1.8 }],
  ['老人在山坡上脱下鞋', 'top', 7, { cx: 168, cy: 226, z: 2.6, bare: 1 }],
  ['孙子学着他的样子', 'top', 6, { cx: 206, cy: 186, z: 1.8, kid: 1 }],
  ['「这地也不再有战争了。」', 'top', 8, { cx: 210, cy: 146, z: 0.95 }],
  ['在吉甲，约书亚把手伸进了签袋', 'bagB', 7, { cx: 200, cy: 160, z: 1.25, draw: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, flat, wash, blaze, tent, sheep, rock } = S, { tone, folk } = J;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1, at = (B, t) => B.at.startsWith(t);
  const cane = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3.4); oval(0, -h, 3.4, 3.4, '#a8743f'); }, rot);
  const mound = (fn, c) => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, fn(x)]); q.push([1900, 1100]); poly(q, c); };
  const wave = (y, h, f, o) => (x) => y - h * (0.5 + 0.5 * Math.sin(x * f + o));
  /** 吉甲的早晨；右边远处一直看得见那座山 */
  const camp = (v, now, time = 'day') => { J.gilgal(v, now, { time, stones: 0, city: 0, tents: 0 }); lens(v, 0.35, () => { mound((x) => 214 - 74 * Math.exp(-(((x - 326) / 96) ** 2)) - 30 * Math.exp(-(((x - 470) / 90) ** 2)), tone('#8f9a8a', time)); poly([[300, 152], [326, 139], [352, 151], [338, 158], [318, 156]], tone('#a9b09c', time)); }); lens(v, 0.75, () => { box(-1500, 206, 3400, 700, tone('#c4a76e', time)); for (let n = -7; n < 13; n++) tent(n * 104 + 10, 216 + (n % 2) * 3, 0.4, 0, tone(['#6a5058', '#8a6a52', '#4f4450'][((n % 3) + 3) % 3], time), tone('#3f3440', time)); }); lens(v, 1, () => { flat(222, tone('#cdae74', time)); for (let n = 0; n < 36; n++) oval(-700 + RN[n + 2] * 1800, 234 + RN[n + 60] * 90, 14 + RN[n + 90] * 22, 2.4, 'rgba(118,84,46,.17)'); }); };
  const pouch = (x, y, k = 1) => put(x, y, k, () => { oval(0, 1, 18, 4, 'rgba(90,60,34,.3)'); poly([[-6, -22], [6, -22], [16, -6], [13, 1], [-13, 1], [-16, -6]], '#8a5a3a'); limb([[-7, -19], [7, -19]], '#e0b860', 2.4); poly([[-8, -28], [-2, -22], [2, -22], [9, -27], [6, -20], [-6, -20]], '#a8743f'); });
  const desert = (v, now, time, sun) => { J.air(v, now, time, sun !== undefined ? { sun, hills: null } : { hills: null }); lens(v, 0.4, () => mound(wave(204, 40, 0.012, 2), tone('#c39a72', time))); lens(v, 0.65, () => mound(wave(216, 18, 0.016, 5), tone('#cba57a', time))); lens(v, 1, () => { flat(228, tone('#dab987', time)); for (let r = 0; r < 5; r++) { const q = []; for (let x = -900; x <= 1300; x += 30) q.push([x, 242 + r * 15 + Math.sin(x * 0.02 + r * 1.7) * 3]); limb(q, tone('#c49d6a', time), 2); } }); };
  const lotSet = (up) => ({ now, p, B }) => {
    const v = cam(p, now), W = up ? p.walk : 0, U = up ? p.up : 0; camp(v, now, B.set === 'lots' ? 'dawn' : 'day'); const crane = at(B, '剩下') ? 0.16 : 0;
    lens(v, 0.86, () => { folk(260, 900, 226, 40, now, { k: 1.8, face: -1, spread: 18, time: B.set === 'lots' ? 'dawn' : 'day' }); folk(-500, -20, 226, 21, now, { k: 1.8, spread: 18, time: B.set === 'lots' ? 'dawn' : 'day' }); });
    lens(v, 1, () => {
      box(46, 232, 156, 12, '#a83f3a', 3); limb([[50, 234], [198, 234]], '#e0b860', 2);
      person('chief1', 32, 244, { face: 1, sit: 1, seat: 16, breath: br(now, 1), nod: 0.05 }); person('eleazar', 78, 242, { face: 1, sit: 1, seat: 16, breath: br(now, 2), h1: [22, -40] });
      if (U < 0.5) { person('joshuagray', 128, 246, { k: 1.05, face: 1, sit: 1, seat: 16, breath: br(now), nod: W > 0.6 ? -0.1 : 0.1, h1: [24, -36] }); } else { person('joshuagray', 134, 248, { k: 1.05, face: 1, breath: br(now), nod: 0.02, h1: [22, -56] }); }
      pouch(196, 256, 1.15);
      const R = [['lad1', 268, 0], ['chief3', 304, 1], ['lad2', 340, 0], ['chief2', 376, 1], ['lad3', 412, 0], ['man2', 448, 1]]; if (!up) R.forEach(([w, x, d], n) => person(w, x, 250 + d * 9, { face: -1, sit: 1, seat: 9, legs: 'cross', lean: crane + 0.04 + crane * 0.6 * Math.sin(now * 1.4 + n), nod: -crane, breath: br(now, n) })); else {
        [['chief2', 344, 1], ['lad3', 420, 0], ['man2', 452, 1]].forEach(([w, x, d], n) => person(w, x, 258 + d * 8, { face: -1, sit: 1, seat: 9, legs: 'cross', breath: br(now, n), nod: -0.08 }));
        const x = lerp(430, 236, W), go = at(B, '约书亚抬') ? W < 0.98 : true, st = now * 4.2; [['lad1', 54, -6], ['son', 90, 4], ['lad2', 130, -4]].forEach(([w, o, d], n) => person(w, x + o, 246 + d, { face: -1, step: go ? st + n + 1 : null, breath: br(now, n + 4) })); person('caleb', x, 252, { k: 1.03, face: -1, step: go ? st : null, breath: br(now), h1: [18, -56] }); cane(x - 18.5, 254, 82, go ? Math.sin(st) * 0.06 : 0); }
    });
  };
  /** 两个老朋友面对面 */
  const faceSet = ({ s, now, p, B }) => {
    const v = cam(p, now), P = p.plant, Q = p.point, lads = B.set === 'lads'; camp(v, now); lens(v, 0.86, () => { folk(340, 900, 226, 32, now, { k: 1.8, face: -1, spread: 18 }); folk(-500, 60, 226, 27, now, { k: 1.8, spread: 18 }); });
    lens(v, 1, () => {
      person('eleazar', 66, 244, { face: 1, breath: br(now, 2) }); person('chief1', 26, 248, { face: 1, breath: br(now, 3) });
      const t = Math.sin(now * 1.3) > 0 ? 1 : -1; [['lad1', 326, 1], ['lad2', 366, -1], ['son', 412, -1]].forEach(([w, x, f], n) => person(w, x, 246 + (n % 2) * 7, { face: lads && n < 2 ? f * (n ? 1 : t > 0 ? 1 : -1) : -1, breath: br(now, n + 4), nod: lads ? 0.05 : 0, h1: lads && n === 1 ? [14, -84] : null }));
      person('joshuagray', 150, 250, { k: 1.05, face: 1, breath: br(now), nod: 0.02 });
      const right = Q > 0.5, f = right ? 1 : -1, lift = P > 0.02 && P < 0.98 ? Math.sin(Math.PI * P) * 14 : 0, a = right ? cl((Q - 0.5) * 2) : 0;
      if (P > 0.02) { const dy = at(B, '迦勒把') ? lift : 0; cane(224, 260 - dy, 84); oval(224, 261, 8, 2.4, 'rgba(90,60,34,.4)'); } else cane(236, 254, 82);
      person('caleb', 254, 252, { k: 1.03, face: f, breath: br(now) * 1.3, nod: right ? -0.08 : 0, h1: right ? [lerp(10, 36, a), lerp(-48, -86, a)] : P > 0.02 ? (P < 0.9 ? [29, -64 - lift] : [10, -44]) : [18, -56], h2: at(B, '迦勒说') || at(B, '「耶和华照') ? [26, -66 + Math.sin(now * 2) * 3] : null });
    });
  };
  /** 高墙和高大的人；右前方的石头后面有人在看 */
  const giantSet = ({ now, p }) => {
    const v = cam(p, now); J.air(v, now, 'day', { sun: [70, 34, 15] }); lens(v, 0.6, () => mound(wave(206, 30, 0.011, 2), '#a3a880')); lens(v, 1, () => {
      const c = '#cfae7f', d = '#ab8a60'; for (let n = 0; n < 12; n++) { const x = 150 + n * 64, h = 60 + RN[n + 4] * 50; box(x, 40 - h, 56, h + 40, n % 2 ? '#c4a273' : '#b8966a'); box(x - 3, 36 - h, 62, 6, d); box(x + 20, 56 - h, 10, 13, '#4a352c'); } box(130, 24, 1800, 214, c); for (let n = 0; n < 60; n++) box(134 + n * 30, 12, 18, 14, c); for (let r = 0; r < 12; r++) for (let n = 0; n < 26; n++) if (RN[r * 26 + n] > 0.42) limb([[138 + n * 34 + (r % 2) * 15, 44 + r * 15], [160 + n * 34 + (r % 2) * 15, 44 + r * 15]], 'rgba(96,66,40,.24)', 2); box(104, -10, 52, 248, d); for (let n = 0; n < 3; n++) box(104 + n * 19, -22, 14, 14, d); g.beginPath(); g.moveTo(242, 240); g.lineTo(242, 100); g.quadraticCurveTo(286, 52, 330, 100); g.lineTo(330, 240); g.closePath(); g.fillStyle = '#4a352c'; g.fill();
      flat(228, '#c9ae78'); person('anak', 226, 250, { k: 1.62, face: -1, breath: br(now), h1: [19, -56] }); limb([[195, 252], [195, 76]], '#8a5a34', 5); poly([[188, 78], [195, 54], [202, 78]], '#dfe3e2'); person('anak', 356, 246, { k: 1.68, face: -1, breath: br(now, 2), h1: [8, -48] }); person('servant', 286, 246, { k: 0.92, face: 1, step: now * 4, nod: 0.1 }); S.donkey(320, 250, 0.8, now, { face: 1, go: 0, load: 1 });
      poly([[-1500, 236], [-60, 232], [20, 214], [70, 220], [110, 250], [120, 420], [-1500, 420]], '#7f7a5a'); [['calebyoung', 30, 252], ['joshua', 66, 262], ['man', -8, 258]].forEach(([w, x, y], n) => person(w, x, y, { k: 0.92, face: 1, sit: 1, seat: 12, lean: 0.34, nod: -0.14, breath: br(now, n), h1: [22, -30] })); rock(100, 268, 1.5, '#94866c', '#786b55'); });
  };
  const reportSet = ({ now, p, B }) => {
    const v = cam(p, now), two = B.set === 'reportB'; desert(v, now, 'day'); lens(v, 0.8, () => { for (let n = -6; n < 10; n++) tent(n * 96, 224, 0.6); }); lens(v, 0.9, () => folk(-500, 40, 236, 32, now, { k: 2.1, spread: 26 }));
    lens(v, 1, () => { [['man', 116], ['chief3', 152], ['man2', 188], ['lad3', 222]].forEach(([w, x], n) => person(w, x, 246 + (n % 2) * 8, { face: two ? 1 : -1, breath: br(now, n) * 1.6, lean: 0.06, h1: n === 1 ? [16, -112 + Math.sin(now * 3) * 4] : n === 0 ? [34, -84 + Math.sin(now * 3.4) * 5] : [20, -70 + Math.sin(now * 2.6 + n) * 5], h2: n === 1 ? [6, -112 + Math.sin(now * 3) * 4] : null })); person('calebyoung', 296, 252, { k: 1.03, face: -1, breath: br(now, 5), nod: 0, h1: two ? [32, -76 + Math.sin(now * 2) * 3] : null }); person('joshua', 344, 250, { k: 1.03, face: -1, breath: br(now, 6), h1: two ? [18, -60] : null }); });
  };
  const bagSet = ({ now, p }) => {
    const v = cam(p, now), q = p.draw; camp(v, now); lens(v, 1, () => { folk(-300, 700, 226, 32, now, { k: 1.8, face: 1, spread: 18 }); poly([[-200, 246], [600, 246], [700, 420], [-300, 420]], '#a83f3a'); limb([[-200, 249], [600, 249]], '#e0b860', 3);
      const dip = q < 0.5 ? ramp(q, 0, 0.45) : 1 - ramp(q, 0.55, 1), hy = lerp(96, 166, dip), hx = 206; const arm = () => { limb([[-10, 60], [90, 40], [hx - 8, hy - 26]], '#5f7f4a', 34); limb([[120, lerp(48, 90, dip)], [hx - 4, hy - 12]], '#a56b45', 22); limb([[120, lerp(48, 90, dip)], [132, lerp(51, 98, dip)]], '#c9a26a', 25); oval(hx, hy - 4, 17, 14, '#a56b45'); for (let n = 0; n < 4; n++) limb([[hx - 9 + n * 6, hy], [hx - 7 + n * 5, hy + 18]], n % 2 ? '#a56b45' : '#96603c', 7); };
      oval(208, 262, 88, 10, 'rgba(60,20,20,.35)'); oval(208, 172, 40, 11, '#4a2c20'); if (q > 0.5) { oval(hx + 2, hy + 21, 10, 8, '#ece4d2'); limb([[hx - 4, hy + 20], [hx + 7, hy + 22]], '#b98a4a', 2); } arm();
      g.beginPath(); g.moveTo(168, 172); g.quadraticCurveTo(208, 190, 248, 172); g.quadraticCurveTo(252, 196, 284, 226); g.quadraticCurveTo(292, 260, 256, 264); g.lineTo(160, 264); g.quadraticCurveTo(124, 260, 132, 226); g.quadraticCurveTo(164, 196, 168, 172); g.closePath(); g.fillStyle = '#8a5a3a'; g.fill(); limb([[166, 180], [186, 188], [208, 191], [230, 188], [250, 180]], '#e0b860', 5); for (const [a, b] of [[176, 150], [208, 206], [240, 266]]) limb([[a, 198], [b, 250]], 'rgba(50,28,18,.28)', 3); });
  };
  const vine = (x, y, k, now) => put(x, y, k, () => { limb([[0, 0], [3, -20], [-2, -36]], '#6a4a34', 5); limb([[-34, -36], [34, -38]], '#6a4a34', 3); for (let n = 0; n < 9; n++) { const u = -34 + n * 8.6, w = Math.sin(now * 2.2 + n + x) * 2.2; oval(u + w, -38 - (n % 3) * 5, 8.4, 7, n % 2 ? '#6f9150' : '#587a40'); } for (const u of [-20, 6, 24]) for (let n = 0; n < 6; n++) oval(u + (n % 3 - 1) * 4 + (n > 2 ? 0 : 0), -30 + Math.floor(n / 3) * 5 + (n % 3 === 1 ? 2 : 0), 3, 3, '#6a3f6e'); });
  const hebronSet = ({ now, p, B }) => {
    const v = cam(p, now), t = B.set === 'hebron' ? 'dusk' : 'day'; J.air(v, now, t, { sun: t === 'dusk' ? [70, 150, 19] : [80, 34, 15], hills: null }); lens(v, 0.4, () => mound(wave(206, 60, 0.011, 1), tone('#9aa08a', t))); lens(v, 0.7, () => { const f = (x) => 236 - 130 * Math.exp(-(((x - 214) / 130) ** 2)); mound(f, tone('#8f9670', t)); for (let r = 1; r < 6; r++) { const q = []; for (let x = -60; x <= 480; x += 14) q.push([x, f(x) + r * 17]); limb(q, tone('#b7aa80', t), 3); } J.town(214, 112, 1.1, { time: t, lit: t === 'dusk' ? 1 : 0 }); for (let n = 0; n < 12; n++) { const x = 40 + n * 32; J.olive(x, f(x) + 28 + (n % 3) * 14, 0.24, t); } }); lens(v, 1, () => { mound(wave(262, 20, 0.012, 3), tone('#a59a66', t)); if (t === 'day') { person('caleb', 90, 262, { k: 0.4, face: 1, step: now * 4 }); } });
  };
  const slope = (x) => 268 - (x - 40) * 0.3;

  return {
    lots: lotSet(false), lotsB: lotSet(false), rise: lotSet(true), face: faceSet, faceB: faceSet, lads: faceSet, ask: faceSet, askB: faceSet, giants: giantSet, giantsB: giantSet, bag: bagSet, bagB: bagSet, report: reportSet, reportB: reportSet, hebron: hebronSet, hebronB: hebronSet,
    /** 出埃及的人走进旷野 */
    exodus({ now, p }) { const v = cam(p, now); desert(v, now, 'dusk', [320, 150, 20]); lens(v, 0.85, () => folk(-400 + ((now * 6) % 50), 900 + ((now * 6) % 50), 230, 52, now, { k: 1.8, walk: 1, time: 'dusk', spread: 20 })); lens(v, 1, () => { [['man', 60, 1], ['woman', 104, 0.95], ['child', 136, 0.62], ['elder', 178, 0.97], ['woman2', 222, 0.95], ['child', 252, 0.7], ['man2', 292, 1], ['servant', 336, 1]].forEach(([w, x, k], n) => person(w, x, 254 + (n % 2) * 8, { k, face: 1, step: now * 4 + n, nod: 0.12, lean: 0.06, h1: [14, -50] })); }); S.dust(254, now, 0.16); },
    /** 河东的草场 */
    east({ now, p }) { const v = cam(p, now); J.air(v, now, 'day', { sun: [80, 34, 16], hills: ['#a7a892', '#8f9a70'] }); lens(v, 0.6, () => { flat(204, '#a3b070'); poly([[-1500, 214], [1900, 206], [1900, 216], [-1500, 226]], '#5a9ab0'); }); lens(v, 1, () => { flat(228, '#9fb068'); tent(70, 238, 1); J.town(420, 236, 0.8); for (let n = 0; n < 14; n++) sheep(110 + (n % 7) * 40 + RN[n] * 14, 246 + Math.floor(n / 7) * 18, 0.85, now + n, n % 5 === 3 ? '#8a6a52' : '#f2ead9', n % 3 ? 1 : -1, 0.5 + 0.5 * Math.sin(now * 0.7 + n)); person('eastman', 166, 246, { face: 1, breath: br(now), h1: [18, -56] }); S.staff(184, 246, 90, 1); person('child', 206, 262, { k: 0.64, face: -1, breath: br(now, 2) }); }); },
    /** 摩西挑出来的十二个人 */
    twelve({ now, p }) { const v = cam(p, now); desert(v, now, 'dawn', [310, 130, 19]); lens(v, 0.8, () => { for (let n = -6; n < 10; n++) tent(n * 96, 224, 0.6, 0, '#7a5a5a', '#584048'); }); lens(v, 1, () => { ['man', 'chief3', 'man2', 'lad3', 'brother', 'brother2', 'lad1', 'chief2', 'son', 'lad2'].forEach((w, n) => person(w, 176 + n * 25, 236 + (n % 2) * 5, { k: 0.93, face: -1, breath: br(now, n) })); person('calebyoung', 196, 256, { k: 1.02, face: -1, breath: br(now, 11) }); person('joshua', 244, 258, { k: 1.02, face: -1, breath: br(now, 12) }); person('mosesold', 112, 252, { k: 1.05, face: 1, breath: br(now), h1: [34, -78], h2: [-14, -54] }); S.staff(98, 254, 108, 0); }); },
    grapes({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0, road: 0 }); lens(v, 1, () => { poly([[-1500, 242], [1900, 238], [1900, 272], [-1500, 278]], '#dcc596'); const st = now * 4.4, b = Math.abs(Math.sin(st)) * 1.6; person('calebyoung', 128, 256, { k: 1.03, face: 1, step: st, h1: [6, -86] }); person('joshua', 276, 256, { k: 1.03, face: 1, step: st + 0.5, h1: [6, -86] }); limb([[108, 168 - b], [300, 168 - b]], '#8a5a34', 5.4); put(203, 168 - b, 1, () => { g.rotate(Math.sin(now * 2.2) * 0.05); limb([[0, 0], [0, 14]], '#5f7a3a', 4); oval(-13, 11, 13, 8, '#6f9150', 0.3); oval(14, 12, 12, 8, '#587a40', -0.3); for (let r = 0; r < 8; r++) { const m = [4, 5, 5, 4, 4, 3, 2, 1][r]; for (let n = 0; n < m; n++) { const x = (n - (m - 1) / 2) * 9.6, y = 20 + r * 7.4; oval(x, y, 5.6, 5.6, (n + r) % 2 ? '#5d3568' : '#73457c'); oval(x - 1.6, y - 1.8, 1.6, 1.4, 'rgba(255,240,255,.4)'); } } }); person('man', 40, 254, { face: 1, step: st + 2, h1: [18, -50] }); person('man2', 356, 252, { face: 1, step: st + 3 }); }); },
    weep({ now, p }) { const v = cam(p, now); desert(v, now, 'night', [320, 24, 13]); lens(v, 0.8, () => { for (let n = -6; n < 10; n++) tent(n * 96, 224, 0.6, 0.5, '#3f3a5a', '#2c2946'); }); lens(v, 0.9, () => folk(-300, 700, 234, 29, now, { k: 2.0, time: 'night' })); lens(v, 1, () => { [['woman', 60, 1, 1], ['man', 106, 1, 0], ['woman2', 156, 1, 1], ['chief3', 206, -1, 0], ['elder', 250, -1, 1], ['man2', 298, -1, 0]].forEach(([w, x, f, sit], n) => { const q = Math.sin(now * 4.4 + n * 2) * 0.03; person(w, x, 254 + (n % 2) * 8, { face: f, sit, seat: 10, lean: (sit ? 0.34 : 0.16) + q, nod: 0.38 + q, h1: sit ? [15, -52] : [13, -86], h2: sit ? [12, -50] : null }); }); blaze(180, 274, 18, 18, now); g.fillStyle = 'rgba(14,16,50,.16)'; g.fillRect(-1600, -900, 3600, 2200); }); },
    oath({ now, p }) { const v = cam(p, now), q = p.vow; desert(v, now, 'dusk', [320, 146, 19]); lens(v, 0.8, () => { for (let n = -6; n < 10; n++) tent(n * 96, 224, 0.6, 0.4, '#6a4a5a', '#4c3444'); }); lens(v, 1, () => { person('mosesold', 160, 252, { k: 1.05, face: 1, breath: br(now), h1: [lerp(10, 16, q), lerp(-44, -114, q)], h2: [-14, -54] }); S.staff(146, 254, 108, 0); person('calebyoung', 238, 254, { k: 1.03, face: -1, breath: br(now, 2), nod: -0.04 }); person('joshua', 292, 250, { face: -1, breath: br(now, 3) }); }); },
    /** 脚上还沾着山上的土 */
    sole({ now, p }) { const v = cam(p, now); desert(v, now, 'dusk', [320, 146, 19]); lens(v, 1, () => { oval(212, 246, 70, 7, 'rgba(90,50,40,.35)'); for (const [x, y, k, d] of [[150, 240, 1.15, 0.16], [212, 246, 1.3, 0]]) put(x, y, k, () => { const sk = J.mix('#96603c', '#5a3020', d), c = '#7a5236'; limb([[-26, -14], [-24, -52], [-20, -90]], sk, 23); poly([[-62, -260], [26, -260], [4, -62], [-46, -60]], d ? '#6b5029' : '#8a6a3a'); limb([[-46, -61], [4, -63]], d ? '#57401f' : '#6b5029', 5); g.beginPath(); g.moveTo(-40, -4); g.quadraticCurveTo(-42, -28, -22, -30); g.quadraticCurveTo(4, -28, 22, -17); g.quadraticCurveTo(42, -14, 46, -5); g.lineTo(44, -2); g.closePath(); g.fillStyle = sk; g.fill(); for (let n = 0; n < 4; n++) oval(48 - n * 6.4, -6.5 - n * 1.6, 5 - n * 0.5, 4.6, sk); poly([[-44, -5], [50, -4], [44, 4], [-40, 5]], c); limb([[-38, -5], [-34, -28], [-14, -33], [-2, -27], [20, -17]], c, 5.4); limb([[-6, -5], [-2, -28]], c, 8); limb([[16, -4], [20, -18]], c, 7); limb([[-34, -44], [-12, -44]], c, 5); for (let n = 0; n < 22; n++) oval(-40 + RN[n] * 88, 2 - RN[n + 30] * (12 + (n % 3) * 7), 1 + RN[n + 9] * 1.6, 0.8 + RN[n + 9] * 1.2, n % 2 ? '#a8502f' : '#c0683f'); }); for (let n = 0; n < 8; n++) { const u = ov(now * 0.4 + n / 8); oval(180 + RN[n] * 80, 236 + u * 14, 1.6, 1.4, `rgba(176,88,52,${1 - u})`); } }); },
    /** 全营转身往回走，他回头看 */
    turn({ now, p }) { const v = cam(p, now); desert(v, now, 'day'); lens(v, 0.35, () => mound((x) => 208 - 62 * Math.exp(-(((x - 350) / 96) ** 2)), '#8f9a8a')); lens(v, 1, () => { flat(222, '#dab987'); folk(-600, 200, 232, 46, now, { k: 1.9, walk: 1, face: -1, spread: 22 }); [['chief3', 40], ['woman', 82], ['man2', 126]].forEach(([w, x], n) => person(w, x, 254 + (n % 2) * 8, { k: 0.98, face: -1, step: now * 4 + n, nod: 0.24 })); person('joshua', 184, 252, { face: -1, step: now * 4 + 2, nod: 0.1 }); person('calebyoung', 252, 256, { k: 1.03, face: 1, breath: br(now), h1: [18, -56] }); cane(270, 258, 82); }); },
    years({ now, p }) { const v = cam(p, now); desert(v, now, 'noon'); lens(v, 1, () => { folk(-300 + ((now * 7) % 40), 160 + ((now * 7) % 40), 244, 22, now, { k: 1.8, walk: 1, spread: 16 }); person('calebgrey', 200, 254, { k: 0.74, face: 1, step: now * 4, nod: 0.12, h1: [18, -56] }); cane(213, 255, 62); folk(236 + ((now * 7) % 40), 640 + ((now * 7) % 40), 244, 18, now, { k: 1.8, walk: 1, spread: 16 }); for (let n = 0; n < 12; n++) { const u = ov(now * 0.22 + n / 12), x = -200 + u * 800, y = 226 + (n % 5) * 13; limb([[x, y], [x + 40, y - 3], [x + 74, y]], `rgba(252,238,206,${0.7 * Math.sin(Math.PI * u)})`, 2.2); } }); S.dust(240, now, 0.2); },
    empty({ now, p }) { const v = cam(p, now); desert(v, now, 'dawn', [90, 140, 18]); lens(v, 0.8, () => { for (let n = -4; n < 8; n++) if (n % 2) tent(n * 100, 224, 0.6, 0, '#7a5a5a', '#584048'); }); lens(v, 1, () => { const w = Math.sin(now * 1.2) * 3; tent(280, 246, 1.25, 0, '#6a5058', '#4c3a44'); poly([[276, 246], [284, 198], [300, 197 + w * 0.3], [292 + w, 246]], '#8a6a62'); S.jar(212, 254, 0.8, '#a8683c'); limb([[230, 258], [256, 262]], '#8a5a34', 3.4); person('calebgrey', 156, 254, { k: 1.03, face: 1, breath: br(now), nod: 0.24, h1: [18, -56] }); cane(174.5, 256, 82); person('lad3', 62, 248, { face: -1, breath: br(now, 1), lean: 0.5, h1: [28, -24] }); limb([[22, 250], [50, 224], [78, 250]], '#6a5058', 6); }); },
    fire({ now, p }) { const v = cam(p, now); desert(v, now, 'night', [60, 24, 13]); lens(v, 0.35, () => mound((x) => 208 - 56 * Math.exp(-(((x - 330) / 90) ** 2)), '#2a3058')); lens(v, 1, () => { flat(224, '#4a466a'); tent(20, 236, 1, 0.5, '#3f3a5a', '#2c2946'); blaze(236, 262, 24, 28, now); limb([[216, 264], [258, 258]], '#4a3028', 5); person('caleb', 166, 258, { k: 1.03, face: 1, sit: 1, seat: 12, breath: br(now), lean: 0.05, nod: -0.06, h1: [22, -34], h2: [16, -26] }); limb([[128, 268], [208, 272]], '#8a5a34', 3.4); }); },
    again({ now, p }) { const v = cam(p, now); desert(v, now, 'dawn', [320, 130, 19]); lens(v, 0.85, () => folk(-300 + ((now * 7) % 40), 760 + ((now * 7) % 40), 230, 37, now, { k: 1.8, walk: 1, time: 'dawn', spread: 18 })); lens(v, 1, () => { const st = now * 4.2; person('caleb', 200, 256, { k: 1.04, face: 1, step: st, h1: [18, -56] }); cane(219, 258, 82, Math.sin(st) * 0.06); [['lad1', 128], ['woman2', 84], ['lad2', 282]].forEach(([w, x], n) => person(w, x, 252 + (n % 2) * 6, { k: 0.98, face: 1, step: st + n + 1 })); person('child', 316, 256, { k: 0.64, face: 1, step: now * 6 }); }); S.dust(254, now, 0.14); },
    bless({ now, p }) { const v = cam(p, now), q = p.hand; camp(v, now); lens(v, 0.86, () => { folk(320, 900, 226, 32, now, { k: 1.8, face: -1, spread: 18 }); folk(-500, 60, 226, 27, now, { k: 1.8, spread: 18 }); }); lens(v, 1, () => { person('eleazar', 78, 244, { face: 1, breath: br(now, 2) }); [['lad1', 316], ['son', 354], ['lad2', 392]].forEach(([w, x], n) => person(w, x, 246 + (n % 2) * 7, { face: -1, breath: br(now, n + 4), nod: 0.24 * q })); glow(210, 150, 130, 0.3 * q, '255,236,190'); const x = lerp(152, 182, q); cane(268, 260, 84); if (q > 0.4) person('caleb', 224, 256, { k: 1.03, face: -1, sit: 1, seat: 24, breath: br(now), nod: 0.34, lean: 0.08, h1: [20, -40] }); else person('caleb', 232, 252, { k: 1.03, face: -1, breath: br(now), nod: 0.24 * q }); person('joshuagray', x, 250, { k: 1.05, face: 1, step: q > 0.03 && q < 0.95 ? now * 4 : null, breath: br(now), nod: 0.16 * q, h1: q > 0.4 ? [lerp(16, 29, q), lerp(-60, -80, q)] : null }); }); },
    /** 手杖扛在肩上，孙子小跑 */
    trek({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0, road: 0 }); lens(v, 1, () => { poly([[-1500, 240], [1900, 236], [1900, 274], [-1500, 280]], '#dcc596'); const st = now * 5.2; limb([[240, 176], [312, 156]], '#8a5a34', 3.4); person('caleb', 282, 256, { k: 1.04, face: 1, step: st, h1: [20, -78] }); [['child', 214, 0.64, 9], ['child', 180, 0.56, 10], ['son', 134, 1, 5.2], ['woman', 88, 0.95, 5.2], ['lad1', 44, 1, 5.2]].forEach(([w, x, k, sp], n) => person(w, x + (n < 2 ? Math.sin(now * 1.4 + n) * 6 : 0), 254 + (n % 2) * 8, { k, face: 1, step: now * sp + n, lean: n < 2 ? 0.18 : 0.05 })); for (let n = 0; n < 5; n++) sheep(-50 - n * 32, 254 + (n % 2) * 10, 0.9, now, '#f2ead9'); }); },
    steep({ now, p }) { const v = cam(p, now); J.air(v, now, 'day', { sun: [70, 34, 15] }); lens(v, 0.6, () => mound((x) => 230 - x * 0.12, '#a3a880')); lens(v, 1, () => { mound(slope, '#b3a572'); for (let n = 0; n < 24; n++) { const x = -420 + n * 46; rock(x, slope(x) + 20 + (n % 3) * 16, 0.4 + RN[n] * 0.4, '#c9b894', '#a3947a'); } J.olive(380, slope(380) + 4, 1); J.olive(-40, slope(-40) + 2, 0.9); const x = 250; cane(278, slope(278) + 4, 84); person('caleb', x, slope(x) + 4, { k: 1.04, face: 1, lean: 0.22, breath: Math.sin(now * 3.4) * 1.8, nod: 0.1, h1: [27, -62], h2: [24, -54] }); [['child', 196, 0.62], ['son', 150, 1], ['child', 112, 0.56], ['woman', 74, 0.95]].forEach(([w, a, k], n) => person(w, a, slope(a) + 5, { k, face: 1, lean: 0.18, step: now * 3.6 + n, h1: [18, -50] })); }); },
    /** 山坡上，光着脚 */
    top({ now, p, B }) {
      const v = cam(p, now), q = p.bare, kd = p.kid; J.air(v, now, 'dusk', { sun: [330, 150, 21] }); lens(v, 0.5, () => { mound(wave(206, 40, 0.012, 1), tone('#9aa08a', 'dusk')); }); lens(v, 0.75, () => { mound((x) => 226 - 20 * Math.sin(x * 0.012 + 0.6), tone('#a3a870', 'dusk')); J.town(20, 208, 0.7, { time: 'dusk', lit: 1 }); for (let n = -3; n < 12; n++) vine(120 + n * 56, 230 - 20 * Math.sin((120 + n * 56) * 0.012 + 0.6) + 4, 0.5, now); });
      lens(v, 1, () => { flat(236, '#a3654a'); for (let n = 0; n < 40; n++) oval(-300 + RN[n] * 1000, 244 + RN[n + 40] * 60, 8 + RN[n + 9] * 10, 2, 'rgba(80,40,34,.25)'); for (const x of [-90, -10, 330, 410, 490]) vine(x, 250, 1.1, now); for (let n = 0; n < 7; n++) { const u = ov(now * 0.13 + n / 7), x = -100 + u * 640; oval(x, 150 + (n % 4) * 20 - u * 30 + Math.sin(u * 9 + n) * 6, 4, 2.2, `rgba(140,164,90,${Math.sin(Math.PI * u)})`, u * 6); }
        const shoe = (x, y, k, r) => put(x, y, k, () => { oval(0, 1, 14, 3, 'rgba(50,26,30,.35)'); oval(0, -2, 13, 4.2, '#7a5236'); limb([[-9, -3], [-7, -10], [0, -9]], '#5a3a26', 2); limb([[2, -4], [5, -9], [9, -4]], '#5a3a26', 2); }, r); if (q > 0.4) { shoe(118, 262, 1, -0.1); shoe(136, 270, 1, 0.14); } if (kd > 0.5) { shoe(262, 266, 0.68, 0.1); shoe(276, 272, 0.68, -0.2); }
        const lift = at(B, '老人在') ? Math.sin(Math.PI * ramp(q, 0.4, 1)) * 10 : 0; oval(182, 259, 22, 3, 'rgba(70,34,30,.35)'); cane(206, 260, 84); person('caleb', 178, 258 - lift * 0.2, { k: 1.04, face: 1, breath: br(now), nod: at(B, '「这地') ? -0.12 : 0.3, h1: [25, -58], h2: null });
        const hop = kd > 0.02 && kd < 0.98 ? Math.abs(Math.sin(now * 7)) * 4 : 0; person('child', 236, 262 - hop, { k: 0.66, face: at(B, '「这地') ? 1 : -1, breath: br(now, 2), nod: at(B, '「这地') ? -0.12 : 0.3, h1: kd > 0.02 && kd < 0.98 ? [22, -30] : null }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
