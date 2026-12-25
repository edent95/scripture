// 《使徒行传》第 14 章，「讲成故事」的写法：从来没有走过路的人站起来；被当成神；同一座城的石头；往回走。
// 布景用 acts-stage.js（A.）与 bible-stage.js（S.），人物长相在 FOLK / ACTS_FOLK，本章的配角在 MINE。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换）。天使和上帝只画成光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage } from './acts-stage.js';

const START = {
  shul: { cx: 200, cy: 145, z: 0.85, m: 0 },
  split: { cx: 200, cy: 140, z: 0.8, m: 0, x: 0 },
  split2: { cx: 200, cy: 140, z: 0.8, m: 1, x: 0 },
  heal: { cx: 200, cy: 150, z: 1 },
  pick: { cx: 200, cy: 170, z: 1.2, m: 0, d: 0 },
  flee: { cx: 200, cy: 140, z: 0.85, x: 0 },
  sq: { cx: 200, cy: 140, z: 0.8, m: 0, up: 0 },
  sq2: { cx: 170, cy: 150, z: 1, m: 1, up: 0 },
  feet: { cx: 200, cy: 150, z: 1, m: 0, x: 0 },
  feet2: { cx: 200, cy: 160, z: 1.2, m: 1, x: 0 },
  shout: { cx: 200, cy: 140, z: 1, m: 0 },
  myth: { cx: 200, cy: 140, z: 0.95, w: 0 },
  bull: { cx: 200, cy: 145, z: 0.9, m: 0, x: 0 },
  rush: { cx: 200, cy: 150, z: 1, m: 0, x: 0 },
  king: { cx: 200, cy: 130, z: 1 },
  sky: { cx: 200, cy: 150, z: 1, a: 0 },
  make: { cx: 200, cy: 130, z: 0.85, l: 0 },
  rain: { cx: 200, cy: 140, z: 0.9, g: 0 },
  bread: { cx: 200, cy: 160, z: 1.3 },
  back: { cx: 200, cy: 150, z: 1, m: 0, x: 0 },
  come: { cx: 200, cy: 140, z: 0.9, x: 0 },
  whisper: { cx: 200, cy: 150, z: 1.1, m: 0 },
  hand: { cx: 200, cy: 170, z: 1.2, m: 1, d: 0 },
  fall: { cx: 200, cy: 170, z: 1, f: 0 },
  coats: { cx: 200, cy: 150, z: 1 },
  drag: { cx: 200, cy: 150, z: 1 },
  ring: { cx: 200, cy: 145, z: 0.85, m: 0, x: 0 },
  ring2: { cx: 200, cy: 145, z: 1, m: 2, x: 0 },
  derberoad: { cx: 200, cy: 140, z: 0.95, x: 0 },
  derbe: { cx: 200, cy: 150, z: 1 },
  fork: { cx: 200, cy: 130, z: 0.8, m: 0, x: 0 },
  visit: { cx: 200, cy: 150, z: 1, m: 0 },
  elders: { cx: 200, cy: 150, z: 1 },
  sail: { cx: 200, cy: 130, z: 0.85, x: 0 },
  home: { cx: 200, cy: 150, z: 0.9, m: 0 },
  open: { cx: 200, cy: 150, z: 0.9, m: 0, l: 0 },
  open2: { cx: 220, cy: 150, z: 1.05, m: 1, l: 1 },
};
export const BEATS = chain(START, [
  ['以哥念的会堂里，又挤满了人', 'shul', 7, { cx: 200, cy: 156, z: 1.05 }],
  ['也有人不肯信', 'split', 7, { m: 0, cx: 130, cy: 160, z: 1.5 }],
  ['神迹奇事借着他们的手', 'heal', 8, { cx: 200, cy: 160, z: 1.4 }],
  ['城里的人分成了两派', 'split2', 8, { m: 1, cx: 200, cy: 150, z: 0.9 }],
  ['有人开始捡石头', 'pick', 5, { d: 1, cx: 200, cy: 186, z: 1.5 }],
  ['两个人赶紧逃出城去', 'flee', 7, { x: 1, cx: 220, cy: 146, z: 1.1 }],
  ['路司得有一个人，坐在路边', 'sq', 8, { m: 0, cx: 104, cy: 180, z: 1.45 }],
  ['都是别人的脚', 'feet', 7, { x: 1, cx: 200, cy: 170, z: 1.1 }],
  ['今天有两双脚停了下来', 'sq2', 8, { m: 1, cx: 168, cy: 164, z: 1.35 }],
  ['保罗讲着讲着，忽然不讲了', 'sq2', 7, { m: 2, cx: 160, cy: 174, z: 2 }],
  ['两脚站直', 'sq2', 5, { m: 3, cx: 158, cy: 160, z: 1.75 }],
  ['那个人跳了起来', 'sq2', 5, { m: 4, up: 1, cx: 140, cy: 150, z: 1.4 }],
  ['他站着。他往前走了一步', 'feet2', 7, { m: 1, x: 1, cx: 200, cy: 186, z: 1.4 }],
  ['所有的人都喊了起来', 'shout', 5, { m: 0, cx: 200, cy: 140, z: 0.8 }],
  ['神明变成人的样子', 'shout', 8, { m: 1, cx: 250, cy: 150, z: 1.25 }],
  ['他们叫巴拿巴宙斯', 'shout', 7, { m: 2, cx: 200, cy: 146, z: 1.7 }],
  ['两位神扮成过路人', 'myth', 10, { w: 1, cx: 210, cy: 140, z: 1.15 }],
  ['城外有一座宙斯庙', 'bull', 8, { x: 1, cx: 190, cy: 150, z: 1.05 }],
  ['保罗看着那头牛', 'bull', 7, { m: 1, x: 1, cx: 214, cy: 166, z: 1.6 }],
  ['撕开自己的衣服', 'rush', 7, { m: 0, x: 1, cx: 200, cy: 156, z: 1.3 }],
  ['为什么做这样的事', 'rush', 7, { m: 1, x: 1, cx: 200, cy: 160, z: 1.8 }],
  ['前些时候，希律王坐在高台上', 'king', 6, { cx: 236, cy: 132, z: 1.3 }],
  ['他指着天', 'sky', 7, { a: 1, cx: 210, cy: 120, z: 1.1 }],
  ['转向永活的上帝', 'make', 9, { l: 1, cx: 200, cy: 136, z: 1 }],
  ['从天上降雨给你们', 'rain', 9, { g: 1, cx: 200, cy: 150, z: 1.05 }],
  ['桌上的饼。这些', 'bread', 6, { cx: 200, cy: 180, z: 1.7 }],
  ['祭司牵着牛，不知道该往前', 'back', 6, { m: 0, cx: 226, cy: 160, z: 1.35 }],
  ['才勉强拦住群众', 'back', 8, { m: 1, x: 1, cx: 200, cy: 150, z: 0.95 }],
  ['可是有人赶来了', 'come', 7, { x: 1, cx: 220, cy: 150, z: 1.15 }],
  ['他们一个一个去说', 'whisper', 7, { m: 0, cx: 200, cy: 160, z: 1.4 }],
  ['有人捡起了石头', 'hand', 6, { d: 1, cx: 200, cy: 186, z: 1.6 }],
  ['石头落下来，一块，又一块', 'fall', 7, { f: 1, cx: 200, cy: 190, z: 1.35 }],
  ['替扔石头的人看衣服', 'coats', 9, { cx: 200, cy: 160, z: 1.4 }],
  ['他们以为他死了', 'drag', 8, { cx: 200, cy: 150, z: 0.9 }],
  ['信耶稣的人走出城来', 'ring', 8, { x: 1, cx: 200, cy: 156, z: 1.1 }],
  ['保罗动了一下', 'ring', 6, { m: 1, x: 1, cx: 212, cy: 190, z: 1.9 }],
  ['站起来，进城去了', 'ring2', 7, { m: 2, x: 0.45, cx: 180, cy: 156, z: 1.4 }],
  ['就是刚才的那座城', 'ring2', 7, { m: 2, x: 1, cx: 100, cy: 140, z: 0.95 }],
  ['第二天，他和巴拿巴出了门', 'derberoad', 8, { x: 1, cx: 210, cy: 150, z: 1.15 }],
  ['特庇的人肯听', 'derbe', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['就是保罗的老家大数', 'fork', 8, { cx: 278, cy: 160, z: 1.4 }],
  ['两个人转过身，往回走', 'fork', 8, { m: 1, x: 1, cx: 96, cy: 146, z: 1 }],
  ['有人听见敲门，开门一看', 'visit', 7, { cx: 210, cy: 156, z: 1.35 }],
  ['我们必须经过许多患难', 'visit', 7, { m: 1, cx: 200, cy: 160, z: 1.25 }],
  ['他说这话的时候', 'visit', 6, { m: 1, cx: 166, cy: 176, z: 2.3 }],
  ['选出几个带头的人', 'elders', 8, { cx: 200, cy: 160, z: 1.35 }],
  ['下了山，又看见海了', 'sail', 8, { x: 1, cx: 220, cy: 140, z: 1 }],
  ['还是那间屋子', 'home', 7, { m: 0, cx: 200, cy: 150, z: 1 }],
  ['两个人从头讲起', 'home', 8, { m: 1, cx: 214, cy: 160, z: 1.5 }],
  ['为外族人开了信的门', 'open', 9, { l: 1, cx: 220, cy: 146, z: 1.05 }],
  ['就有人从南边来，站在门口问', 'open2', 9, { m: 1, l: 1, cx: 250, cy: 156, z: 1.4 }],
]);

const MINE = {
  simeonn: { ...FOLK.ethiopian, turban: undefined, top: '#c9a24a', cloth: '#c9a24a', shade: '#a07e36', sash: '#6a3f2a' },
  lucius: { ...FOLK.man, skin: '#8a563a', top: '#7f9f6a', cloth: '#7f9f6a', shade: '#617f4e', sash: '#e9dcc0' },
  manaen: { ...FOLK.governor, hair: '#8a8078', beard: '#8a8078', top: '#8a6a9a', cloth: '#8a6a9a', shade: '#6a4f78', sash: '#f0c46a', edge: '#f0c46a' },
  farmer2: { ...FOLK.man, top: '#8a9a58', cloth: '#8a9a58', shade: '#6a7840', sash: '#6a4a34', turban: '#d9a95a' },
  herodsilver: { ...FOLK.governor, skin: '#a26a44', hair: '#4a3024', beard: '#4a3024', top: '#dfe5ee', cloth: '#dfe5ee', shade: '#b3bccb', sash: '#f4f8ff', edge: '#ffffff', crown: 1 },
  lamest: { ...FOLK.servant, gown: 0, top: '#c08a5a', cloth: '#d8c9a8', shade: '#b5a582', sash: '#7a4a34', hair: '#3a2a22', beard: '#3a2a22' },
  zpriest: { ...FOLK.elder, wrap: undefined, top: '#f5f1e6', cloth: '#f5f1e6', shade: '#d3cbb5', sash: '#b8433a', edge: '#f0b451', turban: '#5f8f4f' },
  foe: { ...FOLK.man, top: '#6f4a5a', cloth: '#6f4a5a', shade: '#523542', sash: '#c9a26a' }, foe2: { ...FOLK.man2, top: '#5a6472', cloth: '#5a6472', shade: '#434b57', sash: '#c9a26a', wrap: '#c9bfae', band: '#434b57' },
};
const LOOKS = { ...FOLK, ...ACTS_FOLK, ...MINE };

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...MINE }), A = actsStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, flat, sky, house, palm, jar, dust, blaze, oil, bush, rock, tree, ridge } = S;
  const { mix, tone } = A;
  /** 走路：镜头推过去那三秒里才迈步 */
  const wk = (s, now, on = 1, r = 6.4) => (on && s < 2.95 ? now * r : null);
  /** 跪着：袍子拖在后面 */
  const kneel = (who, x, y, o = {}) => { const c = LOOKS[who].cloth, sk = LOOKS[who].skin; put(x, y, o.k ?? 1, () => { limb([[4, -6], [-22, -5]], c, 11); oval(-30, -4, 5, 3.6, sk); }, 0, o.face ?? 1); person(who, x, y, { ...o, sit: 0.46, seat: 14 }); };
  /** 几个人一排：[名字, x, y, 其余] */
  const cast = (rows) => rows.forEach(([w, x, y, o]) => person(w, x, y, o));
  const w3 = (now, r = 1.3) => Math.sin(now * r);
  const bag = (x, y) => { oval(x, y, 11, 9, '#8a6440'); limb([[x, y - 8], [x + 9, y - 22]], '#5a3d2c', 2.4); };
  /** 安提阿的屋子（和第 13 章同一间） */
  const antioch = (v, now, eve = 0) => { sky(eve ? 'dusk' : 'day', v, now, { hills: ['#8f9ab0', '#8a9678'], y: 170 }); lens(v, 0.4, () => { for (let n = -4; n < 10; n++) { const h = 24 + RN[n + 52] * 22; A.block(n * 66, 180, 56, h, { c: '#eadcc0', time: eve ? 'dusk' : 'day', seed: n + 30 }); poly([[n * 66 - 5, 178 - h], [n * 66 + 28, 164 - h], [n * 66 + 61, 178 - h]], '#c06a48'); } });
    lens(v, 1, () => { g.beginPath(); g.rect(-1600, -900, 3600, 1130); for (const x of [-420, 60, 340, 760]) g.rect(x + 32, 62, -64, 78); g.fillStyle = eve ? '#b89a88' : '#ddc8a6'; g.fill('evenodd'); for (const x of [-420, 60, 340, 760]) { box(x - 38, 56, 76, 7, '#8a5d3f'); box(x - 38, 139, 76, 8, '#a5764a'); limb([[x, 62], [x, 140]], '#8a5d3f', 4); } box(-1600, 180, 3600, 50, eve ? '#94685a' : '#b8805c'); box(-1600, -40, 3600, 34, '#8a5d3f'); for (let n = -14; n < 18; n++) box(n * 100, -40, 14, 48, '#6b452f', 2); for (let n = 0; n < 30; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 40] * 160, 18, 2.6, 'rgba(120,80,56,.16)'); box(-1600, 228, 3600, 900, '#9a6a4c'); for (let n = -12; n < 20; n++) limb([[n * 90, 231], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(60,34,34,.2)', 1.5); poly([[-20, 240], [420, 240], [470, 276], [-70, 276]], '#5f7f8a'); limb([[-26, 244], [426, 244]], '#e8d3a0', 1.8); limb([[-64, 272], [464, 272]], '#e8d3a0', 1.8); }); };
  /** 路司得：乡下小城的广场。右边是城门，门外坡上有宙斯庙 */
  const lystra = (v, now, time = 'day') => {
    sky(time, v, now, { sun: time === 'day' ? [70, 14, 15] : [70, 130, 16], hills: [tone('#9fa58f', time), tone('#8f9a72', time)], y: 184 });
    lens(v, 0.5, () => { poly([[250, 220], [330, 168], [470, 160], [580, 220]], tone('#8a9a62', time)); A.shrine(410, 166, 0.62, time); for (const x of [300, 520]) tree(x, 200, 0.5, tone('#5f8250', time), tone('#4c6a40', time)); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 300, tone('#cdb58c', time)); for (const [x, w, h] of [[-560, 110, 70], [-430, 96, 92], [-310, 100, 64], [-190, 104, 88], [-70, 96, 72], [40, 90, 60], [142, 84, 78]]) { A.block(x, 218, w, h, { time, door: 1, c: '#d9c6a2', seed: Math.abs(x) % 80 }); poly([[x - 7, 216 - h], [x + w / 2, 196 - h], [x + w + 7, 216 - h]], tone('#a9764e', time)); } });
    lens(v, 1, () => {
      const c = tone('#c4ac86', time), d = tone('#a38c6a', time); box(430, 80, 1500, 158, c); for (let n = 0; n < 30; n++) box(434 + n * 46, 68, 26, 16, c); for (const x of [318, 430]) { box(x - 24, 44, 48, 194, c); box(x + 8, 44, 16, 194, d); for (let n = 0; n < 2; n++) box(x - 24 + n * 28, 32, 20, 14, c); } box(330, 66, 90, 22, d); limb([[330, 88], [418, 88]], tone('#6b4a34', time), 5);
      for (let r = 0; r < 7; r++) for (const x of [296, 408]) box(x + (r % 2) * 14, 56 + r * 26, 20, 11, 'rgba(110,84,56,.22)', 2);
      flat(236, tone('#d3b98c', time)); poly([[346, 236], [404, 236], [330, 330], [90, 330]], tone('#e6cfa2', time)); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1500, 246 + RN[n + 40] * 50, 9, 1.7, 'rgba(120,84,56,.22)');
      box(-60, 200, 76, 38, tone('#b59a72', time), 3); oval(-22, 200, 38, 9, tone('#9a8262', time)); oval(-22, 200, 30, 6, tone('#5a9ab0', time)); // 水槽
    });
  };
  /** 公牛，头朝右；角上绕着花 */
  const bull = (x, y, k, now, { face = 1, go = 0 } = {}) => put(x, y, k, () => {
    [[-30, '#cfc4b2', 0], [22, '#cfc4b2', 1], [-22, '#f1eadc', 1], [30, '#f1eadc', 0]].forEach(([u, c, h]) => { const q = go ? Math.sin(now * 4 + h * Math.PI) * 7 : 0; limb([[u, -34], [u + q * 0.4, -18], [u + q, -3]], c, 8); limb([[u + q, -2], [u + q + 3, -2]], '#4a3a34', 6); });
    limb([[-38, -58], [-46, -40], [-44, -18 + Math.sin(now * 1.4) * 2]], '#e2d8c4', 3); oval(-44, -14, 3, 6, '#8a6a4a'); oval(0, -50, 41, 20, '#f1eadc'); oval(22, -58, 22, 20, '#f1eadc'); poly([[20, -40], [40, -44], [38, -24], [26, -28]], '#e2d8c4');
    const n = Math.sin(now * 1.1) * 1.5; limb([[32, -62], [52, -66 + n]], '#f1eadc', 21); poly([[46, -78 + n], [62, -72 + n], [72, -54 + n], [64, -48 + n], [48, -56 + n]], '#f1eadc'); oval(68, -52 + n, 6, 5, '#d9a898'); oval(56, -66 + n, 2, 2.2, '#3a2a26'); poly([[46, -72 + n], [34, -76 + n], [38, -68 + n]], '#d9cdb8');
    g.beginPath(); g.moveTo(48, -78 + n); g.quadraticCurveTo(44, -96 + n, 58, -100 + n); g.strokeStyle = '#8a7a66'; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); g.beginPath(); g.moveTo(56, -76 + n); g.quadraticCurveTo(58, -92 + n, 70, -92 + n); g.strokeStyle = '#a89880'; g.stroke();
    for (const [u, w, c] of [[47, -80, '#d9566a'], [51, -76, '#f4d06a'], [56, -75, '#d9566a'], [60, -78, '#fbf5e6'], [44, -86, '#5f8f4f'], [57, -84, '#5f8f4f']]) oval(u, w + n, 3.8, 3.8, c); for (let q = 0; q < 9; q++) { const a = q / 8, X = lerp(24, 42, a), Y = -78 + Math.sin(a * Math.PI) * 38 + a * 8; oval(X, Y, 4, 4, ['#d9566a', '#f4d06a', '#5f8f4f', '#fbf5e6'][q % 4]); }
    box(-24, -72, 34, 26, '#a83f4a', 3); limb([[-24, -47], [10, -47]], '#f0c46a', 2.6);
  }, 0, face);
  /** 花环，拿在手里或放在地上 */
  const wreath = (x, y, r = 11, flat2 = 1) => { for (let n = 0; n < 12; n++) { const a = (n / 12) * 6.283; oval(x + Math.cos(a) * r, y + Math.sin(a) * r * flat2, 3.6, 3.2, ['#5f8f4f', '#d9566a', '#5f8f4f', '#f4d06a'][n % 4]); } };
  const stone = (x, y, r, rot = 0) => put(x, y, r / 10, () => { poly([[-10, 3], [-7, -6], [1, -9], [9, -4], [10, 4], [3, 8], [-6, 8]], '#8f8378'); poly([[2, -8], [9, -4], [10, 4], [3, 8]], '#746a62'); limb([[-6, -4], [0, -6]], '#a99c8e', 1.4); }, rot);
  /** 手从上面伸下来捡石头。wreathOn 旁边放着花环 */
  const pickup = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, d = p.d; wash(m ? ['#cdb58c', '#d3b98c'] : ['#b8a07c', '#c4ac86']); lens(v, 1, () => { box(-1600, 120, 3600, 1000, m ? '#d3b98c' : '#c2a884'); for (let n = 0; n < 40; n++) oval(-300 + RN[n] * 1000, 140 + RN[n + 40] * 150, 10, 2, 'rgba(110,76,52,.22)'); A.pebbles(120, 228, 170, 8, '#9a8a78', 3); A.pebbles(300, 246, 160, 7, '#9a8a78', 40);
      if (m) { wreath(98, 206, 30, 0.42); for (let n = 0; n < 4; n++) oval(60 + n * 22, 226 + (n % 2) * 5, 4, 2.4, '#d9566a'); }
      const Y = lerp(120, 200, Math.min(1, d * 1.5)) - ramp(d, 0.7, 1) * 26, sl = m ? ['#e4d6b8', '#5f7f9f'] : ['#7a6a8a', '#e8cf9a']; if (d < 0.68) stone(222, 214, 17); limb([[330, -80], [300, 40], [246, Y - 40]], sl[0], 40); limb([[258, Y - 52], [240, Y - 36]], sl[1], 38); limb([[246, Y - 40], [226, Y - 10]], '#a26a44', 22); if (d >= 0.68) stone(219, Y + 13, 17); for (let n = 0; n < 4; n++) limb([[216 + n * 7, Y - 8], [207 + n * 8, Y + 8], [211 + n * 6, Y + 20]], n % 2 ? '#a26a44' : '#96603c', 7.4); limb([[234, Y - 12], [243, Y + 6], [236, Y + 16]], '#a26a44', 8); });
  };
  const split = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, w = w3(now, 3); A.city(v, now, { temple: 0, folk: 0 }); lens(v, 1, () => {
      if (!m) cast([['foe', 104, 246, { lean: 0.22, h1: [22, -80 + w3(now, 2) * 2] }], ['citizen', 142, 248, { face: 1, nod: 0.12, lean: -0.05 }], ['foe2', 214, 250, { face: 1, lean: 0.2, h1: [24, -78] }], ['citywoman', 252, 248, { face: 1, nod: 0.1, h1: [12, -60] }], ['citizen2', 40, 246, { face: 1 }], ['farmer2', 316, 246, { face: -1 }]]);
      else { cast([['foe', 116, 248, { face: 1, h1: [32, -84 + w * 4] }], ['citizen', 78, 244, { face: 1, h1: [26, -72] }], ['foe2', 40, 250, { face: 1, h1: [20, -96 - w * 4] }], ['citizen2', 2, 246, { face: 1 }], ['man', -38, 250, { face: 1 }], ['citywoman', 284, 248, { face: -1, h1: [30, -66 - w * 3] }], ['farmer2', 322, 244, { face: -1, h1: [22, -92 + w * 4] }], ['woman2', 360, 250, { face: -1 }], ['elder', 398, 246, { face: -1 }], ['servant', 436, 250, { face: -1 }]]); A.crowd(-420, -60, 238, 16, now, { k: 1.8, face: 1, arms: 0.4, seed: 3 }); A.crowd(460, 820, 238, 16, now, { k: 1.8, face: -1, arms: 0.4, seed: 60 }); poly([[184, 230], [216, 230], [260, 330], [140, 330]], 'rgba(90,60,60,.13)'); }
    });
  };
  /** 路司得的广场。m 0 瘸腿的人坐着 1 听 2 对看 3 喊他起来 4 跳起来 */
  const sq = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; lystra(v, now); lens(v, 1, () => {
      A.matt(100, 250, 0.8); const u = m === 4 ? ramp(s, 0.2, 1.5) : 0, hop = m === 4 ? Math.max(0, Math.sin(cl((s - 0.6) / 1.4) * Math.PI)) * 26 : 0;
      const L = m === 0 ? { nod: 0.3, h1: [30, -22], h2: [12, -10] } : { nod: -0.3, lean: 0.08, h1: m === 3 ? [26, -44] : [22, -20], h2: [18, -14] };
      if (m < 4) person('lamest', 92, 250, { sit: 1, seat: 12, legs: 'cross', ...L }); else person('lamest', 92 + u * 20, 250 - hop, { sit: 1 - u, seat: lerp(12, 24, u), nod: -0.12, h1: [lerp(22, 20, u), lerp(-20, -112, u) + w3(now, 6) * 3], h2: [lerp(18, -10, u), lerp(-14, -110, u) - w3(now, 6) * 3] });
      if (m === 0) { const t = now * 5; cast([['citizen', ((now * 26) % 520) - 60, 262, { step: t, face: 1 }], ['woman', 470 - ((now * 22 + 90) % 560), 240, { step: t + 1, face: -1 }], ['farmer2', ((now * 20 + 300) % 560) - 60, 240, { step: t + 2 }]]); }
      else { person('paul', 204, 250, { face: -1, h1: m === 1 ? [30, -66 + w3(now, 2) * 4] : m === 2 ? [14, -50] : m === 3 ? [36, -90] : [30, -92], h2: m >= 3 ? [24, -70] : null, nod: m === 2 ? 0.22 : 0.06, lean: m === 2 ? 0.08 : 0 }); person('barnabas', 252, 248, { face: -1, nod: 0.06 }); cast([['citizen', 24, 246, { h1: m === 4 ? [16, -92] : null, h2: m === 4 ? [12, -90] : null }], ['citywoman', 296, 252, { face: -1, h1: m === 4 ? [14, -90] : [14, -56] }], ['farmer2', 338, 246, { face: -1, lean: m === 4 ? -0.14 : 0 }], ['child', 316, 262, { k: 0.62, face: -1 }], ['man2', -18, 250, {}]]); }
    });
  };
  /** 低低地看：路过的脚；后来是他自己的脚 */
  const feet = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m; lystra({ ...v, cy: v.cy + 26, z: v.z * 1.3 }, now); lens(v, 1, () => {
      box(-1600, 206, 3600, 900, '#d3b98c'); for (let n = 0; n < 34; n++) oval(-300 + RN[n] * 1000, 216 + RN[n + 40] * 80, 14, 2.4, 'rgba(120,84,56,.22)');
      const leg = (x, y, c, sk, ph, f = 1, gown = 1) => { for (const o of [0, Math.PI]) { const q = Math.sin(ph + o) * 20, up = Math.max(0, Math.cos(ph + o)) * 10, X = x + q * f; limb([[x, y - 120], [x + q * 0.4 * f, y - 60], [X - 3 * f, y - 10 - up]], o ? sk[1] : sk[0], 13); limb([[X - 4 * f, y - 5 - up], [X + 15 * f, y - 4 - up]], o ? sk[1] : sk[0], 9.5); limb([[X - 7 * f, y + 1 - up], [X + 18 * f, y + 1 - up]], '#6b4030', 3.4); limb([[X - 1 * f, y - 12 - up], [X + 7 * f, y - 4 - up]], '#6b4030', 2.4); } if (gown) poly([[x - 26, y - 340], [x + 26, y - 340], [x + 31, y - 52], [x - 31, y - 52]], c); if (gown) limb([[x - 30, y - 52], [x + 30, y - 52]], '#e8cf9a', 4); };
      if (!m) { const t = now * 4.4; const at = (o) => ((now * 58 + o) % 660) - 130; leg(at(0), 236, '#c98a9a', ['#a26a44', '#8f5c3c'], t); leg(530 - ((now * 50 + 170) % 660), 248, '#8a9a58', ['#94603d', '#7f4f34'], t + 1, -1); leg(at(220), 264, '#5f7f9f', ['#b57c55', '#9a643f'], t + 2); leg(at(440), 240, '#a5653f', ['#94603d', '#7f4f34'], t + 3); leg(530 - ((now * 50 + 500) % 660), 268, '#7a6a9a', ['#a26a44', '#8f5c3c'], t + 4, -1); }
      else { const go = s < 5.4, t = go ? now * 2.6 : 1.57, x = lerp(110, 230, p.x) ; leg(x, 252, '#d8c9a8', ['#94603d', '#7f4f34'], t, 1, 0); poly([[x - 24, -80], [x + 24, -80], [x + 28, 166], [x - 28, 166]], '#d8c9a8'); limb([[x - 27, 166], [x + 27, 166]], '#b5a582', 4); for (let n = 0; n < 4; n++) if (110 + n * 30 < x - 12) oval(108 + n * 30, 262 + (n % 2) * 6, 11, 3.4, 'rgba(110,76,52,.4)'); }
    });
  };
  /** 喊起来。m 0 全场 1 围着指 2 两个人站在中间 */
  const shout = ({ now, p, B }) => { const v = cam(p, now), m = B.p.m, w = w3(now, 4); lystra(v, now); lens(v, 1, () => {
    A.crowd(-420, 300, 238, 34, now, { k: 1.6, arms: 0.8, seed: 14, spread: 6 }); person('barnabas', 178, 250, { face: m === 2 ? 1 : -1, h1: m === 2 ? [18, -56] : null, nod: 0.03 }); person('paul', 226, 252, { face: m === 2 ? -1 : 1, h1: [20, -58], nod: 0.03 });
    cast([['farmer2', 92, 250, { h1: [30, -96 + w * 4], h2: [18, -104 - w * 4] }], ['citizen', 46, 254, { h1: [26, -104 - w * 5], h2: [-6, -108] }], ['citywoman', 306, 252, { face: -1, h1: [24, -98 + w * 4], h2: [16, -92] }], ['citizen2', 350, 250, { face: -1, h1: [32, -92 - w * 4] }], ['lamest', 268, 250, { face: -1, h1: [22, -104 + w * 5], h2: [-10, -108] }], ['child', 124, 262, { k: 0.62, h1: [10, -112 + w * 7] }], ['woman2', 392, 254, { face: -1, h1: [18, -100 + w * 3] }]]);
    if (m === 1) { kneel('farmer2', 130, 272, { h1: [24, -74], h2: [20, -78], nod: -0.1 }); } if (m === 2) A.crowd(-160, 560, 290, 20, now, { k: 1.9, arms: 0.7, seed: 77, spread: 10 }); }); };
  const kingly = (v, now) => { sky('day', v, now, { hills: null, sun: [110, 10, 17] }); lens(v, 0.5, () => { box(-1500, 168, 3400, 200, '#4f93b0'); for (let n = -8; n < 14; n++) A.pillar(n * 110 + 20, 214, 120, 13); box(-1500, 84, 3400, 12, '#e6dac0'); }); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#c9b48e'); for (let n = 0; n < 4; n++) { box(212 - n * 12, 178 + n * 15, 400, 80, ['#f3e8d4', '#e4d6bc', '#d3c3a5', '#c0ae8e'][n]); } A.E.chair(300, 178, 27, 0); glow(292, 128, 120, 0.5, '240,246,255'); person('herodsilver', 300, 178, { face: -1, sit: 1, seat: 27, h1: [18, -38], nod: -0.05 }); A.crowd(-520, 190, 240, 34, now, { k: 1.7, face: 1, arms: 0.9, seed: 20, spread: 40 }); g.fillStyle = 'rgba(60,40,70,.16)'; g.fillRect(-1600, -900, 3800, 2400); }); };
  /** 城门外：门在左边 x -20–60 */
  const outside = (v, now, time = 'day') => { sky(time, v, now, { sun: time === 'dusk' ? [330, 140, 17] : [330, 30, 15], hills: [tone('#a59ab0', time), tone('#93957e', time)], y: 188 }); lens(v, 1, () => { const c = tone('#c4ac86', time), d = tone('#a38c6a', time); box(-1600, 80, 1600, 158, c); for (let n = -34; n < 0; n++) box(n * 46, 68, 26, 16, c); for (const x of [-30, 82]) { box(x - 24, 44, 48, 194, c); box(x + 8, 44, 16, 194, d); for (let n = 0; n < 2; n++) box(x - 24 + n * 28, 32, 20, 14, c); } box(-8, 66, 68, 22, d); box(-6, 88, 64, 150, tone('#6f5a48', time)); limb([[-8, 88], [60, 88]], tone('#6b4a34', time), 5); for (let r = 0; r < 7; r++) for (const x of [-52, 60]) box(x + (r % 2) * 14, 56 + r * 26, 20, 11, 'rgba(110,84,56,.22)', 2); flat(236, tone('#cdb286', time)); poly([[-4, 238], [56, 238], [900, 262], [900, 300], [30, 282]], tone('#e2cb9c', time)); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1500, 246 + RN[n + 40] * 50, 9, 1.7, 'rgba(120,84,56,.22)'); tree(430, 238, 1.2, tone('#7a9060', time), tone('#61764a', time)); }); };
  /** 城外。门徒围着。m 0 走出来围住 1 中间动了一下 2 他站起来走回城门 */
  const ring = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, st = wk(s, now, m !== 1, 5); outside(v, now, 'dusk'); lens(v, 1, () => {
      A.pebbles(140, 256, 220, 12, '#8a7a72', 5);
      const back = [['woman2', 176, 244, 1], ['man', 214, 240, 1], ['lamest', 254, 244, -1]], frontR = [['barnabas', 150, 262, 1], ['timothy', 192, 272, 1], ['man2', 236, 272, -1], ['woman', 280, 262, -1]];
      if (m < 2) { const u = m ? 1 : p.x, f = (x, n) => lerp(30 - n * 34, x, cl(u * 1.15 - n * 0.02)); back.forEach(([q, x, y], n) => person(q, f(x, n), y, { face: m || u > 0.96 ? back[n][3] : 1, step: st, nod: u > 0.9 ? 0.38 : 0.1 }));
        if (m) { const u2 = ramp(s, 0.8, 3.4); person('paul', 212, 264, { sit: 1, seat: 9, lean: lerp(0.95, 0.14, u2), nod: lerp(0.55, 0.12, u2), h1: [lerp(34, 28, u2), -6], h2: [lerp(20, -10, u2), -5] }); }
        frontR.forEach(([q, x, y], n) => { const X = m ? x + [-22, -66, 62, 26][n] : f(x, n + 3); person(q, X, y, { face: m || u > 0.96 ? frontR[n][3] : 1, step: st, nod: u > 0.9 ? 0.38 : 0.1, lean: m ? 0.14 : 0, h1: m && n % 3 === 0 ? [28, -46] : null }); }); }
      else { const x = lerp(216, 40, p.x); cast([['woman2', 250, 246, { face: -1, h1: [14, -88], h2: [11, -88] }], ['man', 288, 250, { face: -1 }], ['lamest', 322, 246, { face: -1, h1: [26, -70] }], ['timothy', 268, 266, { face: -1, h1: [30, -58] }], ['woman', 306, 268, { face: -1, h1: [14, -58], h2: [12, -56] }]]); person('barnabas', x + 44, 256, { face: -1, step: st, h1: [32, -54], lean: 0.05 }); person('paul', x, 254, { face: -1, step: s < 2.95 ? now * 4 : null, lean: 0.14, nod: 0.05, h1: [12, -52], h2: [6, -44] }); }
    });
  };
  /** 屋子里：有人敲门；说话 */
  const room = (v, now) => { wash(['#5a4038', '#8a6450']); lens(v, 1, () => { box(-1600, -900, 3600, 1132, '#a5805e'); for (let r = 0; r < 9; r++) for (let n = -12; n < 18; n++) if (RN[(r * 23 + n + 40) % 500] > 0.72) box(n * 58 + (r % 2) * 29, 6 + r * 25, 40, 14, 'rgba(90,56,40,.16)', 3); box(-1600, -40, 3600, 40, '#6b4a34'); for (let n = -10; n < 14; n++) box(n * 100 + 20, -40, 14, 54, '#54382a', 2); box(300, 92, 40, 40, '#2f3a66', 3); limb([[320, 92], [320, 132]], '#54382a', 3); box(-1600, 230, 3600, 900, '#8a6048'); for (let n = -10; n < 20; n++) limb([[n * 90, 233], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(60,34,34,.22)', 1.5); box(354, 150, 100, 7, '#6b4a34', 2); for (const x of [366, 392, 420]) jar(x, 150, 0.7); }); };

  return {
    shul({ now, p }) { const v = cam(p, now); wash(['#a98a6a', '#d9c09a']); lens(v, 0.8, () => { box(-1500, -900, 3400, 1130, '#cfb794'); for (const x of [-300, -120, 60, 240, 420, 600]) { box(x - 16, 30, 32, 46, '#bcdcdc', 16); limb([[x - 20, 78], [x + 20, 78]], '#a8845a', 4); } box(-1500, 96, 3400, 8, '#3f7f7a'); box(-1500, 106, 3400, 3, '#c98a3c'); }); lens(v, 1, () => { for (const x of [-190, 20, 400, 610]) A.pillar(x, 214, 230, 22, '#ead9b6'); box(-1600, 212, 3600, 900, '#c4a47c'); A.crowd(-520, 130, 222, 30, now, { k: 1.7, face: 1, seed: 8, spread: 14 }); A.crowd(270, 900, 222, 30, now, { k: 1.7, face: -1, seed: 58, spread: 14 }); box(140, 226, 124, 22, '#a87c54', 3); box(132, 220, 140, 8, '#d9b482', 2); person('barnabas', 178, 220, { h1: [18, -56] }); person('paul', 224, 220, { h1: [32, -78 + w3(now, 2) * 4], h2: [22, -60] }); cast([['citizen', 56, 262, { h1: [26, -72] }], ['woman2', 98, 270, {}], ['man', 306, 264, { face: -1, h1: [18, -58], h2: [15, -56] }], ['citywoman', 350, 270, { face: -1 }], ['foe', 400, 262, { face: -1, h1: [12, -52], h2: [8, -50] }]]); }); },
    split, split2: split,
    /** 奇妙的事：病床空了，人站着 */
    heal({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { S.above(170, 200, 0.7, now); box(86, 224, 130, 12, '#6b4a34', 2); for (const x of [92, 206]) box(x, 232, 7, 16, '#54382a'); poly([[92, 224], [150, 214], [212, 224]], '#8fa8b8'); box(90, 214, 30, 11, '#e6dcc4', 5); person('woman', 168, 252, { h1: [28, -84 + w3(now, 2) * 4], h2: [-10, -96] }); person('man', 118, 256, { h1: [30, -76], h2: [24, -70] }); person('child', 206, 262, { k: 0.64, face: -1, h1: [28, -80], h2: [24, -70] }); person('barnabas', 262, 250, { face: -1, h1: [22, -58] }); person('paul', 306, 252, { face: -1, h1: [18, -58], nod: 0.05 }); }); },
    pick: pickup, hand: pickup,
    flee({ s, now, p }) { const v = cam(p, now), st = wk(s, now, 1, 9), x = lerp(40, 240, p.x); sky('night', v, now, { sun: [330, 24, 13], hills: ['#232a56', '#1c224a'], y: 190 }); lens(v, 0.55, () => { box(-700, 150, 640, 90, '#1f244c'); for (let n = 0; n < 15; n++) box(-700 + n * 44, 138, 24, 14, '#1f244c'); for (let n = 0; n < 9; n++) glow(-90 + n * 14, 196, 12, 0.6, '255,170,90'); for (let n = 0; n < 6; n++) { A.torch(-60 + n * 26, 206 + (n % 2) * 4, 0.36, now, 1); } }); lens(v, 1, () => { flat(228, '#33365e'); poly([[-900, 262], [420, 232], [470, 232], [360, 270], [-900, 310]], '#474a74'); person('barnabas', x - 56, 252, { step: st, lean: 0.2, nod: -0.1 }); person('paul', x, 254, { face: s > 4 ? -1 : 1, step: st, lean: s > 4 ? 0 : 0.2 }); bush(330, 262, 1.1, '#2c3a4c'); rock(60, 282, 1.1, '#45486c', '#383a5c'); tree(420, 238, 1.1, '#2a3a4c', '#223040'); }); },
    sq, sq2: sq, feet, feet2: feet, shout,
    /** 老故事：两个过路人敲门，后来水来了 */
    myth({ s, now, p }) { const v = cam(p, now), fl = ramp(s, 5.6, 9); sky(fl > 0.3 ? 'storm' : 'dusk', v, now, { sun: null, hills: ['#5f5a80', '#4f4a6c'], y: 176 }); if (s > 4.9 && s < 6.6) { g.fillStyle = `rgba(16,20,31,${0.8 * (1 - Math.abs(s - 5.75) / 0.85)})`; g.fillRect(-1600, -900, 3800, 2400); }
      const wet = s > 5.6; lens(v, 0.8, () => { box(-1500, 204, 3400, 300, '#6d6a5c'); for (const x of [-120, -20, 80, 340, 450]) S.hut(x, 216, 0.95, 0); }); if (wet) lens(v, 0.8, () => { box(-1600, lerp(230, 172, fl), 3600, 400, '#3b566e'); S.sea(0, now, { base: lerp(236, 172, fl), c: '#3b566e' }); });
      lens(v, 1, () => { poly([[-1600, 1100], [-1600, 262], [90, 258], [170, 226], [340, 222], [430, 254], [1900, 262], [1900, 1100]], '#857a5c'); S.hut(272, 226, 1.5, 1); if (!wet) { cast([['man', 158, 240, { h1: [30, -62], k: 0.95 }], ['man2', 118, 248, { k: 0.95 }]]); limb([[140, 188], [140, 250]], '#8a5a34', 3); } cast([['elder', wet ? 236 : 226, 230, { face: -1, k: 0.8, h1: [24, -60] }], ['naomi', wet ? 316 : 318, 230, { face: -1, k: 0.78 }]]); if (wet) { S.sea(2, now, { base: lerp(260, 220, fl), c: '#33495c' }); S.sea(3.6, now, { base: lerp(270, 222, fl), c: '#2a3d50' }); } }); if (wet) S.rain(now, 0.4); },
    /** 祭司牵着牛进来 */
    bull({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, st = wk(s, now, !m, 5), x = lerp(520, 330, p.x); lystra(v, now); lens(v, 1, () => { A.crowd(-420, 60, 240, 20, now, { k: 1.7, arms: 0.5, face: 1, seed: 21 }); bull(x, 254, 1.2, now, { face: -1, go: !m && s < 2.95 }); limb([[x - 76, 194], [x - 100, 200]], '#b8433a', 3); person('zpriest', x - 112, 254, { face: -1, step: st, h1: [22, -62], h2: [-14, -54] }); wreath(x - 134, 192, 13); person('servant', x + 66, 250, { face: -1, step: st, h1: [20, -62] }); wreath(x + 46, 188, 12); person('barnabas', 84, 250, {}); person('paul', 132, 252, { h1: m ? [14, -58] : null, nod: 0.06, lean: m ? 0.06 : 0 }); person('farmer2', 30, 252, { h1: [22, -100 + w3(now, 4) * 4] }); }); },
    /** 撕衣服，冲进人群 */
    rush({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, w = w3(now, 4); lystra(v, now); lens(v, 1, () => { A.crowd(-420, 520, 238, 34, now, { k: 1.6, arms: 0.3, seed: 31, spread: 8 }); const x = lerp(110, 196, p.x), st = wk(s, now, !m, 9); bull(410, 252, 1.05, now, { face: -1 }); person('zpriest', 316, 252, { face: -1, lean: -0.08, h1: [20, -60] }); wreath(296, 192, 12);
      const torn = (X, f, who) => { const c = LOOKS[who]; poly([[X - 3 * f, 252 - 84], [X + 9 * f, 252 - 82], [X + 5 * f, 252 - 52]], c.skin); limb([[X + 9 * f, 252 - 82], [X + 6 * f, 252 - 52]], c.shade, 2.4); poly([[X + 9 * f, 252 - 62], [X + 22 * f, 252 - 44 + w * 2], [X + 10 * f, 252 - 48]], c.cloth); };
      person('barnabas', x - 52, 252, { step: st, lean: 0.06, h1: m ? [32, -92 + w * 3] : [12, -72], h2: m ? [-26, -90 - w * 3] : [6, -74] }); torn(x - 50, 1, 'barnabas'); person('paul', x, 252, { step: st, lean: 0.06, h1: m ? [36, -80 - w * 3] : [12, -72], h2: m ? [28, -96 + w * 3] : [6, -74] }); torn(x + 2, 1, 'paul'); cast([['citizen', 252, 256, { face: -1, lean: -0.1, h1: [16, -60] }], ['farmer2', 78, 258, { h1: [14, -66] }], ['citywoman', 32, 254, { h1: [12, -84] }]]); }); },
    king({ now, p }) { kingly(cam(p, now), now); },
    sky({ now, p }) { const v = cam(p, now); lystra(v, now); lens(v, 1, () => { glow(230, 40, 170, 0.4 * p.a, '255,246,214'); A.crowd(-420, 120, 240, 26, now, { k: 1.7, face: 1, seed: 41, spread: 18 }); person('barnabas', 160, 252, { nod: -0.12 }); person('paul', 208, 252, { nod: -0.24, h1: [lerp(8, 22, p.a), lerp(-40, -112, p.a)] }); cast([['citizen', 268, 252, { face: -1, nod: -0.24 }], ['citywoman', 306, 256, { face: -1, nod: -0.2 }], ['farmer2', 344, 250, { face: -1, nod: -0.24 }], ['child', 288, 268, { k: 0.62, face: -1, nod: -0.3 }]]); }); },
    /** 天、地、海 */
    make({ now, p }) { const v = cam(p, now), l = p.l; sky('dawn', v, now, { sun: [250, lerp(176, 84, l), 20], hills: null }); lens(v, 0.4, () => { poly([[-900, 210], [-200, 120], [-40, 170], [90, 90], [210, 184], [300, 200], [300, 300], [-900, 300]], '#8a7fa0'); poly([[70, 104], [90, 90], [116, 110], [94, 116]], '#fbf0e0'); }); lens(v, 0.7, () => { S.sea(0, now, { base: 186, c: '#5f9ab8' }); S.sea(1.4, now, { base: 190, c: '#4a86a8' }); for (let n = 0; n < 12; n++) limb([[230 + Math.sin(n * 2.1 + now) * 16 - 12, 200 + n * 5], [230 + Math.sin(n * 2.1 + now) * 16 + 12, 200 + n * 5]], 'rgba(255,236,190,.6)', 2); }); lens(v, 1, () => { for (let n = 0; n < 7; n++) { const x = ((n * 83 + now * 16) % 620) - 100, y = 60 + RN[n] * 60 + Math.sin(now + n) * 4, f = Math.sin(now * 5 + n) * 5; limb([[x - 8, y - f], [x, y], [x + 8, y - f]], '#4a3f5c', 2); } poly([[-1600, 1100], [-1600, 236], [-40, 224], [80, 246], [200, 272], [420, 262], [1900, 236], [1900, 1100]], '#7f9a5a'); tree(-10, 236, 1.3, '#5f8250', '#4c6a40'); tree(410, 266, 1, '#5f8250', '#4c6a40'); S.sheep(66, 254, 0.8, now, '#f2ead9', 1, 1); S.sheep(110, 266, 0.9, now); for (let n = 0; n < 16; n++) { const x = 130 + RN[n + 7] * 240, y = 272 + RN[n + 27] * 16; limb([[x, y], [x, y - 7]], '#4c6a40', 1.4); oval(x, y - 8, 2.6, 2.6, ['#d9566a', '#f4d06a', '#fbf5e6'][n % 3]); } }); },
    rain({ s, now, p }) { const v = cam(p, now), r = 1 - ramp(s, 4.6, 6.4); sky('day', v, now, { sun: [320, 30, 16], hills: ['#8fa08a', '#7f9468'], y: 184 }); lens(v, 0.3, () => { for (let n = 0; n < 7; n++) oval(-120 + n * 100 + Math.sin(now * 0.3 + n) * 8, -6 + (n % 2) * 16, 84, 26, `rgba(110,126,146,${0.75 * r + 0.1})`); }); lens(v, 1, () => { flat(214, '#8a6a48'); for (let n = 0; n < 9; n++) limb([[-1600, 224 + n * 11], [1900, 224 + n * 11]], 'rgba(60,40,30,.25)', 2.4); S.wheat(-420, 860, 246, lerp(6, 56, p.g), now); S.wheat(-420, 860, 270, lerp(6, 66, p.g), now); person('farmer2', 206, 262, { nod: -0.22, h1: [26, -92], h2: [-24, -90] }); person('child', 252, 266, { k: 0.64, nod: -0.24, h1: [18, -106], h2: [-14, -104] }); S.wheat(-420, 860, 296, lerp(6, 50, p.g), now + 1); }); if (r > 0.05) S.rain(now, 0.5 * r); },
    bread({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { glow(200, 170, 160, 0.5, '255,206,130'); cast([['farmer2', 112, 250, { sit: 1, seat: 24, h1: [38, -46], h2: [30, -50] }], ['woman2', 292, 250, { face: -1, sit: 1, seat: 24, h1: [38, -48 + w3(now, 2) * 2], h2: [30, -44] }], ['child', 158, 236, { k: 0.66, h1: [26, -62] }]]); for (const x of [112, 292]) box(x - 18, 226, 32, 22, '#6b4a34', 2); A.table(202, 246, 116); A.loaf(180, 224, 1.05); A.loaf(212, 224, 1.05, 1); jar(240, 224, 0.55); oil(158, 222, 0.8, now); }); },
    /** 牛牵回去。m 0 祭司愣住 1 走了 */
    back({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, st = wk(s, now, m, 5), x = lerp(330, 440, p.x), w = w3(now, 3); lystra(v, now); lens(v, 1, () => { A.crowd(-420, 90, 240, 22, now, { k: 1.7, arms: 0.15, face: 1, seed: 21, spread: 16 }); bull(x, 252, 1.15, now, { face: m ? 1 : -1, go: m && s < 2.95 }); if (m) person('zpriest', x + 104, 252, { step: st, h2: [-20, -56] }); else person('zpriest', x - 100, 254, { face: w3(now, 0.9) > 0 ? -1 : 1, nod: 0.12, h1: [14, -56] }); if (m) wreath(258, 262, 13, 0.4); else wreath(214, 226, 12); person('barnabas', 118, 252, { face: -1, h1: [36, -80 + w * 3], h2: [28, -58] }); person('paul', 170, 254, { face: m ? -1 : 1, h1: [36, -84 - w * 3], h2: [26, -60] }); cast([['farmer2', 62, 254, { nod: 0.1 }], ['citizen', 24, 250, { h1: [20, -58] }]]); }); },
    come({ s, now, p }) { const v = cam(p, now), st = wk(s, now, 1, 7), x = lerp(30, 230, p.x); sky('dusk', v, now, { sun: [70, 128, 16], hills: ['#8a6a86', '#75587a'], y: 190 }); lens(v, 0.55, () => { box(330, 176, 130, 44, '#8f6f64'); for (let n = 0; n < 4; n++) box(330 + n * 34, 166, 18, 12, '#8f6f64'); A.shrine(500, 184, 0.4, 'dusk'); }); lens(v, 1, () => { flat(228, '#a27a62'); poly([[-900, 258], [390, 230], [430, 230], [360, 262], [-900, 304]], '#c79e7c'); cast([['man2', x - 146, 250, { step: st, lean: 0.12 }], ['councillor2', x - 98, 256, { step: st, lean: 0.12 }], ['foe2', x - 48, 250, { step: st, lean: 0.14 }], ['foe', x, 254, { step: st, lean: 0.14, h1: [34, -78] }]]); for (let n = 0; n < 6; n++) oval(x - 180 + n * 30, 258, 14, 5, 'rgba(230,196,160,.3)'); tree(400, 240, 1, '#6f7a5a', '#566048'); A.pebbles(120, 278, 260, 10, '#a08a7c', 11); }); },
    whisper({ now, p }) { const v = cam(p, now); lystra(v, now, 'dusk'); lens(v, 1, () => { cast([['foe', 122, 250, { lean: 0.22, h1: [22, -80 + w3(now, 2) * 2] }], ['farmer2', 160, 252, { nod: 0.1 }], ['foe2', 240, 252, { lean: 0.2, face: 1, h1: [24, -78] }], ['citizen', 278, 250, { face: 1, nod: 0.08 }], ['citywoman', 322, 252, { face: 1, nod: -0.04 }], ['councillor2', 40, 248, { h1: [24, -62] }], ['citizen2', 80, 250, { face: -1 }]]); person('paul', 414, 240, { k: 0.86, face: -1 }); }); },
    /** 只画落在地上的石头 */
    fall({ s, now, p }) { const v = cam(p, now); wash(['#8a5f58', '#a87a66']); lens(v, 1, () => { box(-1600, 90, 3600, 1000, '#b08a70'); for (let n = 0; n < 40; n++) oval(-300 + RN[n] * 1000, 110 + RN[n + 40] * 180, 12, 2.2, 'rgba(90,56,46,.24)'); wreath(284, 224, 24, 0.42); for (let n = 0; n < 5; n++) oval(236 + n * 16, 244 - (n % 2) * 6, 4, 2.4, '#d9566a');
      for (let n = 0; n < 9; n++) { const t0 = 0.5 + n * 0.62, u = cl((s - t0) / 0.42), X = 96 + ((n * 97) % 210), Y = 176 + ((n * 41) % 74); if (s < t0) continue; const h = (1 - u * u) * 230, b = u >= 1 ? Math.max(0, Math.sin(cl((s - t0 - 0.42) / 0.3) * Math.PI)) * 7 : 0; oval(X, Y + 9, 17, 4, `rgba(60,34,36,${0.35 * u})`); stone(X - (1 - u) * 60, Y - h - b, 12 + (n % 3) * 3, n * 0.9 + (1 - u) * 3); const q = cl((s - t0 - 0.42) / 0.8); if (u >= 1 && q < 1) for (let k = 0; k < 5; k++) oval(X + (k - 2) * 12 * (0.5 + q), Y + 6 - q * 9, 7 + q * 6, 4 + q * 3, `rgba(226,196,164,${0.4 * (1 - q)})`); } }); g.fillStyle = 'rgba(40,18,34,.2)'; g.fillRect(-1600, -900, 3800, 2400); },
    /** 从前那一天：年轻的他站在一堆衣服旁边，地上有石头 */
    coats({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6d5a7c', '#5a4a6a'], y: 184 }); lens(v, 0.6, () => { box(-1500, 120, 3400, 120, '#7a6478'); for (let n = -30; n < 40; n++) box(n * 42, 108, 24, 14, '#7a6478'); }); lens(v, 1, () => { flat(228, '#8a6a68'); person('saulp', 168, 250, { nod: 0.06, h1: [14, -52], h2: [11, -50] }); for (const [x, y, c] of [[212, 262, '#c9b48a'], [238, 266, '#8a9a8f'], [226, 254, '#a5653f'], [252, 258, '#5d7a78'], [236, 248, '#d8c9a8']]) { poly([[x - 24, y], [x - 14, y - 12], [x + 6, y - 15], [x + 24, y - 6], [x + 28, y]], c); limb([[x - 12, y - 8], [x + 8, y - 10]], 'rgba(40,24,36,.25)', 1.8); } A.pebbles(350, 256, 130, 10, '#a08e88', 9); }); g.fillStyle = 'rgba(40,26,64,.2)'; g.fillRect(-1600, -900, 3800, 2400); },
    /** 城外空空的路：石头、合上的门 */
    drag({ now, p }) { const v = cam(p, now); outside(v, now, 'dusk'); lens(v, 1, () => { box(-6, 88, 64, 150, '#6b4838'); limb([[26, 90], [26, 238]], '#4a3028', 3); for (const y of [120, 170, 215]) limb([[-4, y], [56, y]], '#4a3a3a', 4); g.beginPath(); g.moveTo(34, 242); g.quadraticCurveTo(110, 262, 214, 262); g.strokeStyle = 'rgba(110,70,60,.5)'; g.lineWidth = 11; g.lineCap = 'round'; g.stroke(); A.pebbles(120, 250, 240, 14, '#9a867c', 5); wreath(300, 268, 12, 0.4); for (let n = 0; n < 5; n++) { const x = ((n * 130 + now * 12) % 700) - 150; oval(x, 262 + n * 4, 50, 5, 'rgba(240,206,170,.16)'); } }); },
    ring, ring2: ring,
    derberoad({ s, now, p }) { const v = cam(p, now), x = lerp(120, 218, p.x), st = s < 2.95 ? now * 3.6 : null; sky('dawn', v, now, { sun: [330, 116, 17], hills: ['#a08aa0', '#8a8a78'], y: 190 }); lens(v, 0.55, () => { box(-260, 170, 150, 46, '#a58a78'); for (let n = 0; n < 5; n++) box(-260 + n * 34, 160, 18, 12, '#a58a78'); ridge(216, 14, '#a59a72', 0.012, 2); }); lens(v, 1, () => { flat(228, '#c8aa7c'); poly([[-900, 262], [400, 232], [440, 232], [340, 266], [-900, 304]], '#e4ca9a'); person('paul', x, 252, { step: st, lean: 0.12, nod: 0.08, h1: [25, -54] }); limb([[x + 26, 188], [x + 28, 254]], '#8a5a34', 3.4); person('barnabas', x - 46, 254, { step: st, lean: 0.06, h1: [34, -60] }); bag(x - 60, 198); tree(410, 240, 1.1, '#7a9060', '#61764a'); bush(40, 268, 1, '#8a9a5a'); }); },
    derbe({ now, p }) { const v = cam(p, now); A.city(v, now, { time: 'dusk', temple: 0, lit: 0.6, folk: 0 }); lens(v, 1, () => { person('paul', 196, 250, { sit: 1, seat: 24, h1: [30, -56 + w3(now, 2) * 4] }); box(180, 226, 34, 24, '#a5876a', 3); person('barnabas', 144, 250, {}); cast([['citizen2', 252, 256, { face: -1, sit: 1, seat: 12, legs: 'cross' }], ['woman', 292, 252, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.1 }], ['farmer2', 332, 248, { face: -1 }], ['citywoman', 370, 252, { face: -1 }], ['child', 270, 272, { k: 0.66, face: -1, sit: 1, seat: 12, legs: 'cross' }], ['elder', 92, 250, {}], ['man2', 52, 254, {}]]); }); },
    /** 岔路：往东是大数，往西是回头路 */
    fork({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, st = wk(s, now, m, 5); sky('dawn', v, now, { sun: [330, 104, 17], hills: null }); lens(v, 0.35, () => { poly([[-900, 230], [-200, 170], [60, 190], [170, 90], [260, 150], [330, 70], [430, 160], [560, 100], [900, 180], [1900, 130], [1900, 300], [-900, 300]], '#9a86a0'); poly([[312, 88], [330, 70], [352, 92], [334, 98]], '#fbeadb'); glow(372, 146, 26, 0.7); for (let n = 0; n < 5; n++) box(356 + n * 8, 146 - RN[n] * 8, 6, 12, '#f0e0c4'); }); lens(v, 0.6, () => { for (const [x, y] of [[-250, 196], [-90, 204], [60, 206]]) { box(x, y - 22, 70, 30, '#a08a86'); for (let n = 0; n < 3; n++) box(x + n * 26, y - 30, 14, 10, '#a08a86'); } ridge(222, 10, '#a89a78', 0.014, 1); }); lens(v, 1, () => { flat(228, '#c4a87c'); poly([[-900, 250], [200, 258], [420, 232], [450, 232], [260, 282], [-900, 290]], '#e4ca9a'); const x = m ? lerp(236, 120, p.x) : 236, f = m ? -1 : 1; person('paul', x, 262, { face: f, step: st, h1: m ? null : [20, -56], nod: 0.02 }); limb([[x + 22 * f, 200], [x + 22 * f, 262]], '#8a5a34', 3); person('barnabas', x - 50 * (m ? -1 : 1), 264, { face: f, step: st }); rock(330, 282, 0.8); bush(20, 274, 1, '#8a9a5a'); }); },
    /** m 0 开门 1 围坐着说话 */
    visit({ s, now, p, B }) { const v = cam(p, now), m = B.p.m; room(v, now); lens(v, 1, () => { box(66, 96, 82, 136, '#54382a', 3); box(74, 104, 66, 128, '#27305c'); for (let n = 0; n < 8; n++) oval(80 + RN[n] * 54, 110 + RN[n + 30] * 40, 1, 1, '#f0ead8'); if (!m) { poly([[140, 104], [172, 96], [172, 246], [140, 232]], '#7a5236'); person('barnabas', 84, 236, { k: 0.94 }); person('paul', 118, 244, { h1: [22, -58] }); person('timothy', 200, 250, { face: -1, h1: [28, -84], h2: [20, -88] }); oil(236, 248, 0.01, now, 0); person('woman2', 252, 252, { face: -1, h1: [14, -88], h2: [11, -88] }); person('lamest', 302, 250, { face: -1, h1: [26, -76] }); person('child', 278, 264, { k: 0.64, face: -1 }); glow(260, 170, 130, 0.4, '255,206,130'); }
      else { box(74, 104, 66, 128, '#7a5236'); for (const y of [130, 200]) limb([[76, y], [138, y]], '#54382a', 4); glow(210, 190, 170, 0.5, '255,206,130'); person('barnabas', 100, 250, { sit: 1, seat: 24 }); box(84, 228, 32, 22, '#54382a', 2); person('paul', 152, 252, { sit: 1, seat: 24, h1: [30, -52 + w3(now, 1.8) * 3], h2: [22, -42] }); box(136, 230, 32, 22, '#54382a', 2); person('timothy', 238, 256, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.08 }); person('woman2', 278, 254, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.06, h1: [14, -40] }); person('lamest', 318, 250, { face: -1 }); person('elder', 356, 252, { face: -1 }); person('child', 258, 268, { k: 0.64, face: -1, sit: 1, seat: 12, legs: 'cross' }); oil(196, 262, 1.1, now); } }); },
    elders({ now, p }) { const v = cam(p, now); room(v, now); lens(v, 1, () => { glow(200, 170, 190, 0.5, '255,214,140'); cast([['woman', 40, 250, { nod: 0.34, h1: [16, -56], h2: [14, -54] }], ['citizen', 82, 246, { nod: 0.34, h1: [16, -56], h2: [14, -54] }], ['citywoman', 356, 248, { face: -1, nod: 0.34, h1: [16, -56], h2: [14, -54] }]]); person('barnabas', 126, 248, { lean: 0.12, nod: 0.16, h1: [38, -66] }); person('paul', 288, 248, { face: -1, lean: 0.12, nod: 0.16, h1: [38, -66] }); kneel('elder', 172, 256, { nod: 0.3, h1: [18, -46], h2: [16, -44] }); kneel('man', 244, 258, { face: -1, nod: 0.3, h1: [18, -46], h2: [16, -44] }); oil(208, 266, 1.1, now); }); },
    sail({ now, p }) { const v = cam(p, now); A.voyage(v, now, { time: 'dusk', coast: 0 }); lens(v, 0.5, () => { poly([[-900, 200], [-240, 90], [-120, 150], [-20, 110], [70, 194], [70, 220], [-900, 220]], '#7a5a7c'); }); lens(v, 1, () => { A.bigship(lerp(80, 220, p.x), 204 + w3(now) * 2, 0.72, { now, time: 'dusk', rot: w3(now, 0.9) * 0.012, deck: () => cast([['paul', 40, 0, { k: 0.6 }], ['barnabas', 8, 0, { k: 0.6, h1: [30, -76] }]]) }); A.swell(now, 0, 'dusk'); }); },
    /** 出发时的那间屋子。m 0 都回来了 1 讲给大家听 */
    home({ s, now, p, B }) { const v = cam(p, now), m = B.p.m, w = w3(now, 2); antioch(v, now, 1); lens(v, 1, () => { glow(200, 170, 180, 0.4, '255,214,140'); if (!m) cast([['simeonn', 84, 246, { h1: [32, -82], h2: [24, -90] }], ['lucius', 40, 250, { h1: [26, -74] }], ['paul', 164, 252, { face: -1, h1: [32, -64] }], ['barnabas', 220, 252, { h1: [34, -70] }], ['manaen', 280, 248, { face: -1, h1: [32, -74], h2: [26, -64] }], ['woman2', 326, 252, { face: -1, h1: [18, -88] }], ['citizen', 366, 248, { face: -1 }]]);
      else { cast([['simeonn', 60, 250, { sit: 1, seat: 22, nod: -0.05 }], ['lucius', 112, 254, { sit: 1, seat: 22, nod: -0.05 }], ['manaen', 356, 250, { face: -1, sit: 1, seat: 22 }], ['woman2', 316, 256, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.1 }]]); for (const x of [60, 112, 356]) box(x - 16, 230, 30, 22, '#6b4a34', 2); person('paul', 238, 250, { face: -1, h1: [34, -92 + w * 5], h2: [24, -66 - w * 3] }); person('barnabas', 186, 252, { h1: [30, -80 - w * 5], h2: [-24, -66] }); person('citizen', 284, 262, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: -0.1 }); } }); },
    /** 开着的门，光从里面出来；各样的人往里走。m 1 有人站在门口问 */
    open: (o) => gateOpen(o), open2: (o) => gateOpen(o),
  };
  function gateOpen({ s, now, p, B }) {
    const v = cam(p, now), m = B.p.m, L = p.l; A.city(v, now, { time: 'dusk', temple: 0, lit: 0.5, folk: 0 }); lens(v, 1, () => { box(250, -10, 420, 248, '#8a6058'); box(240, -20, 440, 14, '#6d4848', 2); for (let n = 0; n < 14; n++) box(262 + RN[n] * 340, 6 + RN[n + 30] * 210, 18, 3, 'rgba(40,20,34,.22)'); box(304, 70, 96, 168, '#5a3c38', 4); box(314, 80, 76, 158, '#ffd896', 2); glow(352, 160, 200, 0.75 * L, '255,214,140'); for (const [x0, x1] of [[314, 290], [390, 418]]) poly([[x0, 80], [x1, 72], [x1, 250], [x0, 238]], '#7a5236'); poly([[314, 238], [390, 238], [330, 330], [40, 330]], `rgba(255,214,140,${0.3 * L})`);
      if (!m) { cast([['manaen', 366, 238, { k: 0.92, face: -1, h1: [30, -66] }], ['citizen', 270, 252, { step: s < 6 ? now * 4 : null }], ['citywoman', 220, 256, { step: s < 6 ? now * 4 + 1 : null }], ['farmer2', 166, 252, { step: s < 6 ? now * 4 + 2 : null }], ['africanj', 112, 256, { step: s < 6 ? now * 4 + 3 : null }], ['child', 196, 266, { k: 0.64, step: s < 6 ? now * 5 : null }], ['citizen2', 58, 252, { step: s < 6 ? now * 4 : null }]]); }
      else { cast([['councillor', 264, 254, { face: 1, h1: [32, -80 + w3(now, 2) * 4] }], ['councillor2', 222, 258, { face: 1, h1: [16, -52], h2: [12, -50] }], ['paul', 352, 240, { k: 0.95, face: -1 }], ['barnabas', 386, 240, { k: 0.95, face: -1 }], ['citizen', 150, 254, { nod: 0.05 }], ['farmer2', 106, 252, { nod: 0.05 }], ['citywoman', 66, 256, {}]]); } });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
