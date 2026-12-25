// 《路加福音》第 16 章，「讲成故事」的写法：快要丢差事的管家替自己找后路；爱钱的法利赛人笑出了声；财主和躺在他大门口的拉撒路隔着一道深渊。
// 耶稣和使者只画光；比方里的人都画。账房、财主的大门口、深渊两边都写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  circle: { ...C0, laugh: 0, turn: 0, eye: 0 }, office: { ...C0, mode: 0, x: 130, write: 0, tell: 0 }, outside: { ...C0, look: 0, up: 0 }, door: { ...C0 }, praise: { ...C0, u: 0 }, tents: { ...C0 },
  lamb: { ...C0, u: 0, flock: 0 }, masters: { ...C0, u: 0, pull: 0 }, river: { ...C0 }, sky: { ...C0, u: 0 }, parted: { ...C0, u: 0 },
  gate: { ...C0, rich: 366, dog: 0, empty: 0, rise: 0 }, grave: { ...C0 }, chasm: { ...C0, up: 0, reach: 0, lit: 0 }, table: { ...C0 }, read: { ...C0 }, home: { ...C0, x: -60 },
}, [
  ['这一回，耶稣是对门徒讲的', 'circle', 7, { cx: 200, cy: 152, z: 0.95 }],
  ['有一个财主，他有一个管家', 'office', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['有人到财主那里告状', 'office', 6, { tell: 1, cx: 300, cy: 158, z: 1.7 }],
  ['我听到的关于你的这件事', 'office', 6, { tell: 0, mode: 1, cx: 214, cy: 158, z: 1.4 }],
  ['管家退到院子里，一个人站着', 'outside', 7, { cx: 190, cy: 154, z: 1.1 }],
  ['他看看自己的手，又白又软', 'outside', 5, { look: 1, cx: 188, cy: 180, z: 2.7 }],
  ['他看看街边伸着手的乞丐', 'outside', 6, { look: 0, cx: 116, cy: 178, z: 1.7 }],
  ['账还没有交，钥匙今天还在', 'outside', 5, { cx: 182, cy: 204, z: 3.4 }],
  ['他忽然抬起头', 'outside', 5, { up: 1, cx: 180, cy: 156, z: 2 }],
  ['他把欠债的人一个一个叫来', 'office', 7, { mode: 2, cx: 200, cy: 152, z: 1.05 }, { mode: 2 }],
  ['拿你的借据，快坐下', 'office', 6, { cx: 214, cy: 190, z: 2.2 }],
  ['那人看看他，又看看借据', 'office', 6, { write: 1, cx: 186, cy: 200, z: 3 }],
  ['你呢，你欠多少', 'office', 6, { mode: 3, cx: 204, cy: 164, z: 1.6 }, { mode: 3 }],
  ['他们出门的时候，都拉着他的手', 'door', 6, { cx: 200, cy: 160, z: 1.4 }],
  ['这件事传到了主人耳朵里', 'praise', 6, { cx: 200, cy: 152, z: 1.05 }],
  ['他却夸奖了这个不义的管家', 'praise', 6, { u: 1, cx: 230, cy: 158, z: 1.8 }],
  ['门徒你看我，我看你', 'circle', 6, { eye: 1, cx: 20, cy: 176, z: 1.9 }],
  ['好让钱财用完的时候', 'tents', 7, { cx: 200, cy: 146, z: 1 }],
  ['托一个孩子看一只羊羔', 'lamb', 8, { u: 1, cx: 210, cy: 160, z: 1.25 }],
  ['第二年，那人把一整群羊', 'lamb', 6, { flock: 1, cx: 210, cy: 158, z: 1 }],
  ['又好比一个仆人。早上', 'masters', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['他往东走几步，西边喊得更响', 'masters', 7, { u: 1, pull: 0.6, cx: 200, cy: 160, z: 1.7 }],
  ['没有一个仆人能服事两个主人', 'masters', 6, { pull: 1, cx: 200, cy: 176, z: 2.5 }],
  ['你们不能又服事上帝', 'circle', 5, { eye: 0, cx: 130, cy: 154, z: 1.5 }],
  ['圈子外面有人笑出了声', 'circle', 6, { laugh: 1, cx: 400, cy: 154, z: 1.5 }],
  ['耶稣转向他们', 'circle', 6, { turn: 1, cx: 250, cy: 152, z: 1.1 }],
  ['笑声停在了半截', 'circle', 5, { laugh: 0, cx: 388, cy: 158, z: 2.3 }],
  ['他们一辈子都在读律法', 'river', 7, { cx: 190, cy: 152, z: 1.05 }],
  ['天地消失，也比律法的一笔一画', 'sky', 7, { u: 1, cx: 200, cy: 150, z: 1.2 }],
  ['他说到了休妻', 'parted', 7, { u: 1, cx: 200, cy: 158, z: 1.2 }],
  ['没有人再笑了。耶稣又讲起', 'circle', 5, { cx: 240, cy: 152, z: 1 }],
  ['有一个财主，穿着紫色袍子和细麻布', 'gate', 7, { cx: 300, cy: 158, z: 1.6 }],
  ['他家的大门口躺着一个人', 'gate', 7, { cx: 190, cy: 152, z: 0.95 }],
  ['这个人叫拉撒路', 'gate', 5, { cx: 134, cy: 206, z: 2.4 }],
  ['门里，菜一盘接一盘', 'gate', 6, { cx: 262, cy: 172, z: 1.9 }],
  ['要是能有一块饼掉下来就好了', 'gate', 6, { cx: 158, cy: 196, z: 2 }],
  ['财主天天从这扇门进出', 'gate', 8, { rich: 40, cx: 150, cy: 162, z: 1.35 }],
  ['停下来的只有狗', 'gate', 6, { dog: 1, rich: -170, cx: 110, cy: 204, z: 2.3 }],
  ['有一天早上，门口空了', 'gate', 6, { empty: 1, dog: 0, cx: 150, cy: 180, z: 1.3 }, { empty: 1, dog: 0 }],
  ['那穷人死了，被天使带到', 'gate', 8, { rise: 1, cx: 170, cy: 100, z: 1 }],
  ['财主也死了，被埋葬了', 'grave', 6, { cx: 220, cy: 156, z: 1.15 }],
  ['财主到了阴间，受着折磨', 'chasm', 8, { up: 1, cx: 200, cy: 146, z: 0.92 }],
  ['那个人他认得，就是他家门口', 'chasm', 6, { cx: 344, cy: 116, z: 2.2 }],
  ['祖宗亚伯拉罕啊，可怜我吧', 'chasm', 7, { reach: 1, cx: 70, cy: 168, z: 1.9 }],
  ['孩子，你要想一想', 'chasm', 6, { cx: 330, cy: 122, z: 1.7 }],
  ['还隔着一道很大的深渊', 'chasm', 7, { cx: 200, cy: 170, z: 1.3 }],
  ['从前，他和拉撒路中间', 'gate', 7, { rich: 236, rise: 0, empty: 0, dog: 0, cx: 196, cy: 176, z: 1.7 }, { rich: 300, rise: 0, empty: 0, dog: 0 }],
  ['财主想起了家里的人', 'chasm', 6, { reach: 0.4, cx: 76, cy: 176, z: 2.4 }],
  ['那张桌子还摆着。五个兄弟', 'table', 7, { cx: 190, cy: 154, z: 1 }],
  ['让他去郑重地警告他们', 'table', 6, { cx: 60, cy: 160, z: 1.7 }],
  ['他们有摩西和众先知', 'read', 7, { cx: 240, cy: 160, z: 1.2 }],
  ['财主急了', 'chasm', 6, { reach: 1, cx: 86, cy: 160, z: 1.5 }],
  ['就算有人从死里复活，他们也不会', 'chasm', 7, { reach: 0, cx: 230, cy: 140, z: 1.05 }],
  ['故事到这里就完了', 'circle', 5, { cx: 220, cy: 150, z: 0.9 }],
  ['天快黑了，听的人慢慢散了', 'home', 7, { x: 40, cx: 110, cy: 154, z: 1.1 }],
  ['有人家的门口，也坐着', 'home', 6, { x: -60, cx: 206, cy: 194, z: 2.1 }],
]);
export const BEATS = ROWS;

const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  steward: robe(FOLK.josephn, '#3f8a86', '#2e6a67', { sash: '#e0a84a', beard: '#2a1c1a', hair: '#2a1c1a', skin: '#b57c55' }), lord: robe(FOLK.boaz, '#a8683f', '#83502f', { turban: '#f0e2c0', wrap: undefined, sash: '#f0b451', edge: '#f4cf7d', beard: '#8a8078', hair: '#8a8078' }), teller: robe(FOLK.brother2, '#8a8f6a', '#6b6f50'),
  oiler: robe(FOLK.brother, '#7f8f3f', '#626f2e', { sash: '#e6d8b4' }), miller: robe(FOLK.man2, '#d0b070', '#ab8d50', { wrap: '#f1e6cc', band: '#8a5a34' }), east: robe(FOLK.elder, '#f1ead8', '#cfc6ae', { sash: '#4f7ab0', wrap: '#fbf5e6', band: '#4f7ab0' }), west: robe(FOLK.haman, '#8f6a1f', '#6f5016', { sash: '#f4cf7d', turban: '#e0b04a' }),
  purser: robe(GOSPEL_FOLK.scribe2, '#4a6a8f', '#38526f', { sash: '#f0c46a', edge: '#f4cf7d', wrap: '#f1ead8', band: '#f0c46a' }), sent: robe(FOLK.woman, '#9a8fb0', '#766c8a', { wrap: '#d9d0e6', band: '#766c8a' }), husband: robe(FOLK.brother, '#a0603f', '#7c482e'),
  dives: robe(FOLK.ahab, '#6f2f8f', '#53216d', { crown: 0, turban: '#f3ead6', sash: '#f4cf7d', edge: '#f4cf7d', beard: '#3a2a22', hair: '#3a2a22' }), poor: robe(FOLK.man, '#a39a86', '#7f7766', { sash: '#6b6354', edge: '#a39a86', gown: 0, beard: '#4a3a30' }), eased: robe(FOLK.man, '#f1ead8', '#d3cbb5', { sash: '#e0b860', beard: '#4a3a30' }),
  bro1: robe(FOLK.brother, '#7a3f8f', '#5c2e6d', { edge: '#f4cf7d', sash: '#f0c46a' }), bro2: robe(FOLK.brother2, '#9a4f7f', '#773a61', { edge: '#f4cf7d', sash: '#f0c46a', beard: undefined }), bro3: robe(FOLK.reuben, '#5f4a9a', '#483777', { edge: '#f4cf7d', sash: '#f0c46a' }), bro4: robe(FOLK.simeon, '#a8503f', '#83392c', { edge: '#f4cf7d', sash: '#f0c46a' }), bro5: robe(FOLK.isaac, '#8f6fae', '#6e5489', { edge: '#f4cf7d', sash: '#f0c46a' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, tree, sheep, rock, bush } = S, { tone } = X, { loaf, block, crowd, scroll } = X.A;
  const rim = (a, c = LIGHT.rim) => ({ rim: a, rimC: c }), low = { sit: 1, seat: 10, legs: 'cross' }, frac = (x) => ((x % 1) + 1) % 1;
  const keys = (x, y, k = 1, now = 0) => put(x, y, k, () => { g.beginPath(); g.arc(0, 0, 4.6, 0, 7); g.strokeStyle = '#e9c878'; g.lineWidth = 1.6; g.stroke(); for (const n of [-1, 0, 1]) { const a = n * 0.42 + Math.sin(now * 2 + n) * 0.06, ex = Math.sin(a) * 19, ey = 4 + Math.cos(a) * 16; limb([[Math.sin(a) * 5, 4], [ex, ey]], '#c9973f', 2.2); limb([[ex, ey - 1], [ex + 4, ey - 1]], '#c9973f', 2); limb([[ex - 1, ey - 5], [ex + 3, ey - 5]], '#c9973f', 1.8); } });
  const bag = (x, y, k = 1) => put(x, y, k, () => { poly([[-5, -10], [5, -10], [10, 2], [6, 10], [-6, 10], [-10, 2]], '#c98a3c'); limb([[-6, -10], [6, -10]], '#7a4a24', 2.6); limb([[0, -10], [0, -16]], '#7a4a24', 2); limb([[-4, 2], [3, 5]], '#e6b468', 1.6); });
  const dish = (x, y, k = 1) => put(x, y, k, () => { poly([[-13, -8], [13, -8], [7, 0], [-7, 0]], '#d9a54a'); for (let n = 0; n < 6; n++) oval(-8 + n * 3.2, -9 - (n % 2) * 2.4, 3, 2.8, n % 2 ? '#7a8f4a' : '#8f3f5a'); });

  const circle = ({ now, p }) => {
    const v = cam(p, now), t = Math.sin(now * 1.3), L0 = p.laugh, ha = L0 * Math.sin(now * 9); X.road(v, now, { time: 'day' }); lens(v, 1, () => {
      X.olive(320, 236, 1.7, now); X.jesus(130, 250, now, { bright: 1.1, lean: p.turn > 0.5 ? 0.12 : -0.1 }); const e = p.eye > 0.5; person('peter', 62, 246, { ...low, ...rim(0.3), face: 1, nod: -0.1 }); person('john', 20, 252, { ...low, ...rim(0.3), face: 1, nod: e ? 0.08 : -0.1, h1: e ? [26, -44 + t * 2] : undefined }); person('andrew', -22, 248, { ...low, face: 1, nod: e ? 0.02 : -0.1 }); person('levi', 96, 266, { ...low, face: e ? -1 : 1, ...rim(0.4) });
      person('taxman', 202, 262, { ...low, face: -1, ...rim(0.5) }); person('magdalene', 246, 256, { ...low, face: -1 }); person('woman2', 286, 264, { ...low, face: -1 });
      person('purser', 372, 252, { face: -1, lean: -0.1 * L0 + ha * 0.02, nod: -0.14 * L0 + ha * 0.04 + (p.turn > 0.5 ? 0.14 * (1 - L0) : 0), h1: L0 > 0.4 ? [18, -60 + ha * 2] : [13, -44] });
      person('pharisee', 412, 254, { face: -1, lean: -0.06 * L0 - ha * 0.02, h1: [8, -54], h2: [12, -50] }); person('scribe', 450, 252, { face: -1, lean: 0.06 * L0, h1: L0 > 0.4 ? [26, -72 - ha * 2] : [8, -54] });
    });
  };

  /** 账房：墙上一格格的卷子，桌子在中间，门在左。mode 0 财主与管家 · 1 问话 · 2 欠油的 · 3 欠麦子的 */
  const office = ({ now, p }) => {
    const v = cam(p, now), m = p.mode, t = Math.sin(now * 1.5), deal = m > 1.5; S.wash(deal ? ['#7f6654', '#94785f'] : ['#c4a47c', '#cfae84']); lens(v, 1, () => {
      box(-1500, -200, 3400, 212, '#5f4030'); box(-1500, 178, 3400, 70, deal ? '#6b5040' : '#a07c58'); flat(236, deal ? '#5f4636' : '#8f6c4c'); poly([[60, 246], [370, 246], [420, 284], [10, 284]], '#3f5f7a'); limb([[14, 280], [416, 280]], '#e0b060', 2);
      box(-62, 84, 66, 156, '#4a3024', 3); if (deal) { box(-54, 92, 50, 148, '#7a5038'); for (const y of [120, 200]) limb([[-52, y], [-8, y]], '#4a3024', 4); box(-46, 156, 26, 5, '#c9a04a', 1); } else box(-54, 92, 50, 148, '#e6dcb4');
      box(110, 40, 170, 96, '#5f4030', 3); for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) { box(116 + n * 27, 46 + r * 30, 23, 25, '#3a2720'); for (let q = 0; q < 3; q++) oval(121 + n * 27 + q * 6.4, 66 + r * 30 - (q % 2) * 7, 3.6, 3.6, (n + r + q) % 3 ? '#e6d3a4' : '#c9b07c'); }
      for (const [x, k] of [[340, 1.1], [376, 1.25], [414, 1.05]]) jar(x, 244, k); if (deal) { oil(306, 92, 1.3, now); box(290, 93, 34, 5, '#4a3024'); } else { box(312, 60, 60, 60, '#a9d3dc', 2); for (const x of [332, 352]) limb([[x, 60], [x, 120]], '#5f4030', 3); }
      if (!deal) {
        person('steward', p.mode > 0.5 ? 146 : p.x, 256, { nod: 0.14 + 0.18 * cl(m), h1: m > 0.5 ? [15, -46] : [22, -50] }); keys(m > 0.5 ? 152 : p.x + 6, 212, 0.8, now); if (m < 0.5) scroll(p.x + 27, 204, 0.55, 0.7);
        person('lord', 296, 254, { face: -1, k: 1.04, lean: 0.06 * m, h1: m > 0.5 ? [36, -74 + t * 3] : [16, -50] }); if (p.tell > 0.03 && m < 0.6) person('teller', lerp(440, 334, p.tell), 254, { face: -1, lean: 0.16 * p.tell, step: p.tell < 0.97 ? now * 5 : null, h1: [22, -86 + t * 2] });
      } else {
        const a = m < 2.5, who = a ? 'oiler' : 'miller', w = p.write; person(who, 158, 252, { sit: a ? 1 : 0, seat: 15, lean: a ? 0.12 + 0.14 * w : 0.05, nod: a ? 0.12 + 0.24 * w : 0.1, h1: a ? (w > 0.4 ? [36 + Math.sin(now * 6) * 1.6, -36] : [30, -34]) : [30, -56 + t * 2] }); if (a) box(142, 238, 32, 20, '#6b4a34', 3);
        person('steward', 262, 250, { face: -1, lean: 0.14, nod: 0.12, h1: [40, a ? -40 : -50], h2: [30, -34] }); keys(256, 205, 0.8, now); X.A.table(210, 266, 110); put(206, 240, 1, () => { poly([[-24, 2], [-15, -7], [24, -7], [17, 2]], '#f3e6c2'); for (let n = 0; n < 3; n++) limb([[-15 + n * 2.6, -0.4 - n * 2], [8 + n * 2, -0.4 - n * 2]], 'rgba(100,70,50,.5)', 0.9); }); if (a && w > 0.3) { const q = Math.sin(now * 6) * 1.6; limb([[194 + q, 236], [202 + q, 214]], '#4a3024', 2.2); }
        jar(246, 243, 0.32, '#3a2a3a'); if (a) { jar(98, 258, 1.05, '#8f8a4a'); jar(72, 262, 0.95, '#7a7540'); } else for (const [x, y] of [[96, 260], [66, 264], [80, 242]]) { poly([[x - 17, y], [x - 19, y - 16], [x - 9, y - 28], [x + 9, y - 28], [x + 19, y - 16], [x + 17, y]], '#d9c08c'); limb([[x - 8, y - 27], [x + 8, y - 27]], '#8a6a44', 3); }
      }
    });
  };

  /** 财主的大门口：门里在开席，拉撒路躺在门外左边 */
  const gate = ({ now, p, B }) => {
    const v = cam(p, now), t = Math.sin(now * 1.4), em = p.empty > 0.5, time = em ? 'dawn' : 'day', T = (c) => tone(c, time); sky(time, v, now, { sun: em ? null : [40, 40, 17], hills: [T('#b7a894'), T('#a5917a')] }); lens(v, 1, () => {
      for (let n = 0; n < 6; n++) block(-560 + n * 92, 224, 80, 52 + RN[n] * 34, { time, seed: n * 2, door: 1 }); flat(224, T('#cdb086')); for (let n = 0; n < 30; n++) oval(-400 + RN[n] * 1100, 240 + RN[n + 30] * 50, 8, 2, 'rgba(120,86,56,.18)');
      // 高墙与大门
      box(176, 40, 420, 200, T('#efe2c6')); box(168, 30, 436, 14, T('#c9a878'), 2); for (let n = 0; n < 22; n++) box(190 + RN[n] * 380, 56 + RN[n + 22] * 60, 22, 3, 'rgba(120,80,50,.16)', 1);
      g.beginPath(); g.moveTo(206, 240); g.lineTo(206, 130); g.arc(272, 130, 66, Math.PI, 0); g.lineTo(338, 240); g.closePath(); g.fillStyle = T('#b8884a'); g.fill(); g.save(); g.beginPath(); g.moveTo(216, 240); g.lineTo(216, 130); g.arc(272, 130, 56, Math.PI, 0); g.lineTo(328, 240); g.closePath(); g.clip(); box(200, 40, 150, 210, em ? '#7a6078' : '#a86a4a'); if (!em) { glow(272, 150, 100, 0.7); limb([[272, 60], [272, 96]], '#5f3a24', 1.6); oil(272, 106, 1.1, now); for (const x of [226, 318]) poly([[x - 16, 60], [x + 16, 60], [x + 8, 150], [x - 8, 190], [x - 14, 240], [x - 20, 240]], '#6f2f8f'); person('bro1', 250, 228, { k: 0.78, sit: 1, seat: 14, h1: [26, -48 + t * 5] }); person('bro4', 306, 228, { k: 0.78, face: -1, sit: 1, seat: 14, h1: [26, -44 - t * 5] }); box(238, 212, 76, 6, '#8a5a34', 2); dish(262, 212, 0.8); dish(292, 212, 0.8); const sx = 208 + ((now * 22) % 150); person('servant', sx, 238, { k: 0.84, step: now * 5, h1: [22, -72] }); dish(sx + 19, 177, 1); loaf(sx + 19, 172, 0.7); } else { box(200, 40, 73, 210, '#7a5038'); box(275, 40, 70, 210, '#7a5038'); for (const y of [120, 200]) limb([[216, y], [328, y]], '#54362a', 5); } g.restore();
      box(200, 238, 146, 9, T('#d9c49a'), 1); for (const x of [192, 354]) { X.A.pillar(x, 242, 130, 17, '#f1e8d2', time); } for (const x of [400, 470]) S.palm(x, 246, 1, now);
      // 草席和人
      X.A.matt(122, 262, 1.25, 0, time); const lz = !em && p.rise < 0.02; const near = p.rich < 210 && p.rich > 60;
      if (lz) { person('poor', 100, 258, { sit: 1, seat: 8, legs: 'cross', lean: 0.12, nod: near ? -0.28 : 0.06 + t * 0.03, h1: near || p.z > 1.95 ? [30, -34 + t] : [22, -18] }); for (const [a, b] of [[94, 224], [111, 224], [90, 244], [116, 248], [104, 236]]) oval(a, b, 2.2, 1.8, '#a8503f'); limb([[70, 262], [62, 180]], '#8a5a34', 3); poly([[142, 258], [160, 258], [156, 265], [146, 265]], '#8a5a34'); }
      const rx = p.rich, st = going(p, B, 'rich', now, 5); if (!em && rx > -165) { const by = rx < 200 && rx > 50; person('dives', rx, by ? 274 : lerp(246, 274, ramp(-rx, -240, -190)), { k: 1.06, face: B.p.rich < 366 ? -1 : 1, step: st, nod: by ? -0.12 : -0.05, h1: by ? [10, -30] : [15, -52], h2: by ? [16, -34] : undefined }); }
      if (p.dog > 0.02) for (const [ox, f, o, c, y] of [[lerp(-60, 58, p.dog), 1, 0, '#b08050', 268], [lerp(260, 148, p.dog), -1, 2, '#6f5a4a', 270]]) put(ox, y, 1, () => { const w = p.dog < 0.97 ? Math.sin(now * 9 + o) * 6 : 0, hd = p.dog > 0.9 ? Math.sin(now * 5 + o) * 1.6 : 0; for (const [u, q] of [[-14, w], [-9, -w], [10, -w], [15, w]]) limb([[u, -16], [u + q, 0]], c, 4); oval(0, -21, 20, 8, c); limb([[14, -23], [24, -30 + hd]], c, 8); oval(27, -31 + hd, 7, 5.4, c); limb([[30, -30 + hd], [38, -27 + hd]], c, 5); poly([[23, -34 + hd], [20, -26 + hd], [27, -31 + hd]], '#4a3a30'); limb([[-19, -23], [-30, -32 + Math.sin(now * 8 + o) * 4]], c, 3.4); }, 0, f);
      if (p.rise > 0.01) { const u = p.rise, y = lerp(230, 96, u), x = lerp(116, 170, u); glow(x, y - 40, 150, 0.6); X.angel(x - 40, y + 14, now, { h: 92 }); X.angel(x + 42, y + 14, now + 1, { h: 92 }); person('eased', x, y, { k: 0.86, sit: 1, seat: 12, lean: -0.1, nod: 0.2, ...rim(0.6, '236,242,255') }); }
    });
  };

  const chasm = ({ now, p }) => {
    const v = cam(p, now), t = Math.sin(now * 1.4), r = p.reach; S.wash(['#1a1026', '#2c1428', '#4a1c22']); lens(v, 0.8, () => { glow(420, 60, 330, 0.85, '255,226,160'); glow(380, 110, 200, 0.6, '255,240,200'); });
    lens(v, 1, () => {
      // 那一边：高处，有光、有树、有水
      poly([[288, 172], [310, 158], [360, 152], [1900, 140], [1900, 1100], [330, 1100], [318, 300], [304, 220]], '#6f8a5a'); poly([[288, 172], [310, 158], [360, 152], [1900, 140], [1900, 150], [366, 162], [316, 168], [298, 184]], '#a9c07a'); poly([[298, 184], [330, 190], [348, 300], [344, 1100], [330, 1100], [318, 300], [304, 220]], '#5a5048'); X.olive(420, 156, 1.05, now); S.palm(486, 152, 0.8, now); limb([[440, 158], [476, 170], [470, 200], [496, 240]], '#8fc4d4', 9);
      person('abraham', 340, 156, { k: 0.8, face: -1, sit: 1, seat: 14, nod: 0.06, h1: [14, -40] }); rock(343, 158, 0.6); person('eased', 366, 157, { k: 0.76, face: -1, sit: 1, seat: 11, lean: 0.24, nod: 0.12 }); limb([[347, 122], [360, 126]], '#e9dcc0', 7);
      // 这一边：焦黑的石头和火
      poly([[-1500, 236], [60, 236], [128, 244], [150, 262], [142, 320], [160, 1100], [-1500, 1100]], '#2a1a20'); limb([[-1500, 236], [60, 236], [128, 244], [150, 262]], '#8a3a2a', 3); for (const [x, k] of [[-60, 1.8], [-150, 2.4], [16, 1]]) rock(x, 240, k, '#3a2229', '#241519'); for (const [x, w, h] of [[-104, 34, 34], [-20, 26, 24], [44, 20, 15], [124, 18, 13]]) S.blaze(x, 242, w, h, now, 0.85);
      for (let n = 0; n < 14; n++) { const u = frac(now * 0.18 + RN[n]); oval(-140 + RN[n + 20] * 300 + Math.sin(now + n) * 6, 240 - u * 190, 1.4, 1.4, `rgba(255,170,90,${0.8 * (1 - u)})`); }
      // 深渊
      const q = g.createLinearGradient(0, 210, 0, 330); q.addColorStop(0, 'rgba(8,4,14,0)'); q.addColorStop(1, 'rgba(8,4,14,.95)'); poly([[150, 262], [300, 200], [330, 330], [344, 700], [150, 700], [142, 320]], q); for (let n = 0; n < 4; n++) { const x = 170 + frac(now * 0.03 + n / 4) * 130; oval(x, 270 + n * 9, 60, 7, 'rgba(120,80,110,.16)'); }
      person('dives', 84, 248, { sit: 0.0, lean: 0.06 + 0.12 * r, nod: -0.32 * p.up + 0.3 * (1 - p.up) + (r > 0.2 && r < 0.6 ? 0.55 : 0), h1: r > 0.6 ? [32, -84 + t * 2] : r > 0.2 ? [12, -60] : [14, -44], h2: r > 0.6 ? [24, -72 - t * 2] : undefined, ...rim(0.35, '255,120,70') });
    });
  };

  return named(START, {
    circle, office, gate, chasm,
    outside({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 1.4); sky('day', v, now, { sun: [60, 40, 17], hills: ['#b7a894', '#a5917a'] }); lens(v, 1, () => {
        flat(226, '#d3b68c'); block(226, 238, 240, 170, { c: '#dcc194', seed: 5 }); box(300, 150, 56, 90, '#5f4030', 3); box(-1500, 172, 1530, 62, '#c9ab7e'); box(118, 172, 114, 62, '#c9ab7e'); for (const x of [30, 118]) box(x - 8, 146, 16, 90, '#b8966a', 2); poly([[38, 234], [110, 234], [104, 206], [44, 206]], '#e0c79c'); for (const [x, y] of [[262, 246], [420, 246]]) jar(x, y, 1);
        person('blind', 74, 246, { sit: 1, seat: 10, legs: 'cross', h1: [32, -34 + t * 2], nod: 0.05 }); poly([[101, 208 + t * 2], [117, 208 + t * 2], [113, 215 + t * 2], [105, 215 + t * 2]], '#8a5a34'); person('steward', 180, 258, { face: p.z > 2.5 || p.up > 0.5 ? 1 : -1, nod: p.look > 0.5 ? 0.42 : p.up > 0.5 ? -0.2 : 0.2, h1: p.look > 0.5 ? [24, -54] : p.up > 0.5 ? [14, -72] : [7, -44], h2: p.look > 0.5 ? [15, -52] : undefined }); keys(180 + (p.z > 2.5 || p.up > 0.5 ? 6 : -6), 214, 0.9, now);
        if (p.look > 0.5) for (const [x, y] of [[204.6, 203.4], [195.4, 205.4]]) oval(x, y, 2.6, 1.9, '#dcb092');
      });
    },
    /** 出门的人拉着他的手 */
    door({ now, p }) {
      const v = cam(p, now), k = Math.sin(now * 6) * 3; S.wash(['#e6b87a', '#f0cf98']); lens(v, 1, () => { box(-1500, 20, 3400, 222, '#cdaa7c'); for (let n = 0; n < 40; n++) box(-600 + RN[n] * 1600, 36 + RN[n + 40] * 180, 28, 10, 'rgba(110,76,50,.13)', 2); flat(238, '#b8946a'); box(256, 94, 84, 146, '#5f4030', 3); box(264, 102, 68, 138, '#7a5a44'); person('steward', 240, 256, { face: -1, h1: [36, -54 + k], h2: [30, -50 + k] }); keys(234, 212, 0.85, now); person('oiler', 170, 256, { lean: 0.14, nod: 0.2, h1: [36, -54 + k], h2: [32, -50 + k] }); person('miller', 110, 256, { h1: [24, -72 + k], nod: 0.05 }); scroll(134, 182 + k, 0.5, 0.2, 0.3); person('hired2', 62, 258, { face: -1, step: now * 5, h1: [16, -60] }); });
    },
    praise({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 2); S.wash(['#c4a47c', '#cfae84']); lens(v, 1, () => { box(-1500, -200, 3400, 212, '#5f4030'); box(-1500, 178, 3400, 70, '#a07c58'); flat(236, '#8f6c4c'); for (const x of [40, 180, 390]) { box(x - 28, 50, 56, 80, '#a9d3dc', 2); for (const f of [-1, 1]) poly([[x + f * 38, 42], [x + f * 12, 44], [x + f * 26, 96], [x + f * 38, 140]], '#a8483f'); } box(280, 206, 60, 40, '#8a5a34', 4); box(326, 150, 14, 96, '#8a5a34', 4); person('lord', 306, u > 0.4 ? 256 : 246, { face: -1, sit: 1 - ramp(u, 0.2, 0.7), seat: 24, h1: u > 0.5 ? [40, -66 + t * 2] : [22, -40], k: 1.03 }); person('steward', 236, 256, { nod: lerp(0.42, 0.08, u), h1: [14, -46] }); if (u < 0.6) keys(242, 212, 0.85, now); else keys(268, 190 + t * 2, 0.85, now); person('teller', 120, 254, { h1: [30, -62], nod: 0.05 }); person('hired2', 74, 254, {}); person('servant', 390, 254, { face: -1, nod: 0.1 }); });
    },
    tents({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#c08a94', '#a87888'] }); lens(v, 1, () => { flat(222, '#c9a878'); glow(280, 170, 230, 0.8, '255,240,200'); S.tent(286, 238, 1.5, 1, '#e9d6b0', '#cdb68c'); S.tent(430, 230, 1.0, 1, '#e0c9a0', '#c4aa80'); S.tent(150, 226, 0.8, 1, '#e0c9a0', '#c4aa80'); for (const [w, x, f, o] of [['woman2', 268, -1, 0], ['fatherb', 232, -1, 1]]) person(w, x, 256, { face: f, h1: [34, -74 + Math.sin(now * 2.4 + o) * 4], ...rim(0.5) }); const x = lerp(20, 120, 0.5 + 0.5 * Math.min(1, now * 0.05)); person('widowp', x, 258, { step: now * 4, h1: [28, -62] }); person('farmer', x - 50, 258, { step: now * 4 + 1 }); });
    },
    lamb({ now, p }) {
      const v = cam(p, now), u = p.u, fl = p.flock > 0.4; sky('day', v, now, { sun: [330, 40, 17], hills: ['#a9b08a', '#98a072'] }); lens(v, 1, () => {
        const Y = (x) => 250 - 60 * ramp(x, 200, 430); const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, Y(x) - 4]); q.push([1900, 1100]); poly(q, '#a8ac5c'); for (let n = 0; n < 40; n++) { const x = -300 + n * 24; limb([[x, Y(x) + 8 + RN[n] * 26], [x + 2, Y(x) + RN[n] * 26]], '#8a9a48', 2); } house(-40, 244, 1.6); tree(420, Y(420), 0.9);
        if (!fl) { const go = ramp(u, 0, 0.5), bk = ramp(u, 0.55, 1), cx = lerp(lerp(90, 300, go), 170, bk), lx = lerp(150, 330, go), held = u > 0.52; person('boy', cx, Y(cx) + 6, { k: 0.8, face: bk > 0 && bk < 1 ? -1 : 1, step: u < 0.99 ? now * 8 : null, lean: held ? 0 : 0.2, h1: held ? [22, -50] : [36, -40], h2: held ? [16, -46] : undefined }); if (held) sheep(cx + (bk > 0 && bk < 1 ? -14 : 14), Y(cx) - 36, 0.68, now, '#f7f0e0', bk > 0 && bk < 1 ? -1 : 1); else sheep(lx, Y(lx) + 6 - Math.abs(Math.sin(now * 8)) * 6, 0.7, now, '#f7f0e0'); person('man2', 30, 254, { h1: [14, -50] }); } else { for (let n = 0; n < 13; n++) { const x = 190 + (n % 7) * 38 + (n > 6 ? 18 : 0); sheep(x, Y(x) + (n > 6 ? 28 : 8), 0.95, now + n, '#f2ead9', n % 3 ? 1 : -1, n % 2); } person('man2', 66, 256, { h1: [36, -60] }); person('boy', 122, 258, { k: 0.88, face: 1, h1: [16, -58] }); S.staff(137, 258, 92, 1); }
      });
    },
    masters({ now, p }) {
      const v = cam(p, now), q = p.pull, u = p.u, sw = Math.sin(now * 0.9), x = 200 + 20 * sw * (0.4 + u) * (1 - 0.6 * q), t = Math.sin(now * 5) * 4; sky('noon', v, now, { sun: [lerp(330, 200, u), lerp(90, 14, u), 18], hills: ['#b7a894', '#a5917a'] }); lens(v, 1, () => { flat(226, '#d3b68c'); block(-120, 238, 130, 130, { seed: 3 }); block(396, 238, 130, 130, { c: '#c9a26a', seed: 8 }); box(396 + 10, 90, 110, 8, '#f0b451', 1); person('east', 36, 252, { h1: [36, -72 + t] }); person('west', 364, 252, { face: -1, h1: [36, -72 - t] }); X.coins(340, 262, 12, 1.4, 44, 3); bag(330, 252, 1.1); person('servant', x, 256, { face: Math.cos(now * 0.9) > 0 ? 1 : -1, step: q > 0.8 ? null : now * 4, h1: q > 0.5 ? [30, -62] : [22, -56], h2: q > 0.5 ? [-30, -62] : [-20, -52] }); oval(x, 258, 12, 2.6, 'rgba(90,60,40,.3)'); if (q > 0.3) for (const [f, c] of [[1, '#e6c060'], [-1, '#6f9ac4']]) limb([[x + f * 28, 196], [x + f * 70, 200 + 5 * sw], [x + f * 128, 192]], c, 2.6); });
    },
    /** 约旦河：约翰，和往前挤的人 */
    river({ now, p }) { const v = cam(p, now); X.jordan(v, now, { time: 'day', crowd: 10, wade: () => { person('baptist', 210, 262, { face: -1, h1: [34, -70 + Math.sin(now * 1.6) * 3] }); person('man2', 168, 262, { nod: 0.3 }); } }); lens(v, 1, () => { [['woman2', 82], ['fatherb', 44], ['taxman2', 6], ['widowp', -34], ['hired', -74]].forEach(([w, x], i) => person(w, x + Math.sin(now * 1.4 + i) * 2, 236, { step: now * 3 + i, lean: 0.1, h1: [26, -58] })); }); },
    /** 天和地都暗下去，卷子上的字还在 */
    sky({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: null }); lens(v, 1, () => { flat(226, '#6a4a58'); }); fade(0.86 * u, () => S.wash(['#07060f', '#100d1c', '#171226'])); lens(v, 1, () => { glow(200, 150, 190, 0.7); box(74, 96, 252, 108, '#f3e6c2'); poly([[74, 96], [326, 96], [326, 108], [74, 108]], '#e0cd9c'); for (let r = 0; r < 6; r++) for (let n = 0; n < 11; n++) { const w = 9 + RN[r * 11 + n] * 9, x = 90 + n * 20.6; limb([[x, 118 + r * 14], [x + w, 118 + r * 14 - (n % 3)]], '#5a4030', 2.6); if ((n + r) % 3 === 0) oval(x + w * 0.5, 123 + r * 14, 1.3, 1.3, '#5a4030'); } for (const x of [68, 332]) { box(x - 9, 84, 18, 132, '#d9bd80', 5); limb([[x, 70], [x, 230]], '#7a4a2c', 6); oval(x, 68, 7, 6, '#c9973f'); oval(x, 232, 7, 6, '#c9973f'); } const b = 0.6 + 0.4 * Math.sin(now * 2); glow(296, 188, 26, b, '255,226,140'); limb([[291, 188], [300, 186]], '#c2613a', 3.4); });
    },
    parted({ now, p }) {
      const v = cam(p, now), u = p.u, x = lerp(250, 120, u); sky('dusk', v, now, { sun: null }); lens(v, 1, () => { flat(226, '#9a7458'); poly([[-1500, 250], [300, 244], [300, 262], [-1500, 276]], '#c49a76'); house(330, 242, 2.3, 1); person('husband', 292, 252, { face: -1, h1: u > 0.3 ? [14, -46] : [34, -60] }); person('sent', x, 260, { face: -1, step: u < 0.98 ? now * 4 : null, nod: 0.36, h1: [18, -48], h2: [14, -44] }); oval(x - 18, 208, 15, 13, '#d9b98a'); limb([[x - 26, 199], [x - 12, 197]], '#8a5a34', 2.6); poly([[x - 4, 214], [x + 5, 211], [x + 7, 222], [x - 2, 224]], '#f3e6c2'); });
    },
    /** 财主的墓：气派，冷清 */
    grave({ now, p }) { const v = cam(p, now); X.tomb(v, now, { open: 0, time: 'dusk' }); lens(v, 1, () => { [['bro1', 120], ['bro3', 84], ['bro5', 46]].forEach(([w, x], i) => person(w, x, 246, { nod: 0.34, h1: [15, -46], breath: Math.sin(now * 1.3 + i) * 0.3 })); person('mourner', 168, 250, { nod: 0.45, h1: [12, -66] }); poly([[196, 238], [236, 236], [244, 246], [190, 248]], '#6f2f8f'); limb([[191, 247], [243, 245]], '#f4cf7d', 2.4); }); },
    /** 父亲家里：五个兄弟还在吃，空着一个位子；门开着，外面是黑的 */
    table({ now, p }) {
      const v = cam(p, now); S.wash(['#6a3f55', '#7f4c58']); lens(v, 1, () => {
        box(-1500, -200, 3400, 206, '#4a2a30'); box(-1500, 176, 3400, 64, '#5f3848'); flat(236, '#6b4038'); poly([[60, 246], [400, 246], [450, 286], [10, 286]], '#5a2a78'); limb([[14, 282], [446, 282]], '#f0b451', 2); for (const x of [150, 270, 390]) { limb([[x, 0], [x, 40]], '#2f1a20', 1.6); oil(x, 50, 1.2, now); } for (const x of [210, 330]) poly([[x - 30, 6], [x + 30, 6], [x + 16, 70], [x - 16, 70]], '#a83f5f');
        box(-6, 80, 78, 162, '#3a2228', 3); box(2, 88, 62, 152, '#141a3c'); for (let n = 0; n < 9; n++) oval(8 + RN[n] * 50, 94 + RN[n + 9] * 66, 1, 1, '#eef0ff'); poly([[2, 206], [64, 200], [64, 240], [2, 240]], '#2c2f4c'); poly([[2, 240], [64, 240], [74, 262], [-30, 262]], 'rgba(150,160,220,.12)'); X.A.matt(30, 238, 0.42, 0, 'night');
        [['bro1', 128, 1], ['bro2', 176, 1], ['bro3', 224, 1], ['bro4', 316, -1], ['bro5', 364, -1]].forEach(([w, x, f], i) => { const q = Math.sin(now * 2 + i * 1.5) * 6; person(w, x, 246, { face: f, sit: 1, seat: 15, h1: [i % 2 ? 24 : 28, -52 + q], nod: q * 0.01 }); if (i % 2 === 0) X.cup(x + f * 29, 196 + q, 0.7); }); box(252, 214, 36, 28, '#7a4a34', 5); box(252, 206, 36, 10, '#6f2f8f', 4); X.A.table(246, 270, 300); for (let n = 0; n < 8; n++) { const x = 118 + n * 37; if (n % 3 === 0) loaf(x, 247, 0.95); else if (n % 3 === 1) dish(x, 247, 1.05); else X.cup(x, 247, 0.85); }
      });
    },
    read({ now, p }) { const v = cam(p, now); X.synagogue(v, now, { seated: 7 }); lens(v, 1, () => { person('elder', 262, 242, { nod: 0.24, h1: [32, -46], h2: [24, -44] }); }); },
    home({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4), t = Math.sin(now * 1.2); sky('dusk', v, now, { sun: null }); lens(v, 1, () => {
        for (let n = 0; n < 6; n++) block(-560 + n * 94, 226, 82, 60 + RN[n] * 36, { time: 'dusk', seed: n + 3, lit: 0.8 }); flat(226, '#8f6a5a'); block(196, 240, 240, 168, { c: '#e2cda2', time: 'dusk', seed: 6, lit: 1 }); box(262, 136, 64, 104, '#4a2f2c', 3); box(269, 143, 50, 97, '#ffcb78'); glow(294, 190, 100, 0.45); poly([[269, 244], [319, 244], [290, 276], [180, 276]], 'rgba(255,206,120,.35)'); box(254, 238, 80, 8, '#b8906a', 1);
        person('blind', 218, 252, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.2, h1: [24, -26 + t] }); poly([[184, 250], [202, 250], [198, 258], [188, 258]], '#8a5a34'); [['farmer', 0], ['woman2', -52], ['man2', -108]].forEach(([w, o], n) => person(w, p.x + o - 40, 262 + (n % 2) * 4, { face: -1, step: st && st + n, nod: 0.08, h1: [10, -46] }));
      });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
