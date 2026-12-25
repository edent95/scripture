// 《使徒行传》第 23 章，「讲成故事」：四十多个人发誓不杀掉保罗就不吃不喝，一个年轻人把这件事告诉了舅舅；当天夜里，四百七十个兵护送一个囚犯出城。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, AUDIENCE, BARRACKS_FOLK, COUNCIL, COUNCIL_FOLK, PRISON, V, actsStage, barracks, caesareaOn, councilOf, fortress, handAt, headAt, onStair, roomSet } from './acts-stage.js';
import { RN, chain } from './people.js';

const W3 = (n, m) => ((n % m) + m) % m;
const C = { cx: 200, cy: 146, z: 1 };
const START = {
  hall: { ...C, hit: 0, point: 0, bow: 0, lift: 0, riot: 0, pull: 0, save: 0 }, wall: { ...C, paint: 0, crack: 0 }, hallB: { ...C, hit: 0, point: 0, bow: 0, lift: 0, riot: 0, pull: 0, save: 0 },
  cell: { ...C, light: 0, up: 0 }, rome: { ...C, on: 0 }, plot: { ...C, oath: 0 }, ask: { ...C, near: 0 }, alley: { ...C }, spy: { ...C, x: 20 }, steps: { ...C, x: 20 }, cellDay: { ...C, touch: 0, cent: 0, up: 0 }, corr: { ...C, x: 40 },
  office: { ...C, nx: 330, side: 0, tell: 0, hush: 0 }, alleyB: { ...C }, officeB: { ...C, nx: 134, side: 1, tell: 1, hush: 0 }, town: { ...C, x: 20 }, yard: { ...C, form: 0, horse: 0 }, desk: { ...C, stop: 0 }, page: { ...C, write: 0 }, pageB: { ...C, write: 1, roll: 0 }, deskB: { ...C, stop: 1 },
  out: { ...C, x: 0 }, ride: { ...C, look: 0 }, split: { ...C, go: 0 }, coast: { ...C, x: -20 }, gov: { ...C, x: 60, read: 1 }, window: { ...C, turn: 0 },
};
export const BEATS = chain(START, [
  ['保罗站在公会当中', 'hall', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['一直凭着清白的良心', 'hall', 6, { cx: 176, cy: 146, z: 2 }],
  ['旁边的人抬手就打在他嘴上', 'hall', 5, { hit: 1, cx: 168, cy: 156, z: 1.7 }],
  ['保罗转过脸来', 'hall', 6, { hit: 0, point: 1, cx: 246, cy: 152, z: 1.45 }],
  ['一堵快倒的墙', 'wall', 7, { paint: 1, crack: 1, cx: 200, cy: 146, z: 1.05 }],
  ['坐在那里按律法审他', 'hallB', 6, { cx: 312, cy: 150, z: 2.1 }],
  ['你辱骂上帝的大祭司吗', 'hallB', 5, { cx: 156, cy: 152, z: 1.9 }],
  ['弟兄们，我不知道他是大祭司', 'hallB', 6, { bow: 1, cx: 196, cy: 154, z: 1.5 }],
  ['左边坐的和右边坐的', 'hallB', 6, { bow: 0, cx: 120, cy: 158, z: 1.25 }],
  ['一边是撒都该人', 'hallB', 7, { cx: 24, cy: 160, z: 1.8 }],
  ['保罗提高了声音', 'hallB', 6, { lift: 1, cx: 184, cy: 146, z: 1.7 }],
  ['对着彼此喊', 'hallB', 7, { riot: 1, lift: 0, cx: 170, cy: 146, z: 1 }],
  ['我们在这个人身上找不出什么恶事', 'hallB', 6, { cx: 236, cy: 140, z: 2 }],
  ['有人伸手来拉他', 'hallB', 6, { pull: 1, cx: 180, cy: 156, z: 1.6 }],
  ['兵冲下去', 'hallB', 6, { save: 1, cx: 156, cy: 154, z: 1.2 }],
  ['又是营房，又是晚上', 'cell', 6, { cx: 200, cy: 146, z: 1 }],
  ['他这一趟，到底有没有人听进去', 'cell', 6, { cx: 116, cy: 184, z: 2 }],
  ['放心！', 'cell', 6, { light: 0.6, up: 0.6, cx: 150, cy: 168, z: 1.5 }],
  ['主站在他旁边', 'cell', 7, { light: 1, up: 1, cx: 172, cy: 152, z: 1.15 }],
  ['也必须照样在罗马作见证', 'cell', 6, { cx: 124, cy: 182, z: 2.3 }],
  ['罗马。隔着整整一片海', 'rome', 7, { on: 1, cx: 230, cy: 150, z: 1.15 }],
  ['有四十多个犹太人站在一起', 'plot', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['不杀掉保罗，就不吃不喝', 'plot', 6, { oath: 1, cx: 200, cy: 190, z: 2.1 }],
  ['他们去见祭司长和长老', 'ask', 7, { near: 1, cx: 226, cy: 154, z: 1.4 }],
  ['从营房到公会，路不长', 'alley', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['总会有第四十一个人听见', 'spy', 6, { x: 92, cx: 146, cy: 158, z: 1.5 }],
  ['他一路跑到营房门口', 'steps', 7, { x: 318, cx: 300, cy: 116, z: 1.3 }],
  ['保罗听他说完，没有说话', 'cellDay', 6, { touch: 1, cx: 142, cy: 158, z: 1.8 }],
  ['然后他叫来一个百夫长', 'cellDay', 6, { cent: 1, up: 1, touch: 0.3, cx: 200, cy: 154, z: 1.2 }],
  ['走过一排一排的盾牌', 'corr', 7, { x: 230, cx: 210, cy: 154, z: 1.2 }],
  ['拉着他的手走到一边', 'office', 7, { nx: 134, side: 1, cx: 160, cy: 156, z: 1.35 }],
  ['年轻人一口气说了出来', 'office', 6, { tell: 1, cx: 124, cy: 152, z: 2.2 }],
  ['现在他们已经准备好了', 'alleyB', 6, { cx: 96, cy: 160, z: 1.9 }],
  ['千夫长看着他，好一会儿', 'officeB', 5, { tell: 0.2, cx: 104, cy: 138, z: 2.6 }],
  ['不要告诉任何人', 'officeB', 6, { hush: 1, tell: 0, cx: 118, cy: 158, z: 1.8 }],
  ['走进街上的人群里', 'town', 7, { x: 176, cx: 186, cy: 160, z: 1.3 }],
  ['千夫长没有等到明天', 'yard', 7, { form: 1, cx: 200, cy: 150, z: 1.2 }],
  ['四百七十个人', 'yard', 6, { cx: 200, cy: 140, z: 0.8 }],
  ['还要给保罗备好牲口', 'yard', 6, { horse: 1, cx: 214, cy: 172, z: 1.7 }],
  ['千夫长坐在灯下写信', 'desk', 6, { cx: 196, cy: 154, z: 1.2 }],
  ['我带兵赶到', 'page', 6, { write: 0.8, z: 1.1 }],
  ['其实他是先锁了人', 'deskB', 7, { cx: 150, cy: 140, z: 1.9 }],
  ['不过另一句是实话', 'pageB', 6, { roll: 1, z: 1.1 }],
  ['营房的门开了', 'out', 7, { x: 1, cx: 200, cy: 150, z: 1 }],
  ['保罗骑在当中', 'ride', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['他回头的时候', 'ride', 7, { look: 1, cx: 150, cy: 128, z: 1.05 }],
  ['第二天，步兵掉头回营', 'split', 8, { go: 1, cx: 200, cy: 148, z: 1 }],
  ['该撒利亚。前些日子', 'coast', 7, { x: 170, cx: 200, cy: 150, z: 1.1 }],
  ['总督腓力斯看完信', 'gov', 7, { x: 140, cx: 226, cy: 152, z: 1.15 }],
  ['等告你的人也到了', 'gov', 6, { read: 0, cx: 292, cy: 146, z: 1.9 }],
  ['他被关在从前希律王的王府里', 'window', 8, { turn: 1, cx: 200, cy: 142, z: 1.1 }],
]);

const sets = (K) => {
  const { g } = K, dagger = { ...FOLK.man, ...V('#4a4452', '#36313e', '#8a3a34', { wrap: '#8a7a68', band: '#36313e' }) };
  const S = bibleStage(K, { ...ACTS_FOLK, ...BARRACKS_FOLK, ...COUNCIL_FOLK, plot1: dagger, plot2: { ...dagger, ...V('#6a4a3e', '#4e362d', '#c9a26a', { wrap: undefined }) }, plot3: { ...dagger, ...V('#3f5a5a', '#2d4343', '#a8583f', { wrap: '#b8a88a', band: '#2d4343', beard: '#5a4a40' }) }, plot4: { ...dagger, ...V('#6f6a4a', '#535036', '#5a2a2a', { hair: '#3a2a22', beard: '#3a2a22', wrap: undefined }) } });
  const A = actsStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, sky } = S, { go, roman, kneel, mob, veil, fist } = barracks(S, A, K), jail = caesareaOn(S, A, K), fort = fortress(S, A, g), room = roomSet(S, A), hall = councilOf(S, A, K);
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6;
  /** 马：go 在走；rider 骑在上面的人 */
  const mount = (x, y, k, now, { face = 1, go: mv = 1, c = '#8a5f45', d = '#6b4836', rider = null, load = '#a83f3a' } = {}) => { const t = now * 6 + x, b = mv ? Math.abs(Math.sin(t)) * 1.8 : 0; put(x, y - b, k, () => {
    [[-25, d, 0.6], [21, d, 3.4], [-19, c, 3.9], [27, c, 0.2]].forEach(([u, q, o]) => { const w = mv ? Math.sin(t + o) * 10 : 0, l = mv ? Math.max(0, Math.cos(t + o)) * 6 : 0; limb([[u, -36], [u + w * 0.5 + 1, -18], [u + w, -2 - l]], q, 6.4); limb([[u + w, -1 - l], [u + w + 3, -1 - l]], '#33262a', 5); });
    const n = Math.sin(now * 2.2 + x) * 1.6; limb([[-31, -46], [-41, -36], [-42, -18 + n]], '#2f2226', 6); oval(0, -43, 35, 15, c); poly([[14, -53], [32, -79 + n], [44, -75 + n], [34, -37]], c); limb([[37, -77 + n], [54, -64 + n]], c, 12); poly([[33, -83 + n], [36, -93 + n], [41, -82 + n]], c); poly([[12, -54], [29, -82 + n], [34, -84 + n], [25, -59]], '#2f2226'); limb([[46, -74 + n], [42, -62 + n]], '#c9a26a', 2); poly([[-15, -58], [13, -58], [16, -38], [-18, -38]], load); limb([[-18, -38], [16, -38]], '#e0b060', 2);
    if (rider) rider(); limb([[50, -66 + n], [22, -72]], '#4a3226', 1.6);
  }, 0, face); };
  const riderOf = (who, spear) => () => { const o = { sit: 1, seat: 30, h1: [25, -44] }; if (who === 'paulold') person(who, -4, -28, { ...o, h1: [25, -44] }); else roman(who, -4, -28, spear ? { ...o, h1: [22, -56] } : o, { spear }); };
  const hallSet = ({ now, p, B }) => hall({ now, p: { ...p, px: 0 }, B: { p } }, (v, r) => {
    const X = 176, h = p.hit, q = p.pull, sv = p.save, w = q * Math.sin(now * 5) * 4 * (1 - sv), wh = (n) => Math.sin(now * 5 + n) * 6;
    person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1 - cl(r * 2), seat: COUNCIL.sitH, face: -1, lean: 0.06, h1: B.at.startsWith('旁边的人') ? [34, -72] : r > 0.4 ? [30, -96 + wh(1)] : [24, -40], breath: br(now) });
    if (r > 0.05) { person('sad', lerp(-60, 40, r), 238, { h1: [32, -92 + wh(2)], lean: 0.16 }); person('sad2', lerp(-110, 4, r), 243, { h1: [26, -100 + wh(3)], lean: 0.12 }); person('phar', lerp(480, 268, r), 240, { face: -1, h1: [32, -92 + wh(4)], lean: 0.14 }); person('phar2', lerp(520, 302, r), 245, { face: -1, h1: [30, -88 + wh(5)], lean: 0.14 }); }
    if (q > 0.05 && sv < 0.95) { person('sad', lerp(-80, X - 50, q) - sv * 70, 246, { lean: 0.16, h1: [36, -70 + w], h2: [34, -58] }); person('phar', lerp(480, X + 50, q) + sv * 70, 247, { face: -1, lean: 0.16, h1: [36, -72 - w], h2: [34, -58] }); }
    const x = X + w - sv * 60, o = { k: 1.03, face: 1, lean: -0.16 * h + 0.03, nod: -0.24 * h + 0.34 * p.bow, h1: p.point > 0.2 ? [40, -80] : p.lift > 0.2 ? [28, lerp(-60, -108, p.lift)] : q > 0.3 ? [34, -66] : p.bow > 0.3 ? [16, -60] : [15, -43], h2: h > 0.3 ? [16, -84] : p.lift > 0.2 ? [-16, -96] : q > 0.3 ? [-24, -64] : null, breath: br(now, 2) };
    if (sv > 0.05) { roman('trib', lerp(-120, -6, sv), 240, { h1: [34, -76] }); roman('legion', lerp(-160, x - 44, sv), 243, { lean: 0.1, step: sv < 0.95 ? now * 9 : null, h1: [34, -62] }, {}); }
    person('paulold', x, 244, o);
    if (sv > 0.05) { roman('legion', lerp(420, x + 48, sv), 246, { face: sv > 0.9 ? -1 : -1, step: sv < 0.95 ? now * 9 : null, h1: [34, -60] }, {}); roman('legion', lerp(460, x + 92, sv), 243, { face: 1, step: sv < 0.95 ? now * 9 : null }, { shield: 1 }); }
    if (r < 0.4) { person('tguard', X - 44 + h * 10, 246, { lean: 0.14 * h, h1: h > 0.02 ? [lerp(10, 37, h), lerp(-50, -94, h)] : B.at.startsWith('你辱骂') ? [28, -70] : null, breath: br(now, 4) }); person('tguard', X - 92, 243, { breath: br(now, 5) }); }
  });
  const alleySet = ({ now, p }) => {
    const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) A.block(n * 88, 214, 84, 120 + RN[n + 20] * 60, { time: 'dawn', seed: n + 30, c: n % 2 ? '#c9ad82' : '#b99c74' }); });
    lens(v, 1, () => {
      A.paving(226, '#a98e74', 'dawn'); const wl = (x, w, c, d) => { box(x, -200, w, 436, c); box(x + w - 16, -200, 16, 436, d); for (let r = 0; r < 19; r++) { limb([[x, -46 + r * 15], [x + w, -46 + r * 15]], 'rgba(50,30,40,.16)', 1.4); for (let n = 0; n * 30 < w; n++) limb([[x + n * 30 + (r % 2) * 15, -46 + r * 15], [x + n * 30 + (r % 2) * 15, -31 + r * 15]], 'rgba(50,30,40,.13)', 1.4); } }; const hole = (x) => { g.beginPath(); g.moveTo(x - 27, 236); g.lineTo(x - 27, 128); g.arc(x, 128, 27, Math.PI, 0); g.lineTo(x + 27, 236); g.closePath(); g.fillStyle = '#241a2a'; g.fill(); };
      wl(-1500, 1420, '#8f7868', '#75604f'); wl(-60, 186, '#937b69', '#786252'); wl(274, 190, '#8d7565', '#725c4e'); wl(480, 1400, '#927a68', '#765f50'); for (const x of [8, 86, 330, 408]) hole(x);
      const peek = Math.sin(now * 0.9) * 3, kn = (x, y, o) => { const [a, b] = handAt(x, y, o.h1, o), f = o.face ?? 1; limb([[a - 3 * f, b + 1], [a + 2 * f, b]], '#4a2f22', 5); limb([[a + 3 * f, b], [a + 17 * f, b - 7]], '#d6dae2', 3.4); };
      for (const [w, x, y, f, i] of [['plot1', 6 + peek, 238, 1, 0], ['plot3', 88 + peek, 238, 1, 1], ['plot2', 328 - peek, 238, -1, 2], ['plot4', 410 - peek, 238, -1, 3]]) { const o = { face: f, lean: 0.12, nod: 0.08, h1: [15, -46], breath: br(now, i) }; person(w, x, y, o); kn(x, y, o); }
      const o1 = { face: 1, lean: 0.2, h1: [18, -44], breath: br(now, 5) }; person('plot1', 140, 246, o1); kn(140, 246, o1); person('plot3', 262, 247, { face: -1, lean: 0.14, h1: [30, -70], breath: br(now, 6) });
    });
    veil(0.16, '30,16,50');
  };
  const plotRoom = ({ now, p }, spy) => {
    const v = cam(p, now); room(v, now, { win: 'day', wx: spy ? [300] : [96, 304], door: spy ? 0.35 : null, dx: 128, wall: '#a88c74', low: '#7d624e', floor: '#76594a', dk: 0.24, shelf: 0 });
    lens(v, 1, () => {
      if (spy) { box(-1500, -900, 1580, 1134, '#54424a'); box(72, -900, 12, 1134, '#3e3038'); for (let r = 0; r < 14; r++) limb([[-1500, -40 + r * 21], [72, -40 + r * 21]], 'rgba(20,12,26,.2)', 1.5); [['plot1', 214, 1], ['plot2', 250, -1], ['plot3', 288, -1], ['plot4', 322, -1]].forEach(([w, x, f], i) => person(w, x, 240, { face: f, h1: i % 2 ? [22, -62] : null, breath: br(now, i) })); person('nephew', p.x - 36, 246, { k: 0.94, face: 1, lean: 0.14, nod: 0.05, h1: [17, -84], step: Math.abs(p.x - 92) > 1.5 ? now * 6 : null, breath: br(now, 5) }); return; }
      const a = p.oath, H = (i) => [lerp(12, 24, a), lerp(-42, -100 + (i % 3) * 5, a)]; for (let n = 0; n < 9; n++) person(['plot3', 'plot1', 'plot4', 'plot2'][n % 4], 16 + n * 46, 228, { k: 0.9, face: n < 5 ? 1 : -1, h1: H(n), breath: br(now, n) });
      A.table(200, 258, 176); for (const [x, k] of [[150, 1.2], [182, 1.25], [218, 1.15]]) A.loaf(x, 236, k); S.jar(252, 236, 0.86); for (const x of [272, 126]) { poly([[x - 6, 226], [x + 6, 226], [x + 4, 236], [x - 4, 236]], '#d9a35c'); oval(x, 226, 6, 2, '#8fc0d0'); }
      for (const [w, x, f, i] of [['plot1', 58, 1, 0], ['plot2', 96, 1, 1], ['plot3', 304, -1, 2], ['plot4', 344, -1, 3], ['plot2', 14, 1, 4], ['plot1', 388, -1, 5]]) person(w, x, 252, { face: f, k: 1.02, nod: 0.12, h1: [lerp(14, 26, a), lerp(-44, -96, a)], breath: br(now, i + 9) });
    });
  };
  const cellSet = ({ now, p, B }) => {
    const v = cam(p, now), day = B.set === 'cellDay'; A.prison(v, now, { night: day ? 0.25 : 1, open: day ? lerp(0.1, 1, p.cent) : 0, torch: day ? 0.4 : 0.7, day: day ? 1 : 0 });
    lens(v, 1, () => {
      const u = p.up; if (!day) { const L = p.light; glow(200, 150, 240, 0.45 * L, '255,236,186'); A.risen(218, 240, L, now, 132); person('paulold', 104, 244, { sit: 1, seat: 12, legs: 'cross', nod: lerp(0.4, -0.2, u), lean: lerp(0.24, -0.02, u), h1: L > 0.5 ? [22, -46] : null, rim: 0.8 * L, rimC: '255,236,186', breath: br(now) }); limb([[88, 242], [72, 242], [70, 160]], 'rgba(120,126,138,.8)', 2.6); } else {
        const t = p.touch, c = p.cent; person('paulold', 116, 244, { k: 1.03, h1: c > 0.5 ? [36, -74] : t > 0.05 ? [lerp(20, 40, t), lerp(-50, -78, t)] : null, nod: 0.14 * (1 - c), breath: br(now) }); person('nephew', 160, 246, { k: 0.94, face: c > 0.6 ? 1 : -1, nod: -0.06, h1: c > 0.6 ? null : [19, -50 + Math.sin(now * 4) * 2], breath: Math.sin(now * 5) * (1 - c) }); if (c > 0.03) roman('cent', lerp(PRISON.door, 262, c), 243, { face: -1, step: c < 0.97 ? now * 7 : null, breath: br(now, 3) }); }
    });
  };
  const officeSet = ({ now, p, B }) => {
    const v = cam(p, now), nt = B.set.startsWith('desk'); room(v, now, { win: nt ? 'night' : 'day', wx: [210], door: nt ? 0 : 1, dx: 352, wall: '#b8a08a', low: '#8a4a44', floor: '#8d7364', dk: nt ? 0.42 : 0, shelf: 0 });
    lens(v, 0.92, () => { if (nt) for (const [x, l] of [[88, 1], [118, 0.7]]) { limb([[x, 60], [x, 72]], '#4a3a3a', 5); A.chainOf(x, 72, x, 72 + 60 * l, 0); g.beginPath(); g.arc(x, 78 + 62 * l, 8, 0, 6.283); g.strokeStyle = '#5c606b'; g.lineWidth = 4; g.stroke(); } put(272, 112, 1, () => { box(-15, -34, 30, 62, '#8f2f30', 6); box(-12, -31, 24, 56, '#a83a38', 5); limb([[0, -28], [0, 22]], '#e0b060', 2.6); oval(0, -2, 6, 7, '#e6c47a'); }); });
    lens(v, 1, () => {
      const tb = () => { box(212, 200, 84, 7, '#9a6d47', 2); for (const x of [218, 284]) box(x, 206, 6, 38, '#6b4a32'); };
      if (nt) { const w = p.stop < 0.5; person('trib', 176, 244, { k: 1.03 }.k ? { k: 1.03, sit: 1, seat: 26, lean: w ? 0.26 : 0.08, nod: w ? 0.24 : -0.02, h1: w ? [38, -48 + Math.sin(now * 5) * 1.4] : [17, -78], h2: [30, -46], breath: br(now) } : {}); box(158, 218, 36, 26, '#6b452f', 2); tb(); put(238, 199, 1, () => { poly([[-22, 0], [-18, -5], [24, -5], [22, 0]], '#f0e2bd'); }); S.oil(276, 200, 1.2, now, 1); if (w) limb([[215, 195], [222, 178 + Math.sin(now * 5) * 1.4]], '#7a5236', 2); glow(262, 170, 160, 0.4, '255,196,110'); return; }
      tb(); A.scroll(244, 193, 0.8, 0.2, 0); const sd = p.side, tx = lerp(190, 92, sd), st = go(p, B, 'side', now) ?? (sd > 0.02 && sd < 0.98 ? now * 6 : null), hs = p.hush, mv = sd > 0.02 && sd < 0.97;
      if (sd < 0.5 || B.set === 'office') roman('cent', 322, 242, { face: -1, breath: br(now, 4) });
      const o = { k: 1.05, face: mv ? -1 : 1, step: mv ? now * 6 : null, lean: mv ? 0 : 0.12, nod: mv ? 0 : 0.14, h1: mv ? [-26, -48] : hs > 0.3 ? [36, -76] : [13, -44], h2: hs > 0.3 ? [16, -92] : null, breath: br(now) }; roman('trib', tx, 246, o); const t = p.tell; person('nephew', p.nx, 247, { k: 0.94, face: -1, step: mv ? now * 6 + 1 : null, nod: -0.1, lean: 0.1 * t, h1: mv ? [24, -52] : t > 0.3 ? [32, lerp(-52, -72, 0.5 + 0.5 * Math.sin(now * 4))] : [14, -48], h2: t > 0.3 ? [24, lerp(-50, -66, 0.5 + 0.5 * Math.sin(now * 4 + 2))] : null, breath: br(now, 1) });
    });
  };
  const pageSet = ({ now, p }) => {
    const v = cam(p, now), W = p.write, R = p.roll ?? 0; g.fillStyle = '#6a4836'; g.fillRect(-1700, -1000, 3900, 2600);
    lens(v, 1, () => { for (let n = -6; n < 14; n++) limb([[-1500, n * 48], [1900, n * 48 + 6]], 'rgba(30,14,20,.3)', 3); glow(330, 50, 300, 0.75, '255,190,100'); const wd = lerp(150, 34, R); if (R > 0.96) { put(200, 146, 1, () => { box(-120, -22, 240, 44, '#ecdcb2', 20); box(-120, 4, 240, 16, 'rgba(120,80,50,.25)', 8); oval(120, 0, 9, 20, '#cdb888'); oval(120, 0, 4, 10, '#8a6a48'); box(-12, -26, 24, 52, '#8f2f30', 2); oval(0, 0, 19, 18, '#b8322f'); oval(0, 0, 12, 11, '#9a2626'); limb([[-5, -4], [0, 5], [6, -5]], '#d96a5a', 2.4); }, -0.05); } else { box(200 - wd, 40, wd * 2, 190, '#f0e2bd'); g.save(); g.beginPath(); g.rect(200 - wd, 40, wd * 2, 190); g.clip(); const N = W * 7.4; for (let n = 0; n < 8; n++) { const f = cl(N - n); if (f <= 0) continue; for (let m = 0; m < 12 * f; m++) limb([[72 + m * 21, 66 + n * 21], [78 + m * 21 + RN[n * 12 + m] * 9, 66 + n * 21 + (RN[m + n] - 0.5) * 3]], '#5a4038', 3); } g.restore(); for (const f of [-1, 1]) { box(200 + f * wd - 12, 30, 24, 210, '#dcc694', 8); limb([[200 + f * wd, 18], [200 + f * wd, 252]], '#8a5a34', 7); }
      if (R < 0.05) { const n = Math.min(7, Math.floor(N)), f = N - n, x = 72 + f * 240, y = 66 + n * 21; limb([[x, y], [x + 40, y - 62]], '#8a5a34', 5); poly([[x - 1, y + 1], [x + 6, y - 14], [x + 10, y - 10]], '#3a2a28'); fist(430, 330, x + 40, y + 4 + Math.sin(now * 9) * 1.5, '#b57c55', '#9a2f34', 0.86); } } });
  };
  const roadNight = (v, now, sp, time = 'night') => { sky(time, v, now, { sun: time === 'night' ? [318, 20, 12] : [330, 142, 19], hills: null }); lens(v, 0.3, () => S.ridge(184, 34, time === 'night' ? '#222a54' : '#a57f86', 0.012, now * sp * 0.25)); lens(v, 0.55, () => S.ridge(204, 24, time === 'night' ? '#1a2146' : '#8a7a66', 0.016, 2 + now * sp * 0.7)); lens(v, 1, () => { box(-1600, 222, 3600, 900, time === 'night' ? '#2a2c4c' : '#c2a67c'); for (let n = 0; n < 24; n++) { const x = W3(n * 71 - now * sp * 62, 1700) - 700; S.rock(x, 232 + (n % 4) * 14, 0.26 + (n % 3) * 0.12, time === 'night' ? '#3c3e62' : '#a88e6a', time === 'night' ? '#2c2e50' : '#8f7656'); } }); };
  return {
    hall: hallSet, hallB: hallSet, cell: cellSet, cellDay: cellSet, plot: (o) => plotRoom(o, 0), spy: (o) => plotRoom(o, 1), alley: alleySet, alleyB: alleySet, office: officeSet, officeB: officeSet, desk: officeSet, deskB: officeSet, page: pageSet, pageB: pageSet,
    wall({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 26, 15], hills: ['#b0a08a', '#9c8a70'] });
      lens(v, 1, () => { S.flat(226, '#c9ae84'); const T = [[60, 236], [52, 120], [70, 92], [112, 84], [150, 96], [196, 80], [250, 88], [292, 74], [330, 96], [344, 236]]; put(0, 0, 1, () => { poly(T, '#a88a6a'); g.save(); g.beginPath(); T.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); for (let r = 0; r < 12; r++) for (let n = 0; n < 12; n++) box(46 + n * 27 + (r % 2) * 13, 74 + r * 14, 25, 12, ['#a08262', '#b2926e', '#947658'][(n * 2 + r) % 3], 2); const X = lerp(40, 352, ramp(p.paint, 0, 0.75)); for (let r = 0; r < 9; r++) box(30, 72 + r * 19, X - 30 - (r % 3) * 9, 20, r % 2 ? '#f6f1e4' : '#efe8d8'); g.restore(); const c = ramp(p.crack, 0.8, 1); if (c > 0.02) { const Q = [[196, 80], [188, 108], [206, 132], [192, 160], [212, 188], [202, 236]]; limb(Q.slice(0, 1 + Math.ceil(c * 5)), '#6a5240', 4); if (c > 0.6) { limb([[206, 132], [240, 146], [252, 170]], '#6a5240', 3); limb([[192, 160], [160, 172]], '#6a5240', 3); } } }); A.pebbles(200, 238, 240, 14, '#a88a6a'); const x = lerp(26, 372, ramp(p.paint, 0, 0.75)), o = { k: 1.02, face: x > 360 ? -1 : 1, step: p.paint > 0.02 && p.paint < 0.74 ? now * 5 : null, h1: x > 360 ? [14, -44] : [28, -74 + Math.sin(now * 5) * 16], breath: br(now) }; person('servant', x, 252, o); const [a, b] = handAt(x, 252, o.h1, o); limb([[a, b + 8], [a + 5, b - 12]], '#7a5236', 3.4); box(a - 4, b - 24, 20, 13, '#f6f1e4', 3); put(18, 256, 1, () => { poly([[-13, -22], [13, -22], [9, 0], [-9, 0]], '#7a5236'); oval(0, -22, 13, 4, '#f6f1e4'); }); });
    },
    rome({ s, now, p }) {
      const v = cam(p, now); A.voyage(v, now, { time: 'night', coast: 0 });
      lens(v, 0.4, () => { const a = p.on * ramp(s, 0.4, 2.6); glow(330, 176, 170, 0.5 * a, '255,200,120'); g.globalAlpha = a; poly([[210, 190], [250, 172], [300, 160], [350, 166], [420, 150], [560, 168], [1900, 170], [1900, 194], [210, 194]], '#1d2348'); for (const [x, y, k] of [[300, 162, 0.3], [390, 158, 0.36]]) A.shrine(x, y, k, 'night'); for (let n = 0; n < 34; n++) box(238 + n * 9, 172 + (n % 4) * 4.4, 2.4, 3, '#ffcf82'); g.globalAlpha = 1; for (let n = 0; n < 12; n++) limb([[256 + n * 22, 198 + (n % 3) * 5], [262 + n * 22, 198 + (n % 3) * 5]], `rgba(255,208,130,${0.6 * a})`, 1.6); });
    },
    ask({ now, p }) { hall({ now, p: { ...p, riot: 0, px: 0 }, B: { p } }, () => { person('highpriest', COUNCIL.seat, COUNCIL.dais, { sit: 1, seat: COUNCIL.sitH, face: -1, lean: 0.2, nod: 0.12, h1: [16, -72], breath: br(now) }); person('elder', 392, 238, { face: -1, breath: br(now, 1), nod: 0.1 }); const n = p.near, X = lerp(140, 258, n), st = n > 0.02 && n < 0.97 ? now * 6 : null; person('plot3', X - 88, 246, { step: st, breath: br(now, 2) }); person('plot2', X - 48, 243, { step: st, breath: br(now, 3) }); person('plot1', X, 246, { k: 1.03, step: st, lean: 0.2, nod: 0.06, h1: [34, -76 + Math.sin(now * 3) * 3], h2: [28, -58], breath: br(now, 4) }); }); },
    steps({ now, p, B }) { const v = cam(p, now); fort(v, now, { open: 0.2, time: 'dawn' }); lens(v, 1, () => { roman('legion', 362, 168, { k: 1.14, face: -1, breath: br(now) }, { shield: 1, spear: 1 }); const st = go(p, B, 'x', now); person('nephew', p.x, onStair(p.x), { k: 0.92, step: st ? now * 11 : null, lean: st ? 0.2 : 0.1, nod: st ? 0 : -0.14, h1: st ? [20, -62] : [26, -64], h2: st ? [-16, -56] : [10, -72], breath: st ? 0 : Math.sin(now * 6) * 1.6 }); }); },
    corr({ now, p, B }) {
      const v = cam(p, now); room(v, now, { win: null, door: null, wall: '#8c7f7a', low: '#6f6262', floor: '#665a58', dk: 0.12, shelf: 0 });
      lens(v, 0.92, () => { for (let r = 0; r < 2; r++) for (let n = -8; n < 16; n++) put(n * 48 + r * 24, 96 + r * 74, 1, () => { box(-17, -32, 34, 62, '#7c2728', 6); box(-14, -29, 28, 56, '#a83a38', 5); limb([[0, -26], [0, 24]], '#e0b060', 2.6); limb([[-12, 0], [12, 0]], '#e0b060', 2.6); oval(0, 0, 6, 7, '#e6c47a'); }); for (let n = -3; n < 7; n++) A.torch(n * 144 + 12, 60, 0.7, now, 1); });
      lens(v, 1, () => { const st = go(p, B, 'x', now); roman('cent', p.x + 40, 244, { k: 1.06, step: st }); person('nephew', p.x - 18, 246, { k: 0.93, step: st, nod: -0.12, h1: [17, -62], h2: [14, -60], breath: br(now) }); for (const x of [-40, 372]) roman('legion', x, 240, { face: x > 200 ? -1 : 1 }, { spear: 1 }); });
    },
    town({ now, p, B }) { const v = cam(p, now); A.street(v, now, { time: 'day' }); lens(v, 1, () => { const u = W3(now * 0.05, 1) * 60; [['man', 300, 234, -1], ['woman2', 246, 236, -1], ['plot3', 338, 238, -1], ['councillor2', 40, 234, 1]].forEach(([w, x, y, f], i) => person(w, x + f * u, y, { face: f, step: now * 4 + i })); const st = go(p, B, 'x', now); person('nephew', p.x, 246, { k: 0.95, step: st, nod: 0.36, lean: 0.06, h1: [15, -58], h2: [12, -56], breath: br(now) }); [['plot1', 380, 252, -1], ['woman', 16, 252, 1]].forEach(([w, x, y, f], i) => person(w, x + f * u, y, { k: 1.05, face: f, step: now * 4 + i * 2 })); }); },
    yard({ now, p }) {
      const v = cam(p, now); A.skyline(v, now, 'night', 0.3, 60);
      lens(v, 0.7, () => { box(-1500, 96, 3400, 130, '#3a3a5c'); for (let n = -30; n < 40; n++) box(n * 48, 82, 28, 16, '#3a3a5c'); for (let r = 0; r < 6; r++) limb([[-1500, 112 + r * 18], [1900, 112 + r * 18]], 'rgba(10,8,30,.25)', 1.5); box(-1600, 208, 3600, 900, '#3c3a56'); for (const x of [-120, 40, 200, 360, 520]) A.torch(x, 150, 0.9, now, 1); });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#454058'); const f = p.form; for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const x = -90 + n * 25 + (r % 2) * 11 + (1 - f) * (n < 12 ? -1 : 1) * (60 + 20 * r), y = 196 + r * 9; S.soldier(x, y, 1.15 + r * 0.14, '#8c3a3a', '#a8adb8'); } for (const x of [-20, 420]) glow(x, 170, 130, 0.35, '255,170,90'); const h = p.horse; if (h > 0.02) mount(lerp(420, 262, h), 246, 0.98, now, { face: -1, go: h < 0.97, load: '#8f6a3f' }); roman('cent', lerp(76, 60, h), 246, { h1: [30, -84] }); person('paulold', 176, 248, { k: 1.03, h1: h > 0.6 ? [34, -62] : null, nod: h > 0.5 ? 0 : 0.08, breath: br(now) }); roman('legion', 132, 247, { h1: [24, -46] }); if (h > 0.02) roman('legion', lerp(480, 324, h), 249, { face: -1, step: h < 0.97 ? now * 6 : null, h1: [22, -52] }); });
    },
    out({ now, p }) {
      const v = cam(p, now); g.save(); g.translate(400, 0); g.scale(-1, 1); sky('night', v, now, { sun: [70, 14, 12], hills: ['#232a56', '#1c224a'] });
      lens(v, 1, () => { box(196, -200, 1700, 440, '#4a4562'); for (let r = 0; r < 20; r++) { limb([[196, -60 + r * 15], [1900, -60 + r * 15]], 'rgba(14,10,34,.22)', 1.4); } for (let n = 0; n < 36; n++) box(190 + n * 48, -214, 28, 18, '#4a4562'); box(-1600, 226, 3600, 900, '#38365a'); box(238, 34, 128, 206, '#5a5474', 3); g.beginPath(); g.moveTo(250, 240); g.lineTo(250, 98); g.arc(302, 98, 52, Math.PI, 0); g.lineTo(354, 240); g.closePath(); g.fillStyle = '#b8763f'; g.fill(); glow(302, 170, 130, 0.7, '255,180,96'); for (const x of [222, 384]) A.torch(x, 130, 1, now, 1); poly([[250, 240], [354, 240], [300, 330], [40, 330]], 'rgba(255,180,100,.16)');
        const F = (n) => 302 - W3(now * 14 + n * 74, 560); g.save(); g.beginPath(); g.rect(-1600, -900, 1954, 2000); g.clip(); for (let n = 0; n < 7; n++) { const X = F(n) + 70; if (n % 2) roman('legion', X, 246, { face: -1, step: now * 6 + n }, { spear: 1, shield: 1 }); else mount(X, 247, 0.96, now + n, { face: -1, c: ['#8a5f45', '#6f6470', '#5a4238'][n % 3], d: '#4a3a40', rider: riderOf('legion', 1) }); } g.restore(); });
      g.restore(); veil(0.12, '10,10,40');
    },
    ride({ now, p }) {
      const v = cam(p, now), L = p.look; roadNight(v, now, 1);
      if (L > 0.02) lens(v, 0.4, () => { g.globalAlpha = L; poly([[-260, 210], [-90, 124], [0, 92], [90, 88], [170, 108], [330, 210]], '#262d5c'); for (let n = 0; n < 16; n++) { const x = 10 + RN[n + 5] * 124, y = 97 + RN[n + 25] * 17; oval(x, y, 2, 2, '#ffd28a'); } g.globalAlpha = 1; glow(74, 104, 80, 0.5 * L, '255,200,120'); });
      lens(v, 1, () => { [[-128, 238], [420, 238], [506, 240]].forEach(([x, y], i) => roman('legion', x, y, { step: now * 6 + i }, { spear: 1, shield: 1 })); mount(56, 242, 0.96, now + 1, { c: '#6f6470', d: '#544b58', rider: riderOf('legion', 1) }); mount(330, 242, 0.96, now + 2, { c: '#5a4238', d: '#443029', rider: riderOf('legion', 1) }); roman('legion', 130, 238, { step: now * 6 + 3 }, { spear: 1 }); roman('legion', 262, 238, { step: now * 6 + 4 }, { spear: 1 });
        mount(192, 248, 1.02, now, { load: '#8f6a3f', rider: () => { const f = L > 0.5; if (f) put(-8, 0, 1, () => person('paulold', 0, -28, { sit: 1, seat: 30, lean: -0.05, nod: -0.05, h1: [22, -44] })); else person('paulold', -4, -28, { sit: 1, seat: 30, nod: 0.08, h1: [25, -44] }); if (f) { const [hx, hy] = headAt(-8, -28, { sit: 1, seat: 30, lean: -0.05, nod: -0.05 }); put(hx, hy, 1, () => { oval(-1, 0, 11, 12, '#cfc6b4'); oval(-2, 0.8, 8.8, 10.2, '#a26a44'); poly([[9, -3], [5, -10.6], [-4, -12], [-11, -5.4], [-2, -6.2], [3, -1], [4.4, 4]], '#cfc6b4'); poly([[12, -2], [3, 8], [6, 15], [14, 11]], '#cfc6b4'); poly([[3, 4], [-10.8, 2], [-9.4, 13], [-4, 22], [1, 12]], '#cfc6b4'); }); } } }); roman('legion', 20, 256, { k: 1.06, step: now * 6 + 5 }, { spear: 1, shield: 1 }); roman('legion', 396, 256, { k: 1.06, step: now * 6 + 6 }, { spear: 1, shield: 1 }); S.dust(250, now, 0.08, '190,190,230'); });
    },
    split({ now, p }) {
      const v = cam(p, now), t = p.go; roadNight(v, now, 0, 'dawn'); lens(v, 0.55, () => { for (let n = 0; n < 6; n++) A.block(250 + n * 44, 206, 42, 26 + RN[n + 8] * 22, { time: 'dawn', seed: n + 40 }); });
      lens(v, 1, () => { for (let n = 0; n < 5; n++) roman('legion', lerp(116, 74, t) - n * 32, 238 + (n % 2) * 8, { face: -1, step: now * 6 + n }, { spear: 1, shield: 1 }); const m = lerp(180, 262, t); mount(m - 60, 240, 0.96, now + 1, { c: '#6f6470', d: '#544b58', rider: riderOf('legion', 1) }); mount(m + 104, 240, 0.96, now + 2, { c: '#5a4238', d: '#443029', rider: riderOf('cent', 0) }); mount(m + 20, 250, 1.02, now, { load: '#8f6a3f', rider: riderOf('paulold', 0) }); S.dust(252, now, 0.14); });
    },
    coast({ now, p, B }) { const v = cam(p, now); A.city(v, now, { time: 'dawn', sea: 1, temple: 0, stalls: 0, statue: 1 }); const st = !!go(p, B, 'x', now); lens(v, 1, () => { mount(p.x - 104, 242, 0.96, now + 1, { go: st, c: '#6f6470', d: '#544b58', rider: riderOf('legion', 1) }); mount(p.x + 96, 242, 0.96, now + 2, { go: st, c: '#5a4238', d: '#443029', rider: riderOf('legion', 1) }); mount(p.x, 250, 1.02, now, { go: st, load: '#8f6a3f', rider: riderOf('paulold', 0) }); }); },
    gov({ now, p, B }) { const v = cam(p, now); A.audience(v, now, {}); lens(v, 1, () => { const r = p.read, st = go(p, B, 'x', now); person('felix', AUDIENCE.seat, AUDIENCE.dais, { sit: 1, seat: AUDIENCE.sitH, face: -1, nod: r * 0.24, lean: 0.06, h1: r > 0.4 ? [27, -52] : [30, -66], h2: r > 0.4 ? [24, -48] : null, breath: br(now) }); if (r > 0.3) A.scroll(301, 160, 0.72, 0.8, 0.1); roman('cent', p.x - 60, 243, { step: st }); roman('legion', p.x - 104, 241, { step: st }, { spear: 1 }); person('paulold', p.x, 245, { k: 1.03, step: st, h1: r < 0.4 ? [14, -44] : [27, -56], breath: br(now, 2) }); roman('legion', 414, 240, { face: -1 }, { spear: 1, shield: 1 }); }); },
    window({ now, p }) {
      const v = cam(p, now); jail.cell(v, now, { open: 0 });
      lens(v, 1, () => { jail.paul(138, 250, { face: p.turn > 0.3 ? -1 : 1, nod: -0.04, h1: [16, -48], h2: [5, -44], breath: br(now) }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
