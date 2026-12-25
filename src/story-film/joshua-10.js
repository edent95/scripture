// 《约书亚记》第 10 章，「讲成故事」的写法：骗过他的人来求救，他走了一整夜去守那个约；天不够长，他对着太阳开口；回来时鞋底磨穿了，有人端来一碗水。
// 镜头：p 里的 cx、cy、z。基遍在右边，逃跑的人往左（西）。上帝的回答只有上面来的光。
// 打仗只画逃跑的小人影、塌下来的帐篷、冰雹；五个王的死只画五棵树和地上五顶王冠；后面一座座城收成一幕，灯都不亮。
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
const MORE = { ...JOSHUA_FOLK, ...GIB, kingA: { ...FOLK.saul, cloth: '#8a5a2f', top: '#8a5a2f', shade: '#6a4422' }, kingB: { ...FOLK.ahab, cloth: '#3f5f7a', top: '#3f5f7a', shade: '#2e475c' }, kingC: { ...FOLK.belshazzar, cloth: '#7a2f3a', top: '#7a2f3a', shade: '#5a222b' }, kingD: { ...FOLK.darius, cloth: '#5f7a4a', top: '#5f7a4a', shade: '#475d36' }, jeru: { ...FOLK.ahab, cloth: '#6a3a5a', top: '#6a3a5a', shade: '#4f2a43', skin: '#a86f48' }, north: { ...FOLK.ahab, cloth: '#2f6a68', top: '#2f6a68', shade: '#22504e', skin: '#9a623f' } };
const KINGS = ['kingA', 'jeru', 'kingB', 'kingC', 'kingD'];

const TIN = { cx: 200, cy: 156, z: 1, up: 0, plead: 1 }, SUN = { cx: 200, cy: 140, z: 0.85, arm: 0, look: 0, lit: 0 }, CAVE = { cx: 200, cy: 150, z: 1, go: 0, roll: 0 }, LIST = { cx: 0, cy: 150, z: 0.9 };
const START = {
  jeru: { cx: 200, cy: 150, z: 1 }, ruin: { cx: 200, cy: 140, z: 0.85 }, strong: { cx: 260, cy: 130, z: 0.85 }, ride: { cx: 200, cy: 150, z: 1 }, court: { cx: 200, cy: 150, z: 1 }, siege: { cx: 160, cy: 140, z: 0.75 }, onwall: { cx: 200, cy: 140, z: 0.9 },
  slip: { cx: 200, cy: 150, z: 1, go: 0 }, tin: TIN, tinB: TIN, shoe: { cx: 200, cy: 150, z: 1 }, out: { cx: 200, cy: 150, z: 1, lit: 0 }, climb: { cx: 200, cy: 150, z: 1 }, crest: { cx: 200, cy: 150, z: 1.4 },
  asleep: { cx: 200, cy: 150, z: 1 }, rout: { cx: 200, cy: 150, z: 1, go: 0 }, down: { cx: 200, cy: 140, z: 0.8 }, hail: { cx: 200, cy: 150, z: 1 }, sun: SUN, sunB: { ...SUN, z: 1.1, arm: 1 }, shadow: { cx: 200, cy: 170, z: 1.1 }, chase: { cx: 200, cy: 150, z: 0.9 }, chaseB: { cx: 200, cy: 150, z: 1.1 },
  caveIn: CAVE, dark: { cx: 200, cy: 150, z: 1, shut: 0 }, darkB: { cx: 200, cy: 150, z: 1, shut: 0 }, told: { cx: 200, cy: 150, z: 1, run: 0 }, caveRoll: CAVE, back: { cx: 200, cy: 150, z: 1 },
  caveOut: { ...CAVE, roll: 0 }, line: { cx: 200, cy: 150, z: 1, near: 0 }, river: { cx: 200, cy: 150, z: 1 }, trees: { cx: 200, cy: 150, z: 0.9 }, caveEnd: { ...CAVE, roll: 1 }, list: LIST, listDusk: { ...LIST, cx: 520 }, listNight: { ...LIST, cx: 760 },
  home: { cx: 200, cy: 150, z: 0.9 }, bowl: { cx: 160, cy: 160, z: 1.1, give: 0, sip: 0 }, north: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['耶路撒冷的王叫亚多尼洗德', 'jeru', 7, { cx: 200, cy: 156, z: 1.4 }],
  ['第一个：艾城灭了', 'ruin', 6, { cx: 220, cy: 146, z: 1.2 }],
  ['他更怕第二个', 'strong', 7, { cx: 280, cy: 128, z: 1.1 }],
  ['四个送信的人骑上驴', 'ride', 7, { cx: 206, cy: 162, z: 1.3 }],
  ['口信是一样的', 'court', 7, { cx: 206, cy: 156, z: 1.5 }],
  ['没过多久，五个王的帐篷', 'siege', 7, { cx: 190, cy: 140, z: 0.85 }],
  ['天黑以后，城墙上的人', 'onwall', 7, { cx: 200, cy: 158, z: 1.25 }],
  ['有个人从城里溜了出来', 'slip', 7, { cx: 190, cy: 160, z: 1.25, go: 1 }],
  ['「不要撒手不管你的仆人！」', 'tin', 7, { cx: 214, cy: 168, z: 1.45 }],
  ['帐篷里的人都在看他的鞋', 'tin', 6, { cx: 96, cy: 162, z: 1.9, plead: 0 }],
  ['鞋是破的。上一回来的基遍人', 'shoe', 7, { cx: 200, cy: 178, z: 1.6 }],
  ['约书亚也在看', 'tinB', 6, { cx: 178, cy: 160, z: 2.3, plead: 0 }],
  ['要是不去呢', 'tinB', 7, { cx: 84, cy: 158, z: 2.2 }],
  ['约书亚站起来，把刀系在腰上', 'tinB', 7, { cx: 184, cy: 150, z: 1.7, up: 1 }],
  ['所有能打仗的人都跟着他出了营', 'out', 7, { cx: 210, cy: 156, z: 1.1 }],
  ['耶和华对他说：「不要怕他们', 'out', 8, { cx: 262, cy: 128, z: 1.15, lit: 1 }],
  ['从吉甲到基遍，一路都是上坡', 'climb', 7, { cx: 200, cy: 140, z: 0.85 }],
  ['石头在脚底下滚', 'climb', 7, { cx: 160, cy: 186, z: 1.9 }],
  ['天边刚有一点白', 'crest', 7, { cx: 128, cy: 154, z: 1.9 }],
  ['山下是一圈快要灭的火', 'crest', 8, { cx: 240, cy: 146, z: 0.9 }],
  ['五个王的兵还在睡', 'asleep', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['「耶和华使他们在以色列人面前乱成一团。」', 'rout', 7, { cx: 196, cy: 160, z: 1.15, go: 1 }],
  ['他们往西逃，挤上伯和仑的山路', 'down', 7, { cx: 190, cy: 150, z: 1 }],
  ['天忽然黑了', 'hail', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['冰雹停了。云散开', 'sun', 8, { cx: 200, cy: 130, z: 0.95 }],
  ['约书亚站在坡上喘气', 'sun', 6, { cx: 200, cy: 164, z: 1.9 }],
  ['他看看太阳。天还有多长', 'sun', 6, { cx: 214, cy: 146, z: 2.4, look: 1 }],
  ['他当着所有人的面，对耶和华说话', 'sun', 6, { cx: 200, cy: 146, z: 1.15, look: 1, arm: 0.2 }],
  ['「太阳啊，你停在基遍！」', 'sunB', 7, { cx: 262, cy: 124, z: 1.6, look: 1 }],
  ['「月亮啊，你停在亚雅仑谷！」', 'sunB', 7, { cx: 132, cy: 130, z: 1.55, look: -1, arm: -1 }],
  ['士兵们都往天上看', 'sunB', 6, { cx: 90, cy: 176, z: 1.9, arm: 0 }],
  ['一个年轻的兵盯着自己脚边的影子', 'shadow', 7, { cx: 196, cy: 196, z: 1.7 }],
  ['「太阳在天空当中停着', 'chase', 8, { cx: 200, cy: 130, z: 0.8 }],
  ['在那以前，在那以后，都没有过', 'sunB', 8, { cx: 200, cy: 122, z: 0.9, lit: 1, look: 1 }],
  ['五个王丢下了队伍', 'caveIn', 7, { cx: 214, cy: 156, z: 1.25, go: 1 }],
  ['洞里又黑又窄', 'dark', 7, { cx: 190, cy: 172, z: 1.35 }],
  ['有人跑来告诉约书亚', 'told', 6, { cx: 196, cy: 158, z: 1.5, run: 1 }],
  ['「把几块大石头滚到洞口，」', 'caveRoll', 7, { cx: 230, cy: 164, z: 1.35, roll: 0.75 }],
  ['石头一块一块滚过来', 'darkB', 7, { cx: 200, cy: 166, z: 1.15, shut: 1 }],
  ['他自己接着追', 'chaseB', 7, { cx: 190, cy: 160, z: 1.4 }],
  ['约书亚和以色列人一路追杀', 'back', 7, { cx: 190, cy: 160, z: 1.2 }],
  ['石头推开，太阳照了进去', 'caveOut', 8, { cx: 200, cy: 158, z: 1.3, go: 1 }],
  ['约书亚把军官们叫上前', 'line', 7, { cx: 200, cy: 158, z: 1.15 }],
  ['军官们就走上去', 'line', 6, { cx: 284, cy: 164, z: 1.8, near: 1 }],
  ['「不要怕，不要惊慌；」', 'line', 6, { cx: 84, cy: 152, z: 2.2 }],
  ['这句话的头一半', 'river', 8, { cx: 150, cy: 140, z: 1.2 }],
  ['那一天，约书亚把五个王杀了', 'trees', 7, { cx: 200, cy: 168, z: 1.15 }],
  ['「太阳快要落下的时候」', 'caveEnd', 7, { cx: 230, cy: 160, z: 1.3 }],
  ['后面的事，经文写得很快', 'list', 8, { cx: 240, cy: 150, z: 0.9 }],
  ['队伍从一座城走到下一座城', 'listDusk', 8, { cx: 700, cy: 150, z: 1 }],
  ['山地，南地，低地，山坡', 'listDusk', 7, { cx: 860, cy: 140, z: 0.8 }],
  ['那些城里没有亮起灯', 'listNight', 8, { cx: 860, cy: 146, z: 1 }],
  ['约书亚和所有的人「回到吉甲的营里」', 'home', 7, { cx: 200, cy: 152, z: 1.1 }],
  ['他在帐篷门口坐下，脱了鞋', 'bowl', 7, { cx: 146, cy: 178, z: 1.7 }],
  ['坛边有人在劈柴，是基遍人', 'bowl', 7, { cx: 214, cy: 164, z: 1.35, give: 1 }],
  ['他看见了那双鞋', 'bowl', 6, { cx: 172, cy: 232, z: 3 }],
  ['约书亚接过碗', 'bowl', 7, { cx: 150, cy: 176, z: 2, sip: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE); S.g = g;
  const J = joshuaStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, wash, blaze, tent, donkey, house, rock } = S, { tone, folk, wee } = J;
  const { br, ov, at, sword, spear, foot, wall } = joshuaKit(S, J);
  const josh = (x, y, o = {}) => { person('joshua', x, y, { k: 1.05, ...o }); if (!o.sit) sword(x, y, o.face ?? 1, o.k ?? 1.05); };
  const ranks = (x0, n, now, { dx = 46, y = 250, face = 1, pace = 5, lean = 0.08, sp = 1 } = {}) => { for (let q = 0; q < n; q++) { const x = x0 + q * dx, w = ['sol1', 'sol2', 'sol3'][q % 3]; person(w, x, y + (q % 2) * 8, { face, step: now * pace + q * 1.4, lean, h1: [18, -56] }); if (sp) spear(x + face * 18, y + (q % 2) * 8 - 4, 102, face * 0.08); } };
  /** 五个王的营：小帐篷和火堆 */
  const camps = (x0, x1, y, now, { fire = 1, time = 'dusk', k = 0.5, down = 0 } = {}) => { for (let n = 0; x0 + n * 62 < x1; n++) { const x = x0 + n * 62 + RN[n] * 18, yy = y + (n % 3) * 9; put(x, yy, 1, () => { g.scale(1, 1 - down * (0.4 + 0.5 * RN[n + 3])); tent(0, 0, k, time === 'night' ? 0.5 * fire : 0, tone(['#7a4a4a', '#4f5f7a', '#6a5a3a', '#6a4a6a', '#4f6a56'][n % 5], time), tone('#3c3040', time)); }); if (fire > 0.05) blaze(x + 34 * k * 2, yy + 4, 9 + 3 * fire, 13 * fire, now, 0.9); } };
  const king = (w, x, y, o) => person(w, x, y, o);
  const rider = (x, y, k, now, who = 'spy2', face = -1) => { donkey(x, y, k * 1.15, now * 1.7, { face, go: 1 }); person(who, x - face * 2, y - 36 * k, { k: k * 0.9, face, sit: 1, seat: 8, lean: 0.24, h1: [26, -28], h2: [22, -26] }); };
  const palace = (v, now, time) => {
    J.air(v, now, time, { sun: time === 'night' ? [90, 24, 13] : [70, 120, 18] }); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) house(n * 70 + 20, 214, 0.9 + RN[n + 20] * 0.5, time === 'night' && n % 3 ? 0.7 : 0, tone('#c4a273', time), tone('#a4865c', time)); });
    lens(v, 1, () => { const c = tone('#b99c78', time); box(-1500, 206, 3400, 30, c); for (let n = -30; n < 50; n++) box(n * 34, 194, 21, 14, c); flat(230, tone('#a5886a', time)); box(330, 40, 700, 196, tone('#c4a883', time)); box(350, 96, 56, 140, tone('#4a382e', time)); if (time !== 'day') { glow(378, 170, 80, 0.6); box(356, 102, 44, 134, '#e9a95c'); } });
  };
  /** 约书亚的大帐篷里面 */
  const tinSet = ({ s, now, p, B }) => {
    const v = cam(p, now), u = p.up, l = p.plead; wash(['#33243a', '#6a4640']); lens(v, 1, () => {
      box(-1500, -600, 3400, 900, '#4c3440'); for (let n = -9; n < 14; n++) { poly([[n * 80, -500], [n * 80 + 40, -500], [n * 80 + 52, 230], [n * 80 - 8, 230]], n % 2 ? '#573c47' : '#523843'); } for (const x of [40, 372]) limb([[x, -300], [x, 238]], '#8a5a34', 7);
      poly([[262, 228], [270, 96], [318, 70], [350, 100], [356, 228]], '#141a3c'); for (let n = 0; n < 9; n++) oval(276 + RN[n] * 68, 100 + RN[n + 9] * 90, 1, 1, '#f1ecd8'); poly([[262, 228], [270, 96], [288, 84], [276, 150], [250, 228]], '#6b4a50');
      flat(228, '#5a3f3c'); poly([[60, 244], [330, 244], [362, 280], [20, 280]], '#8c3f36'); for (let n = 0; n < 7; n++) limb([[70 + n * 40, 246], [58 + n * 46, 278]], '#d9a860', 2); glow(120, 110, 260, 0.36, '255,190,110'); limb([[120, -200], [120, 74]], '#c9a26a', 1.6); S.oil(120, 86, 1.3, now, 1);
      const stare = l < 0.5 ? 0.34 : 0.1; person('lead1', 52, 246, { k: 0.99, face: 1, breath: br(now, 1), nod: stare }); person('lead2', 92, 240, { k: 0.98, face: at(B, '要是不去') && Math.sin(now * 1.2) > 0 ? -1 : 1, breath: br(now, 2), nod: stare }); person('sol1', 14, 250, { face: 1, breath: br(now, 3), nod: stare }); person('lead3', 128, 238, { k: 0.98, face: at(B, '要是不去') ? -1 : 1, breath: br(now, 4), nod: at(B, '要是不去') ? 0.05 : stare, h1: at(B, '要是不去') ? [14, -60] : null });
      if (u < 0.5) { S.box(160, 230, 34, 20, '#7a5236', 3); person('joshua', 178, 250, { k: 1.05, sit: 1, seat: 22, face: 1, breath: br(now), nod: l < 0.5 ? 0.36 : 0.08, lean: 0.06 }); } else { person('joshua', 180, 252, { k: 1.05, face: 1, breath: br(now), nod: 0.02, h1: [8, -48], h2: [2, -50] }); sword(180, 252, 1, 1.05); }
      person('g3r', 268, 254, { face: -1, sit: 1, seat: 12, lean: 0.24 + 0.05 * Math.sin(now * 3), nod: -0.1, breath: br(now * 2.4) * 2, h1: [lerp(24, 40, l), lerp(-26, -64, l)], h2: [lerp(20, 36, l), lerp(-22, -56, l)] });
    });
  };
  const hillLine = (y, h, f, o) => (x) => y - h * (0.5 + 0.5 * Math.sin(x * f + o));
  const mound = (fn, c) => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, fn(x)]); q.push([1900, 1100]); poly(q, c); };
  const sunSet = ({ now, p, B }) => {
    const v = cam(p, now), A = p.arm, L = p.look; wash(['#3f7fb8', '#86bcd6', '#e6e2c4']);
    lens(v, 0.5, () => { glow(326, 34, 210, 0.85, '255,232,160'); oval(326, 34, 21, 21, '#fff1c0'); glow(66, 52, 60, 0.25, '255,255,255'); oval(66, 52, 15, 15, 'rgba(250,248,236,.86)'); for (const [x, y, r] of [[58, 47, 3.4], [71, 56, 4.2], [64, 60, 2]]) oval(x, y, r, r * 0.8, 'rgba(206,214,216,.6)'); for (const [x, y, w] of [[-90, 90, 60], [480, 96, 70], [196, 18, 40], [-260, 40, 80], [650, 50, 80]]) { oval(x + Math.sin(now * 0.1) * 4, y, w, 7, 'rgba(255,250,236,.6)'); oval(x + 14, y - 7, w * 0.5, 7, 'rgba(255,250,236,.5)'); } });
    lens(v, 0.55, () => { mound(hillLine(206, 30, 0.009, 4.2), '#9fae92'); poly([[-900, 214], [-200, 190], [60, 184], [160, 200], [190, 240], [-900, 260]], '#a9bd7a'); for (let n = 0; n < 9; n++) limb([[-300 + n * 50, 214 - (n % 3) * 6], [-262 + n * 50, 212 - (n % 3) * 6]], '#8fa562', 3); mound((x) => 214 - 48 * Math.exp(-(((x - 330) / 90) ** 2)), '#93a06c'); J.town(330, 170, 0.8); });
    lens(v, 0.85, () => { mound(hillLine(232, 12, 0.012, 1), '#a3a566'); folk(-380, 60, 234, 17, now, { k: 2.0, spears: 0.6 }); folk(330, 760, 236, 14, now, { k: 2.1, spears: 0.6, face: -1 }); });
    lens(v, 1, () => {
      mound((x) => 262 - 26 * Math.exp(-(((x - 200) / 130) ** 2)), '#b5a86a'); for (let n = 0; n < 40; n++) oval(-300 + n * 26 + RN[n] * 14, 262 + RN[n + 40] * 40, 2.4 + RN[n + 9] * 2, 2 + RN[n + 9] * 1.4, '#eef4f4');
      S.above(200, 250, p.lit, now);
      const up = at(B, '士兵们') || at(B, '在那以前') ? 0.4 : 0; [['sol2', 26, 1], ['sol1', 66, 1], ['sol3', 108, 1], ['lead2', 300, -1], ['sol1', 340, -1], ['sol2', 382, -1]].forEach(([w, x, f], n) => { const y = 264 + (n % 2) * 6; person(w, x, y, { face: f, breath: br(now, n) * 1.6, nod: -up, h1: up && n === 1 ? [14, -96] : [18, -56], h2: null }); if (n !== 1 || !up) spear(x + f * 18, y - 2, 102, f * 0.04); });
      const f = L < 0 ? -1 : 1, a = Math.abs(A), pant = at(B, '约书亚站在坡'); josh(200, 244, { face: f, lean: pant ? 0.3 : 0, nod: pant ? 0.14 : -0.3 * Math.abs(L), breath: pant ? Math.sin(now * 4) * 2 : br(now), h1: pant ? [18, -40] : a > 0.02 ? [lerp(8, 24, a), lerp(-42, -110, a)] : null, h2: pant ? [14, -36] : null });
    });
  };
  /** 一群人往左逃，后面一群人在追 */
  const chaseSet = (close) => ({ now, p }) => {
    const v = cam(p, now); wash(['#3f7fb8', '#86bcd6', '#e6e2c4']); lens(v, 0.2, () => { glow(200, 8, 210, 0.85, '255,232,160'); oval(200, 8, 20, 20, '#fff1c0'); }); lens(v, 0.5, () => { mound(hillLine(206, 34, 0.011, 2), '#9fae92'); J.town(420, 180, 0.4); }); lens(v, 0.75, () => { mound(hillLine(222, 14, 0.014, 0.4), '#a9ae70'); for (let n = -8; n < 14; n++) J.olive(n * 80 + 20, 226, 0.36); });
    lens(v, 1, () => { flat(230, '#c4b078'); for (let n = 0; n < 20; n++) { const x = ((n * 71 + now * 60) % 1100) - 350; rock(x, 240 + (n % 4) * 12, 0.26, '#a89a78', '#8a7d60'); } const m = Math.sin(now * 0.8) * 5;
      if (close) { folk(-260, 20, 240, 12, now * 2, { k: 2.4, walk: 1, face: -1 }); folk(250, 620, 238, 20, now * 2, { k: 2.3, walk: 1, face: -1, spears: 0.6 }); ranks(236, 4, now, { face: -1, pace: 8.5, lean: 0.24, y: 252 }); josh(176 + m, 256, { face: -1, lean: 0.24, step: now * 8.5, h1: [34, -84], h2: [-14, -52] }); } else { folk(-420 + m, 60 + m, 240, 25, now * 2, { k: 2.4, walk: 1, face: -1, spread: 26 }); folk(190 + m, 760, 242, 36, now * 2, { k: 2.5, walk: 1, face: -1, spears: 0.6, spread: 26 }); josh(170 + m, 262, { k: 0.85, face: -1, lean: 0.24, step: now * 8.5, h1: [34, -84] }); } });
    S.dust(250, now, 0.2);
  };
  /** 玛基大的山洞：洞口在右边 (300, 236) */
  const caveSet = ({ s, now, p, B }) => {
    const v = cam(p, now), q = p.roll, dusk = B.set === 'caveEnd', t = dusk ? 'dusk' : 'day', G = p.go; J.air(v, now, t, { sun: dusk ? [70, 168, 19] : [90, 34, 16] }); lens(v, 0.6, () => { mound(hillLine(214, 20, 0.012, 1), tone('#a9ae70', t)); for (let n = -7; n < 5; n++) J.olive(n * 70, 214, 0.34, t); });
    lens(v, 1, () => {
      flat(228, tone('#c9ae78', t)); poly([[170, 232], [196, 160], [232, 108], [286, 74], [350, 66], [420, 88], [520, 60], [700, 90], [1900, 70], [1900, 240]], tone('#a8967c', t)); poly([[232, 108], [286, 74], [350, 66], [330, 96], [262, 124]], tone('#beab8e', t)); poly([[420, 88], [520, 60], [560, 150], [470, 240], [400, 240]], tone('#94836a', t)); for (const [a, b, c, d] of [[210, 170, 236, 158], [400, 130, 430, 150], [480, 120, 520, 128], [250, 140, 262, 150]]) limb([[a, b], [c, d]], 'rgba(70,54,42,.3)', 2.4);
      g.beginPath(); g.moveTo(258, 240); g.quadraticCurveTo(254, 160, 300, 148); g.quadraticCurveTo(350, 150, 350, 240); g.closePath(); g.fillStyle = '#1c161c'; g.fill();
      const dim = (x) => cl((326 - x) / 34), clip = (f) => { g.save(); g.beginPath(); g.moveTo(-1500, -900); g.lineTo(346, -900); g.lineTo(346, 700); g.lineTo(-1500, 700); g.closePath(); g.clip(); f(); g.restore(); };
      if (B.set === 'caveIn') clip(() => KINGS.forEach((w, n) => { const x = lerp(60 + n * 44, 256 + n * 84, G); king(w, x, 246 + (n % 2) * 4, { a: dim(x), k: 0.96, face: 1, lean: 0.34, nod: 0.1, step: G < 0.98 ? now * 6 + n : null, h1: [22, -48], breath: br(now, n) }); }));
      if (B.set === 'caveOut') { clip(() => KINGS.forEach((w, n) => { const x = lerp(330 + n * 34, 104 + n * 43, G); king(w, x, 248 + (n % 2) * 6, { a: dim(x), k: 0.98, face: -1, nod: 0.14, step: G < 0.98 ? now * 4 + n : null, h1: [15, -90], breath: br(now, n) }); })); josh(38, 252, { face: 1, breath: br(now) }); person('sol2', 0, 246, { face: 1, breath: br(now, 2), h1: [18, -56] }); spear(18, 246, 102); }
      const bw = (x, y, k, c) => put(x, y, k, () => { oval(0, -20, 25, 22, tone(c, t)); oval(-7, -28, 11, 8, 'rgba(255,248,228,.18)'); limb([[8, -30], [14, -18], [8, -8]], 'rgba(50,38,34,.35)', 2); });
      const out = B.set === 'caveOut'; if (out) { bw(366, 252, 1.2, '#8c7c68'); bw(404, 256, 1.1, '#9a8a74'); person('sol1', 384, 262, { face: -1, breath: br(now, 5) }); } else if (B.set !== 'caveIn') { const r = (n) => ramp(q, n * 0.2, n * 0.2 + 0.35); [[322, 246, 1.35, '#8c7c68', 0], [280, 248, 1.4, '#9a8a74', 1], [304, 200, 1.5, '#87775f', 2]].forEach(([x, y, k, c, n]) => { const u = r(n); if (n < 2 || u > 0.5) bw(lerp(x - 170 + n * 20, x, u), y, k, c); }); }
      if (B.set === 'caveRoll') { [['sol1', 60], ['sol3', 24]].forEach(([w, x], n) => person(w, x + 110 * q, 254 + n * 6, { face: 1, lean: 0.46, step: q < 0.7 ? now * 4 + n : null, h1: [34, -52], h2: [30, -44] })); josh(-20, 250, { face: 1, breath: br(now), h1: [36, -74] }); person('sol2', 384, 256, { face: -1, breath: br(now, 3), h1: [18, -56] }); spear(366, 256, 104); }
      if (dusk) { person('sol2', 214, 254, { face: 1, breath: br(now, 3), h1: [18, -56], nod: 0.14 }); spear(232, 254, 104); person('sol3', 384, 258, { face: -1, breath: br(now, 4), nod: 0.2 }); josh(140, 254, { face: 1, breath: br(now), nod: 0.24 }); }
    });
  };
  /** 山洞里面 */
  const darkSet = ({ now, p }) => {
    const v = cam(p, now), q = p.shut; wash(['#0b0910', '#1c1620']); lens(v, 1, () => {
      const light = 1 - q * 0.86; glow(330, 180, 260, 0.7 * light, '255,236,190'); poly([[300, 236], [296, 150], [330, 116], [372, 140], [378, 236]], '#f3dfae'); poly([[300, 236], [378, 236], [150, 300], [-60, 300]], `rgba(255,232,180,${0.2 * light})`);
      const st = (x, y, r, k) => { if (k > 0.02) oval(lerp(x - 90, x, k), y, r, r * 0.95, '#2c242a'); }; g.save(); g.beginPath(); g.moveTo(300, 236); g.lineTo(296, 150); g.lineTo(330, 116); g.lineTo(372, 140); g.lineTo(378, 236); g.closePath(); g.clip(); st(318, 210, 36, ramp(q, 0, 0.4)); st(366, 214, 34, ramp(q, 0.2, 0.6)); st(330, 158, 34, ramp(q, 0.45, 0.8)); st(372, 158, 20, ramp(q, 0.65, 1)); g.restore();
      poly([[-1500, -700], [1900, -700], [1900, 60], [420, 90], [330, 96], [250, 70], [160, 96], [60, 60], [-40, 110], [-140, 260], [-1500, 260]], '#17121a'); poly([[378, 240], [372, 130], [420, 60], [1900, 60], [1900, 500], [378, 500]], '#17121a'); flat(240, '#241c22'); for (let n = 0; n < 9; n++) poly([[60 + n * 34, 70], [70 + n * 34, 70], [64 + n * 34, 96 + RN[n] * 14]], '#17121a');
      [58, 100, 144, 188, 232].forEach((x, n) => king(KINGS[n], x, 256 + (n % 2) * 8, { k: 0.95, face: 1, sit: 1, seat: 10, lean: 0.24, nod: n % 2 ? 0.3 : 0.06, breath: br(now, n), h1: [21, -36], h2: [17, -32] })); g.fillStyle = `rgba(12,8,16,${0.24 + 0.36 * q})`; g.fillRect(-1600, -900, 3600, 2200); if (q > 0.6) { limb([[350, 150], [344, 232]], `rgba(255,236,190,${q})`, 3); glow(346, 192, 60, 0.5 * q); }
    });
  };
  /** 一座一座城：镜头从左往右走过去 */
  const listSet = (t) => ({ now, p }) => {
    const v = cam(p, now); J.air(v, now, t, { sun: t === 'night' ? null : t === 'dusk' ? [330, 150, 19] : [90, 34, 16] }); lens(v, 0.6, () => mound(hillLine(212, 30, 0.01, 1), tone('#a9ae84', t)));
    lens(v, 1, () => { [40, 260, 480, 700, 920, 1140].forEach((x, n) => { poly([[x - 150, 240], [x - 86, 196 - (n % 3) * 10], [x + 86, 196 - (n % 3) * 10], [x + 150, 240]], tone(n % 2 ? '#b3a572' : '#a59a66', t)); J.town(x, 196 - (n % 3) * 10, 0.95 + (n % 2) * 0.12, { time: t }); if (t !== 'day' || n < 1) for (const u of [-24, 26]) J.plume(x + u, 150, 0.8, now + n, 0.7); }); flat(236, tone('#c4ae78', t)); poly([[-1500, 246], [1900, 242], [1900, 268], [-1500, 274]], tone('#dcc596', t)); if (t !== 'night') { const c = p.cx; folk(c - 190, c + 60, 260, 34, now, { k: 1.25, walk: 1, spears: 0.6, time: t, spread: 12 }); person('joshua', c + 78, 268, { k: 0.5, face: 1, step: now * 5 }); } });
  };

  return {
    /** 耶路撒冷王，两个报信的人 */
    jeru({ now, p }) { const v = cam(p, now); palace(v, now, 'dusk'); lens(v, 1, () => { person('jeru', 168, 252, { k: 1.05, face: 1, breath: br(now) * 1.6, h1: [22, -56], h2: [18, -50] }); person('spy2', 240, 254, { face: -1, sit: 1, seat: 18, lean: 0.2, nod: 0.16, breath: br(now * 2, 3) * 2, h1: [32, -56] }); person('spy1', 290, 250, { face: -1, step: now < 3 ? now * 6 : null, nod: 0.1, breath: br(now * 2, 4) * 2, h1: [24, -62] }); person('cguard', 104, 246, { face: 1, breath: br(now, 5), h1: [18, -56] }); spear(122, 246, 108); }); },
    ruin({ now, p }) { const v = cam(p, now); J.air(v, now, 'dusk', { sun: [80, 150, 18] }); lens(v, 0.8, () => { flat(204, '#8a6a5e'); oval(236, 236, 190, 62, '#9a7566'); J.town(236, 184, 1.2, { time: 'dusk', fall: 1, smoke: 0.9, now }); }); lens(v, 1, () => { flat(238, '#7d5c56'); for (let n = 0; n < 16; n++) rock(-420 + n * 62, 246 + (n % 3) * 9, 0.4 + RN[n] * 0.4, '#93705f', '#6f5248'); }); },
    strong({ now, p }) { const v = cam(p, now); wall(v, now, { time: 'day', gate: 1, top: () => { for (let n = 0; n < 13; n++) wee(252 + n * 30, 76, 1.5, ['#5f8478', '#a8674a', '#7a7fa0'][n % 3], now, { spear: 1, robe: 0, face: -1 }); } }); lens(v, 1, () => { person('oldg', 258, 250, { face: -1, breath: br(now), h1: [28, -56], h2: [24, -50] }); person('lead1', 212, 252, { face: 1, breath: br(now, 2), h1: [30, -56], h2: [26, -50] }); person('g2', 336, 248, { face: -1, breath: br(now, 3) }); person('sol1', 164, 256, { face: 1, breath: br(now, 4) }); }); },
    ride({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'day', town: 0, road: 0 }); lens(v, 1, () => { poly([[-1500, 240], [1900, 236], [1900, 270], [-1500, 276]], '#dcc596'); for (let n = 0; n < 16; n++) rock(((n * 83 + now * 70) % 1200) - 400, 246 + (n % 3) * 12, 0.22, '#b3a27f', '#93866f'); ['spy2', 'servant', 'spy1', 'man2'].forEach((w, n) => rider(74 + n * 84 + Math.sin(now * 0.7 + n) * 5, 254 + (n % 2) * 8, 1, now + n * 0.4, w)); }); S.dust(254, now, 0.2); },
    /** 其中一座城的王在听口信 */
    court({ now, p }) { const v = cam(p, now); wash(['#8a5f4a', '#c9a077']); lens(v, 1, () => { box(-1500, -500, 3400, 740, '#c99f72'); for (const x of [-140, 60, 330, 530]) { box(x - 14, -300, 28, 530, '#a8503f'); box(x - 22, 218, 44, 14, '#8a3f34'); } box(96, 30, 200, 8, '#a87a50'); poly([[130, 38], [270, 38], [262, 150], [138, 150]], '#3f6f8f'); for (let n = 0; n < 5; n++) limb([[146 + n * 27, 40], [148 + n * 26, 150]], '#e0b860', 2); flat(230, '#a87c58'); box(104, 218, 92, 18, '#8a6242', 2); box(122, 168, 58, 52, '#7a5236', 3); person('kingB', 152, 218, { k: 1.02, face: 1, sit: 1, seat: 24, lean: 0.08, breath: br(now), h1: [28, -56] }); person('spy2', 262, 252, { face: -1, sit: 1, seat: 18, lean: 0.12, breath: br(now * 2, 2) * 1.8, h1: [34, -62 + Math.sin(now * 2) * 3] }); person('cguard', 82, 246, { face: 1, breath: br(now, 4), h1: [18, -56] }); spear(100, 246, 108); person('wiseman', 350, 246, { face: -1, breath: br(now, 5), h1: [12, -62] }); }); },
    siege({ now, p }) { const v = cam(p, now); wall(v, now, { time: 'dusk', gate: 0, lit: 0.6, crowd: 1 }); lens(v, 1, () => { camps(-560, 170, 240, now, { k: 0.6 }); folk(-560, 210, 262, 60, now, { k: 1.2, spears: 0.7, time: 'dusk', spread: 20 }); for (const [x, c] of [[-300, '#8a5a2f'], [-160, '#6a3a5a'], [-30, '#3f5f7a'], [90, '#7a2f3a'], [190, '#5f7a4a']]) S.banner(x, 252, 92, c, now, 1); camps(420, 1300, 262, now, { k: 0.6 }); }); },
    /** 从城墙上往下看，满山的火 */
    onwall({ now, p }) { const v = cam(p, now); J.air(v, now, 'night', { sun: [306, 20, 12] }); lens(v, 0.6, () => { flat(140, '#23284e'); for (let n = 0; n < 24; n++) { const x = -260 + (n % 12) * 78 + RN[n] * 30, y = 158 + Math.floor(n / 12) * 22 + RN[n + 30] * 8; glow(x, y, 20, 0.55, '255,160,80'); } for (let n = 0; n < 90; n++) { const x = -320 + RN[n + 100] * 1050, y = 150 + RN[n + 200] * 50; poly([[x - 3, y], [x, y - 8 - Math.sin(now * 6 + n)], [x + 3, y]], n % 3 ? '#ff9a4a' : '#ffd28a'); } }); lens(v, 1, () => { box(-1500, 214, 3400, 400, '#4f4a6c'); for (let n = -30; n < 50; n++) box(n * 44, 200, 28, 16, '#4f4a6c'); flat(240, '#403c5c'); person('oldg', 170, 262, { face: 1, breath: br(now), nod: 0.14 }); person('g2', 216, 258, { face: 1, breath: br(now, 1), h1: [36, -70] }); person('woman', 116, 262, { k: 0.96, face: 1, breath: br(now, 2), nod: 0.2 }); person('g3', 304, 260, { face: -1, breath: br(now, 3), nod: 0.14, h1: [18, -56] }); spear(286, 260, 104); }); },
    slip({ now, p }) { const v = cam(p, now); J.air(v, now, 'night', { sun: [306, 24, 13] }); lens(v, 0.6, () => { mound((x) => 208 - 40 * Math.exp(-(((x - 60) / 110) ** 2)), '#2a3058'); J.town(60, 172, 0.7, { time: 'night', lit: 1 }); for (let n = 0; n < 12; n++) { const x = -60 + n * 22; poly([[x - 2, 208], [x, 202 - Math.sin(now * 6 + n)], [x + 2, 208]], '#ff9a4a'); } }); lens(v, 1, () => { flat(230, '#363a5e'); poly([[-1500, 244], [1900, 250], [1900, 276], [-1500, 268]], '#4d4c70'); for (let n = 0; n < 12; n++) J.olive(((n * 130 - now * 60) % 1500 + 1500) % 1500 - 560, 234, 0.8, 'night'); person('g3r', lerp(110, 210, p.go), 258, { face: 1, lean: 0.28, step: now * 10, breath: br(now * 3), h1: [22, -62], h2: [-14, -54] }); }); },
    tin: tinSet, tinB: tinSet,
    shoe({ now, p }) { const v = cam(p, now); wash(['#33243a', '#6a4640']); lens(v, 1, () => { box(-1500, -600, 3400, 900, '#4c3440'); for (let n = -9; n < 14; n++) poly([[n * 80, -500], [n * 80 + 40, -500], [n * 80 + 52, 230], [n * 80 - 8, 230]], n % 2 ? '#573c47' : '#523843'); flat(218, '#5a3f3c'); poly([[-60, 232], [500, 232], [560, 330], [-120, 330]], '#8c3f36'); glow(120, 120, 240, 0.4, '255,190,110'); oval(216, 246, 66, 6, 'rgba(30,14,16,.4)'); foot(204, 244, 1.25, { skin: '#a9734c', robe: '#96866a', raw: 1, c: '#6d4a34' }); }); },
    out({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'night', stones: 0, city: 0 }); lens(v, 0.86, () => folk(-420 + ((now * 8) % 40), 330 + ((now * 8) % 40), 230, 33, now, { k: 1.8, walk: 1, spears: 0.7, time: 'night' })); lens(v, 1, () => { S.above(268, 250, p.lit, now); ranks(60, 4, now, { y: 252, pace: 4.6 }); josh(268, 256, { face: 1, step: now * 4.6, nod: -0.24 * p.lit }); }); },
    /** 夜里上山 */
    climb({ now, p }) { const v = cam(p, now); J.air(v, now, 'night', { sun: [90, 26, 13] }); const f = (x) => 270 - (x - 60) * 0.26; lens(v, 0.6, () => mound((x) => 226 - x * 0.12, '#262c56')); lens(v, 1, () => { mound(f, '#3a3d62'); for (let n = 0; n < 26; n++) { const x = -420 + n * 46; rock(x, f(x) + 14 + (n % 3) * 14, 0.36 + RN[n] * 0.3, '#565a80', '#444869'); } for (let n = 0; n < 22; n++) { const x = 330 + n * 17; wee(x, f(x) + 3, 1.8, '#5f6486', now, { walk: 1, spear: n % 2, robe: 0, time: 'night' }); } for (let n = 0; n < 24; n++) { const x = -330 + n * 15; wee(x, f(x) + 3, 1.9, '#5f6486', now, { walk: 1, spear: n % 2, robe: 0, time: 'night' }); } const slow = now * 3.6; [['sol2', 56], ['sol1', 216], ['joshua', 272]].forEach(([w, x], n) => { person(w, x, f(x) + 6, { k: 1, face: 1, lean: 0.24, step: slow + n, h1: [24, -54] }); if (n < 2) spear(x + 24, f(x) + 2, 98, 0.1); else sword(x, f(x) + 6); }); const t = Math.sin(now * 1.1) * 0.5 + 0.5; person('sol3', 158, f(158) + 10, { face: 1, sit: 1, seat: lerp(10, 26, t), lean: lerp(0.5, 0.26, t), h1: [-18, lerp(-60, -72, t)], h2: [20, -18], nod: 0.1 }); person('lead2', 116, f(116) + 8, { face: 1, lean: 0.2, h1: [24, lerp(-60, -72, t) + 14], h2: [22, -50], breath: br(now, 5) }); for (let n = 0; n < 4; n++) { const u = ov(now * 0.35 + n / 4), x = 150 - u * 180; oval(x, f(x) + 6 - Math.abs(Math.sin(u * 14)) * 6, 4, 3.4, '#6a6e92'); } }); },
    /** 天快亮，从坡顶往下看 */
    crest({ now, p }) { const v = cam(p, now); wash(['#1c2450', '#54507c', '#c98a80', '#f0bd90'], -140, 210); lens(v, 0.12, () => S.stars(0.4, now)); lens(v, 0.55, () => { mound(hillLine(196, 22, 0.012, 3), '#5a5078'); }); lens(v, 0.72, () => { flat(202, '#55486a'); mound((x) => 216 - 26 * Math.exp(-(((x - 300) / 110) ** 2)), '#625274'); J.town(300, 192, 0.86, { time: 'dusk', lit: 1 }); for (let n = 0; n < 20; n++) { const a = (n / 20) * 6.283, x = 300 + Math.cos(a) * 150, y = 226 + Math.sin(a) * 18; if (y > 212) tent(x, y, 0.2, 0, '#4a3a52', '#3a2e44'); poly([[x + 12, y + 2], [x + 14, y - 5 - Math.sin(now * 5 + n)], [x + 16, y + 2]], '#ff9a4a'); glow(x + 14, y, 12, 0.4, '255,150,80'); } }); lens(v, 1, () => { poly([[-1500, 236], [40, 238], [150, 248], [210, 268], [250, 300], [300, 420], [-1500, 900]], '#352b4c'); folk(-420, 70, 238, 21, now, { k: 2.3, spears: 0.6, time: 'night' }); person('sol1', 60, 248, { face: 1, breath: br(now * 2, 2) * 1.6, lean: 0.14, h1: [18, -56] }); spear(78, 248, 100); josh(128, 252, { face: 1, breath: br(now * 2) * 1.6, lean: 0.1, nod: 0.06, h1: [32, -56] }); }); },
    asleep({ now, p }) { const v = cam(p, now); wash(['#2a2f60', '#6d5a86', '#e09a86', '#f5c898'], -140, 210); lens(v, 0.7, () => { mound((x) => 200 - 16 * Math.sin(x * 0.01 + 1), '#5f4f74'); folk(-300, 700, 186, 60, now, { k: 0.9, spears: 0.8, time: 'night' }); }); lens(v, 1, () => { flat(222, '#80667a'); camps(-300, 760, 230, now, { k: 0.8, fire: 0, time: 'dusk' }); [[96, 256, '#8a5a2f'], [190, 266, '#3f5f7a'], [292, 256, '#6a3a5a'], [10, 272, '#5f7a4a'], [380, 270, '#7a2f3a']].forEach(([x, y, c], n) => { const b = Math.sin(now * 1.2 + n) * 1.6; oval(x + 6, y + 4, 48, 6, 'rgba(40,24,50,.35)'); g.beginPath(); g.moveTo(x - 24, y + 3); g.quadraticCurveTo(x - 20, y - 20 - b, x + 8, y - 15 - b); g.quadraticCurveTo(x + 40, y - 14, x + 50, y + 3); g.closePath(); g.fillStyle = c; g.fill(); oval(x - 30, y - 4, 9, 8, '#8f5c3c'); oval(x - 33, y - 6, 9, 7, '#241a1c'); limb([[x - 6, y + 12], [x + 60, y + 9]], '#7a5236', 2.6); poly([[x + 60, y + 6], [x + 72, y + 9], [x + 60, y + 12]], '#dfe3e2'); }); for (const x of [240, 60]) { oval(x, 244, 12, 3.4, '#3a2a34'); oval(x, 243, 5, 1.8, '#ff8a4a'); for (let n = 0; n < 4; n++) { const u = ov(now * 0.1 + n / 4); oval(x + Math.sin(u * 5) * 5, 240 - u * 50, 3 + u * 6, 3 + u * 5, `rgba(230,214,226,${0.24 * (1 - u)})`); } } }); },
    /** 天亮时营里乱了 */
    rout({ now, p }) { const v = cam(p, now), q = p.go; wash(['#3a4a80', '#8f6f92', '#f0a888', '#f9d9a0'], -140, 210); lens(v, 0.7, () => { mound((x) => 204 - 14 * Math.sin(x * 0.01 + 1), '#7a6484'); folk(240 - q * 60, 900, 206, 46, now * 1.6, { k: 1, walk: 1, spears: 0.8, face: -1, time: 'dusk' }); }); lens(v, 1, () => { flat(222, '#a5826f'); camps(-300, 860, 230, now, { k: 0.8, fire: 0, time: 'dawn', down: q }); folk(-420, 420, 246, 25, now * 2.2, { k: 2.7, walk: 1, face: -1, spread: 24 }); [['cguard', 330, -1], ['man', 262, -1], ['cguard', 196, -1], ['servant', 120, 1], ['man2', 66, -1]].forEach(([w, x0, f], n) => { const x = x0 - (f < 0 ? q * 26 : -q * 20); person(w, x, 258 + (n % 2) * 8, { face: f, lean: 0.3, step: now * 9 + n * 2, h1: [26, -80 + Math.sin(now * 7 + n) * 8], h2: [-16, -60] }); }); for (const [x, y, r] of [[230, 276, 0.1], [90, 282, -0.14], [340, 280, 0.06]]) put(x, y, 1, () => { limb([[-30, 0], [30, 0]], '#7a5236', 2.6); poly([[30, -3], [42, 0], [30, 3]], '#dfe3e2'); }, r); }); S.dust(248, now * 2, 0.26); },
    down({ now, p }) { const v = cam(p, now); J.air(v, now, 'day', { sun: [330, 40, 15] }); const f = (x) => 168 + (300 - x) * 0.34; lens(v, 0.5, () => { mound(hillLine(214, 20, 0.01, 1), '#9fb286'); }); lens(v, 1, () => { mound((x) => Math.min(420, f(x) - 26), '#a59a72'); mound((x) => Math.min(460, f(x)), '#cdb783'); for (let n = 0; n < 60; n++) { const x = 560 - ((n * 13 + now * 26) % 780), l = (n % 4) * 7; wee(x, f(x) + 8 + l, 1.35, ['#8a5a2f', '#6a3a5a', '#3f5f7a', '#7a2f3a', '#5f7a4a'][n % 5], now * 2, { walk: 1, face: -1, robe: 0 }); } for (let n = 0; n < 14; n++) { const x = -260 + n * 70; rock(x, f(x) + 60 + (n % 3) * 14, 0.8, '#b3a27f', '#93866f'); } }); S.dust(210, now * 2, 0.18); },
    hail({ now, p }) { const v = cam(p, now), f = (x) => 196 + (300 - x) * 0.2; J.air(v, now, 'day', { sun: null }); wash(['#10141f', '#29323f', '#566068']); lens(v, 0.5, () => { mound(hillLine(204, 20, 0.01, 1), '#3f4a48'); for (let n = 0; n < 12; n++) { const x = -260 + n * 80; oval(x + Math.sin(now * 0.3 + n) * 8, 20 + (n % 3) * 14, 80, 26, n % 2 ? '#222a36' : '#2c3542'); } }); lens(v, 1, () => { mound((x) => Math.min(420, f(x)), '#6d6856'); for (let n = 0; n < 40; n++) { const x = 520 - ((n * 17 + now * 24) % 740); wee(x, f(x) + 12 + (n % 4) * 9, 1.9, ['#5f4430', '#4a3044', '#33475a', '#5a2a32', '#45563a'][n % 5], now * 2, { walk: 1, face: -1, robe: 0, time: 'dusk' }); } [[96, 1], [186, 0], [286, 1]].forEach(([x, w], n) => person(w ? 'cguard' : 'man', x, f(x) + 44, { face: -1, lean: 0.36, step: now * 8 + n * 2, h1: [6, -112], h2: [-4, -110] })); for (let n = 0; n < 60; n++) { const u = ov(now * 1.5 + RN[n]), x = -240 + RN[n + 60] * 900 - u * 60, y = -120 + u * 400, r = 3 + RN[n + 20] * 5; limb([[x + 6, y - 26], [x + 1, y - 5]], 'rgba(230,240,246,.3)', r * 0.8); oval(x, y, r, r, '#e6eef2'); oval(x - r * 0.3, y - r * 0.3, r * 0.4, r * 0.4, '#ffffff'); } for (let n = 0; n < 40; n++) { const x = -240 + n * 22 + RN[n] * 10; oval(x, f(x) + 18 + RN[n + 9] * 60, 4 + RN[n + 3] * 3, 3 + RN[n + 3] * 2, '#dfe8ec'); } }); },
    sun: sunSet, sunB: sunSet, chase: chaseSet(false), chaseB: chaseSet(true),
    /** 脚边的影子不变长 */
    shadow({ now, p }) { const v = cam(p, now); wash(['#3f7fb8', '#86bcd6', '#e6e2c4']); lens(v, 0.6, () => { mound(hillLine(190, 20, 0.012, 2), '#a9ae84'); }); lens(v, 1, () => { flat(196, '#d3bc84'); for (let n = 0; n < 22; n++) { const x = ((n * 61 + now * 70) % 1200) - 400; oval(x, 206 + (n % 6) * 16, 15, 2.4, 'rgba(130,96,54,.25)'); if (n % 3 === 0) rock(x + 20, 214 + (n % 5) * 14, 0.3, '#b3a27f', '#93866f'); } folk(-300, 60, 208, 14, now * 2, { k: 1.3, walk: 1, face: -1 }); oval(216, 262, 30, 5.4, 'rgba(84,58,40,.5)'); oval(250, 264, 9, 5, 'rgba(84,58,40,.5)'); person('sol3', 200, 260, { k: 1.1, face: -1, lean: 0.12, nod: 0.5, step: now * 7, h1: [14, -52], h2: [-10, -50] }); }); },
    caveIn: caveSet, caveRoll: caveSet, caveOut: caveSet, caveEnd: caveSet, dark: darkSet, darkB: darkSet,
    told({ now, p }) { const v = cam(p, now), r = p.run; J.hills(v, now, { time: 'day', town: 0, road: 0 }); lens(v, 1, () => { folk(-300, 60, 238, 10, now, { k: 2.3, spears: 0.6 }); josh(150, 254, { face: 1, breath: br(now) * 1.6, nod: 0.05 }); person('sol3', 98, 250, { face: 1, breath: br(now, 2) * 1.6, h1: [18, -56] }); spear(116, 250, 102); const x = lerp(400, 230, r); person('spy1', x, 256, { face: -1, step: r < 0.97 ? now * 9 : null, lean: r < 0.97 ? 0.24 : 0.08, breath: br(now * 2.4) * 2, h1: r < 0.97 ? null : [-32, -84] }); }); },
    back({ now, p }) { const v = cam(p, now); J.hills(v, now, { time: 'dusk', town: 0, road: 0 }); lens(v, 0.85, () => { for (let n = -5; n < 9; n++) tent(n * 104, 228, 0.6, 0.7, '#6a4a4a', '#4c3438'); }); lens(v, 1, () => { blaze(196, 262, 24, 28, now); [['sol1', 104, 1], ['lead3', 152, 1], ['sol3', 238, -1]].forEach(([w, x, f], n) => person(w, x, 260 + (n % 2) * 6, { face: f, sit: 1, seat: 10, lean: 0.14, nod: 0.1, breath: br(now, n), h1: [22, -36] })); josh(48, 252, { face: 1, breath: br(now) }); [['sol2', 292], ['lead2', 334], ['sol1', 378]].forEach(([w, x], n) => person(w, x + Math.max(0, 3 - now) * 0, 248 + n * 4, { face: -1, step: now * 3.4 + n, nod: 0.14 })); folk(400, 900, 246, 14, now, { k: 2.7, walk: 1, face: -1, spears: 0.5, time: 'dusk' }); }); },
    /** 五个王伏在地上，军官站在前面 */
    line({ now, p, B }) { const v = cam(p, now), q = p.near; J.hills(v, now, { time: 'day', town: 0, road: 0 }); lens(v, 0.85, () => folk(-380, 760, 230, 48, now, { k: 1.8, spears: 0.6 })); lens(v, 1, () => { josh(84, 252, { face: 1, breath: br(now), h1: at(B, '「不要怕') ? [30, -80] : at(B, '约书亚把') ? [36, -70] : null }); ['officer', 'lead2', 'sol2', 'officer', 'sol3'].forEach((w, n) => { const x = 176 + n * 48, t = Math.sin(now * 0.9 + n * 2.2); person(w, x, 244, { k: 0.98, face: at(B, '军官们') ? (t > 0 ? 1 : -1) : -1, breath: br(now, n), nod: at(B, '军官们') ? 0.04 : 0.24 }); }); KINGS.forEach((w, n) => king(w, 190 + n * 48, 274, { k: 0.86, face: -1, sit: 1, seat: 9, lean: 0.95, nod: 0.5, h1: [32, -4], h2: [28, -4], breath: br(now, n) })); }); },
    /** 回想：摩西死了以后，他一个人在河边 */
    river({ now, p }) { const v = cam(p, now); J.jordan(v, now, { time: 'dawn', city: 0 }); lens(v, 1, () => { S.above(84, 250, 0.9, now); person('joshua', 84, 244, { k: 1.05, face: 1, breath: br(now), nod: -0.26 }); }); },
    /** 五棵树，五顶王冠 */
    trees({ now, p }) { const v = cam(p, now); J.air(v, now, 'dusk', { sun: [200, 158, 21] }); lens(v, 0.6, () => mound(hillLine(208, 20, 0.012, 1), '#6d4c60')); lens(v, 1, () => { flat(226, '#8a6458'); [28, 114, 200, 286, 372].forEach((x, n) => { S.tree(x, 236 + (n % 2) * 6, 1.05 + (n % 3) * 0.06, '#4f5048', '#3f3f40'); }); [[76, 262], [136, 270], [204, 262], [266, 271], [330, 263]].forEach(([x, y], n) => put(x, y, 1, () => { oval(0, 2, 15, 3, 'rgba(50,26,36,.4)'); poly([[-11, 0], [-12, -9], [-6, -5], [0, -13], [6, -5], [12, -9], [11, 0]], '#e0b050'); limb([[-11, 0], [11, 0]], '#b9862f', 2.6); oval(0, -4, 1.8, 1.8, '#a83f3a'); }, (n % 2 ? 1 : -1) * 0.22)); }); },
    list: listSet('day'), listDusk: listSet('dusk'), listNight: listSet('night'),
    home({ now, p }) { const v = cam(p, now); J.gilgal(v, now, { time: 'dusk', stones: 0, city: 0 }); lens(v, 0.86, () => folk(300, 900, 232, 30, now, { k: 1.9, walk: 1, face: -1, time: 'dusk' })); lens(v, 1, () => { ['sol2', 'lead2', 'sol3', 'sol1'].forEach((w, n) => person(w, 266 + n * 44, 250 + (n % 2) * 7, { face: -1, step: now * 3 + n, nod: 0.3, lean: 0.1 })); josh(212, 256, { face: -1, step: now * 3, nod: 0.22, lean: 0.06 }); person('woman', 100, 248, { k: 0.95, face: 1, breath: br(now), h1: [24, -70], h2: [20, -64] }); person('child', 130, 254, { k: 0.64, face: 1, h1: [16, -98] }); }); },
    bowl({ now, p, B }) {
      const v = cam(p, now), q = p.give, d = p.sip; J.gilgal(v, now, { time: 'dusk', stones: 0, city: 0, fires: 0 }); lens(v, 1, () => {
        S.altar(388, 246, 1.2, now, 16); box(300, 236, 40, 22, '#6d4838', 5); oval(320, 236, 20, 6, '#b98a5a'); limb([[330, 234], [346, 206]], '#8a5a34', 3.4); poly([[322, 229], [336, 236], [328, 246], [318, 238]], '#a9b0b6'); for (let n = 0; n < 5; n++) limb([[344 + n * 7, 262 - (n % 2) * 7], [370 + n * 7, 260 - (n % 2) * 7]], n % 2 ? '#7a4f38' : '#96683f', 7);
        S.rock(112, 256, 1.1, '#8c7468', '#6d584f'); person('joshua', 116, 254, { k: 1.05, face: 1, sit: 1, seat: 22, lean: at(B, '他在帐篷') ? 0.3 : 0.06, nod: d > 0.5 ? -0.06 : at(B, '他在帐篷') ? 0.26 : 0.04, breath: br(now), h1: d > 0.02 ? [lerp(30, 16, d), lerp(-50, -66, d)] : at(B, '他在帐篷') ? [30, -14] : [18, -34], h2: d > 0.02 ? [lerp(26, 14, d), lerp(-44, -62, d)] : null });
        // 磨穿的鞋
        for (const [x, y, r] of [[164, 262, 0], [186, 268, 0.12]]) put(x, y, 1, () => { oval(1, 2, 14, 3, 'rgba(50,26,36,.35)'); g.beginPath(); g.ellipse(0, -2, 13, 5, 0, 0, 6.284); g.fillStyle = '#7a5236'; g.fill(); poly([[0, -3.6], [5, -4.4], [9, -2.6], [7, -0.6], [2, -0.4]], '#b58f70'); poly([[-9, -2.8], [-5, -3.4], [-4.6, -1.2], [-8, -1]], '#b58f70'); limb([[-10, -3], [-8, -10], [-1, -9]], '#5a3a26', 1.8); limb([[2, -5], [5, -9], [9, -4]], '#5a3a26', 1.8); }, r);
        const x = lerp(300, 214, q), go = q > 0.02 && q < 0.97, held = d < 0.15; person('g2', x, 252, { face: -1, step: go ? now * 5 : null, breath: br(now, 2), nod: at(B, '他看见') ? 0.5 : 0.1, lean: 0.06, h1: held ? [30, -56] : [12, -42], h2: held ? [26, -52] : null }); if (q > 0.03) { const bx = held ? x - 34 : 116 + lerp(36, 22, d), by = held ? 193 : 254 + lerp(-56, -72, d); put(bx, by, 1, () => { poly([[-13, -6], [13, -6], [7, 6], [-7, 6]], '#b8704a'); oval(0, -6, 13, 3.4, '#8fb6c4'); limb([[-13, -6], [13, -6]], '#d9946a', 1.6); }, held ? 0 : -0.3 * d); } });
    },
    /** 北边又有一个王派人出去 */
    north({ now, p }) { const v = cam(p, now); palace(v, now, 'night'); lens(v, 1, () => { person('north', 184, 252, { k: 1.05, face: -1, breath: br(now), h1: [38, -78] }); person('cguard', 250, 248, { face: -1, breath: br(now, 3), h1: [18, -56] }); spear(232, 248, 106); S.oil(290, 206, 1.2, now, 1); [['spy2', 116], ['servant', 70], ['spy1', 24]].forEach(([w, x], n) => person(w, x - ((now * 5) % 1) * 0, 252 + (n % 2) * 8, { face: n ? -1 : 1, step: n ? now * 5 + n : null, nod: n ? 0 : 0.3, lean: n ? 0.1 : 0.14, breath: br(now, n) })); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
