// 《金刚经》，「讲成故事」：佛要饭回来，洗了脚坐下；须菩提站起来问，怎样把握住自己的心。他想要一样能牢牢抓住的东西，听到的却全是放手；他哭了，又把同一个问题问了一遍，最后托着一只空钵走过露水。
// 佛（和燃灯佛）只画光；须菩提是这部书的主角，长相用 lotus-stage.js 里的同一个人。祇园在本章文件里画（jeta），座位是普通的矮榻，不是莲花座。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const G0 = { cx: 200, cy: 146, z: 0.8, x: 226, stand: 0, kneel: 0, palm: 0, bow: 0, nod: -0.12, t: 0, warm: 0, tear: 0, wipe: 0, turn: 0, marks: 0, lay: 0.1 };
const ASK = { ...G0, kneel: 1, palm: 1 };
const START = {
  gate: { cx: 150, cy: 150, z: 0.9, x: -30 }, feet: { cx: 260, cy: 170, z: 1.1, wet: 0 }, round: { cx: 200, cy: 150, z: 0.75 }, grove: G0,
  born: { cx: 200, cy: 150, z: 1 }, march: { cx: 60, cy: 150, z: 1, gone: 0, sub: 0 }, mother: { cx: 200, cy: 165, z: 1.1, up: 0 }, give: { cx: 196, cy: 186, z: 2.2, on: 0 },
  later: { cx: 200, cy: 150, z: 0.9, kids: 0 }, raft: { cx: 90, cy: 165, z: 1.1, x: 70 }, bank: { cx: 200, cy: 170, z: 1.2, lift: 0, x: 200 },
  steps: { cx: 110, cy: 190, z: 1.4 }, lane: { cx: 200, cy: 165, z: 1.3, x: 420 }, dip: { cx: 130, cy: 150, z: 0.9, x: -60, fl: 0 }, giant: { cx: 200, cy: 200, z: 1.5, mist: 0 }, crane: { cx: 180, cy: 170, z: 1.1, x: 40 },
  ganges: { cx: 200, cy: 160, z: 1 }, well: { cx: 200, cy: 90, z: 0.95, on: 0 }, dust: { cx: 200, cy: 150, z: 1.1, on: 1 },
  sage: { cx: 200, cy: 155, z: 0.95, king: 0, after: 0 }, dark: { cx: 150, cy: 170, z: 1.5, day: 0, x: 130 }, scorn: { cx: 200, cy: 160, z: 1.1, go: 0 },
  rivers: { cx: 200, cy: 180, z: 1.8, on: 0 }, stream: { cx: 200, cy: 150, z: 0.9 }, pool: { cx: 200, cy: 170, z: 1.1, rip: 0 }, palms: { cx: 200, cy: 146, z: 1, shut: 0 }, prints: { cx: 20, cy: 170, z: 1.2 },
  dawn: { cx: 200, cy: 110, z: 0.9, day: 0 }, trick: { cx: 200, cy: 160, z: 1, gone: 0 }, rain: { cx: 200, cy: 180, z: 1.1 }, dew: { cx: 60, cy: 170, z: 1.2, x: 40 },
};
Object.assign(START, {
  ask: { ...ASK, cx: 220, cy: 160, z: 1.2 }, askTight: { ...ASK, cx: 236, cy: 176, z: 1.8 }, askDusk: { ...ASK, t: 1, cx: 240, cy: 160, z: 1.2 }, weep: { ...ASK, t: 1, palm: 0.6, cx: 234, cy: 168, z: 1.9 }, again: { ...ASK, t: 1, palm: 0.4, cx: 200, cy: 160, z: 1.2 },
  eve: { ...ASK, t: 2, palm: 0.3, cx: 230, cy: 160, z: 1.1 }, evePray: { ...ASK, t: 2, palm: 0.3, cx: 214, cy: 166, z: 1.8 }, early: { ...ASK, t: 2, palm: 0, kneel: 0, cx: 240, cy: 160, z: 1.3 }, end: { ...G0, t: 2, lay: 0.6, cx: 230, cy: 160, z: 1.2 },
  marchEmpty: { cx: 220, cy: 150, z: 0.9, gone: 0, sub: 1 }, marchAgain: { cx: 260, cy: 150, z: 0.95, gone: 0, sub: 1 }, leave: { cx: 170, cy: 170, z: 1.3, lift: 0, x: 214 }, laterTell: { cx: 200, cy: 170, z: 1.2, kids: 1 },
  dipLate: { cx: 200, cy: 160, z: 1.2, x: 220, fl: 0 }, dipAgain: { cx: 160, cy: 170, z: 1.5, x: 250, fl: 1 }, giantAgain: { cx: 200, cy: 130, z: 0.9, mist: 0 }, king: { cx: 200, cy: 150, z: 1.1, king: 1, after: 0 }, after: { cx: 190, cy: 150, z: 1.1, king: 0, after: 1 }, streamNear: { cx: 170, cy: 170, z: 1.4 },
});
export const BEATS = chain(START, [
  ['早上，佛穿好衣服', 'gate', 9, { x: 170, cx: 170, cy: 156, z: 1.2 }],
  ['吃过饭，他走回来', 'feet', 8, { wet: 1, cx: 292, cy: 190, z: 1.9 }],
  ['绕着他走了三圈', 'round', 8, { cx: 214, cy: 156, z: 1.05 }],
  ['须菩提也坐在里面', 'grove', 7, { cx: 214, cy: 186, z: 1.9 }],
  ['他从座位上站起来', 'grove', 7, { stand: 1, palm: 1, kneel: 1, cx: 250, cy: 170, z: 1.5 }],
  ['他问，有人立志觉悟', 'ask', 8, { warm: 0.4, cx: 250, cy: 156, z: 0.95 }],
  ['他合着的手，按得很紧', 'askTight', 7, { cx: 242, cy: 188, z: 3.1 }],
  ['「好啊，好啊，须菩提', 'ask', 6, { warm: 1, cx: 306, cy: 160, z: 1.9 }],
  ['佛说，先立一个愿', 'born', 9, { cx: 180, cy: 172, z: 1.2 }],
  ['须菩提好像看见了他们', 'march', 9, { cx: 300, cy: 150, z: 0.85 }],
  ['佛又说，这样都度完了', 'marchEmpty', 8, { gone: 1, cx: 170, cy: 160, z: 1.15 }],
  ['好比夜里起来的一位母亲', 'mother', 9, { up: 1, cx: 206, cy: 188, z: 1.7 }],
  ['佛说，给人东西也是这样', 'give', 10, { on: 1, cx: 200, cy: 90, z: 0.56 }],
  ['「可以凭身相的具足来认出如来吗', 'ask', 7, { warm: 0.3, marks: 1, cx: 290, cy: 156, z: 1.45 }],
  ['须菩提替后来的人担心', 'later', 8, { cx: 224, cy: 180, z: 1.6 }],
  ['接着，佛说起一只筏子', 'raft', 9, { x: 330, cx: 290, cy: 170, z: 1.1 }],
  ['上了岸，他回头看那只筏子', 'bank', 8, { lift: 1, cx: 200, cy: 160, z: 1.4 }],
  ['佛说，懂得他的教法', 'leave', 9, { x: 420, cx: 270, cy: 160, z: 0.95 }],
  ['须菩提想起自己刚才问的话', 'askTight', 7, { palm: 0.35, nod: 0.3, cx: 232, cy: 180, z: 2.6 }],
  ['佛又问，他有没有得到过', 'ask', 7, { palm: 0.5, cx: 270, cy: 150, z: 1.2 }],
  ['佛一级一级往上问', 'steps', 8, { cx: 200, cy: 140, z: 1 }],
  ['第四个，佛问到了阿罗汉', 'steps', 6, { cx: 312, cy: 84, z: 2 }],
  ['想得出来，他托着钵', 'lane', 8, { x: 60, cx: 210, cy: 176, z: 1.6 }],
  ['「世尊，我是阿罗汉', 'ask', 7, { palm: 0.6, nod: -0.2, cx: 226, cy: 172, z: 2.2 }],
  ['佛讲到自己的从前', 'dip', 9, { x: 120, cx: 190, cy: 160, z: 1.2 }],
  ['那一天，他从燃灯佛那里', 'dipLate', 8, { fl: 1, cx: 262, cy: 170, z: 1.8 }],
  ['须菩提想起自己见过的一只白鹤', 'crane', 8, { x: 292, cx: 214, cy: 176, z: 1.25 }],
  ['他又问，要是有一个人', 'giant', 8, { cx: 200, cy: 90, z: 0.72 }],
  ['恒河边，一个孩子蹲着玩沙', 'ganges', 8, { cx: 190, cy: 220, z: 2.5 }],
  ['拿珍宝把那么多的世界', 'well', 9, { on: 1, cx: 200, cy: 180, z: 1.5 }],
  ['这部经叫什么名字', 'askDusk', 7, { warm: 0.5, cx: 262, cy: 156, z: 1.5 }],
  ['灰尘，不是灰尘', 'dust', 8, { on: 0, cx: 214, cy: 160, z: 1.7 }],
  ['须菩提流下泪来', 'weep', 7, { tear: 1, nod: 0.36, palm: 0, cx: 230, cy: 166, z: 3 }],
  ['经上只说，他被这番话', 'weep', 7, { tear: 0, wipe: 1, nod: 0.1, cx: 262, cy: 160, z: 1.7 }],
  ['他说，自己今天听得进', 'laterTell', 8, { cx: 196, cy: 186, z: 1.8 }],
  ['佛说起自己很早以前的一生', 'sage', 8, { cx: 216, cy: 170, z: 1.35 }],
  ['国王拔出了刀', 'king', 6, { cx: 292, cy: 156, z: 1.9 }],
  ['那位仙人没有恨他', 'after', 8, { cx: 208, cy: 190, z: 1.8 }],
  ['须菩提听着。挨过那把刀的', 'askDusk', 7, { palm: 0.2, nod: -0.1, cx: 256, cy: 164, z: 2 }],
  ['佛打了两个比方', 'dark', 9, { day: 1, x: 190, cx: 230, cy: 160, z: 1 }],
  ['佛也不瞒他', 'scorn', 8, { go: 1, cx: 190, cy: 184, z: 1.6 }],
  ['须菩提又开口了', 'again', 7, { turn: 1, cx: 180, cy: 170, z: 1.5 }],
  ['佛从头再答了一遍', 'marchAgain', 8, { cx: 130, cy: 170, z: 1.5 }],
  ['燃灯佛的那一天', 'dipAgain', 8, { cx: 226, cy: 176, z: 2.4 }],
  ['「比如有一个人，身体健全而高大', 'giantAgain', 8, { mist: 1, cx: 200, cy: 110, z: 0.8 }],
  ['恒河的沙又回来了', 'rivers', 9, { on: 1, cx: 200, cy: 130, z: 0.8 }],
  ['「过去的心找不到', 'stream', 9, { cx: 214, cy: 166, z: 1.15 }],
  ['须菩提来的时候', 'streamNear', 7, { cx: 128, cy: 180, z: 2.4 }],
  ['两个人又一问一答', 'eve', 7, { cx: 200, cy: 150, z: 0.85 }],
  ['然后佛念了一首诗', 'pool', 9, { rip: 1, cx: 222, cy: 190, z: 1.4 }],
  ['须菩提天天看着佛', 'evePray', 7, { cx: 252, cy: 160, z: 2.2, nod: -0.18 }],
  ['佛说，菩萨不应当接受自己的福气', 'eve', 7, { palm: 0.9, bow: 0.3, warm: 0.5, cx: 276, cy: 162, z: 1.6 }],
  ['用手捧水，手掌摊开', 'palms', 9, { shut: 1, cx: 200, cy: 140, z: 1.2 }],
  ['佛说，有人要是说佛来了', 'prints', 9, { cx: 300, cy: 170, z: 1.05 }],
  ['最后，佛说到怎样把这部经讲给别人听', 'early', 8, { warm: 0.6, cx: 250, cy: 130, z: 1 }],
  ['天快亮的时候，星星还在', 'dawn', 8, { day: 1, cx: 200, cy: 130, z: 1.1 }],
  ['变戏法的人在街上', 'trick', 9, { gone: 1, cx: 214, cy: 170, z: 1.3 }],
  ['下雨了，水面鼓起', 'rain', 9, { cx: 200, cy: 206, z: 1.6 }],
  ['「应当这样看待一切有为的事物', 'early', 7, { warm: 0.2, cx: 232, cy: 176, z: 2.1 }],
  ['佛说完了。出家的', 'end', 7, { palm: 1, cx: 180, cy: 156, z: 0.9 }],
  ['第二天早上，又该进城', 'dew', 10, { x: 250, cx: 262, cy: 190, z: 2 }],
]);

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const CAST = {
  youth: P('#b07850', '#241a1e', '#f3ead9', '#d3c6aa', '#3a979c', { top: null, gown: 0, bun: 1 }), giantman: { skin: '#7f9fb4', hair: '#56758e', top: '#6f91a8', edge: '#a9c3cf', cloth: '#6f91a8', shade: '#5d7f97', sash: '#8fb0bf', far: '#6b8ca2', bun: 1 },
  sage: P('#a56d47', '#5a4640', '#c9a24a', '#a57f30', '#f3e6c0', { top: null, gown: 0, robe: 1, bun: 1, beard: '#5a4640' }), kalinga: P('#9a5f3e', '#1d1722', '#7a2436', '#581826', '#f0b451', { top: '#96303f', crown: 1, beard: '#1d1722' }), conjurer: P('#a26a44', '#241b20', '#6a4a9a', '#513678', '#f0b451', { top: '#8262b4', turban: '#f3c25a', gown: 0 }),
};

const sets = (K) => {
  const { g } = K, S = lotusStage(K, CAST), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, listeners, sitter, walker, cam, stars, ridge, flat, curve, shape, u1, tree } = S;
  const walks = (B, p, k = 'x') => Math.abs((B.p[k] ?? 0) - p[k]) > 3;
  const T = ['day', 'dusk', 'night', 'dawn'];
  /** 祇园：城外的树林，远处几间叶子小屋；座位后面一棵大树 */
  const jeta = (v, now, t = 0, big = 1) => {
    const n = Math.round(t), n0 = n === 2, C = [['#a9c88c', '#8fb674', '#7fa663', '#5f9a62', '#47804e'], ['#a08f6a', '#8d855c', '#77734c', '#74805a', '#5c6a4a'], ['#2f4a60', '#2a4159', '#38566c', '#2f5a5e', '#26494f'], ['#9aa07c', '#87946e', '#74845e', '#6c8a66', '#557350']][n];
    S.sky(T[n], v, now, { sun: n0 ? [96, 34, 15] : n === 0 ? [80, 26, 16] : [70, 128, 20], hills: n0 ? ['#2a3a66', '#27385a'] : n === 0 ? ['#a8c4b8', '#8fb79a'] : ['#93708a', '#7d6e78'], y: 192 });
    lens(v, 0.5, () => { flat(194, C[0]); for (let q = -8; q < 15; q++) tree(q * 66 + RN[q + 9] * 26, 210, 0.5 + RN[q + 30] * 0.16, C[3], C[4]); for (const [x, k] of [[-90, 0.72], [128, 0.6], [420, 0.7]]) S.leafhut(x, 214, k, n0 ? 0.8 : 0); });
    lens(v, 1, () => { flat(218, C[1]); for (let q = 0; q < 34; q++) { const x = -560 + RN[q + 14] * 1500, y = 226 + RN[q + 94] * 80; limb([[x, y], [x + 3, y - 8]], C[2], 2); limb([[x + 4, y], [x + 8, y - 6]], C[2], 2); } for (const [x, k] of [[-150, 1.5], [520, 1.55], [-340, 1.4], [740, 1.5]]) tree(x, 232, k, C[3], C[4]); if (big) tree(330, 230, 2.1, C[3], C[4]); });
  };
  /** 他的座位：矮榻，铺一块布 */
  const mat = (x, y, k = 1) => put(x, y, k, () => { for (const u of [-42, 42]) box(u - 4, -12, 8, 12, '#7a5236'); box(-52, -19, 104, 9, '#a8744a', 2); box(-48, -25, 96, 8, '#f0dfb8', 3); limb([[-46, -18], [46, -18]], '#c9603f', 2); });
  const sit = (x, y, now, o = {}) => { mat(x, y); buddha(x, y - 58, now, { r: 21, ...o }); };
  const leafbook = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-17, -4, 34, 8, '#ecd9a4', 2); limb([[-13, -1], [13, -1]], '#b89a5a', 1); limb([[-13, 2], [13, 2]], '#b89a5a', 1); }, rot);

  // ── 祇园里：须菩提和佛 ──
  const grove = ({ now, p }) => {
    const v = cam(p, now), n = Math.round(p.t); jeta(v, now, p.t);
    lens(v, 1, () => {
      const f2 = p.turn > 0.5; listeners(-560, 190, 202, 26, 3, 0.5, now, { lay: p.lay }); listeners(410, 980, 202, 18, 3, 0.5, now, { face: -1, o: 90, lay: p.lay });
      if (n === 2) for (const x of [250, 392]) S.lampstand(x, 226, 0.7, now, 1);
      sit(322, 232, now, { bright: 0.8 + 0.6 * p.warm }); S.bowl(394, 232, 0.8, 0); S.cloth(420, 233, 0.8, '#d98a3c', '#b06a26');
      if (p.marks > 0.02) for (let q = 0; q < 12; q++) { const a = q / 12 * TAU + now * 0.12, x = 322 + Math.cos(a) * 58, y = 172 + Math.sin(a) * 50; fade(p.marks * 0.95, () => { if (q % 2) { for (let e = 0; e < 5; e++) oval(x + Math.cos(e * 1.26) * 4, y + Math.sin(e * 1.26) * 4, 3.2, 2.8, '#fbd3da'); oval(x, y, 2, 2, '#f0b451'); } else { curve('#fff4cc', 1.8, () => g.arc(x, y, 5.4, 0, TAU)); for (let e = 0; e < 4; e++) limb([[x - Math.cos(e * 0.785) * 5, y - Math.sin(e * 0.785) * 5], [x + Math.cos(e * 0.785) * 5, y + Math.sin(e * 0.785) * 5]], '#fff4cc', 1); } }); }
      monk('shariputra', 38, 242, { now }); monk('kashyapa', 96, 249, { now, face: 1 }); monk('ananda', 154, 243, { now }); if (f2) { monk('maudgalyayana', 474, 246, { now, face: -1, nod: -0.05 }); } else monk('maudgalyayana', 474, 246, { now, face: -1 }); monk('monk3', 530, 250, { now, face: -1 });
      const kn = p.kneel > 0.5; monk('subhuti', p.x, 250, { now, stand: kn ? 0 : p.stand, kneel: kn ? 1 : 0, palm: p.palm, bow: p.bow, nod: p.nod, ...(p.wipe > 0.3 ? { h1: [lerp(16, 10, p.wipe), lerp(-50, -70, p.wipe) + Math.sin(now * 2.4) * 1.5] } : {}) });
      if (p.tear > 0.05) for (let q = 0; q < 3; q++) { const u = u1(now * 0.42 + q / 3), x = p.x + 14.5 + u * 1.5, y = 186 + u * u * 44; shape(`rgba(214,240,255,${p.tear * (1 - u * u)})`, () => { g.moveTo(x, y - 5); g.quadraticCurveTo(x + 3, y, x, y + 2.4); g.quadraticCurveTo(x - 3, y, x, y - 5); }); }
    });
  };

  // ── 走向光的众生 ──
  const march = ({ now, p }) => {
    const v = cam(p, now), go = 1 - p.gone; S.wild(v, now, { time: 'dawn', water: 1, sun: [430, 128, 20] });
    lens(v, 1, () => {
      poly([[-1600, 226], [1900, 222], [1900, 246], [-1600, 252]], '#c9b184'); glow(470, 170, 260, 0.9); buddha(470, 166, now, { r: 26, halo: 0 });
      if (go > 0.03) { const w = 9 * 62, F = [(x) => S.ox(x, 240, 0.82, now + x * 0.001, { go: 1, c: '#c98a5a', d: '#a56c42' }), (x) => person('farmer', x, 242, { step: now * 4 }), (x) => S.goat(x, 242, 0.9, now, { go: 1 }), (x) => person('woman', x, 242, { step: now * 4 + 1 }), (x) => S.deer(x, 241, 1, now), (x) => person('child', x, 242, { k: 0.6, step: now * 5 }), (x) => person('oldman', x, 242, { k: 0.95, step: now * 3, lean: 0.16 }), (x) => S.goat(x, 242, 0.7, now + 1, { go: 1, c: '#6f5a50', d: '#574640' }), (x) => S.ox(x, 240, 0.7, now + 2, { go: 1 })];
        for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.045), x = 440 - w + u * w, a = cl(Math.min(u * 8, (1 - u) * 6)) * cl(go * 2.4 - RN[n] * 1.2); if (a > 0.03) fade(a, () => F[n](x)); }
        for (let n = 0; n < 9; n++) { const u = u1(RN[n] + now * 0.06), x = -120 + u * 560, y = 80 + RN[n + 20] * 60, q = Math.sin(now * 9 + n) * 5; fade(go * Math.sin(Math.PI * u), () => { limb([[x - 9, y - q], [x, y], [x + 9, y - q]], '#5a4a6a', 2.6); }); }
        for (let n = 0; n < 7; n++) { const u = u1(RN[n + 40] + now * 0.05), x = -120 + u * 560, y = 268 + (n % 2) * 14; fade(go * Math.sin(Math.PI * u), () => { oval(x, y, 9, 4, '#f3b06a'); poly([[x - 8, y], [x - 15, y - 5], [x - 15, y + 5]], '#e08a4a'); }); } }
      if (p.gone > 0.3) for (let n = 0; n < 16; n++) oval(-60 + n * 30, 238 + (n % 2) * 6, 4, 2, `rgba(110,80,60,${0.5 * p.gone})`);
      if (p.sub > 0.5) monk('subhuti', 96, 262, { now, palm: 0.3, nod: 0.05 });
    });
  };

  // ── 筏子 ──
  const raft = (x, y, k = 1, rot = 0) => put(x, y, k, () => { for (let n = 0; n < 5; n++) limb([[-46, -2 - n * 3.2], [46, -3 - n * 3.2]], n % 2 ? '#9a6b42' : '#b5824f', 4.4); for (const u of [-28, 28]) limb([[u, 1], [u + 2, -19]], '#6f9a4a', 4); }, rot);
  const bank = ({ now, p, B }) => { const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [320, 30, 17] }); lens(v, 1, () => { box(-1600, 224, 1728, 500, '#5aa6b4'); for (let n = 0; n < 16; n++) { const x = -420 + u1(RN[n] + now * 0.014) * 520, y = 232 + RN[n + 30] * 60; limb([[x, y], [x + 16, y]], '#d3ecdc', 1.8); } poly([[104, 520], [128, 236], [150, 222], [1900, 220], [1900, 520]], '#9dbd7a'); poly([[104, 520], [128, 236], [150, 222], [168, 222], [150, 244], [140, 520]], '#e2cb94'); tree(360, 226, 1.2, '#5d9a62', '#47804e'); tree(520, 228, 1.4, '#5d9a62', '#47804e'); S.blossom(290, 224, 0.8, now);
    const go = walks(B, p), l = p.lift; if (l > 0.02) { const q = Math.sin(now * 3) * 1.4 * l; person('traveller', p.x, 246, { nod: 0.2, h1: [lerp(24, 20, l), lerp(-30, -98 + q, l)], h2: [lerp(20, -14, l), lerp(-28, -98 + q, l)], lean: lerp(0.3, 0, l) }); raft(p.x + 2, lerp(246, 148 + q, l), 0.9, q * 0.02); } else { raft(166, 248, 0.95, -0.06); person('traveller', p.x, 246, { step: go ? p.x / 7.5 : null }); } }); };

  // ── 从前：燃灯佛进城的那一天 ──
  const stem = (x, y, k, rot = 0) => put(x, y, k, () => { for (const a of [-0.35, 0, 0.35]) put(0, 0, 1, () => { limb([[0, 6], [0, -16]], '#5d9a62', 1.8); S.lotus(0, -12, 0.42, '#8fb8e8', '#cfe0f8'); }, a); }, rot);
  const dip = ({ now, p }) => { const v = cam(p, now); S.street(v, now, { time: 'day', deck: 1 }); lens(v, 1, () => { S.crowd(-420, 640, 232, 34, 0.86, now, { cheer: 0.4, rows: 1 }); poly([[-1600, 238], [1900, 238], [1900, 262], [-1600, 262]], '#f0d9a6'); buddha(p.x, 176, now, { r: 22 }); for (let n = 0; n < 4; n++) walker(p.x - 54 - n * 26, 250, 1.02, n, { step: now * 3 + n });
    const f = p.fl; person('youth', 292, 258, { face: -1, k: 1.02, nod: 0.08, lean: 0.08, h1: f > 0.5 ? [26, -56] : [18, -62], h2: f > 0.5 ? [20, -50] : [15, -58] }); if (f < 0.5) stem(272, 192, 1.1, -0.2); else for (let n = 0; n < 5; n++) { const a = -2.6 + n * 0.52 + Math.sin(now * 0.5) * 0.05; S.lotus(p.x + Math.cos(a) * 44, 176 + Math.sin(a) * 44 + Math.sin(now + n) * 2, 0.6, '#8fb8e8', '#cfe0f8'); }
    for (const [w, x, q] of [['woman', 380, 0], ['man2', 424, 1], ['lady3', 470, 0]]) person(w, x, 262, { face: -1, k: 1.02, h1: q ? [24, -70] : [16, -60], h2: [14, -58] }); }); };

  /** 像山那么大的人：云在腰间 */
  const giant = ({ now, p }) => { const v = cam(p, now); wash(['#3f7a94', '#8fc0c4', '#f0e2b8', '#f6d9a4'], -260, 230); lens(v, 0.4, () => ridge(214, 40, '#9bbcb8', 0.012, 2)); lens(v, 0.8, () => { if (p.mist < 0.98) person('giantman', 208, 226, { k: 3.6, sit: 1, seat: 9, legs: 'cross', h1: [20, -14], h2: [14, -12] }); for (let n = 0; n < 22; n++) { const x = -180 + RN[n] * 780 + Math.sin(now * 0.3 + n) * 10, y0 = 110 + (n % 3) * 34, m = p.mist; oval(x, y0, 62, 10, 'rgba(255,250,238,.55)'); if (m > 0.02) { const w = 226 - ((n + 0.5) / 22) * 236 * m; oval(208 + Math.sin(n * 2.4 + now * 0.25) * 74, w, (96 + RN[n + 80] * 90) * cl(m * 2), 15 * cl(m * 2), n % 2 ? 'rgba(246,232,200,.96)' : 'rgba(252,242,218,.96)'); } } });
    lens(v, 1, () => { ridge(244, 12, '#6f9a72', 0.02, 1); flat(238, '#6f9a72'); for (const x of [-260, -90, 40, 360, 500, 640]) tree(x, 242, 0.42, '#4f8a5e', '#3d734c'); for (let n = 0; n < 6; n++) { const x = 60 + u1(n / 6 + now * 0.02) * 320, y = 20 + (n % 3) * 26, q = Math.sin(now * 7 + n) * 3; limb([[x - 6, y - q], [x, y], [x + 6, y - q]], '#3f5a70', 1.8); } monk('subhuti', 118, 252, { now, k: 0.5, stand: 1, nod: -0.4 }); S.sitter(148, 252, 0.55, 2); }); };

  // ── 忍辱仙人的树林 ──
  const sword = (x, y, h, rot) => S.sword(x, y, h, rot);
  const sage = ({ now, p }) => { const v = cam(p, now), af = p.after > 0.5, k = p.king > 0.5; S.forest(v, now, { time: af || k ? 'dusk' : 'day', deep: 0.6 }); lens(v, 1, () => {
    S.figtree(120, 232, 0.9, now, { leaves: af ? 1 : 0 }); if (!af) { S.grass(120, 240, 1); if (!k) person('sage', 120, 236, { sit: 1, seat: 9, legs: 'cross', h1: [28 + Math.sin(now * 1.4) * 2, -38], h2: [12, -14] }); }
    if (!af && !k) { [['lady', 214, 248], ['lady2', 262, 252], ['lady4', 306, 247], ['lady3', 350, 253]].forEach(([w, x, y], n) => person(w, x, y, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: -0.06, breath: Math.sin(now + n) })); person('kalinga', 470, 246, { face: -1 }); person('guard', 512, 246, { face: -1 }); }
    if (k) { person('kalinga', 296, 248, { face: -1, k: 1.06, lean: 0.08, h1: [16, -96], h2: [18, -44] }); sword(279, 150, 66, -0.25); for (const [w, x] of [['lady', 384], ['lady2', 424]]) person(w, x, 246, { face: -1, k: 0.96, nod: 0.4, lean: 0.1, h1: [10, -70], h2: [12, -68] }); }
    if (af) { put(226, 244, 1, () => { limb([[-4, -58], [10, -56]], '#f0b451', 4); poly([[0, -56], [6, -56], [2, 0], [-1, -4]], '#dfe6e8'); limb([[3, -58], [5, -72]], '#8a4a2a', 4); }); S.oil(170, 246, 1.2, now, 1); glow(170, 236, 90, 0.6); for (let n = 0; n < 26; n++) { const x = 20 + RN[n] * 300, y = 240 + RN[n + 40] * 26; oval(x, y, 5, 2.4, n % 2 ? '#8cb27a' : '#c9a85c', RN[n + 9] * 3); } for (let n = 0; n < 9; n++) { const u = u1(RN[n + 5] + now * 0.09), x = 40 + RN[n + 60] * 260 + Math.sin(now + n) * 12; oval(x, 90 + u * 150, 5, 2.6, '#a9c27a', now + n); } } }); };

  const stream = ({ now, p }) => { const v = cam(p, now); S.wild(v, now, { time: 'dusk', sun: [300, 132, 20] }); lens(v, 1, () => { poly([[-1600, 232], [1900, 232], [1900, 640], [-1600, 640]], '#6a6a94'); limb([[-1600, 232], [1900, 232]], '#e8b89a', 2.4); for (let n = 0; n < 46; n++) { const x = -500 + u1(RN[n] + now * (0.03 + RN[n + 9] * 0.02)) * 1500, y = 240 + RN[n + 30] * 70; limb([[x, y], [x + 26, y]], n % 3 ? '#8f8ab4' : '#f0b890', 2); }
    for (let n = 0; n < 7; n++) { const x = -260 + u1(n / 7 + now * 0.022) * 1000, y = 252 + Math.sin(now * 1.3 + n) * 1.6 + (n % 2) * 12; poly([[x - 13, y - 3], [x + 14, y - 3], [x + 7, y + 4], [x - 7, y + 4]], '#6f9f5a'); S.oil(x, y - 3, 0.6, now + n, 1); }
    poly([[-1600, 214], [148, 218], [166, 236], [142, 262], [60, 276], [-1600, 290]], '#77734c'); monk('subhuti', 118, 254, { now, kneel: 1, nod: 0.2, h1: [32, -28], h2: [26, -24] }); }); };

  const R = {
    grove, ask: grove, askTight: grove, askDusk: grove, weep: grove, again: grove, eve: grove, evePray: grove, early: grove, end: grove, march, marchEmpty: march, marchAgain: march, bank, leave: bank, dip, dipLate: dip, dipAgain: dip, giant, giantAgain: giant, sage, king: sage, after: sage, stream, streamNear: stream,
    gate({ now, p }) { const v = cam(p, now); S.city(v, now, { time: 'dawn', gateOpen: 1, folk: 1 }); lens(v, 1, () => { const k = 0.8; for (let n = 0; n < 5; n++) walker(p.x - 40 - n * 28, 256, k * 1.25, n, { step: now * 3.4 + n }); buddha(p.x, 196, now, { r: 17 }); S.bowl(p.x + 14, 226, 0.8, 0); }); },
    /** 脱下的外衣和钵、水罐、湿脚印，走到座位 */
    feet({ now, p }) { const v = cam(p, now); jeta(v, now, 0); lens(v, 1, () => { box(150, 238, 74, 10, '#c9bda2', 3); box(154, 246, 66, 7, '#a59a82', 2); put(166, 238, 1, () => { oval(0, -13, 12, 13, '#b8652f'); box(-5, -32, 10, 9, '#92481c', 2); oval(0, -32, 7, 2.6, '#c9773f'); }); oval(202, 240, 20, 4, '#7fb4bc'); for (let n = 0; n < 5; n++) { const u = u1(now * 0.35 + n / 5); if (n < 2) curve(`rgba(236,250,250,${0.8 * (1 - u)})`, 1.4, () => g.ellipse(202, 240, 4 + u * 15, 1 + u * 2.6, 0, 0, TAU)); }
      const m = Math.round(p.wet * 5); for (let n = 0; n < m; n++) { const x = 232 + n * 11, y = 244 + (n % 2) * 6; oval(x, y, 5, 2.1, 'rgba(70,96,84,.6)'); oval(x + 5.4, y - 0.4, 1.7, 1.2, 'rgba(70,96,84,.6)'); }
      sit(322, 232, now, {}); S.rock(410, 240, 1.4); S.cloth(410, 212, 0.95, '#d98a3c', '#b06a26'); S.bowl(410, 200, 0.9, 0); }); },
    round({ now, p }) { const v = cam(p, now); jeta(v, now, 0); lens(v, 1, () => { listeners(-600, -40, 202, 20, 2, 0.5, now, { lay: 0.1 }); const N = 16, A = []; for (let n = 0; n < N; n++) { const a = n / N * TAU + now * 0.35; A.push([Math.sin(a), Math.cos(a), n]); } const w = ([s, c, n]) => walker(322 - c * 150, 240 + s * 24, 1.05 + s * 0.13, n, { face: s > 0 ? -1 : 1, step: now * 4 + n }); A.filter((q) => q[0] < 0).forEach(w); sit(322, 236, now, {}); A.filter((q) => q[0] >= 0).sort((a, b) => a[0] - b[0]).forEach(w); }); },
    /** 蛋里生的、胎里生的 */
    born({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'day', pondAt: 330, hall: 0 }); lens(v, 1, () => { S.deer(176, 246, 1.5, now, 1); S.deer(222, 250, 0.8, now, -1); limb([[20, 210], [70, 196], [112, 190]], '#7a5642', 7); limb([[20, 240], [20, 100]], '#7a5642', 12); for (const [u, w] of [[0, 90], [30, 74], [-24, 74]]) oval(20 + u, w, 34, 26, '#5f9a62'); put(84, 194, 1, () => { oval(0, -4, 20, 8, '#a8824e'); for (const u of [-8, 0, 8]) oval(u, -9, 4.6, 6, '#fbf4e2'); const c = Math.sin(now * 1.2) > 0 ? 1 : 0; oval(8, -14, 4.4, 4.4, '#f0c25a'); poly([[12, -15], [18, -14 - c], [12, -12]], '#d9713f'); limb([[-20, -3], [20, -3]], '#86693a', 3); }); { const u = u1(now * 0.3), x = 296 + u * 54, y = 240 - Math.sin(Math.PI * u) * 42; put(x, y, 1, () => { oval(0, 0, 11, 5, '#f3a05a'); poly([[-10, 0], [-18, -6], [-18, 6]], '#e0803a'); }, lerp(-0.7, 0.8, u)); } for (let n = 0; n < 3; n++) { const x = 250 + n * 26 + Math.sin(now * 0.8 + n * 2) * 9, y = 180 + Math.sin(now * 1.3 + n) * 12, q = Math.abs(Math.sin(now * 8 + n)); oval(x - 4 * q, y, 4 * q + 0.6, 5, '#f7b7c0'); oval(x + 4 * q, y, 4 * q + 0.6, 5, '#f3d27a'); } }); },
    mother({ now, p }) { const v = cam(p, now); wash(['#2a2450', '#443764', '#5f4a6c']); lens(v, 1, () => { flat(236, '#4a3a5c'); for (let n = -9; n < 14; n++) limb([[n * 60, -200], [n * 60, 236]], '#392f58', 3); limb([[-1500, 236], [1900, 236]], '#6d5678', 4); box(300, 92, 60, 60, '#141a44'); oval(340, 110, 9, 9, '#f3eedb'); limb([[300, 122], [360, 122]], '#7a5a52', 3); limb([[330, 92], [330, 152]], '#7a5a52', 3); box(298, 90, 64, 5, '#7a5a52'); box(298, 150, 64, 5, '#7a5a52'); S.oil(96, 232, 1.2, now, 0.8); glow(120, 200, 150, 0.4);
      box(168, 230, 122, 9, '#a8874e', 3); S.sleeper('child', 236, 230, 0.86, now, -1); const u = ramp(p.up, 0.1, 1), x0 = lerp(208, 256, u); shape('#c25b6a', () => { g.moveTo(180, 233); g.lineTo(182, 214); g.quadraticCurveTo(200, 206, x0 - 12, lerp(222, 208, u)); g.quadraticCurveTo(x0 + 2, lerp(222, 210, u), x0 + 4, 233); }); limb([[184, 224], [x0 - 4, lerp(228, 219, u)]], '#f0b4a8', 2.4);
      person('woman', 150, 252, { lean: 0.6, nod: 0.1, h1: [lerp(56, 84, u), lerp(-34, -44, u)], h2: [lerp(50, 74, u), lerp(-30, -38, u)] }); }); },
    /** 手伸出去，东西放下；镜头一直往后退，天越来越大 */
    give({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'pale', sun: [330, 20, 17] }); lens(v, 0.2, () => { for (let n = 0; n < 16; n++) { const x = -700 + RN[n + 5] * 1800, y = -330 + RN[n + 25] * 430; for (const [a, w, r] of [[-30, 34, 9], [0, 50, 13], [34, 30, 9]]) oval(x + a + Math.sin(now * 0.1 + n) * 8, y, w, r, 'rgba(255,252,240,.7)'); } }); lens(v, 1, () => { const o = ramp(p.on, 0, 0.5); person('laywoman', 168, 248, { h1: [lerp(30, 24, o), lerp(-58, -44, o)], h2: [10, -42] }); person('poor', 230, 248, { face: -1, h1: [26, -44], h2: [22, -40] }); S.bowl(204, 210, 0.9, 0); if (o < 0.95) { oval(lerp(198, 204, o), lerp(188, 200, o), 5.6, 5.6, '#e8873c'); } else oval(204, 199, 5.6, 5.6, '#e8873c'); }); },
    /** 很久以后：塌了的塔，长满草，还有人点着灯在读 */
    later({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'night' }); lens(v, 1, () => { glow(326, 150, 120, 0.25, '150,150,220'); g.save(); g.beginPath(); g.moveTo(232, 210); g.bezierCurveTo(222, 120, 276, 88, 312, 84); g.lineTo(322, 100); g.lineTo(340, 92); g.lineTo(352, 112); g.lineTo(372, 108); g.bezierCurveTo(414, 134, 420, 170, 416, 210); g.closePath(); g.clip(); box(200, 60, 240, 160, '#6f6a9a'); for (let r = 0; r < 11; r++) for (let n = 0; n < 11; n++) { const i = r * 11 + n; if (RN[i] > 0.16) box(214 + n * 20 + (r % 2) * 10, 86 + r * 12, 18, 10, ['#7d78a8', '#746f9f', '#8984b2'][i % 3], 1.5); } poly([[372, 60], [440, 60], [440, 220], [360, 220]], 'rgba(30,26,70,.28)'); g.restore(); for (const x of [330, 344]) box(x - 5, 60 + (x - 330) * 0.6, 9, 34, '#746f9f'); box(206, 208, 236, 12, '#8580ac', 2); box(214, 220, 220, 16, '#625c8c', 2); shape('#2a2654', () => { g.moveTo(296, 208); g.lineTo(296, 176); g.quadraticCurveTo(314, 150, 332, 176); g.lineTo(332, 208); }); for (const [a, b] of [[250, 128], [386, 140]]) { limb([[a, b], [a - 5, b - 16]], '#4f8a78', 2.4); limb([[a, b], [a + 6, b - 14]], '#4f8a78', 2.4); } for (const [x, k] of [[250, 1], [396, 1.2], [440, 0.9], [300, 0.7]]) S.bush(x, 238, k, '#3f7068'); S.rock(196, 240, 1, '#6a6490', '#524d78'); S.rock(448, 246, 1.4, '#6a6490', '#524d78'); S.thorn(60, 238, 1.2, 1);
      S.oil(204, 250, 1.2, now, 1); glow(190, 214, 120, 0.6); person('traveller2', 162, 254, { sit: 1, seat: 9, legs: 'cross', nod: 0.24, h1: [28, -30], h2: [18, -28] }); leafbook(186, 223, 0.9, -0.12); if (p.kids > 0.5) { person('child', 238, 254, { k: 0.62, face: -1, sit: 1, seat: 9, legs: 'cross' }); person('girl', 272, 256, { k: 0.64, face: -1, sit: 1, seat: 9, legs: 'cross' }); person('laywoman', 116, 254, { sit: 1, seat: 9, legs: 'cross' }); } }); },
    raft({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [330, 30, 17] }); lens(v, 1, () => { box(-1600, 226, 3600, 500, '#5aa6b4'); limb([[-1600, 226], [1900, 226]], '#d3ecdc', 2); for (let n = 0; n < 44; n++) { const x = -500 + u1(RN[n] + now * (0.02 + RN[n + 9] * 0.02)) * 1400, y = 234 + RN[n + 30] * 70; limb([[x, y], [x + 20, y]], n % 2 ? '#8fd0d0' : '#d3ecdc', 2); }
      poly([[-1600, 520], [-1600, 214], [20, 216], [44, 230], [30, 520]], '#6a4f56'); for (const [x, k] of [[-120, 1.4], [-40, 1], [10, 0.8]]) S.thorn(x, 220, k); S.flames(-86, 222, 60, 60, now); S.flames(-150, 222, 60, 80, now + 1); S.smoke(-120, 170, 0.6, now, 1);
      poly([[1900, 520], [1900, 214], [430, 216], [404, 230], [424, 520]], '#9dbd7a'); tree(500, 222, 1.2, '#5d9a62', '#47804e'); S.blossom(448, 220, 0.8, now);
      const b = Math.sin(now * 1.6) * 1.6, t = now * 3; raft(p.x, 248 + b, 1); person('traveller', p.x - 8, 234 + b, { kneel: 1, sit: 1, seat: 12, lean: 0.4, h1: [34 + Math.cos(t) * 12, -8 + Math.max(0, Math.sin(t)) * -14], h2: [30 - Math.cos(t) * 12, -8 + Math.max(0, -Math.sin(t)) * -14] }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.8 + n / 5); oval(p.x - 50 - u * 26, 250 + (n % 2) * 5, 6 * (1 - u), 2, 'rgba(240,252,248,.8)'); } }); },
    /** 一级一级的石阶，第四级上是须菩提 */
    steps({ now, p }) { const v = cam(p, now); wash(['#33285e', '#86497a', '#d97a66', '#f3b878'], -160, 230); lens(v, 0.12, () => stars(0.4, now)); lens(v, 0.4, () => ridge(220, 50, '#7a4a72', 0.012, 1)); lens(v, 1, () => { glow(330, 60, 170, 0.6); const C = [['#b98a78', '#97695f'], ['#c79a80', '#a37566'], ['#d5aa88', '#b0826c'], ['#e4bc92', '#c09074']]; for (let n = 3; n >= 0; n--) { const x = 40 + n * 84, y = 244 - n * 40; box(x - 6, y, 2000, 700, C[n][0]); box(x - 6, y, 2000, 8, '#f0d0a4'); box(x - 6, y + 8, 2000, 5, C[n][1]); } box(-1600, 284, 3600, 500, '#8a5f58'); monk('monk', 82, 244, { now, k: 0.82, stand: 1 }); monk('monk2', 166, 204, { now, k: 0.82, stand: 1 }); monk('monk4', 250, 164, { now, k: 0.82, stand: 1 }); monk('subhuti', 336, 124, { now, k: 0.9, nod: 0.12 }); }); },
    lane({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { hills: null }); lens(v, 1, () => { box(-1600, -60, 3600, 286, '#d9b586'); for (let n = -9; n < 14; n++) { const x = n * 130 + 18, i = (n + 9) % 3; box(x, -60, 126, 286, ['#e6c79a', '#d6ab7c', '#e9d3ac'][i]); limb([[x, -60], [x, 226]], '#b98f62', 3); if (i !== 1) { S.arch(x + 62, 226, 19, 78, '#7a4a42'); limb([[x + 40, 144], [x + 84, 144]], '#c4633f', 5); } else { box(x + 40, 116, 40, 34, '#7a4a42', 3); for (let q = 0; q < 4; q++) limb([[x + 46 + q * 9, 116], [x + 46 + q * 9, 150]], '#c9a06a', 2); } } for (let n = -9; n < 14; n++) shape(['#c2413c', '#3a979c', '#e0a040'][(n + 9) % 3], () => { const x = n * 180; g.moveTo(x, 40); g.lineTo(x + 70, 46); g.quadraticCurveTo(x + 66 + Math.sin(now + n) * 3, 70, x + 68, 88); g.lineTo(x + 4, 84); }); flat(226, '#c9a270'); limb([[-1600, 226], [1900, 226]], '#a8824e', 4); for (let n = 0; n < 40; n++) box(-600 + (n % 20) * 70 + (n > 19 ? 35 : 0), 240 + (n > 19 ? 22 : 0), 40, 5, '#bb9360', 2);
      monk('subhuti', 206, 236, { now, stand: 1, face: 1, nod: 0.16, h1: [18, -52], h2: [14, -50] }); S.bowl(222, 188, 0.8, 0); S.ox(p.x, 262, 1, now, { go: 1, face: -1, c: '#c98a5a', d: '#a56c42' }); for (const u of [-14, 12]) S.basket(p.x + u, 212, 0.9, 0); person('farmer', p.x + 62, 260, { face: -1, step: now * 4 }); }); },
    /** 恒河边的孩子，一粒一粒的沙 */
    ganges({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [300, 30, 17], hills: ['#a3bdc4', '#93b2a4'], y: 176 }); lens(v, 0.7, () => { box(-1600, 180, 3600, 200, '#6ab4c0'); for (let n = 0; n < 30; n++) { const x = -600 + u1(RN[n] + now * 0.01) * 1700, y = 186 + RN[n + 30] * 34; limb([[x, y], [x + 24, y]], '#d3ecdc', 1.8); } for (const [x, k] of [[60, 0.36], [330, 0.28]]) S.ship(x + Math.sin(now * 0.2) * 8, 200, k, now, {}); }); lens(v, 1, () => { poly([[-1600, 226], [100, 214], [400, 220], [1900, 210], [1900, 640], [-1600, 640]], '#ecd49a'); for (let n = 0; n < 260; n++) { const x = 60 + RN[n] * 280, y = 226 + RN[n + 260] * 44; oval(x, y, 1.1, 0.9, ['#c9a35c', '#fff6d8', '#e0b870', '#b98a4a'][n % 4]); } shape('#e2c07c', () => { g.moveTo(196, 252); g.quadraticCurveTo(222, 226, 250, 252); }); person('child', 178, 252, { k: 0.72, sit: 1, seat: 12, lean: 0.3, nod: 0.24, h1: [36, -28], h2: [30, -18] }); for (let n = 0; n < 24; n++) { const u = u1(n / 24 + now * 0.5); oval(204 + (RN[n] - 0.5) * 7 * (0.4 + u) + u * 12, 234 + u * 12, 0.9, 0.9, n % 2 ? '#fff6d8' : '#c9a35c'); } }); },
    /** 夜里的井边。天上是一个个装满珍宝的世界 */
    well({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'night', sun: [70, 30, 13] }); lens(v, 0.5, () => { for (let n = 0; n < 13; n++) { const x = -300 + n * 82, y = 20 + (n % 3) * 46 + Math.sin(now * 0.6 + n) * 3; glow(x, y, 34, 0.5); poly([[x - 20, y], [x + 20, y], [x + 6, y + 14], [x - 8, y + 12]], '#6f5a70'); for (let q = 0; q < 8; q++) oval(x - 14 + q * 4, y - 3 - Math.sin(q / 7 * 3.14) * 7, 3.4, 3.4, ['#f4cf7d', '#e8736a', '#7fd6e0', '#fff0c0'][(q + n) % 4]); } }); lens(v, 1, () => { tree(400, 232, 1.4, '#2f5a5e', '#26494f'); S.hut(20, 234, 1.2, 0.6); glow(200, 200, 170, 0.6 * p.on); fade(0.34 * p.on, () => { shape('#ffe7ad', () => { g.moveTo(130, 236); g.bezierCurveTo(112, 130, 160, 100, 200, 96); g.bezierCurveTo(240, 100, 288, 130, 270, 236); }); limb([[200, 98], [200, 62]], '#ffe7ad', 5); });
      box(174, 214, 52, 30, '#7d7698', 3); for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) box(176 + n * 12.6 + (r % 2) * 3, 217 + r * 9, 10, 7, '#938cb0', 1); oval(200, 214, 28, 5.4, '#a59fc0'); oval(200, 214, 21, 3.6, '#1c2250'); for (const x of [172, 228]) limb([[x, 216], [x, 164]], '#6d4c50', 5); limb([[164, 165], [236, 165]], '#7d5a52', 6); limb([[200, 166], [200, 186]], '#d8c49a', 2); poly([[190, 190], [210, 190], [207, 207], [193, 207]], '#a8743c'); limb([[190, 191], [210, 191]], '#c9935a', 3); curve('#d8c49a', 1.8, () => { g.moveTo(191, 190); g.quadraticCurveTo(200, 180, 209, 190); }); S.oil(200, 258, 1, now, 1); person('laywoman', 140, 250, { h1: [26 + Math.sin(now * 1.5) * 2, -62], h2: [10, -44] }); person('farmer', 262, 250, { face: -1, nod: 0.12, h1: [12, -42], h2: [8, -40] }); }); },
    /** 一束阳光里的灰尘。光一移开，什么也没有 */
    dust({ now, p }) { const v = cam(p, now); wash(['#3a2c44', '#5a4152', '#7a5650']); lens(v, 1, () => { flat(236, '#4f3844'); limb([[-1500, 236], [1900, 236]], '#6d4c50', 4); for (let n = -8; n < 13; n++) limb([[n * 90 + 30, -200], [n * 90 + 30, 236]], '#4a3546', 8); box(20, 40, 46, 46, '#fff0c0'); limb([[43, 40], [43, 86]], '#6d4c50', 4); limb([[20, 63], [66, 63]], '#6d4c50', 4); glow(43, 63, 80, 0.7); const o = p.on; poly([[66, 42], [66, 84], [270, 256], [170, 256]].map(([x, y]) => [x, y]), `rgba(255,232,176,${0.12 + 0.42 * o})`); poly([[70, 48], [68, 78], [250, 254], [196, 254]], `rgba(255,240,200,${0.3 * o})`);
      for (let n = 0; n < 90; n++) { const u = u1(RN[n] + now * 0.012), w = RN[n + 90], x = lerp(66, lerp(174, 264, w), u) + Math.sin(now * 0.5 + n) * 4, y = lerp(lerp(84, 44, w), 252, u) + Math.sin(now * 0.4 + n * 2) * 4; oval(x, y, 1.3, 1.3, `rgba(255,250,226,${o * 0.95 * Math.sin(Math.PI * u)})`); } monk('subhuti', 268, 252, { now, face: -1, nod: -0.05, h1: [34, -46], h2: [16, -14] }); }); },
    /** 先黑，后来天亮：同一个地方 */
    dark({ now, p, B }) { const v = cam(p, now), go = walks(B, p); wash(['#07091f', '#0f1540', '#1c2350']); lens(v, 1, () => flat(224, '#10163c')); const d = p.day; if (d > 0.01) fade(d, () => { S.wild(v, now, { time: 'day', sun: [330, lerp(150, 50, d), 20] }); lens(v, 1, () => { poly([[-1600, 234], [1900, 230], [1900, 262], [-1600, 266]], '#e6d0a0'); tree(320, 234, 1.4, '#5d9a62', '#47804e'); tree(40, 232, 0.9, '#5d9a62', '#47804e'); S.blossom(420, 232, 1, now); S.rock(246, 256, 1); }); }); lens(v, 1, () => { if (d > 0.5) person('woman', 372, 254, { face: -1, h1: [22, -76] }); const q = 1 - d; person('man', p.x, 256, { step: go ? now * 3 : null, h1: [lerp(16, 34, q), lerp(-42, -64 + Math.sin(now * 1.5) * 5, q)], h2: [lerp(8, 30, q), lerp(-40, -52 - Math.sin(now * 1.5) * 5, q)], lean: 0.1 * q }); if (q > 0.02) { g.fillStyle = `rgba(8,10,34,${0.62 * q})`; g.fillRect(-1600, -900, 3600, 2200); } }); },
    scorn({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'day', deck: 0 }); lens(v, 1, () => { oval(176, 254, 34, 6, '#a8874e'); monk('monk2', 176, 252, { now, nod: 0.24, h1: [24, -30], h2: [16, -28] }); leafbook(196, 222, 0.9, -0.1); const u = p.go; person('merchant', lerp(248, 268, u), 248, { face: u > 0.55 ? 1 : -1, step: u > 0.55 && u < 0.98 ? u * 14 : null, nod: u > 0.55 ? 0 : 0.1, h1: u < 0.55 ? [36, -52] : undefined }); person('lady3', lerp(296, 318, u), 252, { face: u > 0.55 ? 1 : -1, step: u > 0.55 && u < 0.98 ? u * 14 : null, h1: u < 0.55 ? [12, -72] : undefined }); person('man2', lerp(92, 40, u), 250, { face: -1, step: u > 0.05 && u < 0.98 ? u * 14 : null }); }); },
    /** 数不清的恒河，沙里每一粒是一个世界 */
    rivers({ now, p }) { const v = cam(p, now); wash(['#0b1038', '#232a66', '#3f3f7c'], -200, 320); lens(v, 0.2, () => stars(0.8, now)); lens(v, 1, () => { for (let r = 0; r < 9; r++) { const q = cl(p.on * 2.2 - Math.abs(r - 4) * 0.28); if (q < 0.02) continue; const y0 = -30 + r * 40, pt = (u) => [-560 + u * 1520, y0 + Math.sin(u * 9 + r * 1.3) * 15 + Math.sin(u * 23 + r) * 5]; for (const [c, w] of [[`rgba(70,120,190,${0.55 * q})`, 26], [`rgba(110,170,220,${0.75 * q})`, 17], [`rgba(168,216,240,${0.55 * q})`, 5]]) curve(c, w, () => { for (let n = 0; n <= 60; n++) { const [x, y] = pt(n / 60); n ? g.lineTo(x, y) : g.moveTo(x, y); } }); for (let n = 0; n < 46; n++) { const u = u1(RN[(n + r * 46) % 600] + now * 0.008), [x, y1] = pt(u), y = y1 + (RN[n + r * 7 + 50] - 0.5) * 16, z = 1.2 + RN[n + r * 9] * 2, a = 0.6 + 0.4 * Math.sin(now * 2 + n * 3 + r); if (n % 5 === 0) oval(x, y, z * 3, z * 3, `rgba(255,214,130,${0.24 * q})`); oval(x, y, z, z, `rgba(255,240,196,${q * a})`); } } }); },
    /** 白鹤飞过湖面：影子跟着走，飞过的地方水上什么也没有留下 */
    crane({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [70, 60, 17] }); lens(v, 1, () => {
      box(-1600, 206, 3600, 520, '#6fb3bd'); limb([[-1600, 206], [1900, 206]], '#d3ecdc', 2.4); for (let n = 0; n < 26; n++) { const x = -420 + RN[n] * 1200 + Math.sin(now * 0.4 + n) * 6; limb([[x, 216 + RN[n + 30] * 90], [x + 22, 216 + RN[n + 30] * 90]], '#9bd0d2', 1.8); }
      const w = Math.sin(now * 2.6), bird = (c, d, dark) => { limb([[-24, 2], [-52, 7]], dark, 2.6); poly([[-4, -2], [10, -2], [-10, -30 * w - 4], [-24, -34 * w - 2]], d); oval(0, 0, 25, 7.5, c); limb([[20, -2], [36, -8], [50, -6]], c, 4.6); oval(52, -6, 5, 4, c); poly([[56, -8], [70, -4], [56, -3]], dark); poly([[-8, 0], [12, 0], [-4, -38 * w], [-20, -42 * w]], c); };
      put(p.x, 134, 1, () => { bird('#fbf7ec', '#d9d6cc', '#4b4a5c'); oval(52, -9, 2.8, 2, '#d5574a'); });
      fade(0.42, () => { g.save(); g.translate(p.x, 262); g.scale(1, -0.72); bird('#eaf6f2', '#cfe6e4', '#4f8a98'); g.restore(); });
      for (const [x, k] of [[-30, 1], [-14, 1.3], [430, 1.2], [446, 0.9]]) limb([[x, 320], [x + 4 + Math.sin(now + x) * 3, 320 - 70 * k]], '#5f8a56', 3); }); },
    pool({ now, p }) { const v = cam(p, now); jeta(v, now, 2, 0); lens(v, 1, () => { sit(330, 226, now, { r: 17 }); S.pond(230, 252, 110, 22, now, 1); const r = p.rip; g.save(); g.beginPath(); g.ellipse(230, 252, 110, 22, 0, 0, TAU); g.clip(); for (let n = 0; n < 8; n++) { const w = 24 - Math.abs(n - 3.5) * 5, d = Math.sin(now * 2.4 + n * 1.5) * 9 * r; box(250 - w + d, 236 + n * 4, w * 2, lerp(4.2, 2, r), `rgba(255,230,160,${lerp(0.95, 0.7, r)})`, 2); } for (let n = 0; n < 3; n++) { const u = u1(now * 0.25 + n / 3); curve(`rgba(214,234,255,${0.7 * r * (1 - u)})`, 1.8, () => g.ellipse(222, 252, 10 + u * 90, 2 + u * 18, 0, 0, TAU)); } g.restore(); monk('subhuti', 118, 258, { now, kneel: 1, bow: 0.3, nod: 0.2, h1: [40, -18], h2: [22, -20] }); }); },
    /** 一只手，一捧水：摊开，水在；握紧，漏光 */
    palms({ s, now, p }) { const v = cam(p, now), q = ramp(s, 4, 5.4) * cl(p.shut * 2), left = 1 - ramp(s, 4.4, 8) * cl(p.shut * 2); wash(['#24406a', '#4f86a0', '#b9d8cc'], -60, 300); lens(v, 0.5, () => { for (let n = 0; n < 10; n++) { const x = -300 + n * 110; oval(x, 40 + RN[n] * 160, 60, 14, 'rgba(255,255,255,.1)'); } }); lens(v, 1, () => { const s = '#b07a52', d = '#8f6040', e = '#c48d62';
      if (q > 0.05 && left > 0.02) for (let n = 0; n < 14; n++) { const u = u1(n / 14 + now * 0.7), x = 142 + n * 9; oval(x, 184 + u * u * 150, 2.6, 5, `rgba(200,236,248,${0.95 * left * cl(q * 2)})`); }
      limb([[-260, 330], [-40, 250], [92, 190]], '#d9a441', 74); limb([[-30, 246], [92, 188]], s, 44); limb([[4, 246], [40, 228]], '#e9b45e', 6);
      shape(d, () => { g.moveTo(96, 160); g.quadraticCurveTo(120, lerp(150, 120, q), 150, lerp(158, 122, q)); g.lineTo(200, lerp(158, 128, q)); g.quadraticCurveTo(lerp(290, 238, q), lerp(140, 140, q), lerp(296, 236, q), lerp(150, 168, q)); g.lineTo(200, 190); });
      if (left > 0.02 && q < 0.7) { shape(`rgba(150,214,236,${0.95 * left})`, () => { g.moveTo(122, 160); g.quadraticCurveTo(200, 148, 268, 154); g.quadraticCurveTo(236, 196, 190, 194); g.quadraticCurveTo(140, 192, 122, 160); }); oval(196, 157, 60 * (1 - q), 5 * (1 - q), 'rgba(240,252,255,.85)'); glow(206, 156, 60, 0.4 * (1 - q), '255,250,220'); }
      shape(s, () => { g.moveTo(84, 170); g.quadraticCurveTo(120, 176, 142, 184); g.quadraticCurveTo(190, 196, 236, 180); g.quadraticCurveTo(lerp(286, 238, q), lerp(166, 160, q), lerp(306, 226, q), lerp(150, 136, q)); g.quadraticCurveTo(lerp(316, 244, q), lerp(156, 150, q), lerp(306, 246, q), lerp(170, 174, q)); g.quadraticCurveTo(lerp(270, 236, q), lerp(208, 202, q), 200, lerp(220, 210, q)); g.quadraticCurveTo(130, 226, 84, 208); });
      if (q > 0.02) fade(q, () => { for (let n = 0; n < 4; n++) { const x = 164 + n * 23; shape(n % 2 ? s : e, () => { g.moveTo(x - 12, 128); g.quadraticCurveTo(x, 112, x + 12, 128); g.lineTo(x + 11, 178); g.quadraticCurveTo(x, 190, x - 11, 178); }); limb([[x - 9, 150], [x + 9, 150]], d, 1.6); } limb([[128, 184], [158, 160], [196, 166]], e, 20); });
      else { limb([[118, 172], [136, 150], [150, 140]], e, 18); } }); },
    /** 月光下的路，两行脚印 */
    prints({ now, p }) { const v = cam(p, now); jeta(v, now, 2); lens(v, 1, () => { poly([[-1600, 236], [360, 236], [330, 262], [-1600, 276]], '#5a6484'); limb([[-1600, 236], [350, 236]], '#7f89a8', 2); for (let n = 0; n < 24; n++) { const x = 272 - n * 27, y = 247 + (n % 2) * 8; oval(x, y, 6, 2.6, 'rgba(26,30,66,.75)'); oval(x + 7, y - 0.4, 2, 1.6, 'rgba(26,30,66,.75)'); } sit(336, 234, now, { r: 21 }); S.bowl(406, 234, 0.8, 0); S.cloth(432, 235, 0.8, '#d98a3c', '#b06a26'); }); },
    dawn({ now, p }) { const v = cam(p, now), d = p.day; wash(['#0a0e2c', '#1f2a66', '#5a4a86', '#c07a80'], -160, 230); lens(v, 0.14, () => { for (let n = 0; n < 60; n++) { const x = -200 + RN[n] * 800, y = -110 + RN[n + 60] * 280, r = 1 + RN[n + 120] * 1.8; oval(x, y, r, r, `rgba(255,248,226,${0.7 + 0.3 * Math.sin(now * 2 + n)})`); } glow(250, 40, 40, 0.6, '230,238,255'); oval(250, 40, 3.6, 3.6, '#ffffff'); }); if (d > 0.01) fade(d, () => { wash(['#5aa0c0', '#a9d4d0', '#fbe6b4', '#fbd08c'], -160, 230); }); lens(v, 0.2, () => { if (d > 0.02) { const y = lerp(230, 120, d); glow(300, y, 190, 0.9 * d); oval(300, y, 26, 26, '#fff3cc'); } }); lens(v, 0.4, () => ridge(212, 40, d > 0.5 ? '#8fb0a4' : '#3a3a68', 0.012, 2)); lens(v, 1, () => { flat(222, d > 0.5 ? '#8fb274' : '#2f4460'); for (const [x, k] of [[-60, 1.2], [60, 0.8], [392, 1.1], [500, 1.4]]) tree(x, 230, k, d > 0.5 ? '#5d9a62' : '#28485a', d > 0.5 ? '#47804e' : '#203a4a'); S.leafhut(300, 234, 0.9, 1 - d); }); },
    /** 变戏法：布一收，大象没有了 */
    trick({ s, now, p, B }) { const v = cam(p, now), out = ramp(s, B.dur * 0.55, B.dur * 0.7); S.street(v, now, { time: 'day', deck: 0 }); lens(v, 1, () => { const w = ramp(s, B.dur * 0.42, B.dur * 0.56) * (1 - ramp(s, B.dur * 0.62, B.dur * 0.78)); if (out < 0.5) put(224, 250, 1.7, () => { S.tusker(0, Math.sin(now * 1.5) * 0.6, 1, '#9a94a8'); }); if (w > 0.02) shape('#c2413c', () => { g.moveTo(140, 256); g.quadraticCurveTo(150, 150 - 40 * w, 176, 128); g.lineTo(290, 126); g.quadraticCurveTo(310 + Math.sin(now * 4) * 5, 190, 304, 256); }); if (out > 0.5) for (let n = 0; n < 12; n++) { const u = cl((s - B.dur * 0.68) * 0.6 - RN[n] * 0.3); if (u > 0 && u < 1) oval(224 + (RN[n] - 0.5) * 120, 236 - u * 60, 10 * (1 - u), 7 * (1 - u), 'rgba(255,246,226,.7)'); }
      const h = w > 0.02 || out < 0.5; person('conjurer', 116, 252, { h1: h ? [34, -78] : [20, -52], h2: h ? [26, -70] : [16, -48] }); if (out > 0.5) limb([[136, 200], [132, 232]], '#c2413c', 9); for (const [q, x, k, o] of [['child', 330, 0.62, 0], ['boy2', 362, 0.68, 1], ['girl', 394, 0.6, 2]]) { const j = out < 0.5 ? Math.abs(Math.sin(now * 5 + o)) * 7 : 0; person(q, x, 256 - j, { k, face: -1, h1: out < 0.5 ? [18, -104] : [8, -40], h2: out < 0.5 ? [-8, -104] : [6, -38], nod: out < 0.5 ? -0.1 : 0.05 }); } }); },
    /** 雨里的水泡，一闪的电 */
    rain({ now, p }) { const v = cam(p, now), f = Math.pow(Math.max(0, Math.sin(now * 1.5)), 26); wash(f > 0.3 ? ['#8a92c4', '#b4b8dc', '#d4d2e4'] : ['#12183c', '#262f5c', '#3f4a72']); lens(v, 0.4, () => ridge(206, 30, '#232b54', 0.012, 2)); lens(v, 1, () => { flat(220, '#26365c'); tree(306, 226, 1.7, f > 0.3 ? '#1d2c48' : '#223a58', f > 0.3 ? '#16223c' : '#1a2f4a'); if (f > 0.1) fade(f, () => limb([[96, -140], [120, -40], [104, -20], [138, 60], [122, 78], [150, 190]], '#fffbe4', 4)); oval(196, 252, 200, 30, '#35508a'); oval(196, 254, 180, 24, '#3f5f9c'); for (let n = 0; n < 60; n++) { const u = u1(RN[n] + now * 1.3), x = -120 + RN[n + 60] * 640 - u * 14, y = -120 + u * 372; limb([[x, y], [x - 2, y + 13]], 'rgba(200,220,248,.55)', 1.4); } for (let n = 0; n < 15; n++) { const u = u1(RN[n + 7] + now * (0.24 + RN[n] * 0.14)), x = 60 + RN[n + 40] * 276, y = 238 + RN[n + 70] * 28, r = 4 + RN[n + 9] * 5; if (u < 0.72) { const k = ramp(u, 0, 0.3); shape('rgba(206,232,255,.5)', () => { g.arc(x, y, r * k, Math.PI, 0); }); curve('#eaf6ff', 1.4, () => g.arc(x, y, r * k, Math.PI, 0)); oval(x - r * 0.35 * k, y - r * 0.5 * k, 1.6 * k, 1.2 * k, '#ffffff'); } else { const k = (u - 0.72) / 0.28; curve(`rgba(234,246,255,${1 - k})`, 1.4, () => g.ellipse(x, y, r + k * 9, 1.5 + k * 2.4, 0, 0, TAU)); } } }); },
    /** 露水：他托着空钵走过去 */
    dew({ now, p, B }) { const v = cam(p, now), go = walks(B, p); S.wild(v, now, { time: 'dawn', sun: [330, 128, 20] }); lens(v, 0.6, () => { S.wall(300, 1900, 214, 30); S.gate(420, 216, 0.4, { open: 1 }); }); const blades = (y0, m, o, front) => { for (let n = 0; n < m; n++) { const x = -260 + n * (760 / m) + RN[n + o] * 8, y = y0 + RN[n + o + 40] * 6, h = 15 + RN[n + o + 90] * 15, past = x < p.x - 4, w = Math.sin(now * 1.2 + n) * 2 + (Math.abs(x - p.x) < 14 ? 6 : 0); curve(n % 2 ? '#6f9f5e' : '#5a8a54', 2.6, () => { g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w + 3, y - h); }); if (!past) { { oval(x + w + 3, y - h + 1.4, 1.7, 2, 'rgba(190,226,240,.95)'); oval(x + w + 2.5, y - h + 0.8, 0.7, 0.8, '#ffffff'); if (n % 5 === 0) glow(x + w + 3, y - h + 1, 7, 0.35 + 0.35 * Math.sin(now * 2 + n), '255,250,226'); } } else if (front && x > p.x - 40) { const u = u1(now * 0.9 + RN[n]); oval(x + w + 3, y - h + u * h, 1.8, 2.3, `rgba(240,252,255,${1 - u})`); } } }; lens(v, 1, () => { blades(244, 80, 0, 0); monk('subhuti', p.x, 256, { now, stand: 1, step: go ? p.x / 7.5 : null, h1: [25, -56], h2: [18, -55] }); S.bowl(p.x + 22, 198, 0.95, 0); blades(262, 80, 200, 1); }); },
  };
  R.laterTell = R.later;
  return R;
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
