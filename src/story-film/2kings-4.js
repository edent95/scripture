// 《列王纪下》第 4 章，「讲成故事」的写法：四件缺了东西的事，中间是书念的妇人。她什么也没有求，得了一个儿子，又失去他，抓住以利沙的脚不放。
// 主线的画面是一道石阶和屋顶上那间小房间：以利沙走上去过，她抱着孩子走上去过，最后孩子自己走下来。演员在 bible-stage.js，屋里与山坡在 kings-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { KINGS_FOLK, kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const ROOF = { cx: 220, cy: 150, z: 1, w: 0, open: 0, build: 1, stay: 0 };
const ROOM = { cx: 200, cy: 150, z: 1.05, talk: 0, out: 0, grip: 0, bow: 0, up: 0, shut: 0, over: 0, pace: 0, sneeze: 0, wake: 0, warm: 0 };
const HILL = { cx: 200, cy: 150, z: 1.05, hold: 0, push: 0, up: 0, staff: 0, run: 0, rise: 0 };
const START = {
  plead: { cx: 200, cy: 150, z: 1.1, up: 0, talk: 0 }, pleadGo: { cx: 200, cy: 150, z: 1.1, up: 1, talk: 1 }, bare: { cx: 200, cy: 150, z: 1.1 }, borrow: { cx: 200, cy: 150, z: 1.1 },
  pour: { cx: 200, cy: 150, z: 1.05, u: 0, ask: 0, stop: 0 }, safe: { cx: 200, cy: 150, z: 1.2 },
  roofCome: { ...ROOF, build: 0 }, meal: { cx: 200, cy: 150, z: 1.15 }, roofGone: { ...ROOF, build: 0 }, roofBuild: { ...ROOF, build: 0 }, roofUp: ROOF,
  roomCall: ROOM, roomTwo: { ...ROOM, out: 1 }, roomDoor: ROOM, arms: { cx: 200, cy: 150, z: 1.2 },
  harvest: { cx: 200, cy: 150, z: 1, run: 0, ache: 0, carry: 0 }, lap: { cx: 200, cy: 160, z: 1.2, still: 0 }, roofCarry: ROOF, roomLay: ROOM,
  field: { cx: 200, cy: 150, z: 1.1, talk: 0 }, ride: { cx: 200, cy: 150, z: 1.1 }, carmel: { cx: 200, cy: 140, z: 1, u: 0 }, meet: { cx: 200, cy: 150, z: 1.1 },
  feet: HILL, feetTell: { ...HILL, hold: 1 }, feetStaff: { ...HILL, hold: 1, up: 1 }, follow: { cx: 200, cy: 150, z: 1 },
  roomStaff: ROOM, back: { cx: 200, cy: 150, z: 1.1 }, roomNight: ROOM, roomKneel: { ...ROOM, shut: 1, over: 1, cx: 300, cy: 170, z: 1.4 }, roofNight: { ...ROOF, stay: 1 }, roomAgain: { ...ROOM, over: 1, shut: 1 },
  roomDawn: { ...ROOM, wake: 1 }, roofDown: { ...ROOF, w: 1, open: 1 },
  gilgal: { cx: 200, cy: 150, z: 1.05, drop: 0, flour: 0 }, vine: { cx: 200, cy: 150, z: 1.1, pick: 0 }, gilgalAte: { cx: 200, cy: 150, z: 1.05, drop: 0, flour: 0 },
  loaves: { cx: 200, cy: 150, z: 1.05, pass: 0, ask: 0 }, armor: { cx: 200, cy: 150, z: 1.1, off: 0 },
};
export const BEATS = chain(START, [
  ['一个女人哭着来找以利沙', 'plead', 7, { cx: 214, cy: 156, z: 1.25 }],
  ['现在债主来了', 'plead', 6, { up: 1, cx: 238, cy: 172, z: 1.9 }],
  ['她想起空空的架子', 'bare', 6, { cx: 176, cy: 170, z: 1.5 }],
  ['你去，向外面所有的邻居', 'pleadGo', 6, { cx: 190, cy: 150, z: 1.35 }],
  ['两个孩子一家一家去敲门', 'borrow', 7, { cx: 216, cy: 164, z: 1.4 }],
  ['门关上了。屋里只有母子', 'pour', 6, { cx: 214, cy: 156, z: 1.08 }],
  ['对着第一个盆倒下去', 'pour', 6, { u: 0.12, cx: 196, cy: 188, z: 2.2 }],
  ['大的把满的挪开', 'pour', 8, { u: 0.8, cx: 206, cy: 172, z: 1.25 }],
  ['再递一个器皿给我', 'pour', 5, { u: 1, ask: 1, cx: 222, cy: 170, z: 2 }],
  ['再没有器皿了', 'pour', 6, { u: 1, ask: 1, stop: 1, cx: 190, cy: 190, z: 2.6 }],
  ['那两个孩子，没有人能带走了', 'safe', 6, { cx: 204, cy: 172, z: 1.7 }],
  ['书念有一个妇人', 'roofCome', 7, { cx: 236, cy: 168, z: 1.35 }],
  ['他每次路过，桌上都有他的位子', 'meal', 6, { cx: 200, cy: 164, z: 1.45 }],
  ['有一天他吃完走了', 'roofGone', 7, { w: 1, cx: 196, cy: 184, z: 1.75 }],
  ['我们在屋顶上砌一间', 'roofBuild', 8, { build: 1, cx: 306, cy: 122, z: 1.7 }],
  ['墙砌起来了', 'roofUp', 8, { w: 1, open: 1, cx: 262, cy: 124, z: 1.45 }],
  ['他叫仆人基哈西去请她来', 'roomCall', 7, { cx: 188, cy: 160, z: 1.35 }],
  ['她下去了。以利沙还在想', 'roomTwo', 6, { talk: 1, cx: 238, cy: 160, z: 2 }],
  ['以利沙又叫她来', 'roomDoor', 6, { cx: 62, cy: 164, z: 1.7 }],
  ['明年这个时候，你要', 'roomDoor', 5, { talk: 1, cx: 250, cy: 160, z: 2.2 }],
  ['她的手抓紧了', 'roomDoor', 6, { grip: 1, cx: 60, cy: 172, z: 3 }],
  ['第二年，到了他说的', 'arms', 7, { cx: 200, cy: 172, z: 2.1 }],
  ['孩子长大了，能自己跑到田里去了', 'harvest', 7, { run: 1, cx: 214, cy: 156, z: 1.12 }],
  ['他忽然抱住头', 'harvest', 5, { run: 1, ache: 1, cx: 176, cy: 206, z: 2.3 }],
  ['把他抱到他母亲那里去', 'harvest', 6, { run: 1, ache: 1, carry: 1, cx: 170, cy: 156, z: 1.3 }],
  ['她把孩子抱在膝上', 'lap', 7, { cx: 210, cy: 184, z: 2.1 }],
  ['到了中午，孩子死了', 'lap', 6, { still: 1, cx: 230, cy: 206, z: 2.8 }],
  ['一级一级走上屋顶', 'roofCarry', 8, { w: 0.72, open: 1, cx: 204, cy: 142, z: 1.6 }],
  ['床，桌子，椅子，灯，都还在', 'roomLay', 8, { out: 1, cx: 236, cy: 168, z: 1.35 }],
  ['她向丈夫要一个仆人', 'field', 6, { cx: 210, cy: 156, z: 1.35 }],
  ['「平安。」她只说了这一句', 'field', 5, { talk: 1, cx: 246, cy: 146, z: 2.5 }],
  ['她骑上驴，对仆人说', 'ride', 7, { cx: 214, cy: 160, z: 1.35 }],
  ['以利沙在迦密山上', 'carmel', 7, { u: 1, cx: 214, cy: 140, z: 0.95 }],
  ['他叫基哈西快跑下去', 'meet', 6, { cx: 214, cy: 158, z: 1.35 }],
  ['孩子平安吗？她看着前面的山', 'meet', 6, { cx: 128, cy: 148, z: 2.3 }],
  ['到了以利沙面前', 'feet', 6, { hold: 1, cx: 200, cy: 170, z: 1.5 }],
  ['基哈西上前要把她推开', 'feetTell', 7, { push: 1, cx: 186, cy: 160, z: 1.55 }],
  ['我向我主求过儿子吗', 'feetTell', 6, { up: 1, cx: 214, cy: 206, z: 2.5 }],
  ['以利沙把自己的手杖塞到', 'feetStaff', 7, { staff: 1, cx: 214, cy: 152, z: 1.8 }],
  ['基哈西跑远了', 'feetStaff', 7, { staff: 1, run: 1, rise: 1, cx: 214, cy: 154, z: 1.3 }],
  ['以利沙就起来，跟着她走', 'follow', 6, { cx: 206, cy: 146, z: 0.92 }],
  ['基哈西先到了', 'roomStaff', 7, { cx: 306, cy: 172, z: 1.9 }],
  ['他回头去迎他们', 'back', 6, { cx: 206, cy: 156, z: 1.35 }],
  ['天暗了。以利沙走进那间小房间', 'roomNight', 7, { shut: 1, cx: 186, cy: 158, z: 1.15 }],
  ['他先祷告', 'roomNight', 6, { shut: 1, talk: 1, cx: 230, cy: 170, z: 1.8 }],
  ['然后他伏在孩子身上', 'roomKneel', 7, { shut: 1, talk: 0, over: 1, warm: 1, cx: 340, cy: 186, z: 2 }],
  ['可是孩子没有睁眼', 'roofNight', 8, { cx: 322, cy: 116, z: 2.1 }],
  ['他又伏上去', 'roomAgain', 6, { shut: 1, over: 1, sneeze: 1, warm: 1, cx: 350, cy: 188, z: 2.4 }],
  ['一个，又一个，一共七个', 'roomAgain', 8, { over: 0, wake: 1, cx: 336, cy: 176, z: 1.8 }],
  ['门开了。「把你的儿子抱起来', 'roomDawn', 6, { cx: 180, cy: 156, z: 1.15 }],
  ['先倒在他脚前', 'roomDawn', 6, { bow: 1, cx: 214, cy: 196, z: 1.9 }],
  ['然后她抱起儿子', 'roofDown', 8, { w: 0.42, cx: 176, cy: 146, z: 2.1 }],
  ['以利沙回到吉甲', 'gilgal', 7, { cx: 206, cy: 158, z: 1.1 }],
  ['有一个人到野地里去找菜', 'vine', 7, { pick: 1, cx: 200, cy: 186, z: 1.7 }],
  ['才吃了几口', 'gilgalAte', 6, { drop: 1, cx: 272, cy: 186, z: 1.6 }],
  ['拿些面粉来', 'gilgalAte', 6, { drop: 1, flour: 1, cx: 166, cy: 180, z: 1.9 }],
  ['又有一个人背着口袋来了', 'loaves', 7, { cx: 140, cy: 168, z: 1.6 }],
  ['仆人看看饼，又看看坐着的人', 'loaves', 6, { ask: 1, cx: 232, cy: 146, z: 0.95 }],
  ['饼一个一个传下去', 'loaves', 8, { ask: 1, pass: 1, cx: 262, cy: 178, z: 1.35 }],
  ['这时候在北边的邻国', 'armor', 8, { off: 1, cx: 200, cy: 164, z: 1.55 }],
]);

const F = FOLK, MORE = {
  ...KINGS_FOLK,
  widowboy: { ...F.child, cloth: '#7f8fa6', top: '#7f8fa6', shade: '#62708a', sash: '#4a4654' }, widowboy2: { ...F.child, cloth: '#b98a6a', top: '#b98a6a', shade: '#956c50', sash: '#4a4654' },
  oilwidow: { ...F.widow, cloth: '#6f6f8c', top: '#6f6f8c', shade: '#55556e', wrap: '#bdbccb', band: '#55556e' },
  husband: { ...F.elder, cloth: '#b08a5a', top: '#b08a5a', shade: '#8d6c44', sash: '#5a8fa0', wrap: '#efe4c8', band: '#5a8fa0' },
  reaper: { ...F.servant, cloth: '#c9b080', turban: '#d8c9a8' }, helper: { ...F.servant, gown: 1, cloth: '#a8744a', top: '#a8744a', shade: '#865a38' },
  boy: { ...F.child, cloth: '#e9b357', top: '#e9b357', shade: '#c9913d', sash: '#5a8fa0' },
  p2: { ...F.man2, cloth: '#7f8f86', top: '#7f8f86', shade: '#63716a' }, p3: { ...F.brother, cloth: '#9a7a5a', top: '#9a7a5a', shade: '#7a5f45' },
  naamanbare: { ...F.naaman, armour: 0, top: null },
};

/** 以利沙从第 2 章起披着以利亚留下的那件外衣：站着、走着就披上，坐下就放在一边。getG 晚一步才拿得到 kings-stage，所以传函数 */
const cloaked = (S, getG) => { const bare = S.person; let on = 0; S.person = (w, x, y, o = {}) => { if (w !== 'elisha' || on || (o.sit ?? 0) > 0.1) return bare(w, x, y, o); on = 1; getG().elijah(x, y, { ...o, who: 'elisha' }); on = 0; }; return S; };
const sets = (K) => {
  const { g } = K, S = cloaked(bibleStage(K, MORE), () => G), G = kingsStage(S), { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, donkey, blaze, oil, dust, rock, bush, staff } = S;
  /** 躺着的人：脚在 (x, y)，头朝 dir */
  const lie = (who, x, y, k, dir, o = {}) => put(x, y, k, () => person(who, 0, 0, { face: -dir, h1: [9, -46], h2: [7, -42], ...o }), dir * Math.PI / 2);
  /** 跪倒伏下的姿势，B 0 站 → 1 脸贴地 */
  const bowed = (B) => { const q = ramp(B, 0.35, 1); return { sit: ramp(B, 0, 0.5), seat: 15, lean: 1.5 * q, nod: 0.05 + 0.55 * q, h1: q > 0.25 ? [lerp(22, 44, q), lerp(-30, -5, q)] : [16, lerp(-50, -32, B)], h2: q > 0.25 ? [lerp(18, 38, q), lerp(-26, -5, q)] : [12, lerp(-47, -29, B)] }; };
  const basin = (x, y, k, full, c = '#a8744a') => put(x, y, k, () => { poly([[-17, -16], [17, -16], [11, 0], [-11, 0]], c); oval(0, -16, 17, 4.6, '#7a4f34'); if (full > 0.02) oval(0, -16 + 2.4 * (1 - full), 14.5 * full, 3.5 * full, '#f2c14e'); });
  const pot = (x, y, k, full, c = '#8c5a3c') => put(x, y, k, () => { oval(0, -13, 17, 13, c); box(-10, -28, 20, 6, c, 1); oval(0, -28, 11, 3.4, '#4a3026'); if (full > 0.02) oval(0, -28, 9.4 * full, 2.6 * full, '#f2c14e'); });
  const urn = (x, y, k, full, c) => { jar(x, y, k, c); oval(x, y - 31 * k, 8 * k, 2.6 * k, '#4a3026'); if (full > 0.02) oval(x, y - 31 * k, 6.6 * k * full, 2 * k * full, '#f2c14e'); };
  const loaf = (x, y, k = 1) => { oval(x, y, 9 * k, 4 * k, '#b97b38'); oval(x, y - 1.3 * k, 7.4 * k, 2.8 * k, '#e2b06a'); };
  const bowl = (x, y, c = '#8c5a3c') => { poly([[x - 8, y - 5], [x + 8, y - 5], [x + 5, y + 2], [x - 5, y + 2]], c); oval(x, y - 5, 8, 2.2, '#c9a060'); };
  const VESSELS = [[66, 240, 1, 0], [98, 236, 1, 1], [128, 238, 0.9, 2], [268, 236, 1, 1], [300, 240, 1.1, 0], [334, 236, 0.9, 2], [44, 266, 1.1, 2], [84, 270, 1.15, 0], [262, 268, 1.1, 0], [296, 272, 1.1, 1], [334, 268, 1.2, 0], [122, 274, 1, 1]];
  const vessel = ([x, y, k, t], full, n) => [basin, pot, urn][t](x, y, k, full, ['#a8744a', '#8c5a3c', '#c2713f', '#b5663a'][n % 4]);

  /** 寡妇的家：空架子，空米缸 */
  const poor = (v) => lens(v, 1, () => {
    box(-1600, -900, 3600, 1140, '#8f7060'); for (let n = 0; n < 50; n++) box(-500 + RN[n] * 1400, 50 + RN[n + 60] * 170, 22 + RN[n + 90] * 20, 3, '#80624f', 1); box(-1600, -900, 3600, 936, '#3d2a28'); box(-1600, 32, 3600, 7, '#6b4a36');
    box(-1600, 234, 3600, 1100, '#7a5c48'); box(-1600, 234, 3600, 3, '#5c4335'); for (let n = 0; n < 24; n++) oval(-500 + RN[n + 8] * 1400, 246 + RN[n + 44] * 46, 20, 2, '#6d513f');
    box(196, 66, 34, 30, '#f3d9a4', 2); for (const x of [207, 218]) limb([[x, 66], [x, 96]], '#6b4a36', 2.4); poly([[196, 96], [230, 96], [286, 236], [214, 236]], 'rgba(255,226,160,.13)');
    box(368, 104, 66, 132, '#5c3a2a', 2); box(376, 112, 50, 124, '#a87850', 1); for (const y of [136, 196]) box(376, y, 50, 6, '#7a5236'); oval(384, 174, 3, 3, '#3a261e');
  });
  /** 书念妇人的家：左边一道石阶上到屋顶，屋顶上那间小房间。人用 k 0.55 */
  const RK = 0.55, onStair = (u) => (u < 0 ? [60 + u * 160, 240] : u < 0.6 ? [lerp(60, 196, u / 0.6), lerp(240, 152, u / 0.6)] : [lerp(196, 336, (u - 0.6) / 0.4), 152]);
  const home = (v, now, { time, build = 1, open = 0, lit = 0, light = 0 }) => {
    const t = G.tone(time), N = time === 'night', [A, B, C] = ['#dcbf90', '#b99768', '#c9a878'].map(t);
    sky(time, v, now, { sun: { day: [96, 40, 15], noon: [110, 22, 17], dawn: [70, 128, 18], night: [92, 34, 11], dusk: [70, 126, 18] }[time], hills: N ? ['#28305a', '#20274b'] : ['#b4b58c', '#97a070'], y: 196 });
    lens(v, 1, () => {
      flat(230, t('#c2a171')); for (let n = 0; n < 34; n++) oval(-500 + RN[n] * 1500, 244 + RN[n + 50] * 50, 14 + RN[n + 90] * 14, 2, t('#ab8a5c')); for (const [x, k] of [[-40, 1], [520, 0.9]]) S.tree(x, 240, k, t('#6f8a5a'), t('#587048'));
      if (build > 0.02) { const h = 74 * build, y = 152 - h; box(296, y, 98, h, A); box(376, y, 18, h, B); for (let r = 0; r < 7; r++) for (let n = 0; n < 5; n++) if (152 - r * 11 - 9 > y) box(299 + n * 16 + (r % 2) * 6, 152 - r * 11 - 8, 11, 2, t('#c4a577')); if (build > 0.98) { box(288, 70, 114, 9, B, 1); const o = cl(open); box(322, 90, 30, 62, t('#4a352c'), 1); if (lit) box(322, 90, 30, 62, '#ffcf82', 1); if (o < 0.98) box(322, 90, 30 * (1 - o), 62, t('#8a6040'), 1); box(360, 100, 13, 14, lit ? '#ffcf82' : t('#4a352c'), 1); if (lit) glow(362, 108, 60 + 20 * light, 0.45); } }
      box(190, 152, 230, 86, A); box(396, 152, 24, 86, B); box(184, 146, 240, 9, B, 1); for (let n = 0; n < 15; n++) box(200 + RN[n + 20] * 180, 164 + RN[n + 30] * 66, 13, 2, t('#c4a577'), 1);
      box(230, 172, 34, 66, t('#7a5236'), 1); box(234, 176, 26, 62, N ? '#e8b468' : t('#4a352c')); box(300, 180, 16, 16, N ? '#e8b468' : t('#4a352c'), 1); jar(282, 240, 0.6, t('#c2713f')); jar(212, 240, 0.45, t('#a8744a'));
      for (let n = 0; n < 9; n++) { const x = 58 + n * 15.2, y = 240 - (n + 1) * 9.8; box(x, y, 200 - x, 240 - y, n % 2 ? C : t('#d2b484')); limb([[x, y], [x + 15, y]], t('#f0dcb4'), 2); }
    });
  };
  /** 女人抱着躺着的孩子走。(x, y) 她的脚 */
  const bearing = (x, y, k, o = {}) => put(x, y, k, () => { const st = o.step ?? null; person('shunammite', 0, 0, { nod: 0.3, lean: 0.03, h1: [27, -58], h2: [20, -54], step: st }); lie('boy', 46, -62, 0.62, -1, { h1: [16, -20] }); limb([[14, -60], [27, -57]], '#ad7449', 7); oval(29, -57, 4, 4, '#ad7449'); }, 0, o.face ?? 1);
  /** 人骑驴 */
  const rider = (x, y, k, now, go = 1) => put(x, y, k, () => { donkey(0, 0, 1.3, now, { go }); person('shunammite', -4, -26, { sit: 1, seat: 29, lean: 0.12, h1: [28, -36], h2: [24, -34] }); limb([[24, -62], [34, -64], [44, -62]], '#7a5238', 2); });

  /** 以利沙那间房：床在右，桌子灯椅子在中，门在左 */
  const room = (mode) => ({ s, now, p }) => {
    const v = cam(p, now), N = mode === 'night' || mode === 'again', time = N ? 'night' : mode === 'dawn' ? 'dawn' : mode === 'staff' ? 'dusk' : 'day', b = Math.sin(now * 1.5) * 0.02, tk = Math.sin(now * 2.6) * 3 * p.talk;
    G.cottage(v, now, { time, bed: 1, table: 1, lamp: N ? 1 : 0, door: 1 - p.shut });
    const kid = (jerk = 0) => { lie('boy', 278, 191 - jerk * 3, 0.74, 1, { nod: -0.1 - jerk * 0.25 }); };
    lens(v, 1, () => {
      if (mode === 'call' || mode === 'two' || mode === 'door') {
        person('elisha', 262, 242, { face: -1, sit: 1, seat: 32, lean: 0.06, nod: 0.03 + b, h1: p.talk > 0.3 && mode !== 'two' ? [32, -58 + tk] : [18, -46] });
        if (mode === 'call') { person('gehazi', 200, 238, { face: -1, h1: [14, -46] }); person('shunammite', lerp(60, 126, ramp(s, 0, 1.6) + (p.talk > 0 ? 1 : 0) > 1 ? 1 : ramp(s, 0, 1.6)), 248, { nod: 0.05 + (p.talk > 0.5 ? Math.sin(now * 3) * 0.03 : 0), h1: [14, -50], h2: [10, -47] }); }
        if (mode === 'two') person('gehazi', 206, 246, { lean: 0.12, nod: 0.05, h1: [28, -58 + Math.sin(now * 3) * 3] });
        if (mode === 'door') { person('gehazi', 206, 238, { face: -1, h1: [14, -46] }); const G1 = p.grip; person('shunammite', 42, 246, { lean: -0.07 * G1, nod: 0.06 + 0.2 * G1, h1: [23, -62 + (G1 > 0.5 ? Math.sin(now * 14) * 0.4 : 0)], h2: G1 > 0.4 ? [12, -58] : [8, -44] }); box(58, 110, 9, 128, '#6d3f27', 1); for (let n = 0; n < 4; n++) limb([[60, 181 + n * 3.4], [67, 181 + n * 3.4]], '#ad7449', 3.4); }
      }
      if (mode === 'lay') { const u = ramp(s, 0.4, 2), go = ramp(s, 4.2, 7.4); if (u < 0.5) bearing(236, 248, 1, {}); else { kid(); poly([[272, 200], [322, 200], [322, 186], [276, 184]], '#e6d6b4'); person('shunammite', lerp(284, 62, go), 248, go > 0.02 ? { face: -1, step: go < 0.98 ? now * 5 : null, nod: 0.3 } : { lean: 0.5 * (1 - ramp(s, 3, 4)), nod: 0.35, h1: [36, -48], h2: [28, -44] }); } }
      if (mode === 'staff') { kid(); const u = ramp(s, 0.4, 2.2); person('gehazi', lerp(276, 246, ramp(s, 3, 4.4)), 248, { lean: 0.5 * (1 - ramp(s, 3, 4.2)), nod: 0.2, h1: u < 0.98 ? [34, -58] : s < 3.4 ? [38, -54] : [13, -48] }); put(lerp(306, 324, u), lerp(172, 187, u), 1, () => { limb([[-46, 3], [30, -3]], '#8a5a34', 4); limb([[30, -3], [38, -8], [36, -15]], '#8a5a34', 4); }); }
      // 被子盖到胸口；warm 是身体暖起来，光从被子底下透出来
      const quilt = (warm = 0) => { poly([[274, 206], [276, 184], [290, 179], [322, 180], [330, 188], [330, 206]], '#6f93a8'); poly([[318, 180], [325, 181], [333, 189], [333, 206], [325, 206], [325, 190]], '#e6dcc4'); if (warm > 0.02) { glow(318, 188, 74, 0.55 * warm, '255,190,110'); glow(312, 190, 34, 0.5 * warm, '255,214,150'); } };
      // 跪在床头的地上，低着头，一只手按在孩子额头上；touch 0 手收回来
      const kneel = (touch = 1) => person('elisha', 397, 252, { face: -1, sit: 1, seat: 20, lean: lerp(0.26, 0.86, touch), nod: lerp(0.34, 0.5, touch) + b, h1: [lerp(24, 72, touch), lerp(-40, -56, touch)], h2: [lerp(20, 62, touch), lerp(-30, -54, touch)] });
      if (mode === 'night') {
        const O = p.over; kid(); quilt(O > 0.9 ? ramp(s, 2.6, 6.6) : 0);
        const first = p.talk < 0.05 && O < 0.05, x = first ? lerp(64, 226, ramp(s, 1, 4.4)) : lerp(226, 397, ramp(O, 0, 0.8)), walk = (first && s > 1 && s < 4.3) || (O > 0.02 && O < 0.8);
        if (O > 0.85) kneel(ramp(O, 0.85, 1)); else person('elisha', x, 252, { step: walk ? now * 4.6 : null, lean: 0.02, nod: lerp(0.16, -0.26, p.talk), h1: p.talk > 0.3 ? [24, -82] : [15, -46], h2: p.talk > 0.3 ? [16, -80] : undefined });
      }
      if (mode === 'again') {
        const W = p.wake, j = p.sneeze > 0.5 && W < 0.4 ? cl(Math.sin(now * 3.4) * 4 - 3) : 0;
        if (W < 0.75) { const q = W > 0.02 ? cl(Math.sin(s * 6.6) * 4 - 3) : j; kid(q); quilt(1); if (q > 0.1) for (let n = 0; n < 6; n++) oval(340 + (n - 3) * 5 * q, 170 - 12 * q - (n % 3) * 4, 1.8, 1.8, 'rgba(255,244,214,.85)'); } else { glow(312, 180, 84, 0.45, '255,200,130'); person('boy', 304, 226, { k: 0.72, sit: 1, seat: 34, nod: -0.05, h1: [18, -72 + Math.sin(now * 3) * 2] }); }
        kneel(p.over);
      }
      if (mode === 'dawn') {
        person('elisha', 236, 244, { face: -1, nod: 0.12, h1: [-26, -56], h2: [6, -42] }); person('boy', 300, 230, { k: 0.72, sit: 1, seat: 34, face: -1, nod: 0.05 + b, h1: [16, -48] }); const e = p.bow > 0.02 ? 1 : ramp(s, 0.6, 3); person('shunammite', lerp(44, 150, e), 252, { step: e > 0.02 && e < 0.98 ? now * 6 : null, ...bowed(p.bow), ...(p.bow < 0.03 ? { h1: [16, -52], h2: [12, -50] } : {}) });
      }
    });
  };
  /** 屋子外面 */
  const roof = (mode) => ({ s, now, p }) => {
    const v = cam(p, now), N = mode === 'night'; home(v, now, { time: N ? 'night' : mode === 'down' ? 'dawn' : mode === 'up' ? 'dusk' : mode === 'carry' ? 'noon' : 'day', build: mode === 'come' || mode === 'gone' ? 0 : p.build, open: N ? 0 : p.open, lit: mode === 'up' || N ? 1 : 0, light: N ? 0.5 : 0 });
    const at = (who, u, o = {}) => { const [x, y] = onStair(u); person(who, x, y, { k: RK, ...o }); };
    lens(v, 1, () => {
      if (mode === 'come') { const u = ramp(s, 0.2, 4); person('shunammite', 226, 246, { k: 0.62, face: -1, h1: [26, -62 + Math.sin(now * 2.6) * 4] }); person('elisha', lerp(60, 166, u), 248, { k: 0.62, step: u < 0.98 ? now * 5 : null, h1: [16, -56] }); staff(lerp(60, 166, u) + 10, 248, 66); }
      if (mode === 'gone') { person('shunammite', 236, 246, { k: 0.62, face: -1, h1: [24, -58 + Math.sin(now * 2.4) * 2] }); person('husband', 274, 246, { k: 0.62, face: -1, nod: 0.08, h1: [14, -44] }); staff(265, 246, 44); const u = lerp(0, 1, p.w); person('elisha', lerp(170, 104, u), 238 - 4 * u, { k: lerp(0.5, 0.34, u), face: -1, step: now * 5 }); }
      if (mode === 'build') { const y = 152 - 74 * p.build; for (const [x, who, f, o] of [[272, 'helper', 1, 0], [404, 'servant', -1, 2]]) person(who, x, 152, { k: RK, face: f, lean: 0.12, h1: [30, -46 - 26 * p.build + Math.sin(now * 3 + o) * 6], h2: [26, -44 - 20 * p.build] }); if (p.build < 0.96) box(300 + ((now * 20) % 66), y - 6, 13, 6, '#c4a577', 1); person('shunammite', 226, 152, { k: RK, h1: [30, -70] }); }
      if (mode === 'up') { const u = lerp(0.1, 0.9, ramp(s, 0.2, 7)); at('helper', Math.min(0.98, u + 0.12), { step: u < 0.88 ? now * 5 : null, h1: [26, -62] }); at('elisha', u, { step: u < 0.89 ? now * 5 + 1 : null, h1: [15, -50] }); }
      if (mode === 'carry') { const u = p.w, [x, y] = onStair(u); bearing(x, y, RK, { step: u < 0.71 ? now * 3.4 : null }); }
      if (mode === 'night') { const q = Math.sin(now * 0.9), x = 340 + q * 8; person('shunammite', 306, 153, { k: RK, sit: 1, seat: 14, face: 1, nod: 0.12, lean: 0.12, h1: [22, -36], h2: [18, -34] }); poly([[360, 114], [360, 100], [373, 100], [373, 114]], '#ffd890'); const wx = 366 + q * 12; if (wx > 361 && wx < 372) box(wx - 3, 103, 6, 11, 'rgba(70,40,30,.75)', 2); limb([[366, 100], [366, 114]], '#7a5236', 1.4); }
      if (mode === 'down') { const u = p.w, [x, y] = onStair(u), go = u > 0.43; person('shunammite', x, y, { k: RK, face: -1, step: go ? now * 4.6 : null, nod: 0.12, h1: [15, -58], h2: [12, -54] }); person('boy', x - 9, y - 18, { k: 0.31, sit: 1, seat: 30, h1: [26, -72], h2: [22, -66], lean: 0.16 }); limb([[x + 1, y - 36], [x + 1, y - 27], [x - 11, y - 25]], '#ad7449', 3.8); oval(x - 11, y - 25, 2.2, 2.2, '#ad7449'); person('elisha', 338, 152, { k: RK, face: -1, h1: [14, -46] }); }
    });
  };
  /** 迦密山上，她抓住他的脚 */
  const feet = (mode) => ({ s, now, p }) => {
    const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 0 }); lens(v, 0.8, () => { poly([[-1600, 236], [-700, 120], [-60, 96], [60, 190], [90, 236]], '#8a5f58'); });
    lens(v, 1, () => {
      rock(400, 246, 1.3, '#9a7a70', '#7d6058'); bush(20, 244, 1, '#6a6a4a'); const R = p.rise, H = p.hold;
      const ex = 252; person('elisha', ex, 248, { face: -1, nod: 0.3 * H * (1 - R) + 0.06, lean: 0.05 * p.up, h1: p.staff > 0.2 && p.run < 0.3 ? [-30, -60] : [16, -48], h2: [8, -44] });
      const L1 = H * (1 - p.up), x = lerp(120, 190, H); if (R > 0.5) person('shunammite', 196, 250, { nod: -0.05, h1: [18, -54], h2: [14, -52] }); else person('shunammite', x, 252, H < 0.04 ? { step: now * 7, lean: 0.14 } : { sit: ramp(H, 0.1, 0.6), seat: 15, lean: lerp(0.1, 1.12, L1), nod: lerp(-0.3, 0.3, L1), h1: [lerp(36, 46, L1), lerp(-20, -8, L1)], h2: [lerp(34, 42, L1), lerp(-14, -5, L1)] });
      if (mode !== 'staff') { const P1 = p.push; person('gehazi', lerp(350, 160, mode === 'tell' ? 1 : 0) + (mode === 'tell' ? 0 : 0), 246, { face: mode === 'tell' ? 1 : -1, lean: 0.36 * P1 * (1 - p.up), h1: P1 > 0.2 && p.up < 0.4 ? [36, -38] : [14, -46], h2: P1 > 0.2 && p.up < 0.4 ? [32, -34] : undefined }); }
      if (mode !== 'staff') { staff(ex + 14, 248, 84); } else { const u = p.run, gx = lerp(312, 470, u); person('gehazi', gx, 246, { face: u > 0.03 ? 1 : -1, step: u > 0.03 ? now * 9 : null, lean: 0.2 * u, h1: u > 0.03 ? [22, -58] : [26, -60] }); if (u > 0.03) limb([[gx + 4, 206], [gx + 46, 170]], '#8a5a34', 3.4); else { limb([[284, 248], [284, 158]], '#8a5a34', 3.4); oval(283, 188, 4, 4, '#a56b45'); } if (u > 0.03) dust(258, now, 0.1); }
    });
  };
  const DIS = ['prophet', 'p2', 'p3', 'man', 'brother2'];
  const cauldron = (x, y, now) => { blaze(x, y, 58, 24, now, 0.9); for (const u of [-34, 34]) limb([[x + u, y + 2], [x + u * 0.86, y - 26]], '#4a3a36', 5); poly([[x - 40, y - 52], [x + 40, y - 52], [x + 30, y - 16], [x - 30, y - 16]], '#4a4550'); oval(x, y - 17, 30, 8, '#4a4550'); oval(x, y - 52, 41, 9, '#5e5866'); oval(x, y - 52, 36, 7, '#a88a4a'); for (let n = 0; n < 5; n++) oval(x - 22 + n * 11, y - 52 + Math.sin(now * 3 + n * 2) * 2, 4, 2, '#8a9a4a'); };
  /** 吉甲：饥荒里的一口大锅 */
  const gilgal = (ate) => ({ now, p }) => {
    const v = cam(p, now), D = p.drop, L1 = p.flour; G.hills(v, now, { time: 'day', dry: 1 }); lens(v, 1, () => {
      person('elisha', 84, 244, { h1: L1 > 0.3 ? [40, -66] : ate ? [15, -46] : [30, -58], h2: L1 > 0.3 ? [32, -58] : undefined, lean: 0.14 * L1, nod: 0.05 }); if (!ate) person('gehazi', 212, 246, { face: -1, lean: 0.24, h1: [34, -62 + Math.sin(now * 2) * 3], h2: [30, -58] });
      cauldron(156, 252, now); if (!ate) limb([[178, 184 + Math.sin(now * 2) * 3], [164, 202]], '#8a5a34', 4);
      if (L1 > 0.3) { for (let n = 0; n < 22; n++) { const u = (((now * 0.9 + RN[n]) % 1) + 1) % 1; oval(126 + RN[n + 30] * 34 + u * 8, 182 + u * 20, 2, 2, `rgba(255,250,236,${0.9 * (1 - u * 0.5)})`); } oval(125, 178, 10, 5, '#d8c49a'); }
      DIS.forEach((q, n) => { const x = 238 + n * 40, y = 254 - (n % 2) * 12, up = ate && n === 1 ? D : 0; person(q, x, y, { face: -1, sit: 1 - up, seat: 13, legs: 'cross', nod: ate ? 0.05 - 0.2 * up : 0.3, lean: ate && !up ? -0.1 * D : 0.1, h1: up > 0.4 ? [26, -92 + Math.sin(now * 9) * 3] : ate && D > 0.4 ? [4, -48] : [19, -30], h2: up > 0.4 ? [14, -88] : undefined }); if (ate && !(D > 0.4)) bowl(x - 24, y - 28); if (ate && D > 0.4) { put(x - 32, 264 + (n % 2) * 4, 1, () => bowl(0, 0), n % 2 ? 1.5 : -1.3); oval(x - 42, 268 + (n % 2) * 4, 12, 2.6, '#a88a4a'); } });
    });
  };
  const PEOPLE = ['#8a7a5a', '#6f7f7a', '#9a6a4a', '#7a6a86', '#a8895a', '#5f7486'];
  const seated = (x, y, k, n, eat) => put(x, y, k, () => { poly([[-9, 0], [-7, -15], [7, -15], [10, 0]], PEOPLE[n % 6]); oval(1, -21, 5, 5.6, '#a26a44'); oval(-0.6, -23.4, 5.6, 4.4, n % 3 ? '#2a1c1a' : '#d8cfb8'); if (eat) loaf(9, -11, 0.5); });

  const plead = ({ now, p }) => {
      const v = cam(p, now), b = Math.sin(now * 1.5) * 0.02; G.street(v, now, { time: 'dusk', lit: 0, dry: 0.5 }); lens(v, 1, () => { const u = p.up; person('elisha', 134, 248, { nod: 0.14 * (1 - p.talk) + b, h1: p.talk > 0.3 ? [28, -58 + Math.sin(now * 2.4) * 2] : [15, -48] }); staff(126, 248, 84); person('oilwidow', 214, 250, { face: -1, sit: 1 - u, seat: 16, lean: 0.2 * (1 - u), nod: lerp(0.35, 0.05, u) + b, h1: p.talk > 0.3 ? [12, -48] : [28, lerp(-40, -60, u)], h2: p.talk > 0.3 ? [8, -46] : [24, lerp(-38, -58, u)] }); person('widowboy', 262, 250, { k: 0.74, face: -1, nod: 0.18, h1: [22, -56] }); person('widowboy2', 292, 252, { k: 0.58, face: -1, nod: 0.24, h1: [24, -62] }); });
    };

  return {
    pleadGo: (o) => plead(o), plead: (o) => plead(o),
    bare({ now, p }) { const v = cam(p, now); poor(v); lens(v, 1, () => { for (const y of [122, 156]) box(66, y, 110, 6, '#6b4a36', 1); for (const x of [74, 164]) for (const y of [128, 162]) limb([[x, y], [x, y + 9]], '#5a3d2c', 3); limb([[72, 150], [78, 156]], '#c9b48a', 0.8); poly([[70, 238], [66, 202], [118, 202], [114, 238]], '#a8744a'); oval(92, 202, 26, 6, '#33201c'); limb([[128, 238], [152, 198]], '#8a6040', 5); oval(125, 240, 15, 6, '#8a6040'); glow(222, 220, 70, 0.5); jar(222, 246, 1.05, '#c2713f'); }); },
    /** 孩子们敲门借来的盆罐 */
    borrow({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0.5, 6.4); G.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { person('woman', 318, 236, { k: 0.86, face: -1, h1: [34, -56], h2: [28, -54] }); pot(284, 192, 0.8, 0); person('widowboy', 262, 246, { k: 0.76, h1: [20, -74], h2: [16, -72] }); const x = lerp(214, 96, u); person('widowboy2', x, 252, { k: 0.62, face: -1, step: now * 6, lean: -0.08, h1: [24, -52], h2: [20, -48] }); basin(x - 14, 224, 0.9, 0); basin(x - 14, 214, 0.76, 0, '#8c5a3c'); put(x - 14, 206, 0.6, () => jar(0, 0, 1, '#c2713f')); for (const [a, k, t] of [[54, 1, 0], [84, 0.9, 1], [24, 0.8, 2]]) vessel([a, 254, k, t], 0, t); });
    },
    /** 关着门倒油 */
    pour({ s, now, p }) {
      const v = cam(p, now); poor(v); lens(v, 1, () => {
        const U = p.u * VESSELS.length, stop = p.stop, on = p.u > 0.03 && stop < 0.4; if (p.u > 0.1) glow(200, 240, 190, 0.25 * p.u);
        VESSELS.slice(0, 6).forEach((q, n) => vessel(q, cl(U - n), n));
        person('widowboy2', 298, 258, { k: 0.62, face: -1, h1: p.ask > 0.4 ? [18, -56] : [30, -60], h2: p.ask > 0.4 ? [-14, -58] : [26, -56], nod: p.ask > 0.4 ? -0.1 : 0.05 }); if (p.ask < 0.4 && p.u > 0.12) basin(278, 224, 0.7, 0, '#8c5a3c');
        const bx = 104 + Math.sin(now * 1.6) * 8; person('widowboy', bx, 252, { k: 0.76, face: p.u > 0.2 && p.ask < 0.4 ? -1 : 1, lean: p.u > 0.2 && p.ask < 0.4 ? 0.3 : 0, h1: p.u > 0.2 && p.ask < 0.4 ? [30, -30] : [14, -46] });
        const tilt = lerp(1.85, 0.5, stop) * ramp(p.u, 0.01, 0.06), hx = 168; person('oilwidow', hx, 252, { lean: 0.1, nod: 0.24, h1: p.ask > 0.5 && stop < 0.3 ? [38, -52] : [30, -64], h2: [20, -60] }); put(hx + 23, 252 - 68, 0.86, () => jar(0, 14, 1, '#c2713f'), tilt);
        basin(214, 256, 1.25, p.u < 0.1 ? 0.1 : p.u < 0.18 ? cl((p.u - 0.05) * 7) : 0.95); if (on) { const w = 2.6 + Math.sin(now * 9) * 0.5; g.beginPath(); g.moveTo(206, 188); g.quadraticCurveTo(215, 194, 214, 236); g.strokeStyle = '#f2c14e'; g.lineWidth = w; g.stroke(); limb([[214.6, 206], [214, 234]], '#ffe6a0', 1); } else if (stop > 0.4) { const y = 194 + ((now * 16) % 40); if (s < 3.4) oval(208, y, 1.8, 2.6, '#f2c14e'); }
        VESSELS.slice(6).forEach((q, n) => vessel(q, cl(U - n - 6), n + 1));
      });
    },
    safe({ now, p }) { const v = cam(p, now), b = Math.sin(now * 1.5) * 0.02; poor(v); lens(v, 1, () => { glow(200, 240, 200, 0.35); VESSELS.slice(0, 6).forEach((q, n) => vessel(q, 1, n)); person('oilwidow', 204, 252, { nod: 0.2 + b, h1: [24, -52], h2: [-22, -50] }); person('widowboy', 176, 254, { k: 0.76, nod: 0.05, h1: [18, -60] }); person('widowboy2', 236, 256, { k: 0.62, face: -1, nod: -0.1, h1: [20, -62] }); limb([[208, 188], [226, 204]], '#6f6f8c', 8); oval(229, 206, 4, 4, '#a8714a'); }); },
    roofCome: roof('come'), roofGone: roof('gone'), roofBuild: roof('build'), roofUp: roof('up'), roofCarry: roof('carry'), roofNight: roof('night'), roofDown: roof('down'),
    meal({ now, p }) { const v = cam(p, now); G.cottage(v, now, { time: 'day', fire: 0.7 }); lens(v, 1, () => { person('elisha', 146, 248, { sit: 1, seat: 24, h1: [34, -52 + Math.sin(now * 1.6) * 3], h2: [28, -44] }); G.stool(142, 250); person('husband', 290, 248, { face: -1, sit: 1, seat: 24, h1: [30, -46] }); G.stool(294, 250); G.table(172, 256, 92, { cloth: 0, food: 0 }); loaf(196, 215); loaf(212, 215); loaf(204, 210); jar(240, 218, 0.6, '#a8543a'); bowl(182, 215); person('shunammite', 330, 246, { face: -1, h1: [30, -62], h2: [26, -58] }); bowl(298, 184, '#c2713f'); }); },
    roomCall: room('call'), roomTwo: room('two'), roomDoor: room('door'), roomLay: room('lay'), roomStaff: room('staff'), roomNight: room('night'), roomKneel: room('night'), roomAgain: room('again'), roomDawn: room('dawn'),
    /** 她抱着孩子 */
    arms({ now, p }) { const v = cam(p, now), q = Math.sin(now * 1.1); G.cottage(v, now, { time: 'dawn', fire: 0.7 }); lens(v, 1, () => { glow(206, 180, 110, 0.4); person('husband', 250, 248, { face: -1, lean: 0.14, nod: 0.12, h1: [26, -56] }); person('shunammite', 192, 250, { nod: 0.34, lean: 0.03 * q, h1: [21, -56 + q], h2: [15, -52 + q] }); put(208, 190 + q, 1, () => { oval(0, 0, 17, 8.5, '#f3e8cf', -0.25); oval(12, -6, 6.4, 6.4, '#b57c55'); poly([[6, -10], [12, -14], [18, -10], [14, -9]], '#2a1a18'); limb([[-12, 4], [2, 6]], '#5a8fa0', 2.4); }); limb([[200, 194], [214, 197]], '#ad7449', 6.4); }); },
    harvest({ s, now, p }) {
      const v = cam(p, now), c = p.carry; sky('noon', v, now, { sun: [262, 28, 22], hills: ['#c4bd8c', '#aaa870'] }); lens(v, 0.6, () => S.wheat(-300, 700, 222, 30, now)); lens(v, 1, () => {
        flat(226, '#d9b766'); S.wheat(250, 620, 240, 48, now); for (const [x, o] of [[300, 0], [352, 2]]) { person('reaper', x, 250, { lean: 0.62 + Math.sin(now * 2.4 + o) * 0.07, nod: 0.1, h1: [36, -26 + Math.sin(now * 2.4 + o) * 4], h2: [30, -24] }); limb([[x + 34, 224], [x + 46, 218], [x + 52, 226]], '#c9ced2', 2.6); }
        for (const x of [30, 74]) put(x, 254, 1, () => { for (let n = -3; n < 4; n++) limb([[n * 2, 0], [n * 5, -34]], n % 2 ? '#d8a83e' : '#e6bd58', 3); limb([[-7, -15], [7, -15]], '#8a5a34', 3); });
        person('husband', 226, 250, { face: -1, lean: 0.12 * p.ache, nod: 0.12, h1: c > 0.4 ? [32, -62] : p.ache > 0.4 ? [32, -50] : [16, -46] });
        const go = c > 0.3 ? ramp(s, 2.2, 6) : 0; if (c < 0.3) person('boy', lerp(40, 184, p.run), 252, { k: 0.68, step: p.run < 0.97 ? now * 9 : null, nod: 0.4 * p.ache, lean: 0.16 * p.ache, h1: p.ache > 0.4 ? [13, -92] : [20, -58], h2: p.ache > 0.4 ? [-6, -93] : undefined }); else { const x = lerp(170, 92, go); person('helper', x, 252, { face: -1, step: go > 0.02 && go < 0.98 ? now * 8 : null, h1: [27, -58], h2: [20, -54] }); put(x, 252, 1, () => lie('boy', 46, -62, 0.62, -1, { h1: [16, -20] }), 0, -1); limb([[x - 14, 192], [x - 27, 195]], '#94603d', 7); }
      });
    },
    lap({ s, now, p }) {
      const v = cam(p, now), q = 1 - p.still; G.cottage(v, now, { time: 'day', fire: 0 }); lens(v, 1, () => { if (q > 0.02) { poly([[170, -60], [250, -60], [330, 300], [150, 300]], `rgba(255,240,190,${0.1 * q})`); } G.stool(196, 252); person('shunammite', 200, 250, { sit: 1, seat: 26, nod: 0.42, lean: 0.06, h1: [18, -44], h2: [14, -42] }); lie('boy', 256, 214, 0.7, -1, { h1: [20, -30], nod: -0.12 }); if (q > 0.4) { const u = Math.sin(now * 1.8) * 4; limb([[206, 196], [196 + u, 203]], '#ad7449', 6.6); box(189 + u, 200, 12, 6, '#f3e8cf', 2); } else { limb([[208, 196], [226, 208]], '#ad7449', 6.6); limb([[236, 216], [238, 236]], '#b57c55', 5); } basin(160, 254, 0.9, 0); oval(160, 240, 12, 3, '#9ac0cc'); });
    },
    field({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [120, 24, 18], hills: ['#c4bd8c', '#aaa870'] }); lens(v, 1, () => { flat(226, '#d9b766'); S.wheat(-260, 120, 238, 46, now); person('reaper', 74, 246, { lean: 0.5, h1: [34, -30] }); donkey(330, 246, 1.25, now, { load: 1 }); person('helper', 372, 250, { face: -1, h1: [30, -56] }); person('husband', 166, 250, { nod: 0.04, h1: [28, -56 + Math.sin(now * 2.6) * 4 * (1 - p.talk)] }); person('shunammite', 244, 250, { face: -1, nod: 0.06 * (1 - p.talk) + 0.02, h1: [14, -48], h2: [10, -45] }); }); },
    ride({ now, p }) { const v = cam(p, now), X = (x) => ((((x - now * 70) % 900) + 900) % 900) - 300; G.hills(v, now, { time: 'day', dry: 0.5 }); lens(v, 1, () => { poly([[-1600, 236], [2000, 230], [2000, 268], [-1600, 276]], '#dcc090'); for (let n = 0; n < 7; n++) rock(X(n * 130), 236 + (n % 2) * 44, 0.5 + RN[n] * 0.5); rider(176, 254, 1, now * 1.5); person('helper', 290, 254, { step: now * 9, lean: 0.24, h1: [22, -56], h2: [-14, -50] }); limb([[220, 190], [274, 200]], '#7a5238', 1.8); dust(264, now, 0.24); }); },
    /** 山上往下看 */
    carmel({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.3 }); lens(v, 0.7, () => { limb([[-300, 214], [40, 216], [150, 236], [260, 246], [700, 240]], '#e2c89a', 9); const x = lerp(-10, 118, p.u), y = 214 + (x > 40 ? (x - 40) * 0.17 : 0); for (let n = 0; n < 6; n++) oval(x - 14 - n * 8, y - 3 - Math.sin(now * 2 + n) * 2, 8 - n * 0.6, 4, 'rgba(240,216,170,.5)'); put(x, y, 0.2, () => rider(0, 0, 1, now)); put(x + 20, y + 1, 0.2, () => person('helper', 0, 0, { step: now * 8 })); });
      lens(v, 1, () => { poly([[190, 1000], [196, 250], [226, 214], [262, 206], [420, 200], [2000, 190], [2000, 1000]], '#a88a62'); poly([[190, 1000], [196, 250], [226, 214], [244, 260], [240, 1000]], '#8c7050'); bush(376, 204, 1.1, '#7f8f56'); person('elisha', 282, 206, { face: -1, h1: [34, -66] }); staff(296, 206, 84); person('gehazi', 330, 204, { face: -1, lean: 0.12, nod: 0.05, h1: [10, -84] }); });
    },
    meet({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0, 2); G.hills(v, now, { time: 'day', dry: 0.3, village: 0 }); lens(v, 0.8, () => poly([[190, 236], [300, 120], [420, 40], [900, -40], [1900, 100], [1900, 236]], '#a89468')); lens(v, 1, () => { poly([[-1600, 236], [2000, 230], [2000, 268], [-1600, 276]], '#dcc090'); rider(122, 254, 1, now, 1); const x = p.z > 1.8 ? 258 : lerp(330, 258, u); person('gehazi', x, 252, { face: -1, step: x > 260 ? now * 9 : null, lean: 0.08, h1: [30, -62 + Math.sin(now * 4) * 4], h2: [18, -44] }); person('helper', 40, 252, { step: now * 8, lean: 0.15 }); dust(264, now, 0.16); }); },
    feet: feet('feet'), feetTell: feet('tell'), feetStaff: feet('staff'),
    follow({ now, p }) { const v = cam(p, now), X = (x) => ((((x - now * 40) % 900) + 900) % 900) - 300; G.hills(v, now, { time: 'dusk', dry: 0.3 }); lens(v, 1, () => { poly([[-1600, 236], [2000, 230], [2000, 268], [-1600, 276]], '#c9966e'); for (let n = 0; n < 6; n++) rock(X(n * 150), 236 + (n % 2) * 44, 0.5 + RN[n] * 0.5, '#94705e', '#785848'); person('helper', 66, 250, { step: now * 6 + 2, h1: [26, -50] }); donkey(110, 250, 1.2, now, { load: 1, go: 1 }); person('elisha', 190, 252, { step: now * 6, lean: 0.1 }); person('shunammite', 254, 252, { step: now * 6.4 + 1, lean: 0.14, h1: [16, -48] }); dust(264, now, 0.14); }); },
    back({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0, 2.2); G.hills(v, now, { time: 'dusk', dry: 0.3 }); lens(v, 1, () => { poly([[-1600, 236], [2000, 230], [2000, 268], [-1600, 276]], '#c9966e'); person('elisha', 126, 250, { nod: 0.12 * u }); person('shunammite', 178, 252, { nod: 0.08, h1: [15, -50], h2: [11, -47] }); const x = lerp(330, 244, u); person('gehazi', x, 252, { face: -1, step: u < 0.98 ? now * 8 : null, nod: 0.26 * u, h1: [24, -46] }); limb([[x - 22, 252], [x - 22, 166]], '#8a5a34', 3.4); }); },
    gilgal: gilgal(0), gilgalAte: gilgal(1),
    vine({ now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 1 }); lens(v, 1, () => { g.beginPath(); g.moveTo(330, 256); g.bezierCurveTo(290, 220, 250, 262, 214, 240); g.bezierCurveTo(190, 224, 170, 262, 130, 254); g.strokeStyle = '#6f7f42'; g.lineWidth = 4; g.stroke(); for (const [x, y] of [[312, 236], [288, 234], [262, 240], [238, 246], [202, 234], [176, 240], [150, 254]]) { oval(x, y - 6, 10, 7, '#7f9450', x * 0.1); oval(x + 7, y - 9, 6, 5, '#94a860'); } for (const [x, y] of [[298, 250], [272, 254], [246, 258]]) { oval(x, y, 9, 8, '#c9b04a'); limb([[x - 3, y - 7], [x - 4, y + 6]], '#a08a34', 1.2); limb([[x + 3, y - 7], [x + 4, y + 6]], '#a08a34', 1.2); } const q = Math.sin(now * 2); person('p3', 184, 252, { lean: 0.62 + q * 0.06, nod: 0.1, h1: [44, -14 + q * 5], h2: [18, -34] }); poly([[186, 206], [210, 204], [214, 222], [198, 230], [184, 222]], '#7a5f45'); for (let n = 0; n < 5; n++) oval(191 + n * 5, 206 - (n % 2) * 4, 5, 5, '#c9b04a'); }); },
    /** 二十个饼，一百个人 */
    loaves({ s, now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 1 }); lens(v, 1, () => { for (let r = 0; r < 5; r++) for (let n = 0; n < 20; n++) { const x = 222 + n * 21 + (r % 2) * 10, i = r * 20 + n, y = 222 + r * 12; seated(x, y, 0.74 + r * 0.1, i, p.pass > 0.05 && n < p.pass * 24 - r); } person('elisha', 60, 246, { h1: [28, -58] }); const a = p.ask; person('man2', 104, 252, { h1: [28, -46], h2: [22, -44], lean: 0.08 }); poly([[122, 256], [118, 216], [132, 206], [146, 216], [146, 256]], '#b08a5a'); limb([[122, 218], [144, 218]], '#7a5a3a', 2.4); for (let n = 0; n < 5; n++) { limb([[126 + n * 4, 212], [124 + n * 5, 194 - (n % 2) * 4]], '#d8a83e', 2); oval(124 + n * 5, 192 - (n % 2) * 4, 2.4, 5, '#f0cf74'); } person('gehazi', 186, 254, { face: a > 0.4 ? 1 : -1, nod: a > 0.4 ? 0 : 0.25, lean: 0.1 * p.pass, h1: p.pass > 0.3 ? [36, -44 + Math.sin(now * 3) * 3] : [24, -50], h2: [20, -46] }); const f = a > 0.4 ? 1 : -1, hx = 186 + f * (p.pass > 0.3 ? 36 : 24); loaf(hx, 202 + (p.pass > 0.3 ? 4 : 0)); loaf(hx - f * 4, 197 + (p.pass > 0.3 ? 4 : 0)); for (let n = 0; n < 4; n++) loaf(158 + (n % 2) * 15, 260 - Math.floor(n / 2) * 6); });
    },
    /** 邻国的将军，关上门才脱铠甲 */
    armor({ s, now, p }) {
      const v = cam(p, now); S.wash(['#201a34', '#42304a']); lens(v, 1, () => { box(-1600, 232, 3600, 1100, '#2f2438'); box(-1600, 230, 3600, 3, '#5a4258'); for (let n = 0; n < 24; n++) box(-400 + RN[n] * 1200, 30 + RN[n + 30] * 180, 34, 3, 'rgba(20,12,28,.25)', 1); for (const x of [40, 330]) { box(x, 20, 60, 210, '#56304a'); for (let n = 0; n < 4; n++) limb([[x + 8 + n * 15, 22], [x + 8 + n * 15, 228]], '#43243a', 3); } box(100, 92, 54, 140, '#5c3a2a', 2); box(106, 98, 42, 134, '#80553a', 1); G.lampstand(284, 250, 62, now, 1); const o = ramp(p.off, 0.5, 0.9); person(o > 0.5 ? 'naamanbare' : 'naaman', 206, 250, { nod: 0.26, h1: o > 0.5 ? [30, -56] : [12, -62], h2: o > 0.5 ? [20, -52] : [8, -56] }); if (o > 0.5) { for (const [x, y, r] of [[225, 196, 2.8], [231, 194, 2.2], [217, 181, 2.6], [203, 184, 3], [207, 193, 2.4]]) oval(x, y, r, r * 0.8, '#f3e6dc'); put(252, 250, 1, () => { poly([[-13, 0], [-14, -18], [-20, -28], [-9, -34], [-3, -28], [3, -28], [9, -34], [20, -28], [14, -18], [13, 0]], '#b8733a'); limb([[-9, -33], [-3, -27], [3, -27], [9, -33]], '#e8cf9a', 2.2); limb([[-13, -8], [13, -8]], '#8c5426', 1.8); limb([[-13, -16], [13, -16]], '#8c5426', 1.8); limb([[-12, 0], [12, 0]], '#e8cf9a', 2.4); }); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
