// 《约书亚记》第 9 章，「讲成故事」的写法：一座想活命的城，一块干透了的饼；约书亚问对了问题，却没有等到回答就伸了手。被骗来的约，也要守。
// 镜头：p 里的 cx、cy、z。基遍来的人从右边进来，朝左；约书亚在左，朝右。领头的老人破衣服（oldgr）和自己的衣服（oldg）是同一个人。
// 死了的城只画远处的烟；求问上帝的帐篷只画一顶没有人走近的帐篷。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';

/** 9、10 两章共用的小零件（每章各抄一份，不互相 import） */
const G1 = { ...FOLK.elder, skin: '#a06a44', hair: '#e2dacb', beard: '#e2dacb', edge: '#e8cf9a' }, G2 = { ...FOLK.man, skin: '#94603d', hair: '#2a1c1a', beard: '#2a1c1a' }, G3 = { ...FOLK.man, skin: '#a9734c', hair: '#5a3a2a', beard: undefined };
const col = (q, top, shade, sash, more = {}) => ({ ...q, cloth: top, top, shade, sash, ...more });
/** 基遍人：oldg 是领头的老人；名字后面带 r 的是同一个人穿着破衣服 */
const GIB = {
  oldg: col(G1, '#5f8478', '#46665c', '#d9a860', { wrap: '#ece0c4', band: '#5f8478' }), oldgr: col(G1, '#8d7c62', '#6d5e49', '#5a4636', { wrap: '#b3a386', band: '#6d5e49', edge: '#a08a66' }),
  g2: col(G2, '#a8674a', '#834d36', '#e6d3a0'), g2r: col(G2, '#7d6a58', '#5f5043', '#4a3a2e', { edge: '#a08a66' }),
  g3: col(G3, '#7a7fa0', '#5c607d', '#e6d3a0'), g3r: col(G3, '#96866a', '#74674f', '#5a4636', { edge: '#a08a66' }),
  lead1: col(FOLK.elder, '#7f93a0', '#61747f', '#4a4038', { wrap: '#e6e4da', band: '#4a4038' }), lead2: col(FOLK.brother2, '#8a5a6a', '#6b4351', '#e6d3a0'), lead3: col(FOLK.brother, '#b08a4a', '#8a6a36', '#5a3a2a', { wrap: '#efe3c4', band: '#8a6a36' }),
  sol1: col(FOLK.man, '#8c5a44', '#6c4434', '#d9c08a', { gown: 0 }), sol2: col(FOLK.brother2, '#5f7486', '#475a69', '#d9b060', { gown: 0 }), sol3: col(FOLK.brother, '#8a8a52', '#6a6a3c', '#e6d3a0', { gown: 0 }),
};
const joshuaKit = (S, J) => {
  const { g } = S, { poly, limb, box, oval, glow, put, person, lens, house } = S, { tone, wee, olive, air } = J;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1, at = (B, t) => B.at.startsWith(t);
  const sword = (x, y, f = 1, k = 1) => put(x, y, k, () => { limb([[7, -51], [-15, -20]], '#5a3a2a', 5); limb([[7, -51], [11, -57]], '#e8cf9a', 3.4); limb([[3, -54], [12, -48]], '#e8cf9a', 2.6); }, 0, f);
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 2.8); poly([[-3.6, -h + 1], [0, -h - 14], [3.6, -h + 1]], '#dfe3e2'); }, rot);
  /** 穿破衣服的基遍人：补丁画在袍子上 */
  const ragged = (who, x, y, o = {}) => { person(who, x, y, o); put(x, y, o.k ?? 1, () => { poly([[-4, -34], [6, -35], [7, -24], [-3, -23]], '#a8946c'); poly([[1, -17], [9, -18], [9, -9], [2, -9]], '#5c5040'); for (let n = 0; n < 4; n++) limb([[-4 + n * 3, -36], [-3 + n * 3, -33]], '#4a3a2e', 1); poly([[-7, -7], [-4, -7], [-6, -1]], '#5c5040'); if (!o.lean) poly([[-6, -68], [2, -69], [3, -60], [-5, -59]], '#a8946c'); }, 0, o.face ?? 1); };
  /** 皮酒袋：挂在 (x, y) 往下垂，约 46 高；split 裂口张多大 */
  const hide = (x, y, k = 1, split = 1, rot = 0) => put(x, y, k, () => { limb([[0, -2], [0, 8]], '#5a3a26', 6); g.beginPath(); g.moveTo(-4, 6); g.bezierCurveTo(-24, 16, -23, 46, -4, 48); g.bezierCurveTo(18, 50, 25, 20, 4, 6); g.closePath(); g.fillStyle = '#7a5136'; g.fill(); poly([[-13, 22], [-3, 19], [-1, 30], [-12, 32]], '#a57c52'); for (let n = 0; n < 4; n++) { limb([[-14 + n * 4, 19.5 - n * 0.6], [-13 + n * 4, 23 - n * 0.6]], '#2f1f18', 1.2); limb([[-13 + n * 4, 30 - n * 0.6], [-12 + n * 4, 34 - n * 0.6]], '#2f1f18', 1.2); } if (split) { poly([[7, 20], [10 + 2 * split, 29], [6, 41], [5 - 2 * split, 30]], '#2a1814'); for (let n = 0; n < 3; n++) limb([[1, 24 + n * 6], [13, 23 + n * 6]], '#d9c39a', 1.1); } limb([[-6, 7], [6, 7]], '#d9c39a', 2.4); limb([[-6, -3], [6, -3]], '#3a261c', 3); }, rot);
  /** 驮着破口袋和酒袋的瘦驴 */
  const pack = (x, y, k, now, { face = 1, go = 0 } = {}) => { S.donkey(x, y, k, now, { face, go, c: '#94877f' }); put(x, y, k, () => { for (let n = 0; n < 3; n++) limb([[-10 + n * 7, -30], [-9 + n * 7, -25]], 'rgba(60,46,42,.35)', 1.4); poly([[-17, -42], [-12, -52], [0, -47], [11, -53], [15, -41], [11, -25], [-14, -24]], '#a18a62'); poly([[-9, -42], [0, -43], [1, -33], [-8, -32]], '#7d6846'); poly([[5, -36], [12, -37], [11, -29], [5, -29]], '#c4ae82'); for (let n = 0; n < 4; n++) limb([[-9 + n * 3, -44], [-8 + n * 3, -41]], '#4a3a2e', 1); limb([[-17, -42], [15, -41]], '#5a4636', 2); hide(-17, -40, 0.42); }, 0, face); };
  /** 饼：mid (x, y)；gap 裂开多少 */
  const loaf = (x, y, k, gap = 0, now = 0, c = '#b99763', d = '#8f6f45') => put(x, y, k, () => { for (const f of [-1, 1]) put(f * gap * 9, 0, 1, () => { g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(f * 34, -14, f * 38, -1); g.quadraticCurveTo(f * 34, 10, 0, 9); g.lineTo(f * 3, 4); g.lineTo(f * -1, -1); g.lineTo(f * 3, -5); g.closePath(); g.fillStyle = c; g.fill(); limb([[f * 6, 7], [f * 30, 5]], d, 3); limb([[f * 8, -6], [f * 16, 1], [f * 12, 5]], d, 1.6); limb([[f * 26, -8], [f * 24, 0], [f * 31, 3]], d, 1.4); for (let n = 0; n < 4; n++) oval(f * (9 + n * 7), -5 + (n % 3) * 3, 1.7, 1.2, n % 2 ? '#6f7a52' : d); }, f * gap * 0.12); });
  /** 摊开的一只大手，掌心朝上，手指朝左；手腕在右边往右下 */
  const palmUp = (x, y, k, skin, cloth, flip = 1) => put(x, y, k, () => { const dk = J.mix(skin, '#3a1c14', 0.22); limb([[24, 2], [70, 30], [130, 74]], skin, 27); limb([[78, 34], [150, 90]], cloth, 46); limb([[66, 44], [86, 18]], J.mix(cloth, '#2a1a14', 0.3), 5); limb([[6, -3], [-4, -16], [-15, -21]], dk, 9); oval(8, 4, 29, 13, skin, 0.16); for (let n = 0; n < 4; n++) limb([[-12 + n * 1.5, 0 + n * 3.4], [-32 + n * 3, -3 + n * 4.4], [-44 + n * 4, -11 + n * 5]], n % 2 ? skin : J.mix(skin, '#3a1c14', 0.07), 8); oval(10, 1, 18, 6, dk, 0.12); }, 0, flip);
  /** 侧面一只大脚，脚趾朝右；鞋底在 y=0。patch 补丁，toe 脚趾从破口露出来，hole 鞋底破 */
  const foot = (x, y, k, { skin = '#a06a44', c = '#7a5236', patch = 1, robe = '#8d7c62', raw = 0, rot = 0 } = {}) => put(x, y, k, () => { const dk = J.mix(skin, '#3a1c14', 0.18); limb([[-26, -14], [-24, -52], [-20, -130]], skin, 23); poly([[-64, -200], [24, -200], [14, -74], [4, -68], [-6, -76], [-18, -66], [-30, -75], [-44, -67], [-56, -74]], robe); g.beginPath(); g.moveTo(-40, -4); g.quadraticCurveTo(-42, -28, -22, -30); g.quadraticCurveTo(4, -28, 22, -17); g.quadraticCurveTo(42, -14, 46, -5); g.lineTo(44, -2); g.closePath(); g.fillStyle = skin; g.fill(); for (let n = 0; n < 4; n++) { oval(50 - n * 6.4, -6.5 - n * 1.6, 5.4 - n * 0.5, 4.8, n % 2 ? dk : skin); oval(52.6 - n * 6.4, -8.6 - n * 1.6, 1.7, 1.2, '#e6c3a0'); } poly([[-44, -5], [48, -4], [40, 4], [10, 5], [-40, 5]], c); limb([[-43, 0], [38, 1]], J.mix(c, '#1a1010', 0.35), 2.2); limb([[-38, -5], [-34, -28], [-14, -33]], c, 6); limb([[-6, -5], [-2, -28]], c, 8); limb([[16, -4], [20, -18]], c, 7); limb([[-14, -33], [-2, -27], [20, -17]], c, 5); if (patch) { poly([[-12, -26], [4, -25], [7, -9], [-10, -9]], '#b08a5a'); for (let n = 0; n < 4; n++) { limb([[-10 + n * 4.4, -28], [-9 + n * 4.4, -23]], '#2f1f18', 1.4); limb([[-9 + n * 4.6, -11], [-8 + n * 4.6, -6]], '#2f1f18', 1.4); } limb([[18, 4], [28, 9], [36, 6]], c, 3); limb([[22, -17], [30, -22]], c, 3); } if (raw) for (const [u, w] of [[30, -12], [-34, -14], [8, -21]]) oval(u, w, 4.4, 2.6, '#b8604a'); }, rot);
  /** 有城墙的山城（基遍）：左边是空地，城墙从 x=226 往右，城门在 x=304，人站在 y 246 一带，墙头 y=70 */
  const wall = (v, now, { time = 'day', gate = 1, lit = 0, crowd = 0, top: folkUp } = {}) => {
    air(v, now, time); const c = tone('#d9c197', time), d = tone('#b89b70', time), e = tone('#94784f', time), a = tone('#9fa86a', time);
    lens(v, 0.55, () => { for (let n = -9; n < 3; n++) olive(n * 74 + 30, 208 + (n % 2) * 4, 0.3, time); });
    lens(v, 0.86, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 15; n++) { const x = 262 + n * 58 + r * 26, h = 1.05 + RN[n + r * 20] * 0.4; house(x, 96 - r * 24 + RN[n + 9] * 8, h, 0, tone(n % 2 ? '#d2b489' : '#c4a273', time), tone('#a4865c', time)); if (lit && n % 3 !== 1) { box(x - 6, 66 - r * 24 + RN[n + 9] * 8, 11, 12, '#ffcf82'); glow(x, 72 - r * 24, 26, 0.5 * lit); } } });
    lens(v, 1, () => {
      const top = (x) => 226 + 6 * Math.sin(x * 0.01 + 1), q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, top(x)]); q.push([1900, 1100]); poly(q, a); poly([[250, 232], [352, 232], [480, 420], [-900, 420], [-900, 262]], tone('#dcc596', time));
      if (crowd) for (let n = 0; n < 34; n++) wee(240 + n * 21 + RN[n] * 8, 72 + (n % 2) * 3, 1.05 + RN[n + 4] * 0.2, ['#5f8478', '#a8674a', '#7a7fa0', '#d8c9a8', '#a86a7a'][n % 5], now, { time, face: -1 });
      if (folkUp) folkUp(); box(226, 70, 1700, 170, c); for (let n = 0; n < 60; n++) box(230 + n * 27, 62, 16, 12, c); for (let r = 0; r < 9; r++) for (let n = 0; n < 26; n++) if (RN[r * 26 + n] > 0.42) limb([[232 + n * 34 + (r % 2) * 15, 90 + r * 16], [254 + n * 34 + (r % 2) * 15, 90 + r * 16]], 'rgba(96,70,44,.24)', 2);
      box(206, 42, 44, 198, d); for (let n = 0; n < 3; n++) box(206 + n * 16, 32, 12, 12, d); box(222, 66, 9, 20, e, 1); box(360, 48, 44, 192, d); for (let n = 0; n < 3; n++) box(360 + n * 16, 38, 12, 12, d); box(378, 72, 9, 20, lit ? '#ffcf82' : e, 1);
      g.beginPath(); g.moveTo(272, 240); g.lineTo(272, 146); g.quadraticCurveTo(304, 108, 336, 146); g.lineTo(336, 240); g.closePath(); g.fillStyle = lit ? '#e9a95c' : tone('#4a382e', time); g.fill(); if (lit) glow(304, 200, 90, 0.5 * lit); const w = 32 * (1 - gate * 0.72); for (const f of [-1, 1]) box(f < 0 ? 272 : 336 - w, 148, w, 92, tone('#7a5236', time)); if (gate < 0.3) for (const y of [166, 200]) box(272, y, 64, 5, tone('#b07a3c', time));
      olive(120, 226, 0.95, time); olive(-190, 226, 1.1, time); olive(-60, 224, 0.8, time);
    });
  };
  return { br, ov, at, sword, spear, ragged, hide, pack, loaf, palmUp, foot, wall };
};
const MORE = { ...JOSHUA_FOLK, ...GIB, kingA: { ...FOLK.saul, cloth: '#8a5a2f', top: '#8a5a2f', shade: '#6a4422' }, kingB: { ...FOLK.ahab, cloth: '#3f5f7a', top: '#3f5f7a', shade: '#2e475c' }, kingC: { ...FOLK.belshazzar, cloth: '#7a2f3a', top: '#7a2f3a', shade: '#5a222b' }, jeru: { ...FOLK.ahab, cloth: '#6a3a5a', top: '#6a3a5a', shade: '#4f2a43', skin: '#a86f48' } };

const CAMP = { cx: 200, cy: 146, z: 1, x: 0, ask: 0, bow: 0, bread: 0, skin: 0, laid: 0 }, DEN = { cx: 200, cy: 170, z: 1, up: 0 }, STAND = { cx: 200, cy: 140, z: 0.8, mid: 0, low: 0, vow: 0, mad: 0 };
const START = {
  gibNight: { cx: 240, cy: 130, z: 0.7 }, den: DEN, denTurn: { ...DEN, cx: 250 }, ruins: { cx: 200, cy: 140, z: 0.85 }, ruinsB: { cx: 220, cy: 146, z: 1.3 }, kings: { cx: 200, cy: 150, z: 0.95 },
  denDay: { cx: 200, cy: 160, z: 0.95, up: 0, jar: 0 }, denJar: { cx: 200, cy: 160, z: 1.1, up: 0, jar: 0 }, yard: { cx: 150, cy: 160, z: 1.1 }, shoe: { cx: 200, cy: 150, z: 1 }, shoeOut: { cx: 200, cy: 150, z: 1 }, leave: { cx: 200, cy: 146, z: 0.95, go: 0 },
  camp: { ...CAMP, x: 170 }, campTalk: { ...CAMP, z: 1.2, bow: 0.4 }, campShow: { ...CAMP, z: 1.2 }, campLaid: { ...CAMP, z: 1.2, laid: 1 }, fame: { cx: 200, cy: 140, z: 0.85 }, hands: { cx: 200, cy: 150, z: 1, gap: 0 },
  oath: { cx: 190, cy: 150, z: 1.1, shake: 0, vow: 0, wrap: 0 }, oathB: { cx: 190, cy: 150, z: 1.2, shake: 0, vow: 0, wrap: 0 }, shrine: { cx: 200, cy: 150, z: 1.3 }, news: { cx: 200, cy: 150, z: 1.1, run: 0 }, march: { cx: 200, cy: 150, z: 1 }, four: { cx: 200, cy: 140, z: 0.8 },
  stand: STAND, judge: { cx: 200, cy: 150, z: 1, lift: 0, step: 0 }, judgeB: { cx: 200, cy: 150, z: 1.2, lift: 0.6, step: 0 }, empty: { cx: 200, cy: 150, z: 1 }, work: { cx: 200, cy: 150, z: 0.95, meet: 0 }, gibEve: { cx: 220, cy: 130, z: 0.8 }, jeru: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['基遍城里，这一夜', 'gibNight', 7, { cx: 260, cy: 122, z: 0.95 }],
  ['几个长老围着一盏灯', 'den', 7, { cx: 200, cy: 186, z: 1.25 }],
  ['约书亚带着以色列人过了约旦河', 'ruins', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['外面的王都在磨刀', 'kings', 7, { cx: 206, cy: 162, z: 1.3 }],
  ['最老的那个长老看着灯', 'denTurn', 6, { cx: 262, cy: 184, z: 2.3 }],
  ['他的眼睛落在墙角', 'denTurn', 7, { cx: 372, cy: 214, z: 2.8 }],
  ['要是，我们不是这地的人呢', 'denTurn', 6, { cx: 306, cy: 176, z: 1.8, up: 1 }],
  ['第二天，长老家里乱成一团', 'denDay', 6, { cx: 196, cy: 172, z: 1.1 }],
  ['旧口袋，搭到驴背上', 'yard', 7, { cx: 152, cy: 190, z: 1.7 }],
  ['老人脱下脚上的好鞋', 'shoe', 7, { cx: 206, cy: 176, z: 1.5 }],
  ['小孙子看见了', 'denDay', 6, { cx: 112, cy: 190, z: 2 }],
  ['最难找的是饼', 'denJar', 7, { cx: 322, cy: 186, z: 1.7, jar: 1 }],
  ['几个人牵着驴出了城门', 'leave', 8, { cx: 120, cy: 150, z: 1.05, go: 1 }],
  ['以色列人的大营在吉甲', 'camp', 7, { cx: 200, cy: 140, z: 0.85, x: 70 }],
  ['衣服是破的，驴是瘦的', 'camp', 7, { cx: 300, cy: 176, z: 1.6, x: 0 }],
  ['老人走到最前面', 'camp', 7, { cx: 186, cy: 160, z: 1.5 }],
  ['旁边一个以色列人先开了口', 'camp', 6, { cx: 104, cy: 158, z: 1.9, ask: 1 }],
  ['老人的手在驴绳上紧了一下', 'camp', 5, { cx: 274, cy: 200, z: 3.1, ask: 0 }],
  ['他像没听见', 'camp', 6, { cx: 190, cy: 176, z: 1.7, bow: 1 }],
  ['约书亚还是问了', 'camp', 6, { cx: 142, cy: 156, z: 2.5, bow: 0.5 }],
  ['「你的仆人从很远很远的地方来」', 'campTalk', 6, { cx: 214, cy: 158, z: 1.9, bow: 0.1 }],
  ['他说，是耶和华的名声把他们引来的', 'fame', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['耶利哥和艾城，他一个字也没有提', 'ruinsB', 7, { cx: 108, cy: 160, z: 1.7 }],
  ['接着他从口袋里拿出那块饼', 'campShow', 7, { cx: 206, cy: 168, z: 2, bread: 1 }],
  ['饼在他手里裂开了', 'hands', 7, { cx: 200, cy: 158, z: 1.35, gap: 1 }],
  ['他又提起酒袋', 'campShow', 7, { cx: 214, cy: 174, z: 2.4, bread: 0, skin: 1 }],
  ['最后他抬起一只脚', 'shoeOut', 6, { cx: 206, cy: 170, z: 1.4 }],
  ['饼是真的干，酒袋是真的破', 'campLaid', 6, { cx: 200, cy: 214, z: 2.1 }],
  ['几个首领围上来', 'oath', 7, { cx: 150, cy: 164, z: 1.8 }],
  ['营地中间有一顶安静的帐篷', 'shrine', 7, { cx: 220, cy: 164, z: 1.6 }],
  ['没有人往那边走', 'shrine', 7, { cx: 160, cy: 146, z: 0.85 }],
  ['约书亚又看了老人一眼', 'oathB', 6, { cx: 184, cy: 156, z: 2.3 }],
  ['可是大家都点了头', 'oathB', 6, { cx: 200, cy: 170, z: 2.5, shake: 1 }],
  ['首领们也举起手', 'oathB', 7, { cx: 160, cy: 144, z: 1.25, vow: 1 }],
  ['老人把剩下的碎饼包好', 'oathB', 6, { cx: 256, cy: 188, z: 2.9, shake: 0, wrap: 1, vow: 0.6 }],
  ['过了三天，消息传到了营里', 'news', 7, { cx: 190, cy: 158, z: 1.4, run: 1 }],
  ['约书亚听完，想起', 'news', 6, { cx: 134, cy: 154, z: 2.5 }],
  ['大队人马往山上走', 'march', 7, { cx: 206, cy: 162, z: 1.25 }],
  ['「第三天到了他们的城」', 'four', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['城墙上站满了人', 'stand', 7, { cx: 290, cy: 158, z: 1.35 }],
  ['拿长枪的人都看着首领', 'stand', 6, { cx: 44, cy: 162, z: 1.45 }],
  ['队伍里起了嗡嗡的声音', 'stand', 6, { cx: 10, cy: 164, z: 1.8, mad: 1 }],
  ['首领们走到城和队伍中间', 'stand', 7, { cx: 150, cy: 146, z: 0.95, mid: 1, mad: 0.5 }],
  ['「我们已经指着耶和华以色列的上帝', 'stand', 7, { cx: 158, cy: 156, z: 2.1, mad: 0.3 }],
  ['可是誓已经起了', 'stand', 6, { cx: 160, cy: 142, z: 1.6, vow: 1 }],
  ['一支长枪放低了，又一支', 'stand', 7, { cx: 120, cy: 150, z: 1.05, vow: 0, low: 1, mad: 0 }],
  ['约书亚把那几个人叫到面前', 'judge', 7, { cx: 200, cy: 158, z: 1.35 }],
  ['他们低着头听', 'judge', 6, { cx: 128, cy: 156, z: 2.1 }],
  ['老人终于说了实话', 'judge', 6, { cx: 252, cy: 162, z: 2.3, lift: 0.7 }],
  ['他把两只手摊开', 'empty', 6, { cx: 200, cy: 160, z: 1.4 }],
  ['约书亚看着那双手', 'judgeB', 7, { cx: 170, cy: 164, z: 2, lift: 1 }],
  ['「救他们脱离以色列人的手', 'judgeB', 7, { cx: 210, cy: 152, z: 1.1, step: 1, lift: 0.4 }],
  ['命保住了。从那一天起', 'work', 7, { cx: 210, cy: 154, z: 1.1 }],
  ['斧头一下一下落在木头上', 'work', 7, { cx: 280, cy: 194, z: 2.1 }],
  ['第二天，约书亚从那里走过', 'work', 7, { cx: 236, cy: 162, z: 1.7, meet: 1 }],
  ['到了晚上，基遍的窗户里', 'gibEve', 8, { cx: 262, cy: 136, z: 1.1 }],
  ['可是山地里藏不住消息', 'jeru', 8, { cx: 196, cy: 154, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE); S.g = g;
  const J = joshuaStage(S, K), { poly, limb, box, oval, glow, put, lens, person, cam, flat, jar, wash, blaze, tent, donkey, house } = S;
  const { br, ov, at, sword, spear, ragged, hide, pack, loaf, palmUp, foot, wall } = joshuaKit(S, J);
  const speck = (x, y, n, c) => { for (let q = 0; q < n; q++) oval(x + (RN[q] - 0.5) * 60, y + RN[q + 9] * 12, 1.4 + RN[q + 5] * 1.4, 1.1, c); };

  /** 老人家里：石头墙，一扇小窗，右边墙角扔着破酒袋 */
  const inside = (v, now, night) => {
    const m = (a, b) => J.mix(a, b, night ? 1 : 0); wash([m('#c9a77c', '#3a2a42'), m('#d8bb90', '#5f4450')]);
    lens(v, 1, () => {
      box(-1500, -600, 3400, 840, m('#cfae80', '#57404c')); for (let n = 0; n < 110; n++) box(-500 + (n % 22) * 64 + (Math.floor(n / 22) % 2) * 30, 20 + Math.floor(n / 22) * 40, 44, 3, 'rgba(60,36,30,.13)', 1);
      box(-1500, -400, 3400, 396, m('#8a6242', '#2c2036')); for (let n = -9; n < 14; n++) oval(n * 92 + 20, -6, 10, 9, m('#a87a50', '#4a3344'));
      box(92, 42, 46, 48, m('#94714c', '#33243a'), 3); box(98, 48, 34, 36, night ? '#1f2a5c' : '#a9d0d6', 2); if (night) for (let n = 0; n < 5; n++) oval(102 + RN[n] * 26, 52 + RN[n + 8] * 26, 1, 1, '#f4eedc'); else { glow(115, 66, 120, 0.4, '255,240,200'); poly([[98, 84], [132, 84], [250, 236], [150, 236]], 'rgba(255,240,200,.16)'); }
      box(210, 88, 130, 7, m('#7a5236', '#6a4638')); for (const [u, k, c] of [[226, 0.7, '#c2713f'], [252, 0.9, '#8f9a5a'], [284, 0.65, '#a8543a'], [316, 0.8, '#c9a05a']]) jar(u, 88, k, m(c, J.mix(c, '#3a2440', 0.4)));
      flat(222, m('#b08a60', '#49323c')); limb([[-1500, 223], [1900, 223]], 'rgba(30,16,26,.3)', 2);
      box(-60, 84, 62, 140, m('#7a5236', '#33243a'), 2); box(-54, 90, 50, 134, m('#9a6a42', '#5d4036')); for (const y of [104, 150, 198]) box(-54, y, 50, 5, m('#7a5236', '#442f34'));
    });
  };
  const oldSkin = () => { oval(372, 240, 26, 4, 'rgba(30,16,20,.4)'); put(384, 232, 1, () => hide(0, 0, 0.94, 1, 1.35)); };
  const denSet = ({ s, now, p, B }) => {
    const v = cam(p, now), u = p.up; inside(v, now, true); lens(v, 1, () => {
      glow(206, 214, 210, 0.5 * (0.95 + 0.05 * Math.sin(now * 6)), '255,184,106'); oval(206, 250, 120, 12, 'rgba(255,196,120,.16)');
      person('g2', 152, 246, { sit: 1, seat: 9, legs: 'cross', lean: 0.12, breath: br(now, 1), nod: 0.1, h1: [22, -36 + Math.sin(now * 1.7) * 3] }); person('lead3', 190, 232, { k: 0.94, sit: 1, seat: 9, legs: 'cross', lean: 0.08, nod: 0.2, breath: br(now, 2) }); person('g3', 108, 252, { sit: 1, seat: 9, legs: 'cross', lean: 0.1, breath: br(now, 3), h1: [18, -40], nod: 0.05 });
      box(196, 240, 24, 12, '#6a4638', 2); S.oil(207, 240, 1.3, now, 1);
      oldSkin();
      const turn = at(B, '他的眼睛') || at(B, '要是，我们'); if (u > 0.5) person('oldg', 298, 250, { face: 1, breath: br(now), nod: 0.24, h1: [16, -62] }); else person('oldg', 270, 250, { face: turn ? 1 : -1, sit: 1, seat: 9, legs: 'cross', lean: 0.1, nod: turn ? 0.2 : 0.26, breath: br(now) * 1.4, h1: turn ? null : [15, -48] });
    });
  };
  const denDaySet = ({ now, p, B }) => {
    const v = cam(p, now), j = p.jar; inside(v, now, false); lens(v, 1, () => {
      // 收起来的好东西
      box(214, 206, 60, 26, '#8a5a3a', 2); box(212, 200, 64, 9, '#a8743f', 2); for (const [x, c] of [[222, '#4f7fa8'], [240, '#b8433a'], [256, '#d9a24a']]) box(x, 192, 15, 9, c, 3);
      const laugh = at(B, '小孙子'); person('oldgr', 126, 240, { face: -1, sit: 1, seat: 24, lean: laugh ? 0.1 : 0.34, nod: laugh ? 0.16 : 0.2, breath: br(now), h1: laugh ? [16, -36] : [27, -14], h2: laugh ? null : [24, -10] }); box(112, 216, 34, 24, '#7a5236', 2);
      person('child', 78, 246, { k: 0.66, face: 1, lean: laugh ? 0.12 + Math.sin(now * 7) * 0.05 : 0, nod: laugh ? -0.1 + Math.sin(now * 7) * 0.06 : 0.1, h1: laugh ? [12, -88] : [14, -50], h2: laugh ? [10, -84] : null });
      if (B.set === 'denDay') { person('g3', 268, 246, { face: -1, lean: 0.5, nod: 0.2, h1: [30, -40 + Math.sin(now * 3) * 4], h2: [24, -38] }); person('woman2', 180, 238, { k: 0.95, face: 1, step: now * 4, h1: [20, -58], h2: [18, -54] }); box(194, 176, 24, 10, '#d8c9a8', 3); person('g2r', 330, 250, { face: 1, breath: br(now), nod: 0.3, h1: [18, -56], h2: [-16, -54] }); } else {
        jar(342, 246, 1.7, '#a8683c'); const b = j < 0.75 ? 1 : 0; if (b) person('g2r', 300, 250, { face: 1, lean: 0.5, nod: 0.1, h1: [34, -54], h2: [30, -52] }); else { person('g2r', 300, 250, { face: 1, lean: 0.06, nod: 0.28, breath: br(now), h1: [24, -64], h2: [20, -60] }); loaf(328, 184, 0.32, 0.2, now); for (let n = 0; n < 9; n++) { const u = ov(now * 0.5 + n / 9); oval(320 + RN[n] * 16, 188 + u * u * 54, 1.5, 1.2, `rgba(160,120,70,${1 - u})`); } } speck(326, 246, 14, '#a8824e'); person('g3', 390, 248, { face: -1, nod: 0.2, breath: br(now, 2) }); person('woman2', 232, 242, { k: 0.95, face: 1, breath: br(now, 3), h1: [12, -60] });
      }
    });
  };
  const ruinSet = ({ now, p }) => { const v = cam(p, now); J.air(v, now, 'dusk', { sun: [330, 150, 18] }); lens(v, 0.7, () => { flat(196, '#9a7566'); J.farJericho(78, 214, 0.9, 'dusk', { fall: 1, smoke: 0.9, now }); }); lens(v, 0.7, () => { oval(316, 214, 130, 38, '#8a6a5e'); J.town(316, 182, 0.7, { time: 'dusk', fall: 1, smoke: 0.9, now }); }); lens(v, 1, () => { flat(228, '#7d5c56'); for (let n = 0; n < 16; n++) S.rock(-420 + n * 62, 236 + (n % 3) * 9, 0.3 + RN[n] * 0.3, '#93705f', '#6f5248'); }); };
  /** 自己的手托着饼 / 空着 */
  const handBack = (v, now, time = 'day') => { J.gilgal(v, now, { time, stones: 0, city: 0 }); };
  const footSet = (out) => ({ now, p }) => {
    const v = cam(p, now); if (out) J.gilgal(v, now, { stones: 0, city: 0 }); else inside(v, now, false);
    lens(v, 1, () => { if (!out) { oval(98, 238, 44, 5, 'rgba(60,36,26,.3)'); for (const x of [84, 116]) put(x, 236, 0.62, () => { poly([[-44, -5], [46, -4], [38, 4], [-40, 5]], '#a8683c'); limb([[-38, -5], [-34, -22], [-12, -26], [18, -14], [22, -4]], '#c9864a', 6); limb([[-6, -5], [-6, -24]], '#c9864a', 6); }); }
      if (out) { oval(214, 240, 60, 6, 'rgba(90,60,34,.25)'); foot(196, 238 - 16 * (1 + 0.06 * Math.sin(now * 2)), 1.3, { rot: -0.12 }); } else { oval(224, 240, 66, 6, 'rgba(60,36,26,.3)'); foot(212, 238, 1.25); } });
  };

  const campSet = ({ s, now, p, B }) => {
    const v = cam(p, now); J.gilgal(v, now, { stones: 0, city: 0 }); lens(v, 0.86, () => { J.folk(-170, 60, 226, 9, now, { k: 1.8 }); J.folk(360, 620, 226, 8, now, { k: 1.8, face: -1 }); });
    lens(v, 1, () => {
      const x = p.x, w = x > 2 && s < B.dur && x < 169 ? now * 5 : null, b = p.bow, show = B.set === 'campShow', laid = p.laid;
      person('lead1', 40, 244, { k: 0.98, face: 1, breath: br(now, 4), nod: 0.06 });
      const k = p.ask; person('sol1', 88, 240, { k: 0.99, face: 1, breath: br(now, 1), lean: 0.08 * k, h1: [lerp(10, 36, k), lerp(-44, -78, k)] });
      person('joshua', 138, 250, { k: 1.05, face: 1, breath: br(now), nod: at(B, '约书亚没有') ? 0.12 : 0.03, h1: at(B, '约书亚没有') ? [26, -62] : null });
      // 基遍来的人
      ragged('g2r', 350 + x, 238, { face: -1, step: w, breath: br(now, 6), nod: 0.22 + b * 0.2, h1: [10, -44] }); pack(352 + x, 250, 1.1, now, { face: -1, go: w !== null }); pack(446 + x, 252, 1.05, now + 1, { face: -1, go: w !== null });
      ragged('g3r', 406 + x, 250, { face: -1, step: w, breath: br(now, 5), nod: 0.2 });
      const X = 254 + x, Y = 252, hold = !show && !laid && p.bread < 0.05, tight = at(B, '老人的手') ? Math.sin(now * 14) * 0.5 : 0;
      const h1 = p.bread > 0.05 ? [lerp(8, 30, p.bread), lerp(-42, -60, p.bread)] : p.skin > 0.05 ? [lerp(8, 32, p.skin), lerp(-42, -74, p.skin)] : [16 + 6 * b, -46 + 6 * b], h2 = p.bread > 0.05 ? [lerp(4, 25, p.bread), lerp(-42, -56, p.bread)] : hold ? [-15, -48 + tight] : null;
      if (hold) limb([[X + 15, Y - 48 + tight], [X + 32, Y - 43 - tight * 3], [312 + x, 199]], '#c9a26a', 2.6);
      ragged('oldgr', X, Y, { face: -1, step: w, lean: 0.62 * b, nod: 0.05 + 0.25 * b, breath: br(now, 2), h1, h2 }); if (hold) { oval(X + 15, Y - 48 + tight, 4.6, 4.2, '#8f5c3c'); }
      if (p.bread > 0.2) { loaf(X - 30, Y - 66, 0.4, 0, now); } if (p.skin > 0.05) hide(X - 32, Y - 76, 0.86, 1);
      if (laid) { poly([[150, 262], [246, 258], [258, 280], [136, 284]], '#a8946c'); loaf(178, 268, 0.44, 0.6, now); speck(182, 272, 18, '#8f6f45'); put(216, 262, 1, () => hide(0, 0, 0.42, 1, 1.3)); put(228, 276, 0.24, () => { poly([[-44, -5], [48, -4], [40, 4], [-40, 5]], '#7a5236'); limb([[-38, -5], [-34, -26], [-10, -28], [20, -14], [22, -4]], '#7a5236', 7); }); }
    });
  };
  /** 围着饼看、讲和、起誓、包饼 */
  const oathSet = ({ s, now, p, B }) => {
    const v = cam(p, now), k = p.shake, w = p.vow, chew = at(B, '几个首领'); J.gilgal(v, now, { stones: 0, city: 0 }); lens(v, 0.86, () => { J.folk(-170, 60, 226, 9, now, { k: 1.8 }); J.folk(360, 620, 226, 8, now, { k: 1.8, face: -1 }); });
    lens(v, 1, () => {
      const up = (n) => { const q = ramp(w, n * 0.12, 0.5 + n * 0.12); return [lerp(10, 15, q), lerp(-44, -112, q)]; };
      person('lead1', 34, 246, { k: 0.99, face: 1, breath: br(now, 1), nod: chew ? 0.2 : 0, h1: w > 0.02 ? up(0) : null }); person('lead3', 72, 240, { k: 0.98, face: 1, breath: br(now, 2), nod: chew ? 0.1 + Math.max(0, Math.sin(now * 3)) * 0.12 : 0, h1: w > 0.02 ? up(1) : null });
      const cx = chew ? 26 : 0; person('lead2', 112 + cx, 246, { k: 0.99, face: 1, breath: br(now, 3), nod: chew ? 0.05 + Math.sin(now * 6) * 0.04 : 0.04, h1: w > 0.02 ? up(2) : chew ? [13, -88 + Math.sin(now * 3) * 2] : null }); if (chew) loaf(112 + cx + 14, 158 + Math.sin(now * 3) * 2, 0.12, 0, now);
      const jx = chew ? 186 : 164; person('joshua', jx, 252, { k: 1.05, face: 1, breath: br(now), nod: 0.06, h1: k > 0.02 ? [lerp(8, 36, k), lerp(-42, -58, k)] : null });
      ragged('g2r', 344, 238, { face: -1, breath: br(now, 6), nod: 0.16 }); pack(356, 250, 1.1, now, { face: -1 }); ragged('g3r', 410, 250, { face: -1, breath: br(now, 5), nod: 0.2 });
      const X = 246, r = p.wrap, t = r > 0.5 ? Math.sin(now * 17) * 0.9 : 0; ragged('oldgr', X, 252, { face: -1, breath: br(now, 2), nod: r > 0.3 ? 0.34 : 0.12, h1: r > 0.05 ? [22 + t, -52] : k > 0.02 ? [lerp(16, 38, k), lerp(-50, -58, k)] : [24, -56], h2: r > 0.05 ? [15 - t, -50] : [18, -50] });
      if (r > 0.05) { poly([[X - 34, 196], [X - 20, 190], [X - 6, 197], [X - 9, 210], [X - 20, 215], [X - 32, 209]], '#c4ae82'); poly([[X - 20, 190], [X - 6, 197], [X - 18, 204]], '#a18a62'); for (let n = 0; n < 7; n++) { const u = ov(now * 0.6 + n / 7); oval(X - 28 + RN[n] * 18, 212 + u * u * 38, 1.3, 1.1, `rgba(170,130,80,${1 - u})`); } speck(X - 20, 252, 9, '#8f6f45'); } else if (k < 0.1) loaf(X - 22, 192, 0.34, chew ? 0.5 : 0.7, now);
    });
  };
  const standSet = ({ s, now, p, B }) => {
    const v = cam(p, now), M = p.mid, L = p.low, A = p.mad; wall(v, now, { time: 'day', gate: 0.8, crowd: 1, top: () => { person('woman2', 268, lerp(90, 92, L), { k: 0.66, face: -1, sit: L, seat: 14, nod: 0.4 * L, h1: [16, -52], h2: [12, -50] }); person('child', 256, 88, { k: 0.4, face: -1, nod: 0.2 }); } });
    lens(v, 0.9, () => J.folk(-420, 40, 236, 25, now, { k: 2.1, spears: L > 0.5 ? 0 : 0.6 }));
    lens(v, 1, () => {
      person('oldg', 300, 244, { face: -1, breath: br(now), nod: 0.14 }); person('g2', 330, 240, { k: 0.97, face: -1, breath: br(now, 1), nod: 0.14 }); person('g3', 272, 240, { k: 0.97, face: -1, breath: br(now, 2), nod: 0.14 });
      [['sol1', -88], ['sol2', -46], ['sol3', -2], ['sol1', 40]].forEach(([w, x], n) => { const y = 246 + (n % 2) * 9, q = cl(L * 2.2 - n * 0.4), shout = A * (n % 2 ? 1 : 0.6), hx = lerp(22, 10, q), hy = lerp(-58, -44, q); person(w, x, y, { face: 1, breath: br(now, n) * (1 + A), lean: 0.1 * A, h1: [hx, hy], h2: n % 2 && A > 0.05 ? [30, lerp(-44, -86 + Math.sin(now * 5 + n) * 5, shout)] : null }); spear(x + lerp(22, -30, q), lerp(y - 2, y + 6, q), 104, lerp(0.02, 1.54, q)); });
      [['lead1', 74, 150, 0], ['lead2', 104, 184, 1], ['lead3', 88, 118, 2]].forEach(([w, a, b, n]) => { const go = M > 0.02 && M < 0.98, x = lerp(a, b, M), q = n < 2 ? p.vow : 0; person(w, x, 250 + (n === 1 ? -6 : n * 4), { k: 1, face: M > 0.9 ? (n === 1 && !at(B, '一支长枪') ? 1 : -1) : 1, step: go ? now * 5 + n : null, breath: br(now, n + 4), h1: q > 0.02 ? [lerp(10, 14, q), lerp(-44, -112, q)] : M > 0.9 && n === 0 ? [30, -70 + Math.sin(now * 2) * 3] : null }); });
    });
  };
  const judgeSet = ({ now, p, B }) => {
    const v = cam(p, now), l = p.lift, q = p.step; J.gilgal(v, now, { time: 'dusk', stones: 0, city: 0 });
    lens(v, 1, () => {
      const jx = lerp(140, 196, q); [['sol2', -10, 1], ['sol1', 30, 1], ['sol3', 72, 1]].forEach(([w, x, f], n) => { person(w, x, 244 + (n % 2) * 8, { face: f, breath: br(now, n), h1: [20, -56] }); spear(x + 20, 244 + (n % 2) * 8, 108, 0.02); });
      person('oldg', 254, 252, { face: -1, nod: lerp(0.5, 0.04, l), lean: lerp(0.16, 0, l), breath: br(now, 5) * 1.4, h1: l > 0.9 ? [26, -54] : [9, -42], h2: l > 0.9 ? [20, -48] : null }); person('g2', 304, 246, { face: -1, nod: 0.46, lean: 0.12, breath: br(now, 6) }); person('g3', 348, 250, { face: -1, nod: 0.46, lean: 0.12, breath: br(now, 7) }); person('lead3', 392, 246, { k: 0.98, face: -1, breath: br(now, 8) });
      person('joshua', jx, 254, { k: 1.05, face: q > 0.6 ? -1 : 1, step: q > 0.02 && q < 0.97 ? now * 5 : null, breath: br(now), nod: at(B, '约书亚看着') ? 0.26 : 0.05, h1: q > 0.6 ? [36, -72] : at(B, '他们低着头听') ? [34, -66] : null, h2: q > 0.6 ? [-30, -58] : null });
    });
  };
  const axe = (x, y, rot) => put(x, y, 1, () => { limb([[0, 0], [0, -34]], '#8a5a34', 3.4); poly([[-2, -36], [14, -41], [15, -24], [-2, -28]], '#b9c0c4'); }, rot);

  return {
    gibNight({ now, p }) { const v = cam(p, now); wall(v, now, { time: 'night', gate: 0, lit: 0.9 }); },
    den: denSet, denTurn: denSet, ruins: ruinSet, ruinsB: ruinSet, denDay: denDaySet, denJar: denDaySet, shoe: footSet(false), shoeOut: footSet(true),
    /** 几个王，背后是他们的兵 */
    kings({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'dusk', { sun: [70, 130, 18] }); lens(v, 0.8, () => { flat(212, '#8a6258'); J.folk(-420, 820, 222, 60, now, { k: 1.25, spears: 0.8, time: 'dusk' }); });
      lens(v, 1, () => { flat(236, '#7a5650'); blaze(204, 262, 22, 26, now); [['kingA', 92, 1], ['kingC', 146, 1], ['kingB', 262, -1], ['jeru', 318, -1]].forEach(([w, x, f], n) => { const y = 254 + (n % 2) * 6, m = Math.sin(now * 5 + n * 1.7) * 7; S.rock(x, y + 2, 0.8, '#8c7462', '#6d5a4c'); person(w, x, y, { face: f, sit: 1, seat: 17, lean: 0.14, nod: 0.2, breath: br(now, n), h1: [24 + m, -36 - m * 0.3], h2: [14, -26] }); put(x, y, 1, () => { limb([[12, -26], [58, -40]], '#dfe6e8', 4); limb([[14, -31], [18, -22]], '#e8cf9a', 3); oval(24 + m, -34 - m * 0.3, 7, 3.6, '#6f6a68', -0.3); if (m > 5) for (let q = 0; q < 3; q++) oval(34 + q * 5, -44 - q * 4, 1.4, 1.4, '#ffd98a'); }, 0, f); }); });
    },
    /** 门外装驴 */
    yard({ now, p }) {
      const v = cam(p, now); wall(v, now, { time: 'day', gate: 1 }); lens(v, 1, () => { pack(150, 252, 1.35, now, { face: -1 }); person('g3r', 204, 250, { face: -1, lean: 0.12, breath: br(now), h1: [32, -62 + Math.sin(now * 2) * 3], h2: [27, -54] }); hide(172, 188 + Math.sin(now * 2) * 3, 0.72); person('g2', 88, 252, { face: 1, breath: br(now, 1), h1: [26, -60], h2: [22, -56] }); put(112, 194, 1, () => { poly([[-12, -7], [12, -9], [15, 8], [-13, 10]], '#a18a62'); poly([[-4, -5], [5, -5], [5, 4], [-4, 4]], '#c4ae82'); }); });
    },
    leave({ now, p }) {
      const v = cam(p, now), x = -170 * p.go, w = p.go < 0.98 ? now * 5 : now * 3.4; wall(v, now, { time: 'dawn', gate: 1 });
      lens(v, 1, () => { person('child', 306, 240, { k: 0.62, face: -1, h1: [16, -100 + Math.sin(now * 5) * 6] }); person('woman2', 330, 238, { k: 0.93, face: -1, breath: br(now) }); pack(300 + x, 250, 1.1, now, { face: -1, go: 1 }); pack(400 + x, 256, 1.05, now + 1, { face: -1, go: 1 }); limb([[262 + x, 200], [230 + x, 204]], '#c9a26a', 2.4); ragged('oldgr', 216 + x, 254, { face: -1, step: w, h1: [12, -46], h2: [-15, -48], nod: 0.1 }); ragged('g2r', 262 + x, 248, { face: -1, step: w + 1, nod: 0.1 }); ragged('g3r', 356 + x, 252, { face: -1, step: w + 2 }); });
    },
    camp: campSet, campTalk: campSet, campShow: campSet, campLaid: campSet, oath: oathSet, oathB: oathSet,
    /** 埃及的事：海水分开，人从中间走过去 */
    fame({ now, p }) {
      const v = cam(p, now); wash(['#1c2a52', '#4a5a86', '#d99a72', '#f3cf96']); lens(v, 0.3, () => glow(200, 176, 200, 0.8, '255,220,160')); lens(v, 1, () => { flat(206, '#cda874'); for (const f of [-1, 1]) { const q = [[200 + f * 1700, -60]]; for (let n = 0; n <= 16; n++) { const u = n / 16; q.push([200 + f * lerp(150, 34, u) + Math.sin(now * 1.3 + n) * 2, lerp(-20, 196, u ** 0.8)]); } q.push([200 + f * 240, 420], [200 + f * 1700, 420]); poly(q, f < 0 ? '#2f7094' : '#3a7d9f'); limb(q.slice(1, 18), 'rgba(236,248,250,.9)', 5); for (let r = 1; r < 7; r++) limb(q.slice(1, 18).map(([a, b]) => [a + f * r * 24, b + r * 7]), 'rgba(210,236,244,.22)', 3); } for (let r = 0; r < 6; r++) { const u = ov(r / 6 + now * 0.03), y = 206 + u * u * 80, w = 20 + u * 90; J.folk(200 - w, 200 + w, y, 5 + r, now, { k: 0.4 + u * 1.3, walk: 1, seed: r * 7, spread: 3 }); } });
    },
    hands({ now, p }) {
      const v = cam(p, now), k = p.gap; handBack(v, now); lens(v, 1, () => { person('joshua', 74, 300, { k: 1.9, face: 1, nod: 0.22, breath: br(now) }); palmUp(238, 196, 1.15, '#8f5c3c', '#6d5e49'); loaf(212, 178, 1.15, k, now); palmUp(222, 204, 1.2, '#a06a44', '#8d7c62'); for (let n = 0; n < 26; n++) { const u = ov(now * 0.55 + n / 26); oval(174 + RN[n] * 78, 206 + u * u * 84, 1.6 + RN[n + 7] * 1.8, 1.4 + RN[n + 9], `rgba(150,112,66,${k * (1 - u * 0.7)})`); } });
    },
    empty({ now, p }) { const v = cam(p, now); handBack(v, now, 'dusk'); lens(v, 1, () => { person('joshua', 74, 300, { k: 1.9, face: 1, nod: 0.28, breath: br(now) }); const t = Math.sin(now * 9) * 0.5; palmUp(238, 186 + t, 1.15, '#8f5c3c', '#46665c'); palmUp(218, 206 - t, 1.2, '#a06a44', '#5f8478'); }); },
    /** 没有人走近的帐篷 */
    shrine({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 0.9) * 0.5 + 0.5; J.gilgal(v, now, { stones: 0, city: 0 }); lens(v, 1, () => {
        poly([[210, 232], [310, 232], [340, 420], [130, 420]], '#dcc596'); J.H.tabernacle(262, 232, 0.95, { now, open: 1, lit: 0.4 });
        const c = lerp(58, 44, w); for (const [q, col] of [[0, '#4f6fb0'], [1, '#7a4a8c'], [2, '#b8433a']]) poly([[232 + (q * c) / 3, 128], [232 + ((q + 1) * c) / 3, 128], [232 + ((q + 1) * c) / 3 - 6 * w + Math.sin(now * 1.6 + q) * 2, 230], [232 + (q * c) / 3 - 5 * w * (q / 3), 230]], col); for (let n = 0; n < 6; n++) { const u = ov(now * 0.12 + n / 6); limb([[80 + u * 260, 240 + (n % 3) * 9], [98 + u * 260, 238 + (n % 3) * 9]], `rgba(255,244,214,${0.7 * Math.sin(Math.PI * u)})`, 2); }
        // 另一头：一圈背对着帐篷看饼的人
        for (const [w1, x, y] of [['lead3', -112, 240], ['sol1', -74, 246], ['lead2', -34, 242], ['sol3', 6, 248]]) person(w1, x, y, { k: 0.95, face: -1, nod: 0.26, lean: 0.06, breath: br(now, x) }); person('lead1', -168, 246, { k: 0.95, face: 1, nod: 0.26, breath: br(now, 2) }); });
    },
    news({ now, p, B }) {
      const v = cam(p, now), r = p.run; J.gilgal(v, now, { time: 'dawn', stones: 0, city: 0 }); lens(v, 1, () => { person('lead2', 78, 246, { face: 1, breath: br(now, 1) }); person('lead1', 40, 250, { face: 1, breath: br(now, 2) }); person('joshua', 132, 252, { k: 1.05, face: 1, breath: br(now) * 1.4, nod: at(B, '约书亚听完') ? 0.42 : 0.02, h1: at(B, '约书亚听完') ? [12, -84] : null }); const x = lerp(420, 214, r), go = r < 0.97; person('spy1', x, 254, { face: -1, lean: go ? 0.24 : 0.2, step: go ? now * 9 : null, breath: br(now * 2.4) * 2.4, h1: go ? null : [-38 * -1, -84], h2: go ? null : [10, -40] }); });
    },
    march({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0 }); lens(v, 0.85, () => J.folk(-340 + ((now * 9) % 60), 620 + ((now * 9) % 60), 228, 42, now, { k: 1.8, walk: 1, spears: 0.55 })); lens(v, 1, () => { ['sol3', 'sol1', 'lead2', 'joshua', 'lead1', 'sol2'].forEach((w, n) => { const x = 30 + n * 62, y = 252 + (n % 2) * 8; person(w, x, y, { k: w === 'joshua' ? 1.05 : 1, face: 1, step: now * 5 + n * 1.3, nod: 0.14, lean: 0.07, h1: w.startsWith('sol') ? [18, -56] : null }); if (w.startsWith('sol')) spear(x + 18, y - 4, 104, 0.06); }); }); },
    /** 山上四座城 */
    four({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'day', { sun: [90, 30, 16] }); const hill = (d, y, h, c, o) => lens(v, d, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y - h * (0.5 + 0.5 * Math.sin(x * 0.0135 + o))]); q.push([1900, 900]); poly(q, c); });
      hill(0.5, 178, 46, '#93a07a', 2.2); lens(v, 0.5, () => { J.town(330, 140, 0.4); J.town(82, 160, 0.42); }); hill(0.7, 204, 40, '#8b965a', 5); lens(v, 0.7, () => { J.town(20, 196, 0.56); J.town(256, 182, 0.98); for (let n = -6; n < 11; n++) if (n !== 3 && n !== 2 && n !== 4) J.olive(n * 78, 208, 0.34); }); lens(v, 1, () => { flat(228, '#a9ae70'); poly([[180, 228], [230, 228], [330, 420], [0, 420]], '#dcc596'); J.folk(-300, 700, 250, 60, now, { k: 1.4, spears: 0.6, walk: 1, spread: 26 }); });
    },
    stand: standSet, judge: judgeSet, judgeB: judgeSet,
    work({ now, p, B }) {
      const v = cam(p, now), m = p.meet, c = m > 0.3 ? 0 : ov(now * 0.55), up = c < 0.6 ? ramp(c, 0, 0.55) : 1 - ramp(c, 0.6, 0.7); J.gilgal(v, now, { city: 0, stones: 0 });
      lens(v, 1, () => { S.altar(120, 246, 1.35, now, 24); S.well(424, 250, 1.1); person('g3', 384, 250, { face: 1, lean: 0.3 + 0.1 * Math.sin(now * 2), h1: [30, -46 + Math.sin(now * 2) * 8], h2: [27, -38 - Math.sin(now * 2) * 8] }); limb([[414, 204 + Math.sin(now * 2) * 8], [424, 222]], '#c9a26a', 2.4);
        const wx = lerp(lerp(210, 190, 0.5 + 0.5 * Math.sin(now * 0.4)), 46, m); jar(168, 250, 1.3, '#a8683c'); person('g2', wx, 240, { face: -1, step: m > 0.98 ? null : now * 4, breath: br(now), h1: [14, -60], h2: [12, -54] }); jar(wx - 14, 190, 0.55);
        box(302, 232, 40, 24, '#7a5236', 5); oval(322, 232, 20, 6, '#c99a62'); if (c < 0.62) limb([[322, 230], [322, 208]], '#a8743f', 9); else for (const f of [-1, 1]) limb([[322 + f * (c - 0.6) * 40, 230], [322 + f * (6 + (c - 0.6) * 60), 210 + (c - 0.6) * 30]], '#a8743f', 5); for (let n = 0; n < 9; n++) { limb([[352 + (n % 3) * 9, 262 - Math.floor(n / 3) * 8], [384 + (n % 3) * 9, 260 - Math.floor(n / 3) * 8]], n % 2 ? '#8a5a34' : '#a8743f', 7); }
        const hx = lerp(34, 12, up), hy = lerp(-44, -104, up); person('oldg', 286, 254, m > 0.3 ? { face: -1, breath: br(now), nod: 0.1, h1: [10, -42], h2: [-12, -42] } : { face: 1, lean: lerp(0.34, -0.04, up), h1: [hx, hy], h2: [hx - 6, hy + 4] }); if (m > 0.3) { axe(299, 254, 0.1); } else axe(286 + hx - 3, 254 + hy + 3, lerp(1.5, -0.7, up));
        const jx = lerp(60, 222, m); if (m > 0.01) { person('joshua', jx, 262, { k: 1.05, face: 1, step: m < 0.98 ? now * 5 : null, breath: br(now), nod: 0.06 }); } });
    },
    gibEve({ now, p }) { const v = cam(p, now); wall(v, now, { time: 'dusk', gate: 1, lit: 1 }); lens(v, 0.86, () => { for (const [x, y] of [[300, 40], [430, 34], [560, 44]]) for (let n = 0; n < 7; n++) { const u = ov(now * 0.07 + n / 7); oval(x + Math.sin(u * 5 + n) * 5 + u * 20, y - u * 80, 4 + u * 10, 3 + u * 8, `rgba(232,216,220,${0.3 * (1 - u)})`); } }); lens(v, 1, () => { person('oldg', 240, 250, { face: 1, step: now * 3.4, h2: [-14, -44], nod: 0.1 }); person('child', 288 - (now % 1) * 0, 246, { k: 0.62, face: -1, h1: [24, -84], h2: [20, -80] }); }); },
    /** 耶路撒冷王的房顶 */
    jeru({ now, p }) {
      const v = cam(p, now); J.air(v, now, 'night', { sun: [90, 24, 13] }); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) house(n * 70 + 20, 214, 0.9 + RN[n + 20] * 0.5, n % 3 ? 0.7 : 0, J.tone('#c4a273', 'night'), J.tone('#a4865c', 'night')); });
      lens(v, 1, () => { box(-1500, 206, 3400, 30, '#4a4468'); for (let n = -30; n < 50; n++) box(n * 34, 194, 21, 14, '#4a4468'); flat(230, '#3f3957'); box(316, 40, 700, 196, '#544c70'); box(336, 96, 56, 140, '#2a2038'); glow(364, 170, 80, 0.7); box(342, 102, 44, 134, '#e9a95c'); S.oil(120, 206, 1.2, now, 1); person('jeru', 168, 252, { k: 1.05, face: 1, breath: br(now) * 1.6, nod: 0.02, h1: [24, -54], h2: [18, -50] }); person('spy2', 244, 254, { face: -1, sit: 1, seat: 18, lean: 0.2, nod: 0.2, breath: br(now * 2, 3) * 2, h1: [32, -56] }); person('cguard', 300, 246, { face: -1, breath: br(now, 5), h1: [18, -56] }); spear(282, 246, 108); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
