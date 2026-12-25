// 《列王纪上》第 21 章，「讲成故事」的写法：王要一块菜地，种葡萄的人说这是祖先的产业；王不吃饭，王后写信；最前面的位子空了；王拿脚步量着刚到手的园子，身后有人来了。
// 镜头：p 里的 cx、cy、z。王宫和葡萄园在 kings-stage.js；拿伯被打死不画，只画空了的位子。长老、无赖、穿麻布的亚哈写在这里。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { IVORY, KINGS_FOLK, WALL, kingsStage } from './kings-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...KINGS_FOLK,
  rogue1: { ...FOLK.man, skin: '#a26a44', hair: '#1d1518', beard: '#1d1518', top: '#4a4048', cloth: '#5a4a48', shade: '#443638', sash: '#8a2f2f', wrap: '#5a2f34', band: '#2b1c18' },
  rogue2: { ...FOLK.man, skin: '#9a623f', hair: '#3a2418', beard: '#3a2418', top: '#6a5a3a', cloth: '#6a5a3a', shade: '#4f432a', sash: '#3a2a22' },
  noble: { ...FOLK.elder, hair: '#6a5a4c', beard: '#6a5a4c', top: '#4f6f7a', cloth: '#4f6f7a', shade: '#3a535c', sash: '#e0c07a', wrap: '#d8dcd4', band: '#3a535c' },
  grandpa: { ...FOLK.naboth, hair: '#efe9dd', beard: '#efe9dd', top: '#a89a6a', cloth: '#a89a6a', shade: '#84784e', sash: '#5a4636' },
  father: { ...FOLK.naboth, hair: '#5a4a40', beard: '#5a4a40', top: '#8a7a4a', cloth: '#8a7a4a', shade: '#6b5e36', sash: '#3f6f5a' },
  boy: { ...FOLK.child, top: '#7f8f4a', cloth: '#7f8f4a', shade: '#616e36', sash: '#c9a26a' },
  ahabsack: { ...FOLK.ahab, top: '#8a7c68', cloth: '#8a7c68', shade: '#6b5f4e', sash: '#54483a', edge: '#8a7c68', crown: 0 },
  ahabwar: { ...FOLK.ahab, top: '#7a6a4a', cloth: '#7a6a4a', shade: '#5d5037', sash: '#5a4632', edge: '#a8906a', crown: 0, turban: '#a8843f', gown: 0 },
  prince: { ...FOLK.ahab, beard: undefined, top: '#7a4a8f', cloth: '#7a4a8f', shade: '#5c366d' },
};
const CLOAK = '#54402e', CLOAK2 = '#3d2d20', WOOD = '#8a5a34', WOOD2 = '#6b4530', PURPLE = '#5a2f6f', PURPLE2 = '#432153';
const C0 = { cx: 200, cy: 150, z: 1 };
const YARD = { ...C0, nx: 108, bend: 0, no: 0, ax: 430, ask: 0 };
const BED = { ...C0, jx: 60, up: 0, talk: 0, food: 1, lie: 1 };
const FAST = { ...C0, rogues: 0, say: 0, turn: 0, empty: 0 };
const GARDEN = { ...C0, ax: 250, plan: 0 };
const MEET = { ...C0, ex: -70, face: -1, back: 0, say: 0, drop: 0 };
const START = {
  yard: { ...YARD, z: 0.8 }, kin: { ...C0, z: 0.9 }, yardB: { ...YARD, bend: 1 }, yardC: { ...YARD }, offer: { ...C0, z: 0.9, on: 0 }, yardD: { ...YARD, ax: 196, ask: 1 }, land: { ...C0, z: 0.85 },
  bed: { ...BED, z: 0.9 }, window: { ...C0, z: 0.8 }, bedB: { ...BED, jx: 60 }, bedC: { ...BED, jx: 186, lie: 0, up: 1 },
  write: { ...C0, z: 0.95, seal: 0 }, gate: { ...C0, x: 90 }, plan: { ...C0, z: 0.85, n: 0 }, sealing: { ...C0, down: 0 },
  read: { ...C0, pass: 0 }, fast: { ...FAST, z: 0.75 }, outside: { ...C0, z: 0.85 }, fastB: { ...FAST, empty: 1, z: 1.3 }, news: { ...C0, x: 60 },
  tell: { ...C0, jx: 60 }, knife: { ...C0, z: 0.9 }, garden: { ...GARDEN, z: 0.9 }, gardenB: { ...GARDEN, ax: 120 },
  call: { ...C0, z: 0.9, up: 0 }, meet: MEET, whose: { ...C0, z: 0.9 }, meetB: { ...MEET, ex: 60, say: 1 }, dogs: { ...C0, z: 0.85 }, fallen: { ...C0, z: 0.9 }, foot: { ...C0, z: 0.8, lit: 1 }, meetC: { ...MEET, ex: 60, drop: 0 },
  idol: { ...C0, z: 0.9 }, tear: { ...C0, tear: 0 }, sack: { ...C0, z: 0.9 }, tray: { ...C0, z: 1.1 }, slow: { ...C0, x: 60 }, again: { ...C0, z: 0.85 }, son: { ...C0, z: 0.9 }, cloud: { ...C0, z: 0.8 }, ripe: { ...C0, z: 0.8 }, guise: { ...C0 },
};
export const BEATS = chain(START, [
  ['拿伯有一个葡萄园', 'yard', 7, { cx: 150, cy: 158, z: 1.1 }],
  ['父亲又是从祖父手里', 'kin', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['把翻出来的石头捡到墙边', 'yardB', 7, { cx: 130, cy: 186, z: 1.9 }],
  ['墙的另一边，是王宫', 'yardC', 6, { cx: 250, cy: 110, z: 0.9 }],
  ['有一天，王自己走进来了', 'yardC', 7, { cx: 180, cy: 156, z: 1.15, ax: 196 }],
  ['作我的菜园', 'yardC', 6, { cx: 176, cy: 164, z: 1.7, ask: 1 }],
  ['他可以拿一个更好的园子来换', 'offer', 7, { cx: 200, cy: 152, z: 1.15, on: 1 }],
  ['拿伯摇了摇头', 'yardD', 7, { cx: 118, cy: 158, z: 2.2, no: 1, ask: 0.2 }],
  ['各家的地是上帝分给祖先的', 'land', 8, { cx: 202, cy: 196, z: 1.7 }],
  ['他往床上一躺，转过脸去', 'bed', 7, { cx: 262, cy: 164, z: 1.35 }],
  ['他想的是墙外那一小块地', 'window', 7, { cx: 250, cy: 124, z: 1.15 }],
  ['王后耶洗别走了进来', 'bedB', 7, { cx: 226, cy: 158, z: 1.15, jx: 186 }],
  ['亚哈说，他出银子', 'bedC', 6, { cx: 246, cy: 160, z: 1.7, talk: 1 }],
  ['这两样，亚哈都没有说', 'bedC', 6, { cx: 270, cy: 158, z: 2.4, talk: 0 }],
  ['耶洗别看着床上的人', 'bedC', 6, { cx: 196, cy: 146, z: 2.2 }],
  ['「起来，吃饭，让你的心', 'bedC', 6, { cx: 220, cy: 158, z: 1.5, talk: -1 }],
  ['怎么给？亚哈没有问', 'bedC', 6, { cx: 262, cy: 162, z: 1.9, talk: 2 }],
  ['那天夜里，耶洗别坐在灯下', 'write', 8, { cx: 206, cy: 158, z: 1.45 }],
  ['信送给耶斯列的长老和贵族', 'gate', 7, { cx: 216, cy: 154, z: 1.15, x: 262 }],
  ['信上写着', 'plan', 6, { cx: 110, cy: 186, z: 1.5, n: 1 }],
  ['再找「两个无赖', 'plan', 7, { cx: 214, cy: 186, z: 1.5, n: 2 }],
  ['她把印按下去', 'sealing', 7, { cx: 200, cy: 156, z: 1.25, down: 1 }],
  ['长老们打开信', 'read', 8, { cx: 190, cy: 158, z: 1.4, pass: 1 }],
  ['禁食那天，全城的人都来了', 'fast', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['有两个人走进来，坐在他对面', 'fast', 7, { cx: 216, cy: 176, z: 1.35, rogues: 1 }],
  ['一个说了，另一个也跟着说', 'fast', 7, { cx: 248, cy: 192, z: 1.75, say: 1 }],
  ['拿伯转过头，去看那些', 'fast', 7, { cx: 124, cy: 192, z: 1.8, turn: 1, say: 0.6 }],
  ['人们把他拉出城外', 'outside', 7, { cx: 200, cy: 148, z: 1.05 }],
  ['最前面的位子空了', 'fastB', 6, { cx: 158, cy: 212, z: 2.0 }],
  ['长老们派人去见耶洗别', 'news', 7, { cx: 214, cy: 156, z: 1.3, x: 164 }],
  ['耶洗别去告诉亚哈', 'tell', 7, { cx: 226, cy: 158, z: 1.3, jx: 190 }],
  ['园门没有关，修枝的刀', 'knife', 7, { cx: 196, cy: 186, z: 1.55 }],
  ['他在葡萄架中间慢慢走', 'garden', 8, { cx: 140, cy: 194, z: 1.45, ax: 90, plan: 1 }],
  ['都是他的了', 'gardenB', 6, { cx: 160, cy: 140, z: 0.85 }],
  ['耶和华的话对先知以利亚说', 'call', 8, { cx: 200, cy: 150, z: 1.15, up: 1 }],
  ['亚哈听见身后的葡萄藤响', 'meet', 7, { cx: 116, cy: 158, z: 1.35, ex: 60 }],
  ['「我的仇敌啊，你找到', 'meet', 6, { cx: 166, cy: 152, z: 2.3, back: 1 }],
  ['「我找到了，」以利亚说', 'meet', 6, { cx: 74, cy: 152, z: 2.2, say: 1 }],
  ['头一句是问亚哈的', 'meet', 7, { cx: 118, cy: 156, z: 1.6, back: 1 }],
  ['信是耶洗别写的，石头', 'whose', 9, { cx: 200, cy: 154, z: 1.15 }],
  ['狗在哪里舔了拿伯的血', 'dogs', 7, { cx: 200, cy: 158, z: 1.1 }],
  ['我要使灾祸临到你', 'fallen', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['耶洗别也有她的结局', 'foot', 7, { cx: 306, cy: 128, z: 1.1, lit: 0 }],
  ['亚哈站在他刚刚量好的地上', 'meetC', 7, { cx: 150, cy: 208, z: 1.9, drop: 1, back: 1 }],
  ['写书的人讲到这里', 'idol', 8, { cx: 200, cy: 152, z: 1.2 }],
  ['那一天，亚哈撕裂了自己的衣服', 'tear', 7, { cx: 200, cy: 158, z: 1.6, tear: 1 }],
  ['他贴身穿上粗麻布', 'sack', 7, { cx: 206, cy: 200, z: 1.6 }],
  ['上一回他不吃饭', 'tray', 7, { cx: 222, cy: 214, z: 2.0 }],
  ['白天走路，也走得很慢', 'slow', 8, { cx: 170, cy: 156, z: 1.2, x: 156 }],
  ['耶和华的话又对以利亚说', 'again', 7, { cx: 196, cy: 146, z: 1.15 }],
  ['我不在他的日子里降这灾祸', 'son', 7, { cx: 214, cy: 154, z: 1.2 }],
  ['灾祸推迟了，没有取消', 'cloud', 6, { cx: 230, cy: 118, z: 0.95 }],
  ['墙那边的葡萄熟了', 'ripe', 7, { cx: 124, cy: 192, z: 2.0 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, tree, cam, flat, sky, above, jar, bush, rock, ridge, dust } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 以利亚的外衣（和 19 章一样） */
  const elijah = (x, y, o = {}) => { const { k = 1, face = 1, step = null } = o, sway = step === null ? 0 : 5 + Math.sin(step) * 3; put(x, y, k, () => { poly([[8, -88], [-11, -88], [-17, -66], [-20 - sway, -18], [-6 - sway * 0.6, -14], [4, -40]], CLOAK); poly([[-11, -88], [-17, -66], [-20 - sway, -18], [-14 - sway, -16], [-10, -64]], CLOAK2); }, 0, face); person('elijah', x, y, o); put(x, y, k, () => limb([[-11, -84], [0, -78], [11, -83]], CLOAK, 6), 0, face); };
  const stick = (x, y, h = 104) => limb([[x, y + 2], [x, y - h]], WOOD, 3.2);
  const leaf = (x, y, k = 1, rot = 0, c = '#6f9a4a') => put(x, y, k, () => { poly([[0, 8], [-9, 5], [-7, -1], [-10, -6], [-3, -6], [0, -12], [3, -6], [10, -6], [7, -1], [9, 5]], c); limb([[0, 12], [0, -7]], '#4b6a34', 1.2); }, rot);
  const pruner = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-24, -3, 22, 6, WOOD2, 2); g.beginPath(); g.moveTo(-3, -3.4); g.lineTo(18, -4); g.quadraticCurveTo(34, -2, 32, 13); g.quadraticCurveTo(24, 3, -3, 4); g.closePath(); g.fillStyle = '#b8c0c4'; g.fill(); }, rot);
  const dog = (x, y, k, now, f = 1, c = '#4a3838') => put(x, y, k, () => { const s = now * 5 + x; for (const [u, q] of [[-13, 0], [10, 2], [-9, 3], [14, 5]]) limb([[u, -17], [u + Math.sin(s + q) * 5, -1]], c, 3.4); oval(0, -21, 18, 6.6, c); poly([[10, -27], [20, -33], [24, -22], [14, -16]], c); oval(25, -30, 6.4, 5, c); poly([[27, -33], [39, -28], [28, -25]], c); poly([[19, -33], [20, -42], [25, -34]], c); limb([[-16, -23], [-29, -33]], c, 3); }, 0, f);
  const melon = (x, y, k) => put(x, y, k, () => { oval(0, -7, 11, 8.6, '#7fa050'); for (const u of [-6, 0, 6]) limb([[u, -13.6], [u * 1.15, -1.4]], '#5a7a3a', 1.6); });
  const onion = (x, y, k) => put(x, y, k, () => { for (const u of [-6, 0, 6]) limb([[0, -6], [u, -24]], '#6f9a4a', 2.6); oval(0, -4, 6, 5, '#c98a9a'); });
  const stoneSeat = (x, y) => { box(x - 18, y - 24, 36, 7, '#e6d2a8', 2); box(x - 14, y - 18, 28, 18, '#b89c70', 1); };

  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now), D = B.set === 'yardD'; G.wall(v, now, { time: 'day', vines: 1 });
    lens(v, 1, () => {
      const w = moving(p.ax, B.p.ax), b = p.bend, up = b * (0.5 + 0.5 * Math.sin(now * 1.1)), n = p.no;
      if (b > 0.5) { for (let k = 0; k < 7; k++) rock(168 + (k % 4) * 15, 258 - Math.floor(k / 4) * 11, 0.44, '#b3a184', '#8f7c62'); person('naboth', p.nx, 256, { face: 1, lean: lerp(0.2, 0.85, up), nod: 0.2, breath: br(now), h1: [lerp(28, 38, up), lerp(-50, -14, up)], h2: [lerp(24, 34, up), lerp(-46, -14, up)] }); rock(p.nx + lerp(28, 39, up), 256 - lerp(43, 8, up), 0.42, '#b3a184', '#8f7c62'); jar(48, 258, 0.8); return; }
      const talk = p.ax < 400, tend = !talk; person('naboth', p.nx, 256, { face: tend ? (s % 8 < 5 ? -1 : 1) : 1, breath: br(now), nod: n ? Math.sin(now * 3) * 0.07 : 0, h1: tend ? [24, -84 + Math.sin(now * 2.4) * 4] : n ? [16, -56] : [12, -46], h2: tend ? [18, -78] : null }); if (tend) pruner(p.nx - 30, 170 + Math.sin(now * 2.4) * 4, 0.55, Math.PI);
      if (talk) { person('ahab', p.ax, 258, { k: 1.04, face: -1, step: w ? now * 4.6 : null, breath: br(now, 1), h1: [lerp(9, 34, p.ask), lerp(-42, -62 - Math.sin(now * 1.8) * 2, p.ask)] }); if (B.set === 'yardC' && p.ask < 0.5) person('northguard', p.ax + 62, 254, { face: -1, step: w ? now * 4.6 + 1 : null, h1: [16, -62] }); }
    });
  };
  const bed = ({ s, now, p, B }) => {
    const v = cam(p, now), C = B.set === 'bedC'; G.ivory(v, now, { time: 'dusk', seat: 'bed' });
    lens(v, 1, () => {
      box(160, 212, 50, 6, WOOD2, 2); for (const x of [166, 198]) box(x, 216, 5, 26, WOOD2, 1); oval(180, 210, 16, 3.6, '#efe0c0'); for (const u of [-7, 1, 8]) oval(180 + u, 206, 5, 4, u ? '#c98a4a' : '#d9a35a'); G.cup(203, 213, 0.9);
      if (!C) { put(242, 193, 1, () => person('ahab', 0, 0, { face: -1, breath: br(now) * 1.4, h1: [9, -52], h2: [4, -46] }), Math.PI / 2); oval(340, 190, 11.4, 11.6, FOLK.ahab.hair); poly([[222, 200], [230, 186], [262, 182 - br(now) * 2], [304, 184 - br(now) * 2], [312, 202], [308, 212], [222, 212]], '#2f6b6a'); limb([[304, 184 - br(now) * 2], [312, 202], [308, 212]], '#f0b451', 2.4); }
      else { const eat = p.talk > 1.5, hy = eat ? -72 + Math.sin(now * 2) * 5 : 0; person('ahab', IVORY.bed, 240, { face: -1, sit: 1, seat: IVORY.bedH, breath: br(now), nod: eat ? 0.12 : p.talk > 0.5 ? 0 : 0.18, h1: eat ? [22, hy] : p.talk > 0.05 ? [lerp(17, 32, cl(p.talk)), lerp(-45, -66 - Math.sin(now * 2.3) * 3, cl(p.talk))] : null }); if (eat) oval(IVORY.bed - 25, 240 + hy - 4, 5, 4, '#d9a35a'); }
      const w = moving(p.jx, B.p.jx), jt = cl(-p.talk); person('jezebel', C ? 150 : p.jx - 36, 246, { face: 1, step: w ? now * 4.4 : null, breath: br(now, 1), nod: 0.04, h1: jt > 0.05 ? [lerp(14, 34, jt), lerp(-48, -64, jt)] : [14, -50], h2: [12, -48] });
    });
  };
  /** 城门口的空地：禁食的日子。拿伯坐最前面的石凳，朝右；两个无赖坐他对面 */
  const fast = ({ s, now, p, B }) => {
    const v = cam(p, now), E = p.empty > 0.5; sky(E ? 'dusk' : 'noon', v, now, { sun: E ? [80, 130, 17] : [330, 40, 15], hills: E ? ['#8f6570', '#75505f'] : ['#b9b092', '#a59a78'], y: 196 });
    const a = E ? '#b98f72' : '#d9c096', b = E ? '#95705e' : '#bfa277';
    lens(v, 1, () => {
      box(-1600, 92, 1750, 140, a); box(270, 92, 1700, 140, a); box(150, 92, 120, 32, b); for (let r = 0; r < 4; r++) for (let n = -12; n < 26; n++) { const x = n * 50 + (r % 2) * 24; if (x > 106 && x < 268) continue; if (RN[(n + 12) * 4 + r] > 0.35) box(x, 100 + r * 32, 42, 24, b, 3); } for (let n = -24; n < 48; n++) if (n < 4 || n > 6) box(n * 36, 80, 20, 14, a); for (const x of [128, 256]) { box(x, 62, 36, 172, a); box(x + 24, 62, 12, 172, b); box(x - 3, 56, 42, 8, b); }
      flat(230, E ? '#a37a5c' : '#cfae7e');
      if (!E) { const crowd = ['man', 'woman', 'elder', 'man2', 'woman2', 'servant']; for (let n = 0; n < 12; n++) { const x = n < 7 ? -62 + n * 24 : 338 + (n - 7) * 25; person(crowd[n % 6], x, 240 + (n % 2) * 4, { k: 0.8, face: n < 7 ? 1 : -1, sit: 1, seat: 13, breath: br(now, n), nod: p.turn > 0.5 && n < 7 ? 0.42 : 0.08 }); } }
      stoneSeat(150, 256); for (const x of [246, 300]) stoneSeat(x, 258);
      if (!E) { person('naboth', 150, 256, { face: p.turn > 0.5 ? -1 : 1, sit: 1, seat: 24, breath: br(now), nod: p.turn > 0.5 ? -0.05 : 0.03, h1: p.turn > 0.5 ? [26, -58] : null }); [['rogue1', 246, 0], ['rogue2', 300, 1]].forEach(([w, x, n]) => { const u = B.at.startsWith('禁食') ? 0 : B.at.startsWith('有两') ? ramp(s, 0.3 + n * 0.5, 3 + n * 0.5) : 1; if (u < 0.01) return; const X = lerp(440 + n * 30, x, u), sit = ramp(u, 0.97, 1), q = p.say * (n ? ramp(Math.sin(now * 0.9), -0.2, 0.5) : ramp(-Math.sin(now * 0.9), -0.5, 0.2)); person(w, X, 258, { face: -1, sit, seat: 24, step: u < 0.97 ? now * 5 + n : null, breath: br(now, n), lean: 0.1 * q, h1: q > 0.03 ? [lerp(18, 38, q), lerp(-36, n ? -60 : -70, q)] : null }); }); }
      else { for (let n = 0; n < 9; n++) { const u = ov(now * 0.06 + n / 9); put(-60 + u * 520, 256 + Math.sin(n * 5) * 14 - Math.abs(Math.sin(u * 20)) * 8, 0.5, () => oval(0, 0, 8, 4, '#8a6a3f'), u * 14); } G.cup(168, 262, 0.01); }
    });
  };
  const garden = ({ s, now, p, B }) => {
    const v = cam(p, now); G.wall(v, now, { time: 'dusk', vines: 1, lit: 1 });
    lens(v, 1, () => { if (p.plan > 0.02) { const w = 0.25 + 0.6 * p.plan; for (let n = 0; n < 6; n++) { fade(w * ramp(s, 1 + n * 0.35, 1.8 + n * 0.35), () => melon(214 - n * 17, 262 + (n % 2) * 8, 0.8)); fade(w * ramp(s, 3.4 + n * 0.3, 4.2 + n * 0.3), () => onion(92 - n * 15, 266 + (n % 2) * 7, 0.85)); } }
      const w = moving(p.ax, B.p.ax), B2 = B.set === 'gardenB'; person('ahab', p.ax, 256, { k: 1.04, face: B2 ? 1 : -1, step: w ? now * 3.6 : null, breath: br(now), h1: B2 ? [30, -70] : [22, -56], h2: B2 ? [-24, -70] : null, nod: w ? 0.18 : 0 }); });
  };
  const meet = ({ s, now, p, B }) => {
    const v = cam(p, now); G.wall(v, now, { time: 'dusk', vines: 1, lit: 1 });
    lens(v, 1, () => { const w = moving(p.ex, B.p.ex), turned = B.at.startsWith('亚哈听见') ? s > 3.4 : true, D = p.drop; elijah(p.ex, 258, { k: 1.04, face: 1, step: w ? now * 4.6 : null, breath: br(now, 1), h1: p.say > 0.03 ? [lerp(18, 37, p.say), lerp(-56, -76 - Math.sin(now * 1.6) * 1.5, p.say)] : [18, -56], h2: p.say > 0.3 ? [16, -54] : null }); stick(p.ex + 19, 258);
      const hx = 168, f = turned ? -1 : 1; person('ahab', hx, 258, { k: 1.04, face: f, breath: br(now), lean: -0.07 * p.back, nod: D > 0.3 ? 0.4 : 0, h1: D > 0.05 ? [lerp(24, 10, D), lerp(-58, -42, D)] : [24, -58] }); if (D < 0.05) leaf(hx + f * 28, 194, 0.8, 0.5); else { const u = ramp(s, 1, 4.4); leaf(hx - 26 + Math.sin(u * 9) * 10 * (1 - u), lerp(196, 262, u), 0.8, 0.5 + u * 5); } });
  };
  return {
    yard, yardB: yard, yardC: yard, yardD: yard, bed, bedB: bed, bedC: bed, fast, fastB: fast, garden, gardenB: garden, meet, meetB: meet, meetC: meet,
    /** 祖父、父亲、孩子：同一棵葡萄 */
    kin({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 104, 16], hills: ['#a8a08c', '#8f9270'], y: 200 });
      lens(v, 1, () => { flat(218, '#b08a5a'); for (let n = 0; n < 5; n++) limb([[-1500, 230 + n * 13], [1900, 230 + n * 13]], '#977345', 2); for (let n = -7; n < 14; n++) G.vine(n * 74 + 10, 226, 0.78, 1, undefined, now); G.vine(200, 254, 1.45, 1, undefined, now); person('grandpa', 98, 256, { face: 1, lean: 0.12, breath: br(now), h1: [38, -74], h2: [18, -46] }); person('father', 300, 256, { face: -1, breath: br(now, 1), h1: [36, -80 + Math.sin(now * 1.8) * 3] }); person('boy', 254, 262, { k: 0.62, face: -1, breath: br(now, 2), nod: -0.24, h1: [28, -92] }); });
    },
    /** 王开的价：一片更好的园子，一秤银子 */
    offer({ s, now, p }) {
      const v = cam(p, now); wash(['#2f2440', '#5a4058', '#8a6460']);
      lens(v, 1, () => { flat(240, '#5f4648'); glow(110, 180, 130, 0.4, '190,230,140'); glow(290, 180, 130, 0.4, '230,235,255'); oval(110, 242, 82, 11, '#7f9a4a'); for (const [x, y, k] of [[66, 234, 0.95], [112, 232, 1.05], [156, 236, 0.95], [88, 250, 1.1], [138, 250, 1.1]]) G.vine(x, y, k, 1, undefined, now);
        limb([[290, 244], [290, 128]], '#b98430', 5); limb([[264, 245], [316, 245]], '#b98430', 6); const t = Math.sin(now * 0.9) * 4 * (1 - ramp(s, 3, 6)); limb([[240, 134 + t], [340, 134 - t]], '#d9a441', 4); for (const [x, d] of [[242, t], [338, -t]]) { limb([[x - 18, 184 + d], [x, 135 + d], [x + 18, 184 + d]], '#d8c79a', 1.4); oval(x, 186 + d, 23, 5, '#d9a441'); } for (let n = 0; n < 9; n++) { const u = ramp(s, 0.5 + n * 0.25, 0.9 + n * 0.25); if (u > 0) box(326 + (n % 3) * 9 - (n > 5 ? 0 : 1), lerp(120, 180 - t - Math.floor(n / 3) * 6, u), 8, 5, n % 2 ? '#e6eaf0' : '#c2c9d2', 1); } poly([[232, 184 + t], [252, 184 + t], [249, 168 + t], [235, 168 + t]], '#7a7078'); });
    },
    /** 各家一块地，中间有界石，祖孙站在自己的地上 */
    land({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 92, 17], hills: ['#a8a08c', '#98a077'], y: 186 });
      lens(v, 1, () => { flat(196, '#a9a566'); const C = ['#c9ab5e', '#8fa05a', '#b58a58', '#7f9a5a', '#d4ba70', '#a87f50']; for (let r = 0; r < 3; r++) for (let n = -6; n < 9; n++) { const y0 = 200 + r * r * 9 + r * 9, y1 = y0 + 14 + r * 13, x = (a, y) => 200 + (a - 1.5) * 92 * (0.6 + (y - 200) / 90); poly([[x(n + 0.04, y0), y0], [x(n + 0.96, y0), y0], [x(n + 0.96, y1), y1], [x(n + 0.04, y1), y1]], C[(((n * 2 + r * 5) % 6) + 6) % 6]); } for (const [x, y] of [[152, 216], [248, 216], [120, 244], [280, 244]]) box(x - 4, y - 16, 8, 18, '#d8ccb4', 2); [['elder', 46, 214, 0.42], ['woman', 64, 215, 0.38], ['grandpa', 186, 240, 0.62], ['father', 214, 241, 0.6], ['boy', 236, 242, 0.4], ['man2', 342, 214, 0.42], ['child', 360, 215, 0.28]].forEach(([w, x, y, k], n) => person(w, x, y, { k, face: n % 2 ? -1 : 1, breath: br(now, n) })); above(200, 236, 0.4, now); });
    },
    /** 从楼上的窗往下看那块地 */
    window({ now, p }) {
      const v = cam(p, now); G.wall(v, now, { time: 'dusk', vines: 1, lit: 1 });
      lens(v, 1, () => { const [x, y] = WALL.window; person('ahab', x, y + 78, { k: 0.86, face: -1, breath: br(now), nod: 0.24, h1: [18, -54], h2: [12, -54] }); box(x - 34, y + 36, 68, 8, '#d8b8a0', 1); box(x - 31, y + 44, 62, 34, '#c4a083'); glow(130, 226, 130, 0.35, '255,224,150'); });
    },
    write({ s, now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'night', seat: 'none', lamps: 0 });
      lens(v, 1, () => { glow(236, 170, 200, 0.55, '255,196,110'); G.table(170, 244, 140, { cloth: 0, food: 0 }); G.stool(150, 246); G.scroll(216, 200, 0.95, 1); for (let n = 0; n < 3; n++) G.scroll(264 + n * 13, 203, 0.5, 0, 0.5); oil(298, 204, 1.1, now); box(240, 198, 9, 8, '#5a4a40', 1); const w = Math.sin(now * 5) * 3; person('jezebel', 150, 246, { face: 1, sit: 1, seat: 26, lean: 0.22, nod: 0.22, breath: br(now), h1: [48 + w, -54], h2: [36, -48] }); limb([[150 + 50 + w, 191], [150 + 58 + w, 176]], '#e9dcc0', 2); });
    },
    /** 信使到了拿伯那座城的城门口 */
    gate({ now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 108, 16], hills: ['#a89a98', '#8f8a78'], y: 200 });
      lens(v, 1, () => { flat(228, '#c4a274'); box(290, 70, 1700, 166, '#cdb087'); for (let r = 0; r < 5; r++) for (let n = 0; n < 20; n++) if (RN[n * 3 + r] > 0.4) box(296 + n * 50 + (r % 2) * 22, 80 + r * 30, 40, 23, '#b8976c', 3); for (let n = 0; n < 40; n++) box(290 + n * 36, 56, 20, 16, '#cdb087'); box(334, 120, 62, 116, '#4a352c', 2); G.vine(40, 232, 0.8, 1, undefined, now); G.vine(-14, 232, 0.8, 1, undefined, now); poly([[-900, 268], [420, 236], [420, 252], [-900, 306]], '#e2c896'); person('elder', 316, 246, { face: -1, breath: br(now, 1), h1: [24, -52] }); const w = moving(p.x, B.p.x); person('northguard', p.x, 254, { face: 1, step: w ? now * 5 : null, breath: br(now), h1: [28, -58] }); G.scroll(p.x + 32, 192, 0.55, 0, 0.4); });
    },
    /** 她在脑子里摆好的座位：先一个，再两个 */
    plan({ s, now, p, B }) {
      const v = cam(p, now); wash(['#1a1228', '#33203c', '#55304a']);
      lens(v, 1, () => { flat(236, '#3f2838'); const two = B.at.startsWith('再找'), u = two ? 1 : ramp(s, 0.8, 1.6); glow(130, 190, 110, 0.5 * u, '255,220,150'); if (two) glow(280, 190, 120, 0.42 * ramp(s, 0.4, 1.2), '230,110,90'); stoneSeat(130, 246); person('naboth', 130, 246, { face: 1, sit: 1, seat: 24, breath: br(now) }); for (const [w, x, d] of [['rogue1', 256, 0.4], ['rogue2', 300, 1.2]]) { const q = two ? ramp(s, d, d + 0.8) : 0; if (q > 0.02) { stoneSeat(x, 246); person(w, x, 246, { face: -1, sit: 1, seat: 24, a: q > 0.95 ? 1 : q, breath: br(now, x), h1: s > 2.6 + d ? [38, -70] : null }); } } if (!two) for (let n = 0; n < 9; n++) person(['man', 'woman', 'elder'][n % 3], -30 + n * 14 - 60, 240 + (n % 2) * 4, { k: 0.7, face: 1, sit: 1, seat: 12, a: 1 }); });
    },
    /** 印按进泥里 */
    sealing({ s, now, p }) {
      const v = cam(p, now); wash(['#2a1a24', '#4f3036', '#7a4c40']);
      lens(v, 1, () => { box(-1600, 206, 3600, 900, '#6b4530'); for (let n = 0; n < 5; n++) limb([[-1600, 224 + n * 22], [1900, 224 + n * 22]], '#5a3826', 2.4); glow(300, 130, 200, 0.55, '255,196,110'); oil(330, 204, 2.6, now); poly([[90, 186], [252, 180], [262, 212], [82, 218]], '#efe0bb'); oval(88, 202, 9, 17, '#d9c295'); oval(258, 196, 9, 17, '#d9c295'); limb([[172, 183], [174, 215]], '#8a3a34', 3); const u = ramp(s, 0.8, 1.8), up = ramp(s, 3.4, 4.6), y = lerp(110, 184, u) - up * 58; oval(173, 200, 21, 9, '#8f5f42'); oval(173, 198, 18, 7, '#a8714c'); if (up > 0.02) { oval(173, 198, 12, 4.6, '#7a4c34'); limb([[165, 200], [181, 197]], '#c08a62', 1.6); for (const q of [168, 173, 178]) limb([[q, 199], [q + 3, 195.4]], '#c08a62', 1.4); }
        limb([[290, y - 74], [228, y - 34], [188, y - 14]], FOLK.jezebel.top, 30); limb([[212, y - 26], [186, y - 12]], FOLK.jezebel.skin, 17); limb([[222, y - 40], [230, y - 24]], '#f4cf7d', 6); oval(178, y - 8, 13, 11, FOLK.jezebel.skin); for (const q of [-7, 0, 7]) limb([[174 + q, y - 8], [170 + q * 0.7, y + 3]], FOLK.jezebel.skin, 6.4); box(163, y - 4, 20, 13, '#d9a441', 3); });
    },
    /** 长老们传看那封信 */
    read({ s, now, p }) {
      const v = cam(p, now); G.street(v, now, { time: 'day' });
      lens(v, 1, () => { const W = [['elder', 84, 1], ['noble', 144, 1], ['courtier2', 204, -1], ['man2', 262, -1]], q = cl((s - 0.8) / 2, 0, 3), i = Math.min(2, Math.floor(q)), u = ramp(q - i, 0.45, 0.9), hx = (n) => W[n][1] + W[n][2] * 22, at = lerp(hx(i), hx(i + 1), i + u >= 3 ? 1 : u), own = u > 0.5 ? i + 1 : i; W.forEach(([w, x, f], n) => { const has = n === own, past = n < own; person(w, x, 246 + (n % 2) * 4, { face: past ? -f : f, breath: br(now, n), nod: has ? 0.3 : past ? 0.34 : 0.05, h1: has ? [(at - x) * f, -58] : null, h2: has ? [Math.max(6, (at - x) * f - 8), -54] : null }); }); G.scroll(at, 186, 0.6, 1); });
    },
    /** 城外：门开着，路上没有人。不画 */
    outside({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [92, 134, 19], hills: ['#8f6070', '#74506a'], y: 204 });
      lens(v, 1, () => { flat(222, '#94694e'); box(250, 60, 1700, 172, '#a88068'); for (let r = 0; r < 5; r++) for (let n = 0; n < 20; n++) if (RN[n * 3 + r] > 0.4) box(256 + n * 50 + (r % 2) * 22, 72 + r * 30, 40, 23, '#93705c', 3); for (let n = 0; n < 40; n++) box(250 + n * 36, 46, 20, 16, '#a88068'); box(294, 116, 66, 118, '#33232a', 2); poly([[300, 234], [356, 234], [270, 300], [-400, 420], [-700, 360], [140, 272]], '#b98d68'); dust(256, now, 0.14, '240,200,160'); for (let n = 0; n < 7; n++) { const u = ov(now * 0.05 + n * 0.02), x = 250 - u * 420 + n * 13, y = 80 - u * 60 + (n % 3) * 11, f = Math.sin(now * 7 + n) * 4; limb([[x - 8, y - f], [x, y], [x + 8, y - f]], '#3a2434', 2); } tree(40, 236, 0.95, '#5c4a48', '#4a3a40'); });
    },
    news({ now, p, B }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'day' });
      lens(v, 1, () => { const w = moving(p.x, B.p.x); person('jezebel', 256, 246, { face: -1, breath: br(now, 1), nod: -0.03, h1: [14, -50], h2: [12, -48] }); person('servant', p.x, 248, { face: 1, step: w ? now * 5 : null, lean: w ? 0.05 : 0.36, nod: w ? 0 : 0.2, breath: br(now), h1: w ? null : [16, -46] }); });
    },
    tell({ s, now, p, B }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'day' });
      lens(v, 1, () => { const w = moving(p.jx, B.p.jx), late = B.at.startsWith('好好'); person('jezebel', p.jx, 246, { face: 1, step: w ? now * 4.6 : null, breath: br(now, 1), h1: [32, -66 - Math.sin(now * 2) * 2] }); person('ahab', IVORY.seat, IVORY.dais, { face: -1, sit: 1, seat: IVORY.sitH, breath: br(now), lean: late ? 0.02 : 0.1, nod: late ? 0.14 : -0.03, h1: late ? [26, -64] : null }); });
    },
    /** 园门开着，剪枝的刀还在墙头上 */
    knife({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 118, 18], hills: ['#94686c', '#7d6458'], y: 196 });
      lens(v, 1, () => { flat(214, '#94704a'); for (let n = -6; n < 12; n++) G.vine(n * 78 + 30, 222, 0.95, 1, undefined, now); box(-1600, 210, 1836, 100, '#a8917a'); for (let r = 0; r < 3; r++) for (let n = -20; n < 12; n++) { const x = n * 44 + (r % 2) * 20; if (x < 196) oval(x + 20, 222 + r * 24, 20, 10.6, (n + r) % 3 ? '#93806a' : '#b8a48a'); } box(-1600, 204, 1836, 8, '#c2ad90', 2); poly([[320, 330], [320, 212], [362, 204], [362, 330]], WOOD2); for (const q of [226, 262]) limb([[320, q], [362, q - 5]], '#a8843f', 4); box(362, 196, 10, 130, WOOD2); box(372, 210, 1600, 100, '#a8917a'); box(372, 204, 1600, 8, '#c2ad90', 2); poly([[236, 330], [236, 300], [320, 300], [320, 330]], '#c2996a'); pruner(128, 198, 1.5, -0.06); jar(190, 206, 0.95); leaf(84, 201, 0.9, 1.2); });
    },
    call({ s, now, p, B }) {
      const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.3 });
      lens(v, 1, () => { above(196, 246, 1, now); const u = ramp(s, 2.6, 3.6); rock(186, 250, 1.1); if (u < 0.5) { person('elijah', 196, 250, { face: 1, sit: 1, seat: 20, breath: br(now), nod: -0.2 * ramp(s, 0.4, 1.4) }); } else elijah(204, 252, { face: 1, breath: br(now), nod: -0.12, h1: [18, -56] }); if (u >= 0.5) stick(222, 252); });
    },
    /** 信、石头、亚哈：光最后停在亚哈身上 */
    whose({ s, now, p }) {
      const v = cam(p, now); wash(['#140f20', '#2a1c30', '#46303e']); const a = 1 - ramp(s, 1.8, 2.6), b = ramp(s, 1.8, 2.6) * (1 - ramp(s, 3.8, 4.6)), c = ramp(s, 3.8, 4.8);
      lens(v, 1, () => { flat(240, '#33222e'); glow(84, 206, 90, 0.2 + 0.5 * a, '255,206,130'); glow(200, 214, 90, 0.2 + 0.5 * b, '255,206,130'); glow(308, 180, 130, 0.12 + 0.6 * c, '255,232,170'); box(50, 226, 68, 16, '#6f3350', 2); G.scroll(84, 212, 1.2, 1); oval(100, 220, 7, 4.6, '#a8443c'); for (const [x, y, k] of [[176, 246, 0.7], [204, 248, 0.85], [230, 246, 0.6], [190, 234, 0.6], [214, 234, 0.6], [202, 222, 0.5]]) rock(x, y, k, '#b3a08c', '#8c7a6a'); person('ahab', 308, 248, { k: 1.05, face: -1, breath: br(now), nod: 0.24 * c }); if (c > 0.02) above(308, 246, 0.6 * c, now); });
    },
    dogs({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 36, 11], hills: ['#28305a', '#20274b'], y: 200 });
      lens(v, 1, () => { flat(228, '#35304a'); box(-1600, 92, 1760, 142, '#474260'); for (let r = 0; r < 4; r++) for (let n = -8; n < 4; n++) if (RN[(n + 8) * 4 + r] > 0.4 && n * 50 < 106) box(n * 50, 100 + r * 32, 42, 23, '#3c3754', 3); for (let n = -20; n < 5; n++) box(n * 36, 78, 20, 16, '#474260'); poly([[-900, 268], [900, 244], [1900, 244], [1900, 274], [-900, 306]], '#474060'); const u = Math.sin(now * 0.16) * 14; dog(150 + u, 262, 1.5, now, 1, '#1c1628'); dog(246 + u, 256, 1.25, now + 1, 1, '#241c30'); dog(66 + u, 254, 1.1, now + 2, 1, '#241c30'); });
    },
    /** 从前两家王：翻倒的座位、掉在地上的冠 */
    fallen({ now, p }) {
      const v = cam(p, now); wash(['#1a1626', '#3a2c3c', '#5a4448']);
      lens(v, 1, () => { flat(234, '#4a3a40'); poly([[170, -300], [250, -300], [330, 250], [90, 250]], 'rgba(255,226,170,.08)'); const chair = (x, y, r, k) => put(x, y, k, () => { box(-22, -30, 44, 30, '#7a6458', 2); box(12, -96, 11, 96, '#8a7264', 3); box(-24, -36, 48, 7, '#5f2a44', 2); }, r); chair(96, 250, -1.35, 1); chair(322, 252, 1.4, 1); G.crown(178, 254, 1.05, 0.5); G.crown(246, 258, 0.95, -2.5); for (let n = 0; n < 12; n++) box(20 + RN[n] * 360, 244 + RN[n + 20] * 22, 8 + RN[n + 40] * 12, 4, '#5f4c4e', 1); for (let n = 0; n < 18; n++) { const u = ov(RN[n] + now * 0.03); oval(120 + RN[n + 30] * 170, 20 + u * 220, 1.2, 1.2, 'rgba(255,236,200,.4)'); } });
    },
    /** 耶斯列的城墙下；楼上的灯灭了 */
    foot({ s, now, p }) {
      const v = cam(p, now); G.wall(v, now, { time: 'night', vines: 1, lit: 1 - ramp(s, 2.4, 3.4) });
      lens(v, 1, () => { const [x, y] = WALL.window; if (s < 3) person('jezebel', x, y + 78, { k: 0.86, face: -1, breath: br(now), a: 1 - ramp(s, 2.2, 3) }); box(x - 34, y + 36, 68, 8, '#4c5276', 1); box(x - 31, y + 44, 62, 34, '#444a6c'); dog(278 + Math.sin(now * 0.2) * 10, 262, 1.1, now, -1, '#1c1628'); });
    },
    idol({ now, p }) {
      const v = cam(p, now); wash(['#241527', '#4a2a35', '#7a4438']);
      lens(v, 1, () => { box(-1600, 236, 3600, 900, '#4a3032'); for (const x of [-160, 20, 380, 560]) { box(x - 14, 0, 28, 238, '#6a4a48'); box(x - 20, 226, 40, 12, '#7d5a54'); } box(250, 206, 86, 32, '#80605a', 2); put(293, 206, 1, () => { box(-11, -86, 22, 86, '#c9943c', 4); box(3, -86, 8, 86, '#a5742a', 3); oval(0, -96, 13, 15, '#c9943c'); limb([[-10, -66], [-22, -44], [-8, -30]], '#a5742a', 6); poly([[-13, -102], [0, -122], [13, -102]], '#e0b25a'); }); for (const x of [238, 346]) { limb([[x, 240], [x, 196]], '#80605a', 5); S.blaze(x, 197, 18, 26, now); } G.bowing('ahab', 150, 248, 1); person('jezebel', 92, 246, { face: 1, breath: br(now), h1: [35, -56 - Math.sin(now * 1.6) * 2] }); });
    },
    tear({ s, now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'dusk', seat: 'none' }); const u = ramp(s, 0.9, 1.5);
      lens(v, 1, () => { person('ahab', 200, 248, { k: 1.08, face: -1, breath: br(now), nod: 0.24, lean: 0.06, h1: [lerp(10, 24, u), lerp(-74, -66, u)], h2: [lerp(8, -14, u), lerp(-74, -66, u)] }); if (u > 0.05) { put(200, 248, 1.08, () => { poly([[-3 - 5 * u, -86], [3 + 5 * u, -86], [2 + 3 * u, -66], [1, -50], [-2 - 3 * u, -66]], '#94603d'); poly([[lerp(4, 14, u), -80], [lerp(6, 25, u), -68], [lerp(5, 20, u), -52], [4, -56]], PURPLE); poly([[lerp(-4, -10, u), -82], [lerp(-6, -17, u), -68], [lerp(-4, -13, u), -54], [-4, -58]], PURPLE2); for (const q of [-1, 1]) limb([[q * 3, -52], [q * 6 * u, -66], [q * 8 * u, -84]], '#8a5fa0', 1.8); }, 0, -1); } });
    },
    sack({ now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'night', seat: 'none', lamps: 0 });
      lens(v, 1, () => { oil(84, 246, 1.1, now); poly([[252, 256], [264, 242], [286, 246], [304, 238], [330, 248], [344, 258]], PURPLE); poly([[286, 246], [304, 238], [330, 248], [344, 258], [300, 258]], PURPLE2); G.crown(318, 240, 0.8, 0.3); person('ahabsack', 196, 252, { face: -1, sit: 1, seat: 12, lean: 0.4, nod: 0.5, breath: br(now), h1: [24, -26], h2: [20, -24] }); });
    },
    /** 端来的饭放在地上，没有动 */
    tray({ now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'night', seat: 'none', lamps: 0 });
      lens(v, 1, () => { glow(200, 220, 150, 0.4, '255,196,110'); oval(172, 252, 40, 7, '#a8843f'); oval(172, 250, 36, 5.4, '#d9a441'); for (const u of [-18, -4]) { oval(172 + u, 246, 12, 5, '#b8743a'); oval(172 + u, 244.4, 11, 4, '#d9994f'); } for (const [a, b] of [[14, 0], [20, -2], [17, -6]]) oval(172 + a, 246 + b, 4, 4, '#6b2f66'); G.cup(204, 252, 1.1); person('ahabsack', 266, 254, { face: 1, sit: 1, seat: 12, lean: 0.34, nod: 0.44, breath: br(now), h1: [24, -26], h2: [20, -24] }); });
    },
    slow({ now, p, B }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'day', seat: 'none' });
      lens(v, 1, () => { for (const x of [286, 330]) person('northguard', x, 246, { face: -1, breath: br(now, x), h1: [18, -60] }); const w = moving(p.x, B.p.x); person('ahabsack', p.x, 250, { face: 1, step: w ? now * 1.9 : null, lean: 0.2, nod: 0.46, breath: br(now), h1: [12, -46], h2: [10, -44] }); });
    },
    again({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'night', dry: 0.3 });
      lens(v, 1, () => { above(196, 246, 1, now); elijah(196, 252, { face: 1, breath: br(now), nod: -0.16, h1: [18, -56] }); stick(214, 252); });
    },
    /** 亚哈的儿子 */
    son({ now, p }) {
      const v = cam(p, now); G.ivory(v, now, { time: 'dawn' });
      lens(v, 1, () => { person('prince', 208, 248, { face: 1, breath: br(now), h1: [24, -56] }); person('ahabsack', 116, 250, { face: 1, breath: br(now, 1), nod: 0.24, lean: 0.12 }); });
    },
    /** 远处的乌云停在王宫后面 */
    cloud({ now, p }) {
      const v = cam(p, now); G.wall(v, now, { time: 'dawn', vines: 1, lit: 0 });
      lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-70 + n * 28 + Math.sin(now * 0.2 + n) * 3, 74 + Math.sin(n * 2.3) * 13, 36, 20, n % 2 ? '#4a4056' : '#584c62'); if (Math.sin(now * 1.3) > 0.96) glow(110, 80, 120, 0.5, '230,226,255'); });
    },
    ripe({ now, p }) {
      const v = cam(p, now); G.wall(v, now, { time: 'day', vines: 1 });
      lens(v, 1, () => { G.vine(124, 262, 1.5, 1, undefined, now); G.vine(48, 258, 1.2, 1, undefined, now); for (let n = 0; n < 9; n++) oval(96 + RN[n] * 64, 262 + RN[n + 20] * 6, 3, 2.6, '#5a2856'); leaf(150, 265, 0.7, 1.4, '#a8924a'); });
    },
    /** 王袍挂在架上，他换了兵的衣服 */
    guise({ now, p }) {
      const v = cam(p, now); wash(['#3a2c2a', '#5f463a', '#8a6648']);
      lens(v, 1, () => { flat(236, '#6f523c'); for (let n = -10; n < 16; n++) poly([[n * 70, -300], [n * 70 + 34, -300], [n * 60 + 50, 236], [n * 60 + 18, 236]], 'rgba(40,24,20,.16)'); poly([[292, 236], [308, 70], [366, 70], [386, 236]], '#e9b878'); for (let n = 0; n < 5; n++) { limb([[306 + n * 16, 236], [306 + n * 16, 156]], '#5a3d2c', 1.8); S.soldier(306 + n * 16, 234, 1.5, '#8c3a34', '#a0653f'); } limb([[104, 250], [104, 134]], WOOD2, 5); limb([[74, 146], [134, 146]], WOOD2, 5); poly([[74, 146], [134, 146], [142, 236], [66, 236]], PURPLE); poly([[104, 146], [134, 146], [142, 236], [112, 236]], PURPLE2); limb([[66, 235], [142, 235]], '#f4cf7d', 3); limb([[80, 178], [128, 178]], '#f0b451', 7); G.crown(104, 135, 1.05); person('ahabwar', 210, 250, { face: 1, breath: br(now), h1: [22, -98 + Math.sin(now * 1.4) * 1.5], nod: 0.06 }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
