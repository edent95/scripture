// 《列王纪上》第 12 章，「讲成故事」的写法：百姓只求轻一点，罗波安问了老人又问朋友，第三天说出那句重话，国裂成两半；北边的新王怕百姓回头，铸了两只金牛犊。
// 人物 rehoboam、jeroboam 在 FOLK；少年朋友、亚多兰、示玛雅写在本章。大殿、山坡、城门在 kings-stage.js。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { KINGS_FOLK, kingsStage } from './kings-stage.js';

const MEET = { cx: 200, cy: 140, z: 0.95, jx: -60, open: 0, talk: 0, king: 0, away: 0, shout: 0 }, TENT = { cx: 200, cy: 145, z: 1.05, turn: 0, laugh: 0, say: 0, inn: 0 };
const START = {
  come: { cx: 200, cy: 140, z: 0.95, x: -60 }, meet: MEET, meetTalk: { ...MEET, jx: 170, open: 1, cx: 180 }, meetGo: { ...MEET, jx: 170, open: 1, cx: 260, z: 1.3 }, stones: { cx: 160, cy: 140, z: 1.0 },
  old: TENT, oldTurn: { ...TENT, turn: 1, cx: 250, z: 1.3 }, father: { cx: 230, cy: 150, z: 1.5 }, pals: { ...TENT, inn: 0 }, palsB: { ...TENT, inn: 1, laugh: 1 }, passage: { cx: 180, cy: 150, z: 1.2 },
  third: { ...MEET, jx: 150, open: 1 }, thirdSay: { ...MEET, jx: 150, open: 1, king: 1, cx: 300, z: 1.6 }, mem: { cx: 200, cy: 150, z: 1.3 }, thirdShout: { ...MEET, jx: 150, open: 1, shout: 0.4, cx: 90, z: 1.4 },
  bare: { cx: 200, cy: 140, z: 1, x: 300 }, rocks: { cx: 200, cy: 190, z: 1.3 }, flee: { z: 1.0 }, crownJ: { cx: 200, cy: 150, z: 1.1, on: 0 }, split: { cx: 200, cy: 150, z: 1, sp: 0 },
  army: { cx: 200, cy: 140, z: 0.85, sx: -60, low: 0, gone: 0 }, armyTalk: { cx: 200, cy: 140, z: 1.2, sx: 168, low: 0, gone: 0 },
  build: { cx: 200, cy: 150, z: 1.05 }, wall: { cx: 200, cy: 140, z: 1, ppl: 0 }, wallNear: { cx: 160, cy: 150, z: 1.6, ppl: 1 }, chest: { cx: 200, cy: 170, z: 1.3 },
  melt: { cx: 200, cy: 150, z: 1.05, pour: 0 }, calves: { cx: 200, cy: 150, z: 1.4 }, show: { cx: 200, cy: 150, z: 1.1, say: 0 }, showB: { cx: 260, cy: 140, z: 1.3, say: 1 }, sinai: { cx: 200, cy: 140, z: 1 }, dan: { cx: 200, cy: 130, z: 1.2 }, bethel: { cx: 200, cy: 140, z: 0.95 }, lone: { cx: 200, cy: 150, z: 1.2 },
  house: { cx: 200, cy: 140, z: 1 }, robe: { cx: 200, cy: 150, z: 1.2 }, feast: { cx: 200, cy: 140, z: 0.8, up: 0 }, feastUp: { cx: 250, cy: 130, z: 1.4, up: 1 }, hand: { cx: 200, cy: 150, z: 1.2, r: 0 }, man: { cx: 200, cy: 150, z: 1.3 },
};
export const BEATS = chain(START, [
  ['罗波安出发去示剑', 'come', 8, { x: 150, cx: 200, cy: 144, z: 1.05 }],
  ['他以为会听见欢呼', 'meet', 7, { cx: 290, cy: 138, z: 1.35 }],
  ['人群中间让出一条路', 'meet', 8, { open: 1, jx: 170, cx: 180, cy: 150, z: 1.2 }],
  ['他们只说一件事', 'meetTalk', 7, { talk: 1, cx: 140, cy: 160, z: 1.7 }],
  ['都是从他们肩膀上过去的', 'stones', 8, { cx: 200, cy: 144, z: 1.2 }],
  ['他们只求轻一点', 'meetTalk', 6, { talk: 1, cx: 80, cy: 156, z: 1.45 }],
  ['罗波安看着那一片肩膀', 'meetGo', 7, { king: 1, cx: 312, cy: 128, z: 2.0 }],
  ['罗波安先把老年人请来', 'old', 7, { cx: 190, cy: 146, z: 1.2 }],
  ['老人们没有犹豫', 'old', 8, { say: 1, cx: 142, cy: 150, z: 1.8 }],
  ['看了看自己手里的王冠', 'old', 7, { say: 0, cx: 294, cy: 176, z: 2.5 }],
  ['坐在十二只狮子上面', 'father', 8, { cx: 250, cy: 138, z: 1.05 }],
  ['站在那里等他', 'oldTurn', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['帐篷的门帘掀开了', 'pals', 8, { inn: 1, cx: 220, cy: 146, z: 1.2 }],
  ['有人笑起来', 'pals', 7, { laugh: 1, say: 1, cx: 214, cy: 142, z: 1.9 }],
  ['像一个王说的', 'pals', 6, { say: 0, turn: 1, cx: 290, cy: 146, z: 2.2 }],
  ['另一个人接着说', 'palsB', 7, { say: 2, cx: 372, cy: 148, z: 1.8 }],
  ['帐篷里又笑成一片', 'palsB', 6, { say: 0, turn: 1, cx: 270, cy: 144, z: 1.05 }],
  ['帐篷外面，老人们', 'passage', 8, { cx: 204, cy: 154, z: 1.3 }],
  ['第三天，耶罗波安和百姓都来了', 'third', 7, { cx: 180, cy: 138, z: 0.85 }],
  ['一张一张抬起来的脸', 'third', 7, { cx: 104, cy: 158, z: 1.7 }],
  ['这时候改口，还来得及', 'thirdSay', 6, { king: 0, cx: 320, cy: 124, z: 2.5 }],
  ['没有人出声', 'thirdSay', 7, { king: 2, cx: 280, cy: 136, z: 1.3 }],
  ['在这里，没有一个人笑', 'third', 7, { cx: 140, cy: 156, z: 2.1 }],
  ['先知亚希雅在路上', 'mem', 8, { cx: 200, cy: 156, z: 1.6 }],
  ['先有一个人喊了出来', 'thirdShout', 7, { shout: 1, cx: 110, cy: 150, z: 1.7 }],
  ['他们转过身，走了', 'thirdShout', 9, { away: 1, cx: 190, cy: 136, z: 0.88 }],
  ['他派去的人叫亚多兰', 'bare', 8, { x: 110, cx: 170, cy: 146, z: 1.2 }],
  ['百姓捡起石头', 'rocks', 7, { cx: 206, cy: 226, z: 1.9 }],
  ['逃回耶路撒冷', 'flee', 8, { z: 1.2 }],
  ['立他作以色列的王', 'crownJ', 8, { on: 1, cx: 200, cy: 146, z: 1.55 }],
  ['成了两个国', 'split', 9, { sp: 1, cx: 200, cy: 146, z: 1.05 }],
  ['罗波安就召兵', 'army', 7, { cx: 220, cy: 142, z: 1.0 }],
  ['走到军队前面', 'army', 7, { sx: 168, cx: 196, cy: 154, z: 1.35 }],
  ['各人回自己家去', 'armyTalk', 7, { cx: 150, cy: 150, z: 1.8 }],
  ['有人把长矛放低了', 'armyTalk', 6, { low: 1, cx: 320, cy: 156, z: 1.6 }],
  ['十八万人散了', 'armyTalk', 8, { low: 1, gone: 1, cx: 220, cy: 136, z: 0.85 }],
  ['耶罗波安在北边修城', 'build', 7, { cx: 190, cy: 156, z: 1.45 }],
  ['有一条往南的路', 'wall', 8, { cx: 200, cy: 140, z: 1.05 }],
  ['每到节期，百姓就顺着', 'wall', 8, { ppl: 1, cx: 250, cy: 156, z: 1.6 }],
  ['百姓去一趟，心就软一点', 'wallNear', 7, { cx: 128, cy: 138, z: 2.4 }],
  ['那包布还收在箱子里', 'chest', 8, { cx: 216, cy: 190, z: 1.9 }],
  ['然后叫人把金子熔了', 'melt', 6, { cx: 170, cy: 150, z: 1.3 }],
  ['金水倒进模子里', 'melt', 8, { pour: 1, cx: 250, cy: 176, z: 1.6 }],
  ['实在太辛苦了', 'show', 7, { say: 1, cx: 252, cy: 150, z: 1.25 }],
  ['新的王替他们减轻了', 'show', 7, { say: 0, cx: 90, cy: 156, z: 1.6 }],
  ['这就是领你从埃及地上来的', 'showB', 7, { cx: 290, cy: 146, z: 2.0 }],
  ['在山脚下铸过一只金牛犊', 'sinai', 9, { cx: 216, cy: 150, z: 1.2 }],
  ['一只放在最北边的但', 'dan', 8, { cx: 210, cy: 140, z: 0.98 }],
  ['人越来越少了', 'lone', 7, { cx: 210, cy: 146, z: 0.92 }],
  ['他就在高地上盖了殿', 'house', 7, { cx: 220, cy: 150, z: 1.25 }],
  ['给他们穿上祭司的衣服', 'robe', 8, { cx: 200, cy: 152, z: 1.6 }],
  ['伯特利挤满了人', 'feast', 8, { cx: 200, cy: 142, z: 1.0 }],
  ['一级一级走上坛去', 'feast', 8, { up: 1, cx: 216, cy: 146, z: 1.5 }],
  ['他把手伸向火', 'hand', 7, { r: 1, cx: 200, cy: 150, z: 1.5 }],
  ['有一个人从南边的犹大来', 'man', 9, { cx: 216, cy: 144, z: 1.0 }],
]);

const sets = (K) => {
  const { g } = K, Q = (b, m) => ({ ...FOLK[b], ...m }), pal = (cloth, shade, sash, more = {}) => Q('rehoboam', { crown: 0, cloth, top: cloth, shade, sash, ...more });
  const MORE = { ...KINGS_FOLK, rehobare: Q('rehoboam', { crown: 0 }), jero: Q('jeroboam', { crown: 0 }), y1: pal('#d9923c', '#b0732a', '#3f6f9f'), y2: pal('#4f86a8', '#3a6885', '#f0c46a', { hair: '#17131a', skin: '#a26a44' }), y3: pal('#8f5f9f', '#6f467d', '#f0d9a0', { hair: '#5a3020' }), y4: pal('#6f9a5a', '#547a42', '#c96a4c', { hair: '#241a1a', skin: '#9a623f' }), old1: Q('elder', {}), old2: Q('elder', { cloth: '#8a5f6f', top: '#8a5f6f', shade: '#6a4654', wrap: '#e9dcc4', band: '#6a4654' }), old3: Q('elder', { cloth: '#5f7f9a', top: '#5f7f9a', shade: '#486279', wrap: undefined }),
    adoram: Q('man', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#6a4a3a', top: '#6a4a3a', shade: '#4f362a', sash: '#e0b060', edge: '#f4cf7d', turban: '#c98a3c' }), shemaiah: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#e6dcc2', top: '#e6dcc2', shade: '#bfb390', sash: '#7a5236', wrap: undefined }), ahijah: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#a08a68', top: '#a08a68', shade: '#7f6c4e', sash: '#5a4030', wrap: '#d8cbae', band: '#7f6c4e' }), newpriest: Q('man', { cloth: '#f4efe2', top: '#f4efe2', shade: '#d0c8b4', sash: '#c9762f', turban: '#f4efe2' }), newpriest2: Q('man2', { cloth: '#f4efe2', top: '#f4efe2', shade: '#d0c8b4', sash: '#c9762f', wrap: undefined, turban: '#f4efe2', beard: '#5a4636' }), judahman: Q('man', { skin: '#a86f48', hair: '#33221c', beard: '#33221c', cloth: '#c4683c', top: '#c4683c', shade: '#9a4d2a', sash: '#ead9b0', wrap: '#efe2c4', band: '#9a4d2a' }), worker: Q('servant', { cloth: '#b59c74', top: '#a38c68', shade: '#947d58' }), worker2: Q('servant', { cloth: '#a3835c', top: '#a3835c', shade: '#836745', skin: '#a26a44' }) };
  const S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, cam, person, donkey } = S;
  const GOLD = '#f0b451', cyc = (x) => ((x % 1) + 1) % 1, goes = (B, p, k) => Math.abs(B.p[k] - p[k]) > 2;
  const scene = (paint, act) => (q) => { const v = cam(q.p, q.now); paint(v, q.now, q.p, q); lens(v, 1, () => act({ ...q, v })); };
  const court = (v, now, o = {}) => { const t = G.tone(o.time ?? 'day'); wash([t('#5a3324'), t('#a8734a'), t('#a8734a')]); G.court(v, now, o); };
  const COL = ['#c9b48a', '#a86a7a', '#8a9a8f', '#5a8a94', '#9a8f7a', '#b98a4a', '#7f8f5a'], HAIR = ['#2a1c1a', '#dcb0ba', '#d8d2c0', '#b4d0d4', '#d8cfb8', '#3a2a22'];
  /** 远处的老百姓，小小一个，没有兵器 */
  const mini = (x, y, k, i) => { const c = COL[((i % 7) + 7) % 7]; poly([[x - 3.4 * k, y], [x - 2.6 * k, y - 12 * k], [x + 2.6 * k, y - 12 * k], [x + 3.4 * k, y]], c); oval(x, y - 14.6 * k, 2.7 * k, 3 * k, HAIR[((i % 6) + 6) % 6]); oval(x + 0.8 * k, y - 14.2 * k, 1.7 * k, 2.1 * k, '#a26a44'); };
  const stoneBlock = (x, y, w = 34, h = 22) => { box(x - w / 2, y - h, w, h, '#dcc7a0', 3); box(x - w / 2, y - 6, w, 6, '#bfa67c', 2); };
  const hauler = (x, y, now, i, f = 1) => { const b = Math.max(0, Math.sin(now * 3 + i)) * 1.6; stoneBlock(x - f * 7, y - 80 - b, 42, 24); person(i % 2 ? 'worker' : 'worker2', x, y, { face: f, step: now * 3.4 + i, lean: 0.46, nod: 0.12, h1: [2, -98], h2: [-6, -84], breath: b }); };
  const cloth = (x, y, k = 1, rot = 0, now = 0) => put(x, y, k, () => { const w = Math.sin(now * 2.2 + x) * 1.6; poly([[-15, -7], [12, -9 + w], [15, -5 + w], [12, -1], [16, 4 + w], [12, 8], [-13, 8], [-17, 1]], '#f4e7bd'); poly([[-13, 8], [12, 8], [13, 4], [-15, 3]], '#d3c08c'); limb([[-14, -5], [11, -7 + w]], '#3f6fa8', 2.4); }, rot);
  const smoke = (x, y, k, now, c = '240,226,214', a = 0.4) => { for (let n = 0; n < 8; n++) { const u = cyc(n / 8 + now * 0.06); oval(x + Math.sin(now * 0.4 + n) * 5 * k + u * 22 * k, y - u * 150 * k, (5 + u * 20) * k, (4 + u * 13) * k, `rgba(${c},${a * (1 - u)})`); } };
  /** 示剑城外：两座山夹着的谷，右边是城墙和一座石台 */
  const shechem = (v, now, time = 'day') => { const t = G.tone(time); S.sky(time, v, now, { sun: time === 'day' ? [204, 40, 15] : time === 'dawn' ? [204, 122, 17] : [204, 120, 18], hills: null }); lens(v, 0.4, () => { poly([[-1500, 1000], [-1500, 40], [-140, 70], [20, 44], [120, 96], [200, 190], [220, 1000]], t('#8f9f74')); poly([[180, 1000], [190, 190], [280, 100], [390, 36], [520, 60], [1900, 40], [1900, 1000]], t('#a39a74')); }); lens(v, 0.65, () => { box(-1600, 196, 3600, 400, t('#b0a570')); for (let n = 0; n < 12; n++) G.block(262 + (n % 6) * 30, 196 - Math.floor(n / 6) * 14, 0.6, { t }); for (let n = 0; n < 7; n++) S.tree(-260 + n * 74, 200, 0.4, t('#6f8a5a'), t('#587048')); for (let n = 0; n < 9; n++) { const x = -330 + n * 58; poly([[x - 20, 208], [x, 186], [x + 20, 208]], t(n % 2 ? '#4a3a40' : '#6a4f48')); } }); lens(v, 1, () => { box(-1600, 212, 3600, 1100, t('#c4ad76')); for (let n = 0; n < 30; n++) oval(-560 + n * 56, 238 + RN[n] * 60, 16, 2, t('#ab935e')); }); };
  const stand = () => { box(280, 200, 150, 44, '#d9c49a', 2); box(272, 220, 166, 26, '#c4ac7e', 2); for (let n = 0; n < 7; n++) box(284 + n * 21, 224 + (n % 2) * 9, 17, 7, '#ad9468', 1); limb([[280, 200], [430, 200]], '#efe0bd', 3); };
  const CROWD = [['man', 40], ['woman', 4], ['man2', -34], ['elder', -72], ['worker2', -110], ['woman2', -150], ['worker', 76], ['man', -190], ['elder', 112]];
  /** 见面的那块地：远处一片小人，近处几个，台上是罗波安 */
  const meet = (time) => ({ s, now, p, B }) => {
    const v = cam(p, now), A = p.away; shechem(v, now, time);
    lens(v, 1, () => {
      stand(); for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const i = r * 34 + n, x = -400 + n * 19 + (r % 2) * 9 + RN[i] * 6, y = 214 + r * 6; if (x > 264) continue; const go = A * (260 + RN[i + 40] * 420), X = x - go; if (A > 0.97) continue; mini(X, y + (A > 0.02 ? Math.abs(Math.sin(now * 7 + i)) * -1.4 : 0) - A * 12, 1.3 - A * 0.4, i); }
      const gone = goes(B, p, 'jx'), walking = A > 0.02 && A < 0.99;
      CROWD.forEach(([w, x, ], i) => { const gap = p.open * (x > 60 ? 34 : -4), X = x - (x > 60 ? -gap : 0) * 0 - A * (330 + (i % 3) * 70), up = p.shout > 0.5 && i % 2 === 0; if (X < -420) return; person(w, X, 246 + (i % 3) * 7, { k: 0.98 + (i % 3) * 0.03, face: walking || A > 0.5 ? -1 : 1, step: walking ? now * 6 + i : null, nod: A > 0.02 ? 0.12 : -0.14, h1: up && A < 0.1 ? [17, -113 + Math.sin(now * 6 + i) * 6] : [13, -44], breath: Math.sin(now + i) * 0.5 }); });
      if (p.jx > -58 && A < 0.8) person('jero', p.jx - A * 420, 258, { k: 1.06, face: A > 0.02 ? -1 : 1, step: gone || walking ? now * 5 : null, h1: p.talk > 0.5 ? [30, -56 + Math.sin(now * 2.4) * 4] : [13, -44], nod: -0.08 });
      const say = p.king > 1.2 ? 1 : 0; person('rehoboam', 326, 200, { face: -1, k: 1.05, h1: say ? [34, -72 + Math.sin(now * 3) * 4] : p.king > 0.6 ? [26, -54] : [12, -44], nod: p.king > 0.6 && !say ? 0.12 : -0.04, breath: Math.sin(now * 1.3) * 0.6 }); person('y1', 372, 200, { face: -1, k: 1 }); person('y2', 404, 200, { face: -1, k: 1 }); if (p.shout < 0.2 && time === 'day') person('old2', 442, 246, { face: -1 });
    });
  };
  /** 王的大帐里：条纹帐壁、灯、矮凳 */
  const tent = (v, now) => { wash(['#4a2430', '#7a3f3a', '#a8643f']); lens(v, 1, () => { for (let n = -16; n < 24; n++) poly([[200 + n * 26, -200], [200 + n * 26 + 13, -200], [200 + n * 62 + 31, 240], [200 + n * 62, 240]], 'rgba(236,196,130,.16)'); poly([[-1600, -300], [1900, -300], [1900, 24], [200, -14], [-1600, 24]], '#5a2a34'); for (let n = -14; n < 22; n++) poly([[n * 40, 20], [n * 40 + 40, 20], [n * 40 + 20, 34]], n % 2 ? GOLD : '#a8433f'); for (const x of [30, 370]) { box(x - 5, 10, 10, 232, '#8f5634'); box(x - 8, 10, 16, 6, GOLD); } box(-1600, 236, 3600, 1100, '#8a5a48'); poly([[-20, 244], [420, 244], [470, 276], [-70, 276]], '#6a2f4a'); limb([[-30, 250], [430, 250]], GOLD, 2); limb([[-58, 270], [458, 270]], GOLD, 2); }); };
  const inTent = (mode) => scene(tent, ({ s, now, p }) => {
    G.lampstand(222, 242, 96, now, 1); box(276, 218, 56, 22, '#8f5634', 3); box(272, 212, 64, 9, '#a83f4c', 4);
    const young = mode === 'pals', look = p.turn > 0.5; const lau = p.laugh;
    person('rehobare', 306, 244, { sit: 1, seat: 30, k: 1.08, face: young ? (look ? -1 : -1) : look ? 1 : -1, nod: young ? (look && lau ? -0.16 + Math.sin(now * 8) * 0.05 : 0) : p.say > 0.5 ? 0.02 : 0.2, h1: [24, -38], h2: [20, -36], breath: young && look ? Math.abs(Math.sin(now * 8)) * 2 : Math.sin(now) * 0.4 }); G.crown(306 + (young || !look ? -27 : 27), 205, 0.95);
    if (!young) { for (const [w, x, i] of [['old1', 168, 0], ['old2', 126, 1], ['old3', 86, 2]]) person(w, x, 246, { k: 1.03, lean: 0.06, nod: 0.05, h1: p.say > 0.5 && i === 0 ? [30, -58 + Math.sin(now * 2.2) * 4] : [15, -46], breath: Math.sin(now + i) * 0.4 }); S.staff(141, 200, 6); }
    else { const e = 1 - p.inn; [['y1', 246, 1, 0], ['y3', 196, 1, 1], ['y2', 366, -1, 2], ['y4', 408, -1, 3]].forEach(([w, x, f, i]) => { const X = x + (i < 2 ? -300 : 220) * e * (1 + i * 0.12), go = e > 0.03, jig = lau * Math.abs(Math.sin(now * 8 + i)), talk = (p.say === 0 ? 0 : p.say > 1.5 ? i === 2 : p.say > 0.4 && i === 0); person(w, X, 248, { k: 1.04, face: f, step: go ? now * 7 : null, nod: -0.14 * lau + (talk ? 0 : 0.05 * jig), lean: talk ? 0.12 : -0.06 * lau, breath: jig * 2.2, h1: talk ? [32, -70 + Math.sin(now * 4) * 6] : i === 0 || i === 2 ? [34, -62] : [14, -58], h2: i === 1 ? [22, -80] : null }); }); }
  });
  const armyScene = ({ now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => {
    const A = p.gone; for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) { const i = r * 34 + n, x = 226 + n * 15 + (r % 2) * 7, d = RN[i] > 0.5 ? 1 : -1, X = x + A * d * (200 + RN[i + 30] * 500), y = 240 + r * 6; if (A > 0.985) continue; const k = 1.5 - A * 0.4; box(X - 3.4 * k, y - 13 * k, 6.8 * k, 13 * k, i % 3 ? '#4f6a86' : '#7a4a3a', 2 * k); oval(X, y - 15.6 * k, 2.9 * k, 3 * k, '#8f5a3a'); oval(X, y - 17.4 * k, 3 * k, 2 * k, '#a8843f'); const low = p.low; limb([[X + 5 * k, y - 4], [X + 5 * k - low * 18, y - 30 * k + low * 26]], '#8a5a34', 1.4); }
    const go = goes(B, p, 'sx'); for (const [x, i] of [[330, 0], [372, 1], [414, 2]]) { const X = x + A * (240 + i * 60); if (A > 0.98) continue; person('kguard', X, 262 + i * 4, { face: A > 0.02 ? 1 : -1, step: A > 0.02 ? now * 6 + i : null, k: 1.03, nod: p.low * 0.12, h1: [18, -50] }); const m = A > 0.02 ? 1 : -1; limb([[X + m * 19, 218 + i * 4], [X + m * (19 + p.low * 44), 140 + p.low * 72 + i * 4]], '#8a5a34', 2.8); }
    person('rehoboam', 262, 254, { face: p.gone > 0.4 ? 1 : -1, k: 1.06, h1: [14, -44], nod: 0.14 * p.low, breath: Math.sin(now * 1.2) * 0.5 }); person('shemaiah', p.sx, 258, { k: 1.06, step: go ? now * 5 : null, h1: go ? [16, -46] : [30, -72 + Math.sin(now * 2) * 3], h2: go ? null : [22, -60] }); if (!go && B.p.sx > 0 && A < 0.5) S.above(p.sx, 226, 0.5, now); }); };
  /** 夜里的城墙上，往南的路一直到远处一点光 */
  const wallNight = scene((v, now) => { S.sky('night', v, now, { sun: [96, 34, 11], hills: ['#28305a', '#20274b'], y: 150 }); }, ({ now, p }) => {
    S.ridge(168, 20, '#2f3a5c', 0.012, 2); poly([[-1500, 1000], [-1500, 186], [1900, 178], [1900, 1000]], '#3a456a'); poly([[300, 152], [306, 152], [304, 172], [330, 190], [300, 214], [400, 250], [560, 300], [330, 300], [270, 232], [292, 200], [316, 188], [298, 172]], '#77789c'); glow(303, 146, 70, 0.7); for (let n = 0; n < 5; n++) G.block(288 + n * 8, 152 - (n % 2) * 3, 0.16, { t: G.tone('night'), lit: 1 });
    if (p.ppl > 0.02) for (let n = 0; n < 26; n++) { const u = cyc(n / 26 + now * 0.02), P = [[430, 268], [330, 226], [286, 208], [322, 190], [301, 172], [303, 154]], q = u * 5, i = Math.min(4, Math.floor(q)), f = q - i, x = lerp(P[i][0], P[i + 1][0], f), y = lerp(P[i][1], P[i + 1][1], f), k = lerp(1.5, 0.3, u); fade(p.ppl, () => { mini(x + (n % 3) * 3 * k, y, k, n); if (n % 3 === 0) { glow(x + 6 * k, y - 10 * k, 16 * k, 0.7); oval(x + 6 * k, y - 10 * k, 1.6 * k, 1.8 * k, '#ffe3a0'); } }); }
    box(-1600, 232, 1840, 900, '#4a4a70'); G.merlons(-1000, 236, 232, 1.4, '#5a5a82'); box(-1600, 228, 1842, 6, '#5f6090'); person('jeroboam', 122, 232, { k: 1.08, nod: 0.05, h1: [16, -46], breath: Math.sin(now) * 0.6 }); });
  /** 坛：右边台阶上去；坛顶有火 */
  const bigAltar = (now, t = (c) => c) => { for (let n = 0; n < 5; n++) { box(180 + n * 16, 236 - n * 12, 190 - n * 16, 14, t(n % 2 ? '#c4ac84' : '#d6c298')); limb([[180 + n * 16, 236 - n * 12], [370, 236 - n * 12]], t('#efe0bd'), 1.6); } box(268, 158, 92, 34, t('#b89d72'), 2); box(262, 152, 104, 8, t('#d6c298'), 1); for (const x of [264, 356]) poly([[x - 2, 153], [x + 3, 140], [x + 9, 153]], t('#d6c298')); S.blaze(316, 153, 46, 30, now); smoke(316, 120, 1, now, '236,220,210', 0.36); };
  const altarY = (x) => (x < 180 ? 250 : 236 - Math.min(4, Math.floor((x - 180) / 16)) * 12);
  const bethelBack = (v, now, time) => { S.sky(time, v, now, { sun: [90, 44, 16], hills: ['#a9b596', '#8c9f78'], y: 188 }); lens(v, 0.6, () => { S.ridge(206, 14, '#94a068', 0.012, 2); for (let n = 0; n < 9; n++) G.block(-170 + n * 30, 204 - (n % 3) * 6, 0.55); }); lens(v, 1, () => box(-1600, 222, 3600, 1100, '#c4ad76')); };
  const feast = ({ now, p, B }) => { const v = cam(p, now); bethelBack(v, now, 'day'); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 40; n++) { const x = -360 + n * 14 + (r % 2) * 7; if (x < 176) mini(x, 226 + r * 6, 1.25, r * 40 + n); } G.calf(420, 236, 1.05, now); bigAltar(now); glow(420, 170, 90, 0.35 + 0.15 * Math.sin(now * 2), '255,244,200'); const X = lerp(120, 250, p.up), go = p.up > 0.02 && p.up < 0.98; person('newpriest', 176, 256, { face: 1, h1: [16, -48] }); person('jeroboam', X, altarY(X), { k: 1.03, step: go ? now * 4 : null, h1: [24, -56], h2: [20, -54] }); G.cup(X + 26, altarY(X) - 57, 1); for (const [w, x, i] of [['man', 60, 0], ['woman', 24, 1], ['elder', -14, 2], ['woman2', -52, 3], ['man2', -92, 4]]) person(w, x, 262, { k: 1.02, nod: -0.12, h1: i % 2 ? [15, -78] : [13, -44] }); }); };

  return {
    /** 去示剑的路上：战车和随从 */
    come: ({ now, p, B }) => { const v = cam(p, now); shechem(v, now, 'day'); lens(v, 1, () => { const go = goes(B, p, 'x') ? 1 : 0; for (let n = 0; n < 40; n++) mini(262 + (n % 14) * 11 + RN[n] * 5, 214 + Math.floor(n / 14) * 5, 1.1, n); G.chariot(p.x, 254, 1, now, { go, c: '#a8503f', horse: '#e9dfcf', rider: () => person('rehoboam', 0, 0, { k: 0.95, h1: [26, -46], h2: [22, -44] }) }); person('y1', p.x - 66, 256, { step: go ? now * 6 : null }); person('kguard', p.x - 106, 254, { step: go ? now * 6 + 1 : null }); }); S.dust(250, now, 0.14); },
    meet: meet('day'), meetTalk: meet('day'), meetGo: meet('day'), third: meet('dawn'), thirdSay: meet('dawn'), thirdShout: meet('dawn'),
    /** 搬石头盖殿：他们说的那些年 */
    stones: scene((v, now) => G.temple(v, now, { time: 'dusk', smoke: 0, doors: 0, sea: 0 }), ({ now }) => { limb([[134, 240], [150, 0]], '#8a5a34', 5); limb([[286, 240], [270, 0]], '#8a5a34', 5); for (let n = 0; n < 4; n++) limb([[138 + n * 3, 190 - n * 48], [282 - n * 3, 190 - n * 48]], '#8a5a34', 4); for (let n = 0; n < 5; n++) { const x = cyc((now * 18 + n * 104) / 520) * 520 - 70; hauler(x, 258 + (n % 2) * 8, now, n); } }),
    old: inTent('old'), oldTurn: inTent('old'), pals: inTent('pals'), palsB: inTent('pals'),
    /** 他想起父亲 */
    father: scene((v, now) => court(v, now, { time: 'day' }), ({ now }) => { G.enthroned('solomon', { h1: [26, -54 + Math.sin(now * 2) * 4], nod: 0.08 }); for (const [w, x] of [['man2', 158], ['courtier', 118], ['elder', 78], ['man', 38]]) person(w, x, 246, { lean: x > 150 ? 0.24 : 0, nod: 0.06 }); }),
    /** 帐外：老人们停住，帐篷里灯光映着笑的人影 */
    passage: scene((v, now) => { S.sky('night', v, now, { sun: [80, 40, 11], hills: ['#28305a', '#20274b'], y: 196 }); lens(v, 0.7, () => { for (let n = -6; n < 4; n++) S.tent(n * 84 - 10, 224, 0.55, n % 2 ? 0.7 : 0); }); lens(v, 1, () => S.flat(236, '#4a4468')); }, ({ now }) => { poly([[196, 240], [214, 130], [300, 78], [400, 96], [620, 70], [620, 240]], '#c9804a'); for (let n = 0; n < 7; n++) poly([[236 + n * 42, 240], [252 + n * 42, 240], [262 + n * 36, 100], [252 + n * 36, 100]], '#b36c3c'); glow(330, 180, 130, 0.5); for (const [x, h, i] of [[262, 92, 0], [304, 70, 1], [348, 94, 2], [390, 90, 3]]) { const j = Math.abs(Math.sin(now * 8 + i)) * 4 * (i === 1 ? 0.5 : 1), y = 236; fade(0.62, () => { poly([[x - 12, y], [x - 11, y - h * 0.7 - j], [x + 11, y - h * 0.7 - j], [x + 12, y]], '#6a3428'); oval(x, y - h * 0.86 - j, 9, 11, '#6a3428'); if (i !== 1) limb([[x + 8, y - h * 0.62 - j], [x + 20, y - h * 0.9 - j]], '#6a3428', 6); }); } for (const [w, x, k] of [['old1', 160, 1], ['old2', 112, 1], ['old3', 72, 1]]) person(w, x, 252, { k: 1.05 * k, nod: 0.26, lean: 0.06, face: -1, h1: [13, -44], step: null }); }),
    /** 路上那一幕：布一块一块 */
    mem: scene((v, now) => G.hills(v, now, { time: 'dusk', village: 0 }), ({ now }) => { S.above(196, 226, 0.7, now); person('jero', 138, 252, { h1: [22, -48], h2: [16, -45] }); for (let n = 0; n < 5; n++) { box(150 + (n % 2) * 2, 206 - n * 3.6, 26, 4.4, n % 2 ? '#e6d5a0' : '#f4e7bd', 2); } person('ahijah', 240, 252, { face: -1, h1: [32, -60 + Math.sin(now * 2) * 3] }); for (let n = 0; n < 7; n++) cloth(150 + n * 20, 258 + (n % 2) * 9, 0.66, (RN[n] - 0.5) * 0.8, now); }),
    /** 空下来的地：亚多兰一个人往人群走去 */
    bare: scene((v, now) => shechem(v, now, 'day'), ({ now, p, B }) => { stand(); person('rehoboam', 326, 200, { face: -1, k: 1.05, h1: [30, -58] }); person('y1', 372, 200, { face: -1 }); person('adoram', p.x, 254, { face: -1, k: 1.05, step: goes(B, p, 'x') ? now * 5 : null, h1: [22, -48] }); S.staff(p.x - 23, 210, 46); for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) mini(-330 + n * 14 + (r % 2) * 7, 222 + r * 6, 1.3, r * 24 + n); for (const [w, x] of [['man', -12], ['worker2', -48], ['man2', -84]]) person(w, x, 254, { nod: 0 }); }),
    /** 石头落在地上，一根掉了的手杖 */
    rocks: scene((v, now) => shechem(v, now, 'dusk'), ({ s, now }) => { for (let r = 0; r < 2; r++) for (let n = 0; n < 24; n++) mini(-300 + n * 15 - s * 5, 216 + r * 5, 1.1, r * 24 + n);  for (let n = 0; n < 16; n++) { const fall = ramp(s, n * 0.12, n * 0.12 + 0.6), x = 132 + n * 11 + RN[n] * 8, y = 246 + RN[n + 20] * 28; S.rock(lerp(x - 120, x, fall), y - (1 - fall) * 60 - Math.sin(fall * Math.PI) * 30, 0.34 + RN[n + 40] * 0.3); } limb([[158, 270], [232, 256]], '#6b4430', 4); S.dust(256, now, 0.2, '240,190,150'); }),
    /** 战车逃回南边 */
    flee: ({ s, now, p }) => { const x = 200, v = { cx: x + 24, cy: 150, z: p.z }; S.sky('dusk', v, now, { sun: [80, 128, 19], hills: null }); lens(v, 0.4, () => { const o = (now * 26) % 570; put(-o, 0, 1, () => S.ridge(196, 26, '#7f4d68', 0.01102, 1)); }); lens(v, 0.7, () => { S.flat(206, '#a8745a'); for (let n = 0; n < 14; n++) { const X = 900 - cyc((now * 110 + n * 100) / 1400) * 1400; S.tree(X, 214, 0.6 + RN[n] * 0.3, '#5a5a48', '#4a4a3c'); } }); lens(v, 1, () => { S.flat(230, '#b88460'); for (let n = 0; n < 16; n++) { const X = 800 - cyc((now * 220 + n * 82) / 1310) * 1310; limb([[X, 266 + (n % 3) * 7], [X + 34, 266 + (n % 3) * 7]], '#9a6a4c', 2.4); } for (let n = 0; n < 9; n++) { const u = cyc(n / 9 + now * 0.9); oval(150 - u * 170, 246 - u * 14, 8 + u * 22, 6 + u * 13, `rgba(238,200,160,${0.5 * (1 - u)})`); } G.chariot(x, 254 + Math.sin(now * 14), 1.05, now * 1.3, { c: '#a8503f', horse: '#e9dfcf', rider: () => person('rehoboam', 0, 0, { k: 0.95, lean: 0.3, h1: [30, -44], h2: [26, -42], nod: 0.06 }) }); }); },
    /** 北边立耶罗波安作王 */
    crownJ: scene((v, now) => G.hills(v, now, { time: 'day', village: 1 }), ({ now, p }) => { for (let r = 0; r < 3; r++) for (let n = 0; n < 44; n++) mini(-420 + n * 28 + (r % 2) * 12, 228 + r * 5, 1.25, r * 44 + n); const on = p.on > 0.9; person(on ? 'jeroboam' : 'jero', 196, 254, { k: 1.06, lean: on ? 0 : 0.12, nod: on ? -0.03 : 0.12, h1: [22, -48], h2: [17, -46] }); for (let n = 0; n < 10; n++) { box(209 + (n % 2) * 2, 204 - n * 3.2, 26, 4, n % 2 ? '#e6d5a0' : '#f4e7bd', 2); } person('elder', 264, 254, { face: -1, k: 1.04, h1: on ? [16, -46] : [44, lerp(-96, -92, p.on)], h2: on ? null : [40, -92] }); if (!on) G.crown(211, lerp(140, 152, p.on), 0.8); person('man', 130, 256, { h1: [16, -113 + Math.sin(now * 5) * 5] }); person('woman', 92, 258, { h1: [15, -112 + Math.sin(now * 5 + 1) * 5] }); person('man2', 312, 258, { face: -1, h1: [16, -113 + Math.sin(now * 5 + 2) * 5] }); }),
    /** 从高处看这块地：裂开，北边十处灯火，南边一处 */
    split: ({ now, p }) => { const v = cam(p, now); wash(['#1b2348', '#2b3560', '#3a4470']); lens(v, 1, () => { const u = p.sp * 13, edge = [[-20, 170], [70, 160], [120, 176], [176, 162], [236, 178], [300, 164], [420, 174]]; const sea = '#2f5f86'; box(-1600, -900, 1560, 2600, sea);
      put(0, -u, 1, () => { poly([[-40, -900], [1900, -900], [1900, 174], ...[...edge].reverse(), [-60, 172], [-46, 60]], '#8f9a5e'); for (let n = 0; n < 26; n++) oval(-10 + RN[n] * 440, 10 + RN[n + 30] * 140, 26, 7, n % 2 ? '#a3aa6c' : '#7f8a52'); [[40, 40], [110, 26], [186, 44], [270, 30], [340, 56], [60, 96], [136, 84], [216, 104], [300, 96], [170, 138]].forEach(([x, y], n) => { S.tent(x, y, 0.3, 0.9); glow(x, y - 6, 26, 0.5); mini(x + 28, y + 2, 0.8, n); mini(x + 34, y + 3, 0.8, n + 3); }); });
      poly([...edge.map(([x, y]) => [x, y - u]), ...[...edge].reverse().map(([x, y]) => [x, y + u])], '#2a1f33'); poly([[-60, 172 - u], [-20, 170 - u], [-20, 170 + u], [-60, 172 + u]], '#2a1f33'); poly([[420, 174 - u], [1900, 174 - u], [1900, 174 + u], [420, 174 + u]], '#2a1f33');
      put(0, u, 1, () => { poly([[-60, 172], ...edge, [1900, 174], [1900, 1600], [-120, 1600]], '#b0905e'); for (let n = 0; n < 14; n++) oval(RN[n] * 440, 190 + RN[n + 30] * 80, 26, 6, '#c2a26e'); put(200, 222, 0.5, () => { box(-60, -28, 120, 30, '#dcc59a'); G.merlons(-60, 60, -28, 0.8, '#dcc59a'); box(-14, -74, 34, 50, '#efe0bd'); box(-18, -78, 42, 6, GOLD); box(-6, -52, 18, 28, '#d99a35'); }); glow(200, 200, 60, 0.5); }); }); },
    army: armyScene, armyTalk: armyScene,
    /** 耶罗波安修城 */
    build: scene((v, now) => { shechem(v, now, 'day'); }, ({ now }) => { for (let r = 0; r < 4; r++) for (let n = 0; n < 12 - r; n++) stoneBlock(240 + n * 36 + (r % 2) * 14 + r * 8, 238 - r * 23, 35, 22); hauler(cyc(now * 0.09) * 250 - 60, 250, now, 1); hauler(cyc(now * 0.09 + 0.5) * 250 - 60, 254, now, 2); person('jeroboam', 206, 260, { k: 1.06, h1: [32, -66], nod: -0.04 }); }),
    wall: wallNight, wallNear: wallNight,
    /** 箱子里那包布 */
    chest: scene((v, now) => G.chamber(v, now, { time: 'night', bed: 0 }), ({ now }) => { person('jeroboam', 128, 256, { sit: 1, seat: 26, k: 1.06, nod: 0.2, h1: [22, -34], breath: Math.sin(now) * 0.5 }); G.stool(128, 258); box(204, 216, 88, 46, '#7a4a34', 3); box(200, 208, 96, 12, '#5f3828', 3); for (const x of [212, 276]) box(x, 208, 7, 54, '#c98a2c'); box(242, 218, 12, 14, GOLD, 2); poly([[222, 219], [236, 219], [234, 231], [226, 228]], '#f4e7bd'); limb([[223, 221], [235, 221]], '#3f6fa8', 1.8); glow(230, 224, 26, 0.4); }),
    /** 熔金、倒进模子；凉了是两只牛犊 */
    melt: ({ s, now, p }) => { const v = cam(p, now); wash(['#1f1424', '#4a2830', '#7a3f30']); lens(v, 1, () => { for (let r = 0; r < 9; r++) for (let n = -14; n < 22; n++) if (RN[(r * 36 + n + 40) % 400] > 0.45) box(n * 46 + (r % 2) * 22, r * 27 - 20, 40, 21, '#5a343a', 3); box(-1600, 236, 3600, 1100, '#5a3a34'); box(-1600, 236, 3600, 3, '#3a2426');
      poly([[20, 240], [28, 170], [52, 144], [96, 144], [120, 170], [128, 240]], '#6d4a40'); poly([[52, 240], [54, 204], [74, 190], [94, 204], [96, 240]], '#2a161a'); S.blaze(74, 240, 34, 40, now); const pr = p.pour, cold = pr > 0.5 ? ramp(s, 5, 7) : 0; person('worker', 150, 252, { k: 1.04, lean: 0.14 + 0.1 * pr, h1: [34, -66], h2: [26, -62] }); person('jeroboam', 400, 252, { face: -1, k: 1.05, h1: [12, -44] });
      const lx = 194, ly = 180; limb([[176, 188], [lx + 4, ly]], '#3f3438', 4); put(lx + 6, ly, 1, () => { poly([[-13, -8], [13, -8], [9, 10], [-9, 10]], '#4a3a3c'); oval(0, -8, 13, 4, '#ffd277'); glow(0, -8, 40, 0.7, '255,190,90'); }, 0.5 * pr);
      for (const x of [224, 318]) if (cold < 0.98 || pr < 0.5) { box(x - 32, 210, 70, 40, '#8a6a58', 4); box(x - 26, 206, 58, 6, pr > 0.5 ? '#ffcf6a' : '#3a2426', 2); if (pr > 0.5) glow(x + 3, 208, 44, 0.6 * (1 - cold), '255,190,90'); }
      if (pr > 0.4 && s < 4.8) { g.beginPath(); g.moveTo(lx + 17, ly - 1); g.quadraticCurveTo(226, 184, 226, 208); g.strokeStyle = '#ffd277'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); limb([[240, 208], [306, 208]], '#ffcf6a', 4); }
      if (cold > 0.02) for (const x of [224, 318]) put(x + 2, 252 + (1 - cold) * 6, 1, () => { g.save(); if (cold < 0.99) { g.beginPath(); g.rect(-60, -110 * cold, 120, 114 * cold + 4); g.clip(); } G.calf(0, 0, 0.82, now); g.restore(); }); }); },
    show: scene((v, now) => bethelBack(v, now, 'day'), ({ now, p }) => { for (let r = 0; r < 3; r++) for (let n = 0; n < 30; n++) mini(-330 + n * 16 + (r % 2) * 8, 226 + r * 6, 1.25, r * 30 + n); G.calf(328, 250, 1.25, now); person('jeroboam', 236, 252, { face: -1, k: 1.06, h1: p.say > 0.5 ? [30, -60 + Math.sin(now * 2.4) * 4] : [13, -44], h2: p.say > 0.5 ? [-8, -44] : null }); for (const [w, x, i] of [['man', 150, 0], ['woman', 110, 1], ['worker2', 72, 2], ['elder', 34, 3], ['man2', -6, 4]]) person(w, x, 258, { k: 1.03, nod: -0.06, h1: [13, -44], breath: Math.sin(now + i) * 0.4 }); }),
    showB: scene((v, now) => bethelBack(v, now, 'day'), ({ now }) => { G.calf(318, 250, 1.25, now); glow(318, 170, 130, 0.35 + 0.1 * Math.sin(now * 2)); person('jeroboam', 232, 252, { face: 1, k: 1.06, h1: [36, -74], nod: -0.06 }); for (const [w, x] of [['man', 176], ['woman', 140]]) person(w, x, 258, { lean: 0.5, nod: 0.2, h1: [28, -36], k: 1.02 }); }),
    /** 很久以前的山脚：砸碎的牛犊 */
    sinai: scene((v, now) => { S.sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.5, () => { poly([[-300, 240], [-60, 120], [60, 70], [150, -10], [220, 20], [300, 90], [460, 150], [700, 240]], '#7a4640'); poly([[150, -10], [220, 20], [300, 90], [460, 150], [700, 240], [210, 240]], '#5f3438'); smoke(170, 0, 1.1, now, '90,70,90', 0.6); }); lens(v, 1, () => { S.flat(230, '#b5794f'); for (let n = -6; n < 11; n++) S.tent(n * 82 + 20, 234, 0.42); }); }, ({ now }) => { person('moses', 176, 254, { k: 1.08, h1: [24, -112 + Math.max(0, Math.sin(now * 3)) * 44], h2: [17, -112 + Math.max(0, Math.sin(now * 3)) * 44] }); const q = Math.max(0, Math.sin(now * 3)) * 44 * 1.08; S.rock(201, 134 + q, 0.66); put(248, 256, 0.9, () => { box(-40, -26, 80, 26, '#a88a6a', 2); for (const u of [-22, -10, 16, 26]) limb([[u, -44], [u, -28]], '#c98a2c', 6); poly([[-32, -44], [-28, -64], [-6, -70], [0, -58], [8, -72], [28, -62], [32, -44]], '#e8a83c'); poly([[0, -58], [8, -72], [4, -44]], '#8a5a24'); }); put(314, 262, 0.9, () => { oval(0, -9, 12, 8, '#e8a83c', 0.4); limb([[-4, -16], [-8, -26]], '#fbe3a0', 3); }); for (let n = 0; n < 12; n++) oval(200 + n * 11, 262 + RN[n] * 10, 2.6, 2, '#ffd277'); for (const [w, x] of [['man', 92], ['woman', 58], ['elder', 22], ['man2', 366], ['woman2', 398]]) person(w, x, 252, { face: x < 200 ? 1 : -1, nod: 0.16 }); }),
    /** 最北边的但：雪山、泉水，牛犊站在那里 */
    dan: scene((v, now) => { S.sky('day', v, now, { sun: [80, 44, 15], hills: null }); lens(v, 0.4, () => { poly([[-200, 230], [40, 90], [170, 20], [250, 44], [380, 110], [640, 230]], '#8fa0b8'); poly([[90, 62], [170, 20], [250, 44], [300, 68], [252, 72], [222, 60], [190, 78], [150, 60], [118, 74]], '#f6f8fa'); }); lens(v, 0.7, () => { S.ridge(204, 16, '#6f8f5a', 0.012, 2); for (let n = -6; n < 11; n++) S.tree(n * 66 + 20, 214, 0.7, '#4f7a4c', '#3f653f'); }); lens(v, 1, () => { box(-1600, 222, 3600, 1100, '#9fb06a'); poly([[250, 224], [286, 224], [240, 260], [200, 420], [60, 420], [170, 262]], '#6fb0c4'); }); }, ({ now }) => { for (let n = 0; n < 7; n++) limb([[196 - n * 9 + Math.sin(now * 2 + n) * 3, 250 + n * 8], [220 - n * 9 + Math.sin(now * 2 + n) * 3, 250 + n * 8]], 'rgba(255,255,255,.6)', 1.6); G.calf(296, 250, 1.1, now); for (let n = 0; n < 16; n++) mini(-40 + n * 13, 234 + (n % 3) * 5, 1.3, n); for (const [w, x] of [['man', 128], ['woman2', 92], ['elder', 54]]) person(w, x, 254, { step: now * 4 + x, h1: [16, -46] }); }),
    /** 往南的路，差不多没有人了 */
    lone: scene((v, now) => { S.sky('dusk', v, now, { sun: [80, 128, 19], hills: ['#7f4d68', '#64405f'], y: 180 }); lens(v, 0.6, () => { put(330, 188, 0.4, () => { for (let n = 0; n < 8; n++) G.block(-80 + n * 22, 6, 0.6, { t: G.tone('dusk'), lit: n % 2 }); box(-10, -52, 32, 58, '#d9a888'); box(-14, -56, 40, 6, '#e0a040'); }); }); lens(v, 1, () => { box(-1600, 206, 3600, 1100, '#8a6a50'); poly([[318, 206], [326, 206], [300, 226], [330, 246], [420, 420], [120, 420], [260, 246], [290, 226]], '#c49a74'); }); }, ({ s, now }) => { const x = 236 + s * 2.4; person('elder', x, 262 - s, { k: 0.92, step: now * 3.4, nod: 0.12, h1: [20, -50] }); S.staff(x + 19, 262 - s, 58); for (const [a, b] of [[180, 270], [216, 254], [300, 262], [270, 244]]) limb([[a, b], [a + 7, b + 1]], '#9a7454', 3); }),
    /** 高地上的殿 */
    house: scene((v, now) => { G.hills(v, now, { time: 'day', village: 0 }); }, ({ now }) => { poly([[60, 246], [130, 206], [360, 206], [430, 246]], '#a8a064'); box(190, 128, 130, 80, '#dcc59a'); box(182, 120, 146, 10, '#c4ac7e', 1); G.merlons(184, 326, 120, 0.7, '#dcc59a'); box(236, 156, 36, 52, '#4a352c', 2); for (const x of [214, 294]) G.column(x, 208, 80, 11, (c) => c); hauler(cyc(now * 0.07) * 190 - 20, 254, now, 1); person('worker', 346, 236, { face: -1, k: 0.9, h1: [26, -72] }); person('jeroboam', 96, 260, { k: 1.05, h1: [30, -62] }); }),
    /** 挑人、穿上白袍子 */
    robe: scene((v, now) => bethelBack(v, now, 'day'), ({ now }) => { person('jeroboam', 116, 256, { k: 1.06, h1: [34, -64] }); const q = Math.sin(now * 1.6) * 3; person('man', 196, 256, { k: 1.03, h1: [24, -78], h2: [-14, -72] }); poly([[172, 180 + q], [224, 178 + q], [232, 244], [166, 246]], '#f4efe2'); limb([[172, 180 + q], [224, 178 + q]], '#c9762f', 3); limb([[166, 246], [232, 244]], '#c9762f', 2.4); person('servant', 252, 258, { face: -1, k: 1.02, h1: [30, -72 - q * 0.6], h2: [24, -66] }); for (const [w, x] of [['newpriest', 300], ['newpriest2', 338], ['newpriest', 376]]) person(w, x, 254, { face: -1, k: 1.02 }); for (const [w, x] of [['worker2', 60], ['man2', 24]]) person(w, x, 258, {}); }),
    feast, feastUp: feast,
    /** 手伸向火 */
    hand: ({ now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#7f4d68', '#64405f'], y: 220 }); lens(v, 1, () => { box(170, 206, 1600, 900, '#b89d72'); box(160, 196, 1610, 14, '#d6c298', 2); poly([[166, 198], [174, 172], [190, 198]], '#d6c298'); for (let r = 0; r < 4; r++) for (let n = 0; n < 8; n++) if (RN[r * 8 + n] > 0.4) box(178 + n * 44 + (r % 2) * 16, 216 + r * 24, 36, 18, '#a58a60', 3); S.blaze(268, 198, 90, 62, now); smoke(268, 140, 1.1, now, '236,220,210', 0.4); const hx = lerp(130, 196, p.r), hy = 146; poly([[-300, 60], [-60, 100], [hx - 58, hy - 14], [hx - 50, hy + 22], [-60, 200], [-300, 220]], '#4f7f6a'); limb([[hx - 54, hy - 14], [hx - 48, hy + 22]], GOLD, 7); limb([[hx - 48, hy + 4], [hx - 14, hy + 6]], '#9a623f', 24); oval(hx - 6, hy + 6, 17, 14, '#9a623f'); for (let n = 0; n < 4; n++) limb([[hx, hy - 3 + n * 5.4], [hx + 14, hy + 3 + n * 4.4]], '#9a623f', 6.4); for (let n = 0; n < 9; n++) { const u = cyc(n / 9 + now * 0.5); oval(hx + 14 + u * 40 + RN[n] * 8, hy + 12 + u * u * 38, 2.2, 2.2, `rgba(244,223,170,${p.r * (1 - u * 0.6)})`); } }); },
    /** 南边来的人，走在路上 */
    man: scene((v, now) => G.hills(v, now, { time: 'dusk', village: 1 }), ({ s, now }) => { poly([[-1500, 248], [1900, 248], [1900, 272], [-1500, 272]], '#c09a78'); smoke(330, 150, 0.6, now, '240,220,210', 0.45); person('judahman', 120 + s * 7, 260, { k: 1.06, step: now * 5, h1: [20, -48], lean: 0.05 }); }),
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
