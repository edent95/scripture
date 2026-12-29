// 《约伯记》第 42 章，「讲成故事」的写法：旋风还在，轮到他回答；三个朋友回头来求他祷告；亲友一人一块可锡他、一个金环；十个儿女，三个女儿有名字也分到地；最后屋里坐着四代人，灯点亮了。
// 上帝只画成旋风里和上面来的光。没有人告诉他为什么，画面也不替它补。先前那十个儿女不回来，只画他望着的那座小山。灰堆、三个朋友从 job-2.js 拿，约伯和院子在 job-stage.js。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { GIRLS, SONS } from './job-stage.js';
import { FRIENDFOLK, FRIENDS, ashStage } from './job-2.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, far: '#94603d', ...more });
const FOLK = {
  // 头发长回来的约伯：同一件红褐外袍，胡子头发全白
  jobwhite: P('#a86f48', '#eae5da', '#8c3f33', '#682b25', '#d9b27a', { beard: '#f6f2e8' }),
  bro1: P('#a26a44', '#b5ada2', '#5c7a94', '#456076', '#e9c27a', { beard: '#b5ada2' }), bro2: P('#ad7449', '#6a5a50', '#9a7a3e', '#785d2c', '#e8dcc0', { beard: '#6a5a50', turban: '#e6dcc4' }), sis1: P('#ad7449', '#6a5a50', '#a35a6a', '#81434f', '#f0d9a0', { wrap: '#ecd0d4', band: '#a35a6a' }), sis2: P('#a56d47', '#8a8078', '#5f8a72', '#476a57', '#e9c27a', { wrap: '#d5e6da', band: '#5f8a72' }),
  // 新的七个儿子
  new1: P('#a26a44', '#2a1c1a', '#4a6f8a', '#37556b', '#e9c27a', { beard: '#2a1c1a', trim: 1, short: 1 }), new2: P('#ad7449', '#3a2622', '#8a6a9a', '#6a5078', '#f0d9a0', { short: 1 }), new3: P('#9a623f', '#1d1518', '#6f8f4a', '#547036', '#e8dcc0', { beard: '#1d1518', trim: 1, short: 1 }), new4: P('#b07850', '#4a3024', '#d08a3a', '#a66a28', '#5a3a2a', { short: 1 }), new5: P('#a86f48', '#2a1c1a', '#e8dcc0', '#c4b592', '#3f6f9a', { short: 1 }), new6: P('#b57a50', '#5a3a2a', '#3a8a80', '#2a6a62', '#f0c46a', { short: 1 }), new7: P('#b07850', '#2a1a18', '#c05a44', '#984432', '#f4dca0', { short: 1 }),
  // 三个女儿：耶米玛（鸽灰白）、基洗亚（桂皮红褐）、基连哈朴（黛蓝）
  jemimah: P('#b57a50', '#2a1a18', '#b9c3d6', '#929db4', '#e8a0a8', { wrap: '#f4f4f8', band: '#e8a0a8' }), keziah: P('#ad7449', '#2a1a18', '#b8683a', '#914d28', '#f0d08a', { wrap: '#f0cfa4', band: '#914d28' }), keren: P('#b07850', '#1d1518', '#2f5f86', '#234a69', '#f0c46a', { wrap: '#a8cbe0', band: '#f0c46a' }),
  // 四代：头发白了的儿子、孙子、孙子的儿子、最小的
  gen1: P('#a26a44', '#cfc8bc', '#4a6f8a', '#37556b', '#e9c27a', { beard: '#cfc8bc', short: 1 }), gen2: P('#ad7449', '#3a2622', '#7f8f4f', '#62703b', '#f0d9a0', { beard: '#3a2622', trim: 1, short: 1 }), gen3: P('#b07850', '#2a1a18', '#c9783a', '#a05c2a', '#f4dca0', { short: 1 }), gen4: P('#b57a50', '#2a1a18', '#e8d9b0', '#c6b588', '#c05a44', { short: 1 }), mum: P('#ad7449', '#2a1a18', '#8a5a7a', '#6b435e', '#f0d9a0', { wrap: '#e0c8d8', band: '#8a5a7a' }),
};
for (const n of [1, 3]) { const { beard, trim, ...c } = FOLK[`new${n}`]; FOLK[`kid${n}`] = c; } // 小时候没有胡子
const KIDS = ['kid1', 'new2', 'kid3', 'new4', 'new5', 'new6', 'new7'], NEWSONS = ['new1', 'new2', 'new3', 'new4', 'new5', 'new6', 'new7'], NEWGIRLS = ['jemimah', 'keziah', 'keren'];

const C0 = { cx: 200, cy: 150, z: 1 }, at = (cx, cy, z, o) => ({ cx, cy, z, ...o });
const STORM = { ...C0, w: 1, up: 0 };
const START = {
  storm: STORM, wonders: C0, storm2: { ...STORM, up: 0.4 }, storm3: { ...STORM, up: 1 }, hearth: C0, storm4: { ...at(210, 170, 1.3), w: 0.8, up: 1 }, ashhand: { ...at(190, 200, 1.8), w: 0.6, up: 0 },
  rebuke: C0, said: C0, rebuke2: C0, drive: C0, come: C0, clean: C0, altar: { ...C0, pray: 0, up: 0 }, green: C0, hair: at(150, 170, 1.4),
  door: C0, absent: at(200, 170, 1.2), meal: C0, comfort: at(200, 176, 1.4), gifts: at(200, 170, 1.1),
  lamb: at(200, 170, 1.2), flock: C0, ten: C0, lookhill: C0, names: C0, dove: C0, cassia: C0, horn: C0, girls: C0, land: C0, share: C0,
  years: C0, gens: C0, room: C0, tale: C0, askwhy: at(180, 170, 1.4), empty: C0, lamp: C0,
};
export const BEATS = chain(START, [
  ['旋风还在转，风里的声音停了', 'storm', 9, at(210, 132, 0.8)],
  ['三个朋友趴在后面', 'storm', 8, at(142, 186, 1.55)],
  ['他问过很多个为什么', 'storm', 7, at(196, 178, 2.2, { up: 0.4 })],
  ['我知道你什么都能做', 'storm', 8, at(228, 156, 1.2, { up: 1 })],
  ['旋风里问的第一句话', 'storm', 8, at(282, 130, 1.7)],
  ['这些事对我太奇妙', 'wonders', 10, at(204, 146, 1.08)],
  ['你听着，我要说话', 'storm2', 7, at(196, 184, 1.7)],
  ['风里有光。约伯抬起头', 'storm2', 8, at(220, 164, 1.35, { up: 1, w: 0.9 })],
  ['我从前只是用耳朵听说过你', 'storm3', 6, at(180, 178, 2.6, { up: 1 })],
  ['小时候，老人在火边讲', 'hearth', 10, at(200, 176, 1.25)],
  ['现在我亲眼看见了你', 'storm4', 10, at(224, 146, 0.95, { up: 2 })],
  ['所以我收回，', 'ashhand', 7, at(180, 192, 1.5)],
  ['他抓起一把灰', 'ashhand', 9, at(196, 204, 2.7)],
  ['风慢慢小了', 'ashhand', 9, at(200, 146, 0.8, { w: 0 })],
  ['三个朋友爬起来', 'rebuke', 8, at(170, 172, 1.25)],
  ['我对你和你的两个朋友发怒', 'rebuke', 8, at(146, 182, 1.9)],
  ['三个人都低下了头', 'said', 8, at(200, 174, 1.2)],
  ['现在你们要取七头公牛', 'rebuke2', 8, at(206, 146, 0.95)],
  ['我的仆人约伯会为你们祷告', 'rebuke2', 8, at(318, 180, 2)],
  ['他们赶着牛羊上路', 'drive', 9, at(204, 166, 1.06)],
  ['约伯看着他们走近', 'come', 8, at(190, 172, 1.15)],
  ['他转过身，走到那座冷了很久的坛', 'clean', 8, at(196, 184, 1.45)],
  ['火点着了。以利法站在后面', 'altar', 8, at(230, 168, 1.08)],
  ['从前那些早晨', 'altar', 9, at(172, 176, 1.4, { pray: 1 })],
  ['他说了什么，书上没有写', 'altar', 8, at(206, 126, 0.76, { up: 1 })],
  ['耶和华使约伯恢复了从前的光景', 'green', 9, at(210, 150, 0.95)],
  ['他剃掉的头发又长出来了', 'hair', 8, at(150, 168, 2.3)],
  ['约伯家的门口站满了人', 'door', 8, at(212, 172, 1.1)],
  ['他坐在灰堆上的那些日子', 'absent', 8, at(208, 150, 0.8)],
  ['一张饼从这头传到那头', 'meal', 9, at(200, 178, 1.08)],
  ['他们为他悲伤', 'comfort', 8, at(200, 186, 2.1)],
  ['临走的时候，每人留下', 'gifts', 9, at(200, 172, 1.35)],
  ['空了很久的山坡上', 'lamb', 8, at(214, 200, 2.1)],
  ['后来，「他有一万四千只羊', 'flock', 10, at(206, 146, 0.88)],
  ['他又有了七个儿子、三个女儿', 'ten', 9, at(206, 178, 1.2)],
  ['先前的那十个，没有回来', 'lookhill', 9, at(214, 146, 1.12)],
  ['新的七个儿子叫什么', 'names', 8, at(200, 180, 1.45)],
  ['大女儿叫耶米玛', 'dove', 8, at(196, 160, 1.35)],
  ['二女儿叫基洗亚', 'cassia', 8, at(200, 178, 1.5)],
  ['三女儿叫基连哈朴', 'horn', 8, at(202, 176, 1.6)],
  ['找不到像约伯的女儿', 'girls', 8, at(200, 170, 1.4)],
  ['分产业那天', 'land', 9, at(224, 174, 1.06)],
  ['她们的父亲让她们', 'share', 9, at(200, 152, 0.98)],
  ['约伯又活了一百四十年', 'years', 10, at(204, 150, 1.02)],
  ['他见到了儿子的儿子', 'gens', 8, at(206, 176, 1.4)],
  ['冬天，一家人围着火坐', 'room', 8, at(196, 172, 1.12)],
  ['约伯讲了羊和骆驼', 'tale', 10, at(206, 140, 1.02)],
  ['孩子问他，那是为什么', 'askwhy', 8, at(140, 192, 2.3)],
  ['约伯死了，年纪老迈', 'empty', 9, at(150, 178, 1.35)],
  ['天黑了。屋里坐着四代人', 'lamp', 12, at(200, 162, 1)],
]);

const sets = (K) => {
  const { g } = K, S = ashStage(K, FOLK), SKIN = { ...FRIENDFOLK, ...FOLK };
  const { slow, man, dark, ground, torn, ox, dot, smoke, thread, yard, hall, offering, person, poly, limb, box, oval, glow, fade, put, wash, lens, sky, ridge, tent, house, palm, bush, rock, sheep, camel, donkey, jar, altar, staff, blaze, oil, heap, ashJob, mourner, outside, ashes } = S;
  const br = (now, o = 0) => Math.sin(now * 1.2 + o) * 0.5;
  /** 上面来的光，没有来源 */
  const beam = (x, y, a, w = 90) => { if (a < 0.02) return; for (let n = 0; n < 7; n++) { const m = w * (0.35 + n * 0.17), q = g.createLinearGradient(0, -140, 0, y); q.addColorStop(0, `rgba(255,246,216,${0.15 * a})`); q.addColorStop(1, 'rgba(255,246,216,0)'); g.beginPath(); g.moveTo(x - m * 0.5, -900); g.lineTo(x + m * 0.5, -900); g.lineTo(x + m * 1.2, y); g.lineTo(x - m * 1.2, y); g.closePath(); g.fillStyle = q; g.fill(); } glow(x, -40, 200, 0.4 * a, '255,246,216'); };
  /** 旋风：脚在 (x, y)，高 h。尘土一圈圈绕着，里面透出没有轮廓的光 */
  const whirl = (x, y, h, a, now) => {
    if (a < 0.02) return; const sway = (u) => Math.sin(now * 0.8 + u * 3.2) * 14 * u, W = (u) => lerp(13, h * 0.42, u ** 1.3);
    glow(x, y - h * 0.6, h * 0.75, 0.75 * a, '255,240,204'); fade(0.85 * a, () => { const l = [], r = []; for (let i = 0; i <= 16; i++) { const u = i / 16; l.push([x + sway(u) - W(u), y - u * h]); r.unshift([x + sway(u) + W(u), y - u * h]); } poly([...l, ...r], '#9c8580'); });
    for (let n = 0; n < 5; n++) { const u = 0.2 + n * 0.17; glow(x + sway(u), y - u * h, W(u) * 1.1, 0.5 * a, '255,240,206'); }
    g.lineCap = 'round'; for (let n = 0; n < 74; n++) { const u = n / 73, w = W(u) * (0.86 + RN[n] * 0.24), t = now * (3 - u * 1.4) + n * 1.9; g.beginPath(); g.ellipse(x + sway(u), y - u * h, w, w * 0.17, 0, t, t + 1.5 + RN[n + 50] * 1.8); g.strokeStyle = n % 4 === 0 ? `rgba(255,244,214,${0.6 * a})` : n % 4 === 1 ? `rgba(96,80,88,${0.6 * a})` : n % 4 === 2 ? `rgba(206,176,146,${0.7 * a})` : `rgba(140,116,112,${0.62 * a})`; g.lineWidth = 2.6 + RN[n + 90] * 7 * (0.35 + u); g.stroke(); }
    for (let n = 0; n < 44; n++) { const u = (((now * 0.2 + RN[n + 60]) % 1) + 1) % 1, w = W(u) * (1.05 + RN[n + 120] * 0.5), t = now * 2.6 + n * 2.3; oval(x + sway(u) + Math.cos(t) * w, y - u * h + Math.sin(t) * w * 0.2, 1.5 + RN[n] * 1.6, 1.3, `rgba(${n % 3 ? '190,160,134' : '255,244,214'},${a * Math.sin(Math.PI * u)})`); }
    for (let n = 0; n < 8; n++) oval(x + Math.cos(now * 1.6 + n * 0.8) * 34, y + 2 + Math.sin(now * 1.6 + n * 0.8) * 5, 24, 7, `rgba(196,168,144,${0.28 * a})`);
  };
  /** 趴在地上的朋友，头在 face 那一边，脸埋在袖子里 */
  const prone = (who, x, y, k, face, now) => { const c = SKIN[who], b = Math.sin(now * 1.1 + x) * 0.6; oval(x, y + 2, 54 * k, 4 * k, 'rgba(24,18,34,.28)'); put(x, y, k, () => {
    limb([[-46, -4], [-38, -3]], c.skin, 6); const q = [[-40, -4], [-39, -19], [-28, -31 - b], [-8, -33 - b], [12, -25 - b], [25, -15], [23, -7], [8, -4]]; poly(q, c.cloth); limb([...q, q[0]], c.cloth, 5); poly([[-40, -4], [-39, -14], [-18, -14], [2, -9], [8, -3]], c.shade); limb([[-25, -32 - b], [-19, -5]], c.sash, 5);
    oval(35, -11, 10.6, 9.6, c.hair, 0.25); oval(37, -9, 9, 8, c.skin, 0.2); if (c.wrap) { oval(33, -13, 11.4, 9.6, c.wrap, 0.3); poly([[24, -14], [30, -6], [20, -2], [16, -8]], c.wrap); } if (c.turban) oval(33, -17, 12, 6.4, c.turban, 0.4); limb([[18, -14], [33, -4], [50, -4]], c.cloth, 10); oval(54, -4, 4.6, 3.4, c.skin); for (let n = 0; n < 8; n++) oval(-30 + RN[n] * 60, -12 - RN[n + 9] * 14, 2, 1.2, 'rgba(214,208,208,.5)');
  }, 0, face); };
  const kneel = (x, y, up, now, o = {}) => torn(x, y, { kneel: 1, lean: lerp(0.24, -0.05, cl(up)), nod: lerp(0.44, -0.2, cl(up)), h1: up > 1 ? [lerp(20, 32, up - 1), lerp(-46, -84, up - 1)] : [20, -46], h2: up > 1 ? [lerp(16, 24, up - 1), lerp(-42, -92, up - 1)] : [16, -42], breath: br(now), ...o });
  /** 旋风面前：约伯跪在前面，三个朋友趴在左后方 */
  const stormset = ({ now, p, s, B }) => {
    const v = slow(p, now, s), w = p.w, hand = B.set === 'ashhand'; wash(['#30344c', '#66627a', '#b09a90', '#d3b89c']); fade(1 - w, () => sky('dawn', v, now, { sun: null, hills: ['#a08a94', '#877580'], y: 206 }));
    lens(v, 0.5, () => { fade(w, () => { for (let n = 0; n < 15; n++) oval(-460 + n * 92 + Math.sin(now * 0.4 + n) * 14, 6 + (n % 3) * 24, 104, 30, n % 2 ? 'rgba(52,54,78,.75)' : 'rgba(78,76,100,.7)'); ridge(204, 16, '#7f7078', 0.014, 2); }); });
    lens(v, 1, () => { ground(212, '#a38c7a', 'rgba(70,52,54,.22)', 50); heap(-34, 206, 96, 34); beam(306, 240, 0.8 * (1 - w) * cl(w < 0.98 ? 1 : 0), 80); whirl(308, 240, 300, w, now); glow(256, 236, 120, 0.4 * w, '255,238,200');
      FRIENDS.forEach((f, n) => prone(f, [30, 72, 106][n], [232, 246, 260][n], 0.84, 1, now));
      const h = hand && p.z > 1.55 ? 1 : 0, scoop = hand ? ramp(s, 0.6, 2) : 0;
      if (h) { const y = lerp(-6, -52, scoop), x = lerp(34, 38, scoop); kneel(182, 246, 0.2, now, { h1: [x, y], nod: 0.36, lean: lerp(0.4, 0.14, scoop) }); if (scoop > 0.5) { const run = 1 - ramp(s, 7.4, 9); for (let n = 0; n < 80; n++) { const u = (((now * 0.8 + RN[n + 130]) % 1) + 1) % 1; oval(182 + x + (RN[n + 40] - 0.5) * 12 + u * 9, 246 + y + 4 + u * u * 50, 1, 1.3, `rgba(226,222,228,${run})`); } oval(224, 247, 13 * ramp(s, 2, 8), 3.4 * ramp(s, 2, 8), '#c9c5cc'); } } else kneel(182, 246, p.up, now);
      for (let n = 0; n < 3; n++) { const q = []; for (let i = 0; i <= 5; i++) q.push([152 - i * 7, 232 + n * 5 + Math.sin(now * 7 + i + n) * i * 0.7]); fade(w, () => limb(q, n % 2 ? '#682b25' : '#8c3f33', 4.4)); }
    });
    if (w > 0.05) for (let n = 0; n < 34; n++) { const u = (((now * (0.5 + RN[n + 7] * 0.4) + RN[n]) % 1) + 1) % 1, y = 20 + RN[n + 60] * 230; limb([[-180 + u * 720, y], [-150 + u * 720, y - 4]], `rgba(240,220,194,${0.42 * w * Math.sin(Math.PI * u)})`, 1.5); }
  };

  /** 三个朋友拍土，光从上面落在以利法身上；约伯还在右边 */
  const rebuke = ({ now, p, s, B }) => {
    const v = slow(p, now, s), two = B.set === 'rebuke2', L = two ? 1 : ramp(s, 1.6, 3.6); sky('dawn', v, now, { sun: null, hills: ['#a08a94', '#877580'], y: 206 }); dark(0.1, '40,34,66');
    lens(v, 1, () => { ground(212, '#a38c7a', 'rgba(70,52,54,.22)', 50); heap(-34, 206, 96, 34); beam(two && p.z > 1.5 ? 318 : 128, 250, 0.9 * L, two && p.z > 1.5 ? 60 : 90); glow(128, 246, 80, 0.3 * L, '255,240,200');
      FRIENDS.forEach((f, n) => { const pat = 1 - L, w = Math.sin(now * 8 + n * 2) * 6 * pat; mourner(f, [128, 72, 190][n], [250, 244, 246][n], { face: n === 2 ? -1 : 1, grey: 0.7, lean: lerp(0.34, n ? 0.18 : 0.12, L), nod: lerp(0.3, n ? 0.4 : two ? 0.3 : -0.16, L), h1: pat > 0.3 ? [17 + w, -34 + w] : [12, -46], h2: pat > 0.3 ? [12 - w, -40 - w] : [14, -50], breath: br(now, n) }); if (pat > 0.2) S.puff([128, 72, 190][n], 236, 0.7, now + n); });
      if (two) kneel(318, 246, 0.3, now, { face: -1 }); });
  };

  /** 约伯的坛：三个朋友牵来牛羊 */
  const altarset = ({ now, p, s }) => {
    const v = slow(p, now, s), f = p.pray ? 1 : ramp(s, 0.6, 2.6), U = p.up; sky('dawn', v, now, { sun: null, hills: ['#a07a90', '#83657c'], y: 208 });
    lens(v, 1, () => { ground(214, '#b98f6c', 'rgba(100,60,50,.2)'); beam(200, 210, U * 0.95, 110); offering(200, 232, now, { fire: f, n: p.pray ? (U ? 3 : cl(s / 6) * 3) : 0 }); const pr = p.pray; torn(124, 240, { nod: lerp(0.1, -0.24, pr), lean: lerp(0.08, -0.04, pr), h1: [lerp(34, 25, pr), lerp(-66, -96, pr) + Math.sin(now * 0.8)], h2: [lerp(16, 15, pr), lerp(-50, -100, pr)], breath: br(now) });
      FRIENDS.forEach((w, n) => { const x = [290, 336, 380][n], y = [246, 252, 244][n]; if (pr > 0.5) man(w, x, y, { face: -1, sit: 1, seat: 22, legs: 'cross', lean: 0.36, nod: 0.4, h1: [21, -30], h2: [18, -27], breath: br(now, n) }); else man(w, x, y, { face: -1, nod: 0.44, lean: 0.12, h1: [12, -46], h2: [14, -44], breath: br(now, n) }); });
      if (U) smoke(200, 120, 200, now, 0.22, '255,240,220', 1.1); });
  };

  /** 山坡：full 牲口有多少；green 绿了多少 */
  const HY = (x) => 226 - 44 * ramp(x, 40, 460) + 6 * Math.sin(x * 0.012);
  const slope = (now, green, full, run = 6) => {
    const q = [[-1500, 1100], [-1500, 236]]; for (let x = -700; x <= 1000; x += 20) q.push([x, HY(x)]); q.push([1900, 180], [1900, 1100]); poly(q, '#a49a82'); fade(green, () => poly(q, '#93a95c'));
    for (let n = 0; n < 60; n++) { const x = -340 + RN[n + 300] * 1080, y = HY(x) + 10 + RN[n + 340] * 90; oval(x, y, 14, 2, green > 0.5 ? '#7d934c' : '#8d846e'); if (green > 0.1) { const h = 7 * cl(green * 1.6 - RN[n]); if (h > 0.5) for (const u of [-3, 0, 3]) limb([[x + u, y], [x + u * 1.6 + Math.sin(now + n), y - h]], '#6f8a42', 1.4); if (n % 5 === 0 && green > 0.9) oval(x + 6, y - 6, 2, 2, n % 2 ? '#f4d47a' : '#f0a0a0'); } }
    if (full > 0.01) fade(full, () => { for (let n = 0; n < 15; n++) camel(-300 + n * 66 + ((now * run) % 30), HY(-300 + n * 66) + 2, 0.34 + RN[n] * 0.06, now + n, { go: 1 }); for (let n = 0; n < 230; n++) { const w = n / 230, x = -380 + (((RN[n] * 1140 + now * run * (0.6 + w)) % 1140) + 1140) % 1140; dot(x, HY(x) + 9 + w * 66, 0.5 + w * 0.75, n % 9 ? (n % 3 ? '#f2ead9' : '#e4d8c0') : '#8d7463'); } });
  };
  const hillset = ({ now, p, s, B }) => {
    const v = slow(p, now, s), m = B.set; sky(m === 'flock' ? 'day' : 'dawn', v, now, { sun: m === 'flock' ? [330, 50, 15] : [300, 130, 17], hills: m === 'flock' ? ['#a3a68c', '#8d9670'] : ['#9a8498', '#84708a'], y: 196 });
    lens(v, 1, () => { slope(now, m === 'green' ? ramp(s, 1.5, 6.5) : 1, m === 'flock' ? ramp(s, 0.4, 3.4) : 0);
      if (m === 'green') { house(34, 238, 0.95, 0.4); torn(124, 250, { k: 0.62, nod: -0.06, breath: br(now) }); }
      if (m === 'lamb') { const w = ramp(s, 0.4, 3.6); sheep(lerp(300, 236, w), 244 - 4 * Math.abs(Math.sin(w * 16)), 0.8, now, '#fbf5e8', -1); man('jobwhite', 186, 250, { k: 0.72, lean: 0.5 * ramp(s, 3, 4.6), h1: [lerp(16, 34, ramp(s, 3, 4.6)), lerp(-44, -24, ramp(s, 3, 4.6))], breath: br(now) }); }
      if (m === 'flock') { for (let n = 0; n < 6; n++) ox(-20 + n * 84 + (now * 3) % 20, 262 + (n % 2) * 6, 0.6, now + n, { go: 0.8, c: n % 2 ? '#a8683c' : '#c99a6a', d: n % 2 ? '#86502c' : '#a87c50' }); for (let n = 0; n < 7; n++) donkey(-40 + n * 76, 292, 0.66, now + n, { go: 1 }); man('jobwhite', 122, 250, { k: 0.62, h1: [20, -60], breath: br(now) }); staff(134.4, 250, 54); } });
  };

  /** 吃饭的屋子 */
  const KIN = [['bro1', 60, 229, 1], ['sis1', 100, 227, 1], ['bro2', 142, 227, 1], ['jobwhite', 200, 228, 1], ['sis2', 252, 227, -1], ['east1', 294, 227, -1], ['walker', 336, 229, -1]];
  const table = (v, now, s, { bread = 0, hug = 0 } = {}) => {
    wash(['#4a3038', '#6b4540', '#8a5c48']); lens(v, 0.85, () => { box(-1600, 40, 3600, 176, '#b98d62'); for (let n = 0; n < 60; n++) box(-500 + RN[n] * 1400, 50 + RN[n + 60] * 150, 26, 4, 'rgba(110,70,46,.2)', 2); box(-1600, 28, 3600, 16, '#6b4530'); for (const x of [58, 300]) { box(x, 78, 44, 60, '#7d5a78'); box(x + 3, 81, 38, 54, '#e09a6a'); limb([[x - 5, 76], [x + 49, 76]], '#7a5236', 6); } for (const x of [-120, 200, 520]) { limb([[x, 28], [x, 84]], '#4a3427', 2); oil(x, 96, 1.1, now, 1); } });
    lens(v, 1, () => { S.flat(214, '#9a6a4e'); poly([[-300, 262], [-240, 216], [640, 216], [700, 262]], '#4f6f86'); glow(200, 180, 210, 0.4); const lx = lerp(70, 330, cl(bread));
      KIN.forEach(([w, x, y, f], n) => { const near = bread > 0.02 && Math.abs(lx - x) < 30, me = w === 'jobwhite'; let o = near ? { h1: [f * (lx - x) / 0.88 + 0, -52], h2: [Math.max(8, f * (lx - x) / 0.88 - 6), -48] } : { h1: [22, -34], lean: 0.08 }; if (hug) o = me ? { nod: 0.36, lean: 0.12, h1: [18, -30] } : n === 2 ? { lean: 0.26, nod: 0.2, h1: [42, -58], h2: [24, -36] } : n === 4 ? { lean: 0.26, nod: 0.22, h1: [40, -54], h2: [26, -34] } : { nod: 0.36, lean: 0.12, ...(n % 2 ? { h1: [13, -58] } : {}) }; person(w, x, y, { k: 0.88, face: f, sit: 1, seat: 11, legs: 'cross', breath: br(now, n), ...o }); });
      if (bread > 0.02) { oval(lx, 176 + Math.sin(cl(bread) * 30) * 2, 13, 5.6, '#c98a4a'); oval(lx - 1, 174.6 + Math.sin(cl(bread) * 30) * 2, 10, 3.4, '#e0ac6a'); }
      box(26, 226, 346, 9, '#8a5a38', 3); box(26, 233, 346, 14, '#6b4229', 3); for (const x of [44, 344]) box(x, 244, 8, 12, '#5a3622'); for (let n = 0; n < 9; n++) { const x = 50 + n * 37; oval(x, 225, 11, 3.6, n % 2 ? '#e9d3a6' : '#c97a4c'); oval(x, 222.6, 7, 2.6, n % 2 ? '#8a3f5a' : '#f0d6a0'); } jar(222, 228, 0.7); jar(118, 228, 0.6, '#a85f3a'); });
  };

  /** 四代同堂的屋子。job 1 他在；fire 火；lamp 灯；look 墙上的影子 */
  const homeroom = (v, now, s, { job = 1, fire = 1, lamp = 0, cold = 0, who = 1, kid = 0, up = 0, wall = null, pat = 0 } = {}) => {
    wash(['#3a2a34', '#553c40', '#6e4c44']); lens(v, 1, () => {
      box(-1600, 30, 3600, 186, '#8d6a54'); for (let n = 0; n < 60; n++) box(-500 + RN[n] * 1400, 44 + RN[n + 60] * 160, 24, 4, 'rgba(70,42,36,.22)', 2); box(-1600, 20, 3600, 14, '#4f3428'); for (let n = 0; n < 24; n++) box(-600 + n * 68, 8, 14, 14, '#5f4030');
      wall?.(); box(300, 74, 50, 56, '#1b2348', 2); for (let n = 0; n < 6; n++) oval(306 + RN[n + 4] * 38, 80 + RN[n + 14] * 40, 1, 1, '#dfe4ff'); if (cold) { box(300, 74, 50, 56, '#f4d3a4', 2); poly([[304, 132], [348, 132], [230, 262], [110, 262]], 'rgba(255,226,170,.2)'); } limb([[300, 74], [350, 74], [350, 130], [300, 130], [300, 74]], '#5f4030', 5);
      S.flat(214, '#7a5648'); poly([[-240, 268], [-180, 222], [580, 222], [640, 268]], '#7d3f3d'); for (let n = 0; n < 20; n++) limb([[-170 + n * 40, 228], [-156 + n * 40, 228]], '#d9a860', 2.2);
      glow(232, 146, 230, 0.85 * lamp, '255,214,140');
      box(80, 218, 62, 12, '#6b4530', 2); box(80, 176, 8, 46, '#6b4530', 2); box(84, 228, 7, 18, '#573726'); box(130, 228, 7, 18, '#573726'); box(88, 212, 52, 7, '#c9a45e', 3); if (!job) { limb([[92, 248], [84, 160]], '#8a5a34', 3.4); poly([[90, 211], [138, 211], [142, 226], [120, 222], [92, 228]], '#8c3f33'); limb([[92, 214], [138, 213]], '#e8cf9a', 1.6); }
      if (job) { person('jobwhite', 112, 248, { sit: 1, seat: 34, lean: 0.1, nod: kid > 0.5 ? 0.3 : 0.06, h1: pat ? [lerp(22, 44, pat), lerp(-46, -50, pat) + Math.sin(now * 2) * 1.4 * pat] : wall ? [30, -66 + Math.sin(now * 1.5) * 5] : [24, -46], breath: br(now) }); if (!wall && !pat) limb([[90, 248], [84, 162]], '#8a5a34', 3); }
      if (who) { man('gen1', job ? 262 : 312, job ? 246 : 254, { face: -1, sit: 1, seat: 9, legs: 'cross', k: 0.92, h1: [22, -26], breath: br(now, 1) }); if (up < 0.02) man('gen2', job ? 314 : 276, job ? 250 : 246, { face: -1, sit: 1, seat: 9, legs: 'cross', k: 0.94, h1: [22, -24], breath: br(now, 2) }); man('mum', job ? 358 : 356, 246, { face: -1, sit: 1, seat: 9, legs: 'cross', k: 0.9, h1: [20, -22], breath: br(now, 4) }); man('gen3', 232, 262, { face: job ? -1 : 1, sit: 1, seat: 8, legs: 'cross', k: 0.74, h1: [22, -20], breath: br(now, 3) });
        const kx = lerp(216, 152, kid); man('gen4', job ? kx : 176, job ? 252 : 262, { face: job ? -1 : 1, k: 0.5, sit: job && kid > 0.98 ? 0 : job ? 0 : 1, seat: 8, legs: 'cross', step: job && kid > 0.02 && kid < 0.98 ? now * 9 : null, nod: job ? -0.24 : 0, h1: job && kid > 0.98 ? [26, -52] : null, breath: br(now, 5) }); }
      if (fire > 0.02) { for (const q of [-9, 0, 9]) limb([[196 + q - 10, 262], [196 + q + 10, 259]], '#4a2f24', 4); blaze(196, 260, 24, 30 * fire, now); }
      if (up > 0.02 || lamp > 0.02) { const x = lerp(276, 262, up); if (up > 0.02) man('gen2', x, 244, { face: -1, k: 0.94, step: up < 0.98 ? now * 5 : null, h1: up > 0.9 ? [30, -99] : null, nod: up > 0.9 ? -0.2 : 0, breath: br(now, 2) }); }
      limb([[232, 34], [232, 134]], '#3f2a20', 2); limb([[222, 139], [232, 132], [242, 139]], '#3f2a20', 1.6); oil(232, 148, 1.2, now, lamp);
    });
  };

  return {
    storm: stormset, storm2: stormset, storm3: stormset, storm4: stormset, ashhand: stormset, rebuke, rebuke2: rebuke, altar: altarset, green: hillset, lamb: hillset, flock: hillset,
    /** 太奇妙的事：猎户的星、关在岩石中间的海、旷野的驴、盘旋的鹰 */
    wonders({ now, p, s }) {
      const v = slow(p, now, s); wash(['#0f1638', '#2a3566', '#7a6f96', '#f0b98a'], -140, 230);
      lens(v, 0.2, () => { S.stars(0.8, now); const O = [[93, 26], [131, 32], [104, 60], [112, 58], [120, 55], [98, 92], [138, 88]]; for (const [a, b] of [[0, 2], [1, 4], [2, 5], [4, 6], [2, 4]]) limb([O[a], O[b]], 'rgba(214,226,255,.35)', 1); for (const [x, y] of O) { glow(x, y, 12, 0.7, '214,226,255'); oval(x, y, 2.2, 2.2, '#f4f6ff'); } });
      lens(v, 0.4, () => ridge(196, 30, '#5c5580', 0.012, 1)); lens(v, 1, () => {
        poly([[170, 220], [1900, 210], [1900, 900], [170, 900]], '#a08a62'); for (let n = 0; n < 24; n++) oval(200 + RN[n] * 500, 226 + RN[n + 30] * 60, 12, 2, 'rgba(70,56,40,.25)'); box(-1600, 196, 1770, 900, '#245a78'); for (let r = 0; r < 6; r++) { const q = []; for (let x = -300; x <= 176; x += 12) q.push([x, 202 + r * 14 + Math.sin(x * 0.05 + now * 1.4 + r) * (5 - r * 0.4)]); limb(q, r % 2 ? '#5fa0b4' : '#3f7f98', 5); }
        for (let n = 0; n < 7; n++) { const h = Math.abs(Math.sin(now * 0.9 + n * 1.3)); oval(146 - n * 5, 214 + n * 11 - h * 16, 10, 8 * h + 2, 'rgba(230,244,248,.75)'); } poly([[150, 300], [152, 190], [166, 164], [186, 158], [204, 186], [214, 220], [232, 300]], '#6d5a5e'); poly([[186, 158], [204, 186], [214, 220], [232, 300], [196, 300], [190, 210]], '#574850'); poly([[-60, 210], [-40, 150], [-10, 130], [16, 160], [34, 206], [40, 232], [-60, 240]], '#6d5a5e');
        const d = (s * 16) % 400; donkey(258 + d * 0.5, 246, 0.95, now * 1.6, { go: 1, c: '#b89a7a' }); donkey(306 + d * 0.5, 238, 0.76, now * 1.6 + 1, { go: 1, c: '#a88a6c' }); const a = now * 0.5, hx = 250 + Math.cos(a) * 60, hy = 96 + Math.sin(a) * 16, f = Math.sin(now * 2.2) * 6; poly([[hx - 34, hy - 8 + f], [hx - 12, hy - 6], [hx, hy - 2], [hx + 12, hy - 6], [hx + 34, hy - 8 + f], [hx + 14, hy + 3], [hx + 3, hy + 9], [hx - 3, hy + 9], [hx - 14, hy + 3]], '#3a2a2c'); oval(hx, hy - 4, 3.6, 4.6, '#e8dcc0');
      });
    },
    /** 火边：先是小时候的约伯听老人讲，然后是他讲给十个儿女听 */
    hearth({ now, p, s }) {
      const v = slow(p, now, s), u = ramp(s, 4.4, 5.8), base = (f) => { sky('night', v, now, { sun: null, hills: ['#2c3260', '#262a52'], y: 206 }); lens(v, 1, () => { ground(212, '#4a4464', 'rgba(16,14,40,.25)'); tent(330, 232, 1.4, 0.4, '#54465a', '#3f3448'); f(); }); }, talk = [29, -62 + Math.sin(now * 1.7) * 7], fireat = () => { for (const q of [-9, 0, 9]) limb([[204 + q - 10, 252], [204 + q + 10, 249]], '#4a2f24', 4); blaze(204, 250, 26, 36, now); };
      base(() => { fireat(); man('elder', 134, 248, { sit: 1, seat: 12, legs: 'cross', h1: talk, breath: br(now) }); man('gen4', 176, 256, { k: 0.52, face: -1, sit: 1, seat: 9, legs: 'cross', nod: -0.3, lean: 0.1, breath: br(now, 1) }); man('man', 262, 248, { face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now, 2) }); });
      if (u > 0.01) fade(u, () => base(() => { fireat(); man('job', 134, 248, { sit: 1, seat: 12, legs: 'cross', h1: talk, breath: br(now) }); [...GIRLS, ...SONS.slice(3)].forEach((w, n) => man(w, n < 3 ? 256 + n * 34 : 240 + (n - 3) * 34, n < 3 ? 238 : 261, { k: 0.5 - n * 0.012, face: -1, sit: 1, seat: 9, legs: 'cross', nod: -0.1, breath: br(now, n) })); }));
    },
    /** 从前灰堆边上：三个人站着指着他说 */
    said({ now, p, s }) { const v = slow(p, now, s); outside(v, now, 0.38, () => { ashJob(210, 208, now, { nod: 0.5, h1: [16, -20] }); FRIENDS.forEach((f, n) => { const t = Math.max(0, Math.sin(now * 1.4 - n * 2.1)), x = [84, 128, 330][n]; mourner(f, x, [248, 254, 250][n], { face: n === 2 ? -1 : 1, grey: 0.6, lean: 0.14 * t, h1: [lerp(14, 38, t), lerp(-44, -70, t)], breath: br(now, n) }); }); }); dark(0.14, '96,70,66'); },
    /** 赶着七头公牛、七只公羊 */
    drive({ now, p, s }) { const v = slow(p, now, s), d = Math.min(s, 9) * 6 - 20; sky('day', v, now, { sun: null, hills: ['#b8a48c', '#a08c74'], y: 202 }); lens(v, 1, () => { ground(210, '#c4a276'); poly([[-900, 234], [1300, 232], [1300, 274], [-900, 276]], '#dcc196'); for (let n = 0; n < 7; n++) ox(156 + (n % 4) * 62 + (n > 3 ? 26 : 0) + d, n > 3 ? 254 : 238, n > 3 ? 0.78 : 0.7, now + n, { go: 1, c: ['#a8683c', '#c99a6a', '#7d5238'][n % 3], d: ['#86502c', '#a87c50', '#613e2a'][n % 3] }); for (let n = 0; n < 7; n++) { const x = 130 + n * 36 + d, y = 268 + (n % 2) * 6; sheep(x, y, 0.85, now * 3 + n, '#e9dcc4'); limb([[x + 13, y - 20], [x + 8, y - 24], [x + 7, y - 17], [x + 12, y - 14]], '#8a6a48', 2.4); } FRIENDS.forEach((f, n) => { const x = [28, 72, 104][n] + d, y = [256, 250, 262][n]; man(f, x, y, { k: 0.9, step: now * 3.6 + n, nod: 0.24, h1: [20, -52] }); if (n < 2) staff(x + 19, y, 62); }); }); },
    come({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 0, 5), go = u < 0.98; sky('day', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { ground(212, '#c0a27c'); house(-30, 230, 2); altar(60, 236, 1.3, now, 0); for (const [n, x] of [[0, 380], [1, 430], [2, 478]]) ox(x - 40 * u, 236 + n * 4, 0.8, now + n, { face: -1, go: go ? 1 : 0, c: n % 2 ? '#c99a6a' : '#a8683c' }); torn(122, 246, { nod: 0.02, breath: br(now) }); FRIENDS.forEach((f, n) => man(f, [360, 404, 440][n] - 130 * u, [250, 256, 246][n], { face: -1, step: go ? now * 4 + n : null, nod: 0.4, lean: 0.12, h1: go ? null : [12, -46], breath: br(now, n) })); }); },
    clean({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 1, 6), w = Math.sin(now * 2.6) * 12; sky('day', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { ground(212, '#c0a27c'); altar(214, 244, 1.5, now, 0); fade(1 - u, () => { poly([[188, 193], [202, 184], [220, 186], [240, 193]], '#8f8f96'); poly([[202, 184], [220, 186], [218, 191], [198, 191]], '#a9a9b0'); limb([[200, 189], [219, 183]], '#3a3438', 3.4); }); poly([[238, 250], [250, 250 - 12 * u], [270, 250 - 10 * u], [286, 250]], '#9a9aa2'); if (u > 0.02 && u < 0.98) for (let n = 0; n < 20; n++) { const q = (((now * 0.9 + RN[n]) % 1) + 1) % 1; oval(236 + q * 30, 190 + q * q * 56, 2, 1.5, 'rgba(214,212,220,.8)'); } torn(146, 248, { lean: 0.26, nod: 0.14, h1: [44 + (u < 0.98 ? w : 0) * 0.5, -62], h2: [18, -44], breath: br(now) }); FRIENDS.forEach((f, n) => man(f, [330, 368, 404][n], [250, 256, 248][n], { face: -1, nod: 0.36, h1: [12, -46], h2: [14, -44], breath: br(now, n) })); }); },
    /** 头发长回来，袍子也不破了 */
    hair({ now, p, s }) { const v = slow(p, now, s), h = ramp(s, 1.4, 5); sky('dawn', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { yard(now, { son: 0, lit: 0.5 * h }); const o = { nod: lerp(0.14, -0.08, h), h1: [16, -48], breath: br(now) }; if (h < 0.99) torn(154, 244, o); if (h > 0.01) fade(h, () => man('jobwhite', 154, 244, o)); }); },
    door({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 0, 3); sky('day', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { yard(now, { son: 0, lit: 0.6 }); man('jobwhite', 124, 242, { h1: u > 0.8 ? [28, -66] : null, breath: br(now) }); [['bro1', 176, 248], ['sis1', 212, 244], ['bro2', 246, 251], ['sis2', 280, 244], ['east1', 314, 252], ['walker', 346, 245], ['east2', 378, 252], ['walker2', 412, 246]].forEach(([w, x, y], n) => man(w, x + (1 - u) * (60 + n * 14), y, { face: -1, k: 0.95 - n * 0.01, step: u < 0.98 ? now * 5 + n : null, nod: 0.16, h1: n % 3 === 0 && u > 0.9 ? [24, -58] : n % 3 === 1 ? [18, -46] : null, breath: br(now, n) })); }); },
    absent({ now, p, s }) { const v = slow(p, now, s); outside(v, now, 0.47, () => { ashJob(210, 208, now, { scrape: 1 }); }); },
    meal({ now, p, s }) { table(slow(p, now, s), now, s, { bread: cl(s / 8) }); },
    comfort({ now, p, s }) { table(slow(p, now, s), now, s, { hug: 1 }); },
    /** 桌上：一人一块可锡他、一个金环 */
    gifts({ now, p, s }) {
      const v = slow(p, now, s); wash(['#4a3038', '#6b4540', '#8a5c48']); lens(v, 0.85, () => { box(-1600, 20, 3600, 196, '#b98d62'); for (let n = 0; n < 60; n++) box(-500 + RN[n] * 1400, 30 + RN[n + 60] * 150, 26, 4, 'rgba(110,70,46,.2)', 2); }); glow(200, 90, 230, 0.55);
      lens(v, 1, () => { poly([[-1500, 170], [1900, 170], [1900, 236], [-1500, 236]], '#8a5a38'); poly([[-1500, 236], [1900, 236], [1900, 900], [-1500, 900]], '#6b4229'); for (let n = 0; n < 9; n++) limb([[-400 + n * 130, 178 + (n % 4) * 14], [-320 + n * 130, 178 + (n % 4) * 14]], '#7a4e30', 2);
        for (let n = 0; n < 8; n++) { const u = cl((s - 0.2 - n) / 0.8), c = n % 4, r = Math.floor(n / 4), x = 116 + c * 56 + r * 10, y = 190 + r * 28, d = (1 - u) ** 2 * 90, hand = u > 0 && s - 0.2 - n < 1.5; if (u <= 0) continue; oval(x + 8, y + 3, 22, 4, 'rgba(50,24,20,.3)'); put(x, y - d, 1, () => { poly([[-13, 1], [-11, -9], [-3, -13], [8, -11], [12, -3], [9, 3], [-4, 4]], '#c3c8ce'); poly([[8, -11], [12, -3], [9, 3], [3, 0]], '#989ea8'); limb([[-8, -7], [1, -10]], '#eef1f4', 1.6); g.beginPath(); g.ellipse(24, -2, 10, 6, 0, 0, TAU); g.strokeStyle = '#b57a1e'; g.lineWidth = 5; g.stroke(); g.beginPath(); g.ellipse(24, -3, 10, 6, 0, 0, TAU); g.strokeStyle = '#f4c654'; g.lineWidth = 3; g.stroke(); }); if (hand) { const q = cl((s - 0.2 - n - 0.8) / 0.7) * 90, cc = ['#5c7a94', '#a35a6a', '#9a7a3e', '#5f8a72', '#4f7f8f', '#a8895c', '#a8864a', '#7c8a6c'][n]; limb([[x + 6, y - d - 18 - q], [x + 46, y - d - 90 - q], [x + 90, y - 330]], cc, 26); limb([[x + 4, y - d - 14 - q], [x + 14, y - d - 32 - q]], '#a86f48', 13); oval(x + 2, y - d - 12 - q, 10, 8, '#a86f48'); } }
      });
    },
    ten({ now, p, s }) { const v = slow(p, now, s), u = ramp(s, 0, 4), go = u < 0.98; sky('day', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { yard(now, { son: 0, lit: 0.6 }); man('jobwhite', 146, 241, { sit: 1, seat: 14, nod: 0.04, h1: [26, -36], h2: [22, -30], breath: br(now) }); [...KIDS, ...NEWGIRLS].forEach((w, n) => man(w, lerp(420, 184, u) + ((n * 7) % 10) * 21 * lerp(1.2, 1, u), 236 + ((n * 3) % 4) * 9, { k: 0.4 + ((n * 7) % 10) * 0.028, face: -1, step: go ? now * 8 + n : null, h1: n % 4 === 0 ? [20, -88 + Math.sin(now * 5 + n) * 4] : null, breath: br(now, n) })); }); },
    /** 天快黑，他望着从前大儿子家的那座小山；草已经长满了 */
    lookhill({ now, p, s }) {
      const v = slow(p, now, s); sky('dusk', v, now, { sun: null, hills: ['#7a4f6e', '#5f4262'], y: 192 }); lens(v, 1, () => { ground(206, '#8d7a62', 'rgba(50,30,44,.2)', 20); poly([[170, 208], [230, 190], [286, 176], [334, 176], [392, 192], [450, 208]], '#7f8a56'); poly([[290, 178], [306, 178], [330, 208], [300, 228], [250, 300], [420, 600], [60, 600], [180, 290], [272, 226], [310, 206]], '#b39a7a'); hall(308, 181, 0.24, { fall: 1 }); for (let n = 0; n < 26; n++) { const x = 256 + RN[n] * 110, y = 182 + RN[n + 30] * 14; limb([[x, y], [x + Math.sin(now + n) * 1.6, y - 7 - RN[n + 60] * 5]], '#94a35e', 1.5); } palm(350, 182, 0.4, now); });
      lens(v, 1.35, () => person('jobwhite', 108, 330, { k: 1.75, breath: br(now), nod: 0.02 + 0.02 * Math.sin(now * 0.6) }));
    },
    names({ now, p, s }) { const v = slow(p, now, s); sky('day', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); lens(v, 1, () => { yard(now, { son: 0, lit: 0.6 }); man('jobwhite', 146, 241, { sit: 1, seat: 14, nod: 0.08, h1: [32, -38 + Math.sin(now * 1.4) * 2], breath: br(now) }); NEWGIRLS.forEach((w, n) => man(w, 196 + n * 34, 246 + (n % 2) * 4, { k: 0.62 - n * 0.06, face: -1, nod: -0.06, h1: n === 0 ? [24, -56] : null, breath: br(now, n) })); KIDS.forEach((w, n) => man(w, 308 + n * 20, 232 + (n % 2) * 8, { k: 0.5 + (n % 3) * 0.04, face: n % 2 ? 1 : -1, breath: br(now, n) })); }); },
    /** 耶米玛：屋顶上，鸽子落在手上 */
    dove({ now, p, s }) {
      const v = slow(p, now, s); sky('dawn', v, now, { sun: [306, 120, 17], hills: ['#c08a90', '#a0748a'], y: 214 }); const bird = (x, y, k, f, face = 1) => put(x, y, k, () => { poly([[-22, 3], [-8, -3], [-6, 5]], '#dfe3ec'); oval(0, 0, 11, 6.4, '#fbfbfd', -0.15); oval(10, -6, 5, 4.8, '#fbfbfd'); poly([[14, -7], [19, -5], [14, -4]], '#e8a05a'); poly([[-6, -2], [5, -3], [-2, -6 - 18 * f], [-14, -4 - 20 * f]], '#e9ecf4'); }, 0, face);
      lens(v, 1, () => { box(-330, 226, 700, 400, '#d3b78c'); box(-340, 216, 720, 13, '#b0936a', 2); for (let n = 0; n < 24; n++) box(-310 + RN[n] * 640, 240 + RN[n + 30] * 80, 20, 4, 'rgba(90,64,40,.2)', 1); jar(286, 217, 0.9); jar(312, 217, 0.7, '#a85f3a'); man('jemimah', 176, 216, { nod: -0.14, h1: [32, -72], h2: [10, -44], breath: br(now) }); const u = ramp(s, 0.6, 3.4), f = u < 0.98 ? Math.sin(now * 14) : 0.05; bird(lerp(420, 214, u), lerp(20, 136, u), 0.9, f, -1); for (let n = 0; n < 4; n++) bird(((n * 120 + now * 22) % 620) - 120, 46 + n * 17 + Math.sin(now + n) * 6, 0.55, Math.sin(now * 10 + n * 2)); });
    },
    /** 基洗亚：一篮桂皮，香气往上飘 */
    cassia({ now, p, s }) { const v = slow(p, now, s); sky('noon', v, now, { sun: null, hills: ['#c9b088', '#b0a070'], y: 204 }); lens(v, 1, () => { ground(212, '#d0a878'); house(380, 226, 2); for (const [x, k] of [[-10, 1.4], [70, 1.2]]) S.tree(x, 232, k, '#5f8a4e', '#4a7040'); poly([[196, 218], [268, 218], [258, 250], [206, 250]], '#b98a4a'); for (let n = 0; n < 4; n++) limb([[199 + n, 224 + n * 7], [265 - n, 224 + n * 7]], '#94682f', 2); for (let n = 0; n < 11; n++) { const x = 202 + n * 6; limb([[x, 220], [x + (n % 3 - 1) * 5, 194 + (n % 4) * 4]], n % 2 ? '#8a4a24' : '#a8602f', 5); } const u = Math.sin(now * 1.1) * 0.5 + 0.5; man('keziah', 160, 248, { lean: 0.14, nod: 0.2, h1: [lerp(30, 16, u), lerp(-56, -80, u)], h2: [30, -48], breath: br(now) }); limb([[160 + lerp(30, 16, u) - 4, 248 + lerp(-56, -80, u) + 6], [160 + lerp(30, 16, u) + 12, 248 + lerp(-56, -80, u) - 8]], '#8a4a24', 5); for (const x of [214, 232, 250]) thread(x, 192, 84, now, 0.9); }); },
    /** 基连哈朴：一只装眼影的小角、一面铜镜 */
    horn({ now, p, s }) { const v = slow(p, now, s); wash(['#5a3d48', '#8a5f58', '#b98a68']); lens(v, 0.85, () => { box(-1600, 20, 3600, 196, '#c49a72'); for (let n = 0; n < 50; n++) box(-500 + RN[n] * 1400, 30 + RN[n + 60] * 150, 26, 4, 'rgba(110,70,46,.18)', 2); box(40, 66, 56, 70, '#f6d9a4', 2); limb([[40, 66], [96, 66], [96, 136], [40, 136], [40, 66]], '#7a5236', 5); }); lens(v, 1, () => { S.flat(214, '#9a6a4e'); poly([[60, 262], [84, 226], [330, 226], [354, 262]], '#35577a'); glow(100, 160, 160, 0.3); man('keren', 156, 252, { sit: 1, seat: 12, legs: 'cross', nod: 0.06, h1: [30, -50], h2: [24, -36], breath: br(now) }); box(214, 224, 74, 7, '#7a5236', 2); for (const x of [220, 278]) box(x, 230, 6, 20, '#5a3a28'); const y = 252 - 50; g.beginPath(); g.moveTo(184, y - 9); g.quadraticCurveTo(212, y - 10, 216, y - 34); g.quadraticCurveTo(200, y - 22, 183, y + 2); g.closePath(); g.fillStyle = '#f0e2c4'; g.fill(); limb([[183, y - 9], [182, y + 2]], '#f0c46a', 5); limb([[198, y - 14], [201, y - 9]], '#c9a45e', 2); oval(252, 196, 20, 23, '#a8702c'); oval(252, 196, 16.4, 19.4, '#eebf6a'); poly([[240, 188], [252, 178], [262, 184], [246, 206]], 'rgba(255,244,208,.55)'); box(249, 216, 6, 9, '#a8702c'); jar(278, 225, 0.5, '#5a8aa0'); }); },
    girls({ now, p, s }) { const v = slow(p, now, s), d = Math.min(s, 7) * 6; sky('day', v, now, { sun: [320, 40, 15], hills: ['#a8a888', '#93a06c'], y: 204 }); lens(v, 1, () => { ground(212, '#a9b46c', 'rgba(80,100,50,.25)'); for (let n = 0; n < 60; n++) { const x = -300 + RN[n] * 1000, y = 222 + RN[n + 70] * 70; limb([[x, y], [x + Math.sin(now + n), y - 7]], '#7d9448', 1.4); oval(x, y - 8, 2.4, 2.2, ['#f4d47a', '#f0a0a0', '#fbf5e8'][n % 3]); } NEWGIRLS.forEach((w, n) => man(w, 118 + n * 46 + d, 248 + (n % 2) * 5, { step: s < 7 ? now * 3.4 + n : null, nod: -0.05, h1: n === 1 ? [18, -62] : null, breath: br(now, n) })); man('walker', 330, 236, { k: 0.8, face: -1, breath: br(now) }); man('walker2', 358, 234, { k: 0.78, face: -1, h1: [22, -60], breath: br(now, 1) }); }); },
    /** 儿子站一排，女儿也站过来 */
    land({ now, p, s }) { const v = slow(p, now, s), w = ramp(s, 2.4, 6), go = w > 0.02 && w < 0.98; sky('day', v, now, { sun: null, hills: ['#a8a888', '#93a06c'], y: 204 }); lens(v, 1, () => { ground(212, '#b9ab72', 'rgba(90,84,50,.2)'); man('jobwhite', 80, 250, { h1: s > 1 ? [28, -84 + Math.sin(now * 4) * 5 * (1 - w)] : null, breath: br(now) }); NEWSONS.forEach((n1, n) => man(n1, 138 + n * 25, 244 + (n % 2) * 3, { k: 0.9, face: -1, breath: br(now, n) })); NEWGIRLS.forEach((n1, n) => man(n1, lerp(470, 314, w) + n * 26, 247 + (n % 2) * 3, { k: 0.88, face: -1, step: go ? now * 5 + n : null, breath: br(now, n) })); }); },
    /** 十块地，十个人各站在自己那一块上 */
    share({ now, p, s }) {
      const v = slow(p, now, s); sky('day', v, now, { sun: [60, 36, 15], hills: ['#a3a68c', '#8d9670'], y: 150 }); lens(v, 1, () => { S.flat(156, '#93a05e'); const Y = [160, 192, 234, 292], X = (u, y) => 200 + (u - 0.5) * lerp(330, 640, (y - 156) / 136), who = [...NEWSONS, ...NEWGIRLS], rows = [3, 4, 3], order = [0, 1, 2, 3, 7, 8, 4, 5, 9, 6]; let i = 0;
        rows.forEach((N, r) => { for (let c = 0; c < N; c++, i++) { const y0 = Y[r], y1 = Y[r + 1], on = ramp(s, 0.3 + i * 0.45, 1.1 + i * 0.45), q = [[X(c / N, y0), y0], [X((c + 1) / N, y0), y0], [X((c + 1) / N, y1), y1], [X(c / N, y1), y1]]; poly(q, ['#c9b45e', '#8fa651', '#b08a58', '#a3b765', '#d3bd70'][(i * 3) % 5]); for (let l = 1; l < 5; l++) { const y = lerp(y0, y1, l / 5); limb([[X((c + 0.06) / N, y), y], [X((c + 0.94) / N, y), y]], 'rgba(80,66,36,.2)', 1.6); } limb([...q, q[0]], '#6d6a44', 2.4); const k = lerp(0.34, 0.62, r / 2), mx = X((c + 0.5) / N, (y0 + y1) / 2), my = lerp(y0, y1, 0.72); rock(X((c + 0.12) / N, y1), y1 - 1, 0.34 + r * 0.12, '#cfc4b0', '#a89c88'); fade(on, () => { glow(mx, my - 18 * k, 50 * k, order[i] > 6 ? 0.5 : 0, '255,240,190'); man(who[order[i]], mx, my, { k, face: c < N / 2 ? 1 : -1, breath: br(now, i) }); }); } }); });
    },
    /** 一年一年过去，门口的小树长高 */
    years({ now, p, s }) { const v = slow(p, now, s), u = cl(s / 8.4), f = (u * 5) % 1; sky('day', v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206 }); fade(0.7 * Math.max(0, Math.sin(f * TAU)) * (u < 0.98 ? 1 : 0), () => sky('dusk', v, now, { sun: null, hills: ['#7a4f6e', '#5f4262'], y: 206 })); lens(v, 1, () => { yard(now, { son: 0, lit: 0.4 }); palm(250, 236, lerp(0.22, 2, u), now); man('jobwhite', 146, 241, { sit: 1, seat: 14, nod: lerp(-0.04, 0.12, u), lean: lerp(0, 0.12, u), h1: [21, -40], breath: br(now) }); staff(167, 242, 62); for (let n = 0; n < 4; n++) { const on = ramp(u, 0.18 + n * 0.2, 0.28 + n * 0.2); if (on > 0.02) fade(on, () => man(['gen1', 'gen2', 'gen3', 'gen4'][n], 292 + n * 29, 246 + (n % 2) * 5, { k: [0.94, 0.94, 0.74, 0.46][n], face: -1, breath: br(now, n) })); } }); },
    gens({ now, p, s }) { const v = slow(p, now, s); sky('dawn', v, now, { sun: null, hills: ['#c0a090', '#a5867c'], y: 206 }); lens(v, 1, () => { yard(now, { son: 0, lit: 0.6 }); man('jobwhite', 146, 241, { sit: 1, seat: 14, lean: 0.12, nod: 0.06, h1: [32, -40], h2: [26, -34], breath: br(now) }); const u = ramp(s, 1.6, 4); man('gen4', lerp(262, 194, u), 252, { k: 0.46, face: -1, step: u > 0.02 && u < 0.98 ? now * 9 : null, h1: [24, -66], h2: [18, -60], breath: br(now) }); man('gen3', 226, 248, { k: 0.74, face: -1, breath: br(now, 1) }); man('gen2', 260, 246, { k: 0.95, face: -1, h1: [14, -46], breath: br(now, 2) }); man('gen1', 298, 249, { k: 0.95, face: -1, nod: 0.1, breath: br(now, 3) }); }); },
    room({ now, p, s }) { homeroom(slow(p, now, s), now, s, { kid: ramp(s, 2, 4.6) }); },
    /** 墙上的影子：羊、骆驼，然后是旋风 */
    tale({ now, p, s }) {
      const v = slow(p, now, s), a = 1 - ramp(s, 4.8, 6), b = ramp(s, 5.4, 7); homeroom(v, now, s, { kid: 1, wall: () => { glow(216, 120, 150, 0.6, '255,196,120'); const c = '#5a3a36'; fade(0.75 * a, () => { for (let n = 0; n < 3; n++) put(150 + n * 52 + s * 3, 150, 0.62, () => { for (const u of [-24, -16, 18, 25]) limb([[u, -48], [u + Math.sin(now * 3 + u + n) * 4, -2]], c, 6); oval(0, -54, 32, 14, c); oval(-2, -70, 11, 13, c); limb([[27, -56], [40, -58], [46, -84], [58, -83]], c, 9); }); for (let n = 0; n < 5; n++) put(146 + n * 30 + s * 3, 166, 0.8, () => { for (const u of [-8, 8]) limb([[u, -9], [u, 0]], c, 3); oval(0, -14, 13, 8, c); oval(16, -17, 5, 4, c); }); });
        fade(0.8 * b, () => { for (let n = 0; n < 15; n++) { const u = n / 14, w = lerp(6, 48, u ** 1.2), t = now * 3 + n * 1.8; g.beginPath(); g.ellipse(226 + Math.sin(now + u * 3) * 7 * u, 166 - u * 112, w, w * 0.2, 0, t, t + 3.6); g.strokeStyle = n % 3 ? c : '#ffe3a8'; g.lineWidth = 4.4; g.stroke(); } put(160, 166, 0.42, () => { limb([[0, -6], [-22, -4]], c, 14); limb([[0, -10], [2, -44]], c, 18); oval(4, -60, 10, 11, c); limb([[4, -40], [24, -52]], c, 7); }); }); } });
    },
    askwhy({ now, p, s }) { homeroom(slow(p, now, s), now, s, { kid: 1, pat: ramp(s, 2.4, 4) }); },
    /** 空了的椅子 */
    empty({ now, p, s }) { homeroom(slow(p, now, s), now, s, { job: 0, who: 0, fire: 0, cold: 1 }); },
    /** 最后：有人站起来点灯 */
    lamp({ now, p, s }) { const v = slow(p, now, 0), up = ramp(s, 1, 3.4), on = ramp(s, 4, 5.6); homeroom(v, now, s, { job: 0, fire: 0.5, up, lamp: on }); dark(0.42 * (1 - on), '18,16,46'); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
