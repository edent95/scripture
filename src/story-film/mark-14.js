// 《马可福音》第 14 章，「讲成故事」：跟着彼得走过这一夜。打破的玉瓶、楼上的晚饭、月亮下的那句「我也不会」、橄榄树下睡着的三个人、火边的三次「不认识」、鸡叫。
// 耶稣只画成一团光；打他的那几句只画楼上窗里的影子。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, COUNCIL, STREET } from './acts-stage.js';
import { BETHANY, COURT, GARDEN, GOSPEL_FOLK, LIGHT, SUPPER, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const wrap = (n, m) => ((n % m) + m) % m;
const V = (from, c, d, s, more = {}) => ({ ...GOSPEL_FOLK[from] ?? ACTS_FOLK[from] ?? FOLK[from], top: c, cloth: c, shade: d, sash: s, ...more });
/** 本章的配角：pourer 倒香膏的女人、carrier 提水罐的人、host 那家的主人、youth 披细麻布的年轻人、club1–3 来抓的人、watch1–3 院子里的差役、wit1–2 证人 */
const MORE = {
  pourer: V('bleeder', '#c98a9a', '#a06878', '#f0d9a0', { wrap: '#f0d3d6', band: '#a06878', edge: '#e8cf9a' }), carrier: V('shepherd', '#7a9a8a', '#5d7a6c', '#d9b060', { top: '#7a9a8a' }), host: V('jairus', '#a8763f', '#835a2d', '#efe4c8', { band: '#835a2d' }),
  youth: V('jamesalph', '#f1ead8', '#cfc6ae', '#e2d8c0', { beard: undefined, gown: 0 }), club1: V('shepherd', '#7a3f38', '#5a2d29', '#2a2024', { top: '#7a3f38', wrap: undefined }), club2: V('shepherd', '#5a5470', '#423d55', '#a8543a', { top: '#5a5470' }), club3: V('farmer', '#6a5a3a', '#4f432a', '#8a3a34', { top: '#6a5a3a', turban: '#8a7a5a' }),
  watch1: V('shepherd', '#8a4a38', '#673628', '#e0b060', { top: '#8a4a38', wrap: '#c9b48a', band: '#673628' }), watch2: V('farmer', '#4f6a78', '#394f5a', '#c98a4a', { top: '#4f6a78', turban: '#a8843f' }), watch3: V('shepherd', '#75683f', '#574d2d', '#a83f3a', { top: '#75683f', wrap: undefined }),
  wit1: V('taxman', '#8f6a4a', '#6d4f35', '#3a2a22', {}), wit2: V('scribe2', '#6a7a4a', '#4f5c36', '#d9b060', { band: '#6a7a4a' }),
};

const kit = (S, X, K) => {
  const { poly, limb, box, oval, glow, fade, put, lens, person, sky, blaze, jar, oil } = S, { A, tone, jesus, olive } = X, { little, pillar } = A;
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const kneel = (who, x, y, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1, { g } = K; limb([[x - 3 * f * k, y - 4 * k], [x - 21 * f * k, y - 3 * k]], ({ ...FOLK, ...ACTS_FOLK, ...GOSPEL_FOLK, ...MORE })[who].shade, 8 * k); g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 600); g.clip(); person(who, x, y + 25 * k, o); g.restore(); };
  /** 玉瓶：half 1 只剩下半截 */
  const flask = (x, y, k = 1, half = 0, rot = 0) => put(x, y, k, () => { if (half < 0.5) poly([[-3, -27], [3, -27], [4, -18], [10, -10], [8, 0], [-8, 0], [-10, -10], [-4, -18]], '#f3ece0'); else poly([[-9, -13], [-5, -9], [-2, -14], [2, -9], [6, -15], [10, -10], [8, 0], [-8, 0], [-10, -10]], '#f3ece0'); limb([[-9, -7], [9, -7]], '#d9b8a8', 2); limb([[-6, -3], [-7, -10]], '#ffffff', 1.4); if (half < 0.5) limb([[-4, -27], [4, -27]], '#e0a040', 3); }, rot);
  /** 香气：慢慢往上飘的几缕 */
  const scent = (x, y, a, now, w = 120) => { if (a < 0.02) return; for (let n = 0; n < 7; n++) { const u = wrap(RN[n + 5] + now * 0.06, 1), sx = x + (RN[n + 15] - 0.5) * w; limb(Array.from({ length: 19 }, (_, i) => [sx + Math.sin(i * 0.3 + now * 0.8 + n) * 6, y - u * 90 - i * 2.4]), `rgba(255,232,190,${0.42 * a * Math.sin(Math.PI * u)})`, 3); } };
  const club = (x, y, r = -0.5, f = 1) => put(x, y, 1, () => { limb([[0, 12], [0, -34]], '#5f4230', 4.4); limb([[0, -20], [0, -36]], '#6f4e38', 8); }, r * f);
  const sword = (x, y, r = 0) => put(x, y, 1, () => { limb([[0, 4], [0, -44]], '#c9ced6', 4); limb([[-6, -2], [6, -2]], '#e0b060', 3); limb([[0, 0], [0, 8]], '#5a3a2a', 4); }, r);
  /** 月下的路：树一棵棵往后退，人留在原地走。speed 0 停下 */
  const nightRoad = (v, now, { move = 0, city = 0, wood = 0 } = {}) => {
    sky('night', v, now, { sun: [250, 26, 15], hills: ['#2a3060', '#222852'], y: 180 });
    lens(v, 0.4, () => { box(-1500, 178, 3400, 600, '#232a50'); if (city > 0.02) fade(city, () => { box(-1500, 150, 1640, 40, '#3a406e'); for (let n = -34; n < 4; n++) box(n * 42, 142, 24, 10, '#3a406e'); X.A.holy(-20, 152, 0.7, 'night'); for (let n = 0; n < 8; n++) box(-250 + n * 46, 162, 5, 7, 'rgba(255,200,120,.65)'); }); });
    lens(v, 0.65, () => { box(-1500, 206, 3400, 900, '#2a3156'); for (let n = 0; n < 9; n++) olive(wrap(n * 190 - move * 0.6, 1710) - 700, 212, 0.8 + RN[n] * 0.2, now, 'night'); });
    lens(v, 1, () => { S.flat(228, '#323a60'); box(-1600, 236, 3600, 26, '#4a5078'); for (let n = 0; n < 50; n++) oval(wrap(RN[n] * 1700 - move, 1700) - 700, 240 + RN[n + 60] * 20, 4 + RN[n + 90] * 7, 1.6, n % 2 ? '#3d4368' : '#5b628c'); for (let n = 0; n < 44; n++) { const x = wrap(RN[n + 20] * 1700 - move, 1700) - 700; limb([[x, 274 + (n % 3) * 7], [x + 2, 264 + (n % 3) * 7]], '#46507a', 2); } if (wood) for (let n = 0; n < 7; n++) olive(wrap(n * 243 - move, 1701) - 700, 234, 1.3, now, 'night'); });
  };
  /** 大祭司的院子：左边是前院的门，右边两层的房子，楼上一排亮着灯的窗。shades 0–1 窗里的影子举起手 */
  const yard = (v, now, { dawn = 0, lamp = 1, shades = 0, seated = 1 } = {}) => {
    sky('night', v, now, { sun: null, hills: null }); if (dawn > 0.02) fade(dawn, () => sky('dawn', v, now, { sun: null, hills: null }));
    const c = (q) => X.mix(tone(q, 'night'), tone(q, 'dawn'), dawn * 0.75);
    lens(v, 0.5, () => { for (let n = -14; n < 8; n++) A.block(n * 64, 190, 58, 40 + RN[n + 40] * 30, { time: 'night', lit: n % 3 ? 0 : 0.5, seed: n + 30 }); });
    lens(v, 1, () => {
      box(-1600, 122, 1760, 118, c('#c9b08a')); box(-1600, 114, 1760, 12, c('#e2cda6')); for (let r = 0; r < 5; r++) for (let n = 0; n < 26; n++) limb([[-900 + n * 42 + (r % 2) * 21, 136 + r * 20], [-900 + n * 42 + (r % 2) * 21, 156 + r * 20]], 'rgba(40,26,50,.2)', 1.4); for (let r = 0; r < 5; r++) limb([[-1600, 136 + r * 20], [160, 136 + r * 20]], 'rgba(40,26,50,.2)', 1.4);
      const G = -40; box(G - 46, 84, 92, 156, c('#b39a78')); box(G - 54, 74, 108, 14, c('#e2cda6'), 2); K.g.beginPath(); K.g.moveTo(G - 30, 240); K.g.lineTo(G - 30, 140); K.g.arc(G, 140, 30, Math.PI, 0); K.g.lineTo(G + 30, 240); K.g.closePath(); K.g.fillStyle = X.mix('#141833', '#c98f7a', dawn); K.g.fill();
      box(150, -40, 1700, 280, c('#d8bf98')); box(142, -50, 1720, 14, c('#f0dfbc'), 2); box(150, 88, 1700, 9, c('#efdcb6')); for (let n = 0; n < 26; n++) box(160 + RN[n + 3] * 600, -30 + RN[n + 43] * 240, 16, 2.4, 'rgba(50,30,50,.18)', 1);
      for (let n = 0; n < 9; n++) { const x = 196 + n * 62; K.g.beginPath(); K.g.moveTo(x - 19, 74); K.g.lineTo(x - 19, 20); K.g.arc(x, 20, 19, Math.PI, 0); K.g.lineTo(x + 19, 74); K.g.closePath(); K.g.fillStyle = X.mix('#3a2f48', '#ffc874', lamp); K.g.fill(); if (n < 5) glow(x, 42, 58, 0.4 * lamp); K.g.save(); K.g.clip(); if (n % 4 !== 3) { const f = x < 300 ? 1 : -1, X0 = x - 4 * f, q = n === 1 ? 0 : cl(shades * (0.62 + 0.5 * Math.sin(now * 4.6 + n * 2))), D = '#5a3a40'; poly([[X0 - 6, 38], [X0 + 6, 38], [X0 + 10, 90], [X0 - 10, 90]], D); limb([[X0 - 5, 40], [X0 + 5, 40]], D, 6); oval(X0 + f, 29, 6, 7, D); oval(X0 - f, 28, 6.6, 7, D); if (shades > 0.05 && n !== 1) limb([[X0 + 5 * f, 41], [X0 + 13 * f, lerp(52, 30, q)], [X0 + 19 * f, lerp(50, 16, q)]], D, 4.6); } K.g.restore(); limb([[x - 22, 76], [x + 22, 76]], c('#f0dfbc'), 4); }
      for (let n = 0; n < 7; n++) { const x = 212 + n * 96; K.g.beginPath(); K.g.moveTo(x - 30, 236); K.g.lineTo(x - 30, 142); K.g.arc(x, 142, 30, Math.PI, 0); K.g.lineTo(x + 30, 236); K.g.closePath(); K.g.fillStyle = X.mix('#241f3a', '#5a4454', dawn); K.g.fill(); pillar(x + 48, 238, 100, 13, X.mix('#8a80a0', '#d8c0a8', dawn)); }
      A.paving(236, X.mix('#54507a', '#a88a88', dawn), 'day', 66);
    });
  };
  const fire = (x, y, now, a = 1) => { for (const [u, r] of [[-16, 0.2], [12, -0.24], [-2, 0.05]]) put(x + u * 0.4, y, 1, () => limb([[-19, 0], [19, -3]], '#4a3028', 6), r); if (a > 0.3) { blaze(x, y - 3, 34 * a, 44 * a, now, a); glow(x, y - 20, 150, 0.3 * a, '255,160,80'); } else { for (let n = 0; n < 6; n++) oval(x - 14 + n * 6, y - 3 - (n % 2) * 3, 3, 2, `rgba(255,130,70,${0.5 + 0.3 * Math.sin(now * 2 + n)})`); glow(x, y - 5, 34, 0.4, '255,130,70'); for (let n = 0; n < 4; n++) { const u = wrap(now * 0.12 + n * 0.25, 1); oval(x + Math.sin(now + n) * 5, y - 10 - u * 70, 5 + u * 9, 4 + u * 6, `rgba(190,180,200,${0.24 * (1 - u)})`); } } };
  return { go, kneel, flask, scent, club, sword, nightRoad, yard, fire };
};

const cam = (cx, cy, z) => ({ cx, cy, z });
const START = {
  town: cam(200, 130, 1), plot: { ...cam(200, 150, 1.4), lean: 0, jx: 20, pay: 0 }, plotJ: { ...cam(190, 146, 1.2), lean: 0, jx: -40, pay: 0 },
  beth: { ...cam(180, 140, 1.05), wx: -20, pour: 0, broke: 0, mad: 0, to: 0, sm: 0, nod: 0 }, lane: { ...cam(200, 140, 1), dx: 170, to: 0, lx: 120 }, street: { ...cam(180, 140, 1.1), mx: 260, dx: 40 }, room: { ...cam(200, 140, 1), hx: 60 },
  sup: { ...cam(200, 150, 1), stop: 0, ask: -1, pet: 0, br: 0, half: 0, cup: 0, cupx: 240, dip: 0, jn: 0, hush: 0, em: 0 }, road: { ...cam(200, 150, 1.1), mv: 1, px: 150, gap: 0, fist: 0, turn: 0 }, vow: { ...cam(190, 128, 1.6), mv: 0, px: 150, gap: 0, fist: 0, turn: 1 }, flock: { ...cam(200, 150, 1.05), go: 0 },
  roost: { ...cam(200, 120, 1.3), crow: 0, dawn: 0 }, roost1: { ...cam(200, 118, 1.6), crow: 0, dawn: 0.12 }, roost2: { ...cam(200, 116, 2), crow: 0, dawn: 0.6 },
  gar: { ...cam(200, 140, 0.95), lx: 170, h: 104, lean: 0, br: 1, doze: 0, wake: 0, tor: 0, pinch: 0 }, arr: { ...cam(170, 140, 1), jx: 70, kiss: 0, grab: 0, cut: 0, linen: 0, br: 1 }, temple: { ...cam(200, 150, 1.1) }, flee: { ...cam(190, 140, 1.1), ahead: 0 }, linen: { ...cam(200, 150, 1.2), run: 0 },
  track: { ...cam(180, 150, 1.1), px: 40 }, yard: { ...cam(200, 140, 1), up: 0, wx: 400, warm: 0, shade: 0 }, yardUp: { ...cam(270, 60, 1.5), up: 0, wx: 400, warm: 0, shade: 0 }, yardM: { ...cam(205, 150, 1.4), up: 0, wx: 360, warm: 0.6, shade: 0 }, trial: { ...cam(200, 140, 1), wit: 0, hp: 336, tear: 0, br: 0.85, pt: 0 },
  front: { ...cam(90, 150, 1.3), px: 70, near: 0, back: 0 }, weep: { ...cam(40, 170, 1.9) }, moonlit: { ...cam(190, 140, 1.7) }, last: { ...cam(200, 140, 1.05), lx: 300 },
};
export const BEATS = chain(START, [
  ['耶路撒冷城里挤满了人', 'town', 7, cam(210, 188, 1.35)],
  ['有一扇门关得很紧', 'plot', 8, { ...cam(200, 144, 1.75), lean: 1 }],
  ['有一桌人正在吃饭', 'beth', 8, cam(210, 150, 1.2)],
  ['手里捧着一个玉瓶', 'beth', 7, { ...cam(140, 150, 1.45), wx: 126 }],
  ['香膏全倒在他头上', 'beth', 7, { ...cam(170, 150, 2), pour: 1, broke: 1, sm: 1 }],
  ['何必这样浪费香膏', 'beth', 8, { ...cam(270, 158, 1.7), pour: 0, mad: 1 }],
  ['手里还握着半个瓶子', 'beth', 6, { ...cam(126, 152, 2.4), sm: 0.3 }],
  ['由她吧，为什么为难她', 'beth', 8, { ...cam(165, 160, 1.7), to: 1, mad: 0 }],
  ['彼得看着地上的碎片', 'beth', 7, { ...cam(212, 206, 2.3), nod: 1, to: 0 }],
  ['传到全世界什么地方', 'beth', 7, { ...cam(180, 140, 1), sm: 1, nod: 0 }],
  ['有一个人独自去见了祭司长', 'plotJ', 7, { ...cam(170, 146, 1.3), jx: 118 }],
  ['答应给他银子', 'plotJ', 7, { ...cam(156, 166, 2.7), pay: 1 }],
  ['家家都在宰羊羔', 'lane', 8, { ...cam(215, 150, 1.3), dx: 262, to: 0.6 }],
  ['那罐水迎面过来了', 'street', 7, { ...cam(190, 140, 1.5), mx: 196, dx: 96 }],
  ['主人听完来意', 'room', 7, { ...cam(180, 150, 1.25), hx: 120 }],
  ['围着桌子吃饭', 'sup', 6, cam(200, 158, 1.1)],
  ['有一个人要把我交出去', 'sup', 7, cam(200, 172, 1.8)],
  ['拿着饼的手停住了', 'sup', 7, { ...cam(96, 180, 1.9), stop: 1, ask: 5 }],
  ['把这些日子做过的事', 'sup', 6, { ...cam(158, 182, 2.7), pet: 1, ask: -1, stop: 0 }],
  ['在同一个盘子里蘸饼的那个', 'sup', 7, { ...cam(216, 206, 2.7), pet: 0, dip: 1 }],
  ['对他倒好', 'sup', 8, { ...cam(288, 186, 2.5), dip: 0, jn: 1 }],
  ['没有人再伸手去蘸了', 'sup', 5, { ...cam(200, 160, 1.15), jn: 0.5, hush: 1 }],
  ['耶稣拿起一个饼', 'sup', 8, { ...cam(200, 182, 2.3), hush: 0.4, br: 1, half: 1 }],
  ['他又拿起杯来', 'sup', 8, { ...cam(250, 184, 1.8), br: 0, cup: 1, cupx: 310 }],
  ['彼得把空杯子放回桌上', 'sup', 7, { ...cam(156, 190, 2.4), cup: 0, cupx: 160, pet: 0.7, em: 1 }],
  ['月亮很亮。', 'road', 7, { ...cam(200, 140, 1), mv: 1 }],
  ['羊就四散了', 'flock', 8, { ...cam(200, 164, 1.2), go: 1 }],
  ['彼得没有听进后面这一句', 'road', 7, { ...cam(150, 140, 1.4), mv: 0, gap: 1 }],
  ['就在今天，就在今夜', 'roost', 7, cam(200, 116, 1.7)],
  ['彼得的声音大了起来', 'vow', 7, { ...cam(172, 146, 2.3), fist: 1 }],
  ['有个地方叫客西马尼', 'gar', 7, { ...cam(200, 140, 1.05), lx: 216 }],
  ['走着走着，耶稣惊恐起来', 'gar', 7, { ...cam(170, 160, 1.6), lean: 0.5, br: 0.75 }],
  ['求你把这杯从我这里拿走', 'gar', 9, { ...cam(280, 170, 1.8), lx: 262, h: 58, lean: 0.7, br: 0.65 }],
  ['彼得靠着树坐着', 'gar', 8, { ...cam(74, 184, 2.3), doze: 1 }],
  ['彼得猛地坐直了', 'gar', 7, { ...cam(110, 160, 1.7), lx: 176, h: 104, lean: -0.3, doze: 0.6, wake: 1 }],
  ['又走开去祷告', 'gar', 7, { ...cam(200, 150, 1.1), lx: 262, h: 58, lean: 0.7, wake: 0.4, doze: 0.8 }],
  ['彼得掐自己的手', 'gar', 7, { ...cam(80, 206, 3.1), wake: 0, pinch: 1, doze: 0.7 }],
  ['有火光在动', 'gar', 8, { ...cam(180, 140, 1.1), lx: 176, h: 104, lean: 0, wake: 1, pinch: 0, tor: 0.75, br: 0.9 }],
  ['从树中间涌过来', 'arr', 8, { ...cam(130, 146, 1.6), jx: 135 }],
  ['走到耶稣跟前，叫了一声', 'arr', 8, { ...cam(214, 140, 2), jx: 212, kiss: 1 }],
  ['几只手一下子抓住了耶稣', 'arr', 7, { ...cam(250, 150, 1.5), jx: 150, kiss: 0, grab: 1, cut: 1, br: 0.8 }],
  ['他天天在圣殿里教导人', 'temple', 8, cam(210, 160, 1.4)],
  ['彼得也在跑', 'flee', 7, { ...cam(200, 140, 1.4), ahead: 1 }],
  ['他丢下布', 'linen', 7, { ...cam(180, 150, 1.4), run: 1 }],
  ['火光正往城里去', 'track', 7, { ...cam(170, 150, 1.25), px: 84 }],
  ['他一直跟进了大祭司的院子', 'yard', 8, { ...cam(200, 140, 1.15), warm: 0.6 }],
  ['证人一个接一个站起来', 'trial', 8, { ...cam(130, 150, 1.4), wit: 1 }],
  ['大祭司走到中间', 'trial', 8, { ...cam(206, 143, 1.7), wit: 0, hp: 236, pt: 1 }],
  ['驾着天上的云来', 'trial', 8, { ...cam(160, 130, 1.7), br: 1.4, pt: 0 }],
  ['撕开了自己的衣服', 'trial', 7, { ...cam(232, 146, 2), tear: 1, br: 0.8 }],
  ['有人蒙住他的脸', 'yardUp', 6, { ...cam(280, 50, 1.9), shade: 1 }],
  ['火烤着彼得的手', 'yard', 7, { ...cam(178, 196, 2.5), warm: 1 }],
  ['从火边走过，又停住了', 'yardM', 8, { ...cam(200, 150, 1.6), wx: 246 }],
  ['彼得站起来，离开火光', 'yardM', 7, { ...cam(130, 146, 1.3), up: 1, warm: 0 }],
  ['鸡叫了。', 'roost1', 5, { ...cam(200, 116, 2), crow: 1 }],
  ['女仆又看见了他', 'front', 7, cam(110, 150, 1.4)],
  ['几个人围了上来', 'front', 7, { ...cam(100, 146, 1.6), near: 1, px: 50 }],
  ['彼得往后退', 'front', 8, { ...cam(40, 140, 2.1), px: 22, back: 1 }],
  ['鸡立刻叫了第二遍', 'roost2', 5, { ...cam(200, 112, 2.6), crow: 1 }],
  ['他想起了月亮底下的那句话', 'moonlit', 8, cam(190, 136, 2)],
  ['彼得哭了', 'weep', 7, cam(30, 186, 2.4)],
  ['院子里的火快灭了', 'last', 8, { ...cam(180, 140, 1.15), lx: 40 }],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...ACTS_FOLK, ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), H = kit(S, X, K), { poly, limb, box, oval, glow, fade, put, lens, person, sheep, jar, oil } = S, { A, jesus, cup, rooster } = X, { crowd, loaf, torch, table, little } = A, { go, flask, club } = H, R = LIGHT.rim;
  const lit = (r = 0.5) => ({ rim: r, rimC: R }), br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7;
  const plot = ({ p, now, B }) => { const v = S.cam(p, now); A.council(v, now, { night: 0.9, seated: 0, chair: false, lamps: 0.8 }); lens(v, 1, () => { const l = 0.12 + 0.1 * p.lean; person('scribe2', 278, 242, { face: -1, lean: l, breath: br(now, 2) }); person('highpriest', 236, 242, { face: -1, lean: l * 0.8, h1: lerp(0, 1, p.pay) > 0.05 ? [lerp(8, 32, p.pay), lerp(-40, -54, p.pay)] : [24, -58 + Math.sin(now * 2) * 3], breath: br(now) }); if (p.jx < 10 || B.set === 'plotJ') { person('judas', p.jx + 40, 242, { face: 1, step: go(p, B, 'jx', now), h1: p.pay > 0.05 ? [lerp(8, 32, p.pay), lerp(-40, -48, p.pay)] : undefined, nod: 0.1, breath: br(now, 1) }); if (p.pay > 0.4) { oval(200, 184, 11, 9, '#7a5236'); limb([[193, 177], [207, 177]], '#c9a26a', 2.6); for (let n = 0; n < 4; n++) oval(193 + n * 4.6, 173 - (n % 2) * 2, 3.6, 2.4, '#dfe3e8'); glow(200, 176, 34, 0.35, '230,236,255'); } } else { person('scribe', 158, 242, { face: 1, lean: l, h1: [22, -62], breath: br(now, 1) }); person('pharisee', 126, 242, { face: 1, lean: l * 1.2, breath: br(now, 3) }); } }); };
  const pt = (n) => 26 + n * 30;
  const supper = ({ p, now }) => {
    const v = S.cam(p, now); X.supper(v, now, { bread: 0, cup: 0, guests: () => {
      jesus(SUPPER.x, SUPPER.seat, now, { h: LIGHT.sit + 10, bright: lerp(1, 0.85, p.hush), to: [200 - 8 * p.br, 226], grip: p.br, to2: [240, 222], grip2: p.cup * cl((272 - p.cupx) / 25) });
      const who = ['simonz', 'thaddaeus', 'philipg', 'andrew', 'john', 'peter', 'james', 'judas', 'thomas', 'levi', 'bartholomew', 'jamesalph'], xs = [22, 50, 78, 106, 134, 162, 238, 268, 298, 326, 354, 382];
      for (const n of [0, 11, 1, 10, 2, 9, 3, 8, 4, 7, 5, 6]) { const l = n < 6, isP = n === 5, isJ = n === 7, w = Math.sin(now * 1.6 + n * 1.3), asks = p.ask > 0 && l ? cl(Math.sin(now * 1.1 - n * 0.9)) : 0, nod = (isP ? 0.45 * p.pet : 0) + (isJ ? 0.5 * p.jn : 0) + 0.18 * p.hush;
        person(who[n], xs[n], SUPPER.seat, { face: l ? 1 : -1, sit: 1, seat: 12, legs: 'cross', nod, lean: 0.1 * asks + 0.04 * w * (1 - p.hush), breath: br(now, n), h1: asks > 0.3 ? [24, -46] : isP && p.em > 0.3 ? [12, -22] : p.stop && l && n % 2 ? [25, -46] : n === 6 && p.dip > 0.05 ? [lerp(17, 27, p.dip), -24] : p.cup > 0.5 && Math.abs(p.cupx - xs[n]) < 22 ? [18, -34] : undefined, ...lit(n > 3 && n < 8 ? 0.35 : 0) }); if (p.stop > 0.5 && l && n % 2 && !(isP && p.em > 0.3) && asks <= 0.3) loaf(xs[n] + 26, 192, 0.55); }
    } });
    lens(v, 1, () => { for (const u of [62, 92, 316, 344]) loaf(u, 234, 0.75); const lift = p.br * 14; if (p.half < 0.35) loaf(186, 234 - lift, 1.05); else for (const f of [-1, 1]) loaf(188 + f * 14 * p.half, 234 - lift, 0.95, 1);
      if (p.em > 0.5) cup(178, 235, 1.1, 0); else cup(p.cupx, 234 - 12 * Math.sin(Math.PI * cl((p.cupx - 240) / 70)) * p.cup, 1.15);
      if ((p.dip > 0.02 || p.hush > 0.02) && p.half < 0.35) { oval(213, 234, 15, 4.4, '#a5623a'); oval(213, 233, 11.4, 2.8, '#7a4a2a'); } if (p.dip > 0.4) poly([[204, 231], [208, 214], [216, 215], [213, 232]], '#d9a35c'); });
  };
  const walk = ({ p, now }) => { const v = S.cam(p, now), mv = p.mv > 0.5, mm = mv ? now * 34 : 0; H.nightRoad(v, now, { city: 1, move: mm }); const st = (n) => (mv ? now * 5.4 + n * 1.7 : null), q = p.gap * 1; lens(v, 1, () => { const L = 250 + 46 * q; jesus(L, 248, now, { lean: mv ? 0.18 : -0.05 }); for (const [w, x, n] of [['andrew', 26, 0], ['thomas', 58, 1]]) person(w, x, 246, { face: 1, step: st(n), breath: br(now, n) }); person('james', 204 + 52 * q, 246, { face: 1, step: st(3), ...lit(0.4) }); person('john', 176 + 48 * q, 246, { face: 1, step: st(4), ...lit(0.3) }); if (p.turn < 0.5) person('peter', 132, 248, { face: 1, step: st(2), h1: q > 0.5 ? [14, -60] : undefined, ...lit(0.3) }); }); };
  const vow = ({ p, now }) => { const v = S.cam(p, now); H.nightRoad(v, now, { city: 1, move: 140 }); lens(v, 1, () => { person('james', 86, 246, { face: 1, breath: br(now, 1) }); person('john', 58, 246, { face: 1, breath: br(now, 2) }); jesus(230, 248, now, { lean: -0.12 }); const f = p.fist; person('peter', 156, 248, { face: 1, lean: 0.06 + 0.1 * f, h1: [lerp(20, 27, f), lerp(-52, -92, f) + (f > 0.8 ? Math.sin(now * 5) * 2 : 0)], h2: [lerp(-5, 18, f), lerp(-39, -50, f)], ...lit(0.6) }); }); };
  const roost = ({ p, now }) => { const v = S.cam(p, now); S.sky('night', v, now, { sun: [250, 60, 24], hills: ['#2a3060', '#222852'], y: 200 }); if (p.dawn > 0.02) fade(p.dawn, () => S.sky('dawn', v, now, { sun: null, y: 200 })); const c = X.mix('#4a4a74', '#c9a088', p.dawn); lens(v, 0.6, () => { for (let n = -12; n < 20; n++) A.block(n * 66, 250, 60, 40 + RN[n + 40] * 44, { time: 'night', seed: n + 33, lit: n % 4 ? 0 : 0.7 * (1 - p.dawn) }); }); lens(v, 1, () => { box(-1600, 150, 3600, 900, c); box(-1600, 142, 3600, 12, X.mix('#6a6a98', '#ecc9a6', p.dawn), 2); for (let r = 0; r < 8; r++) for (let n = 0; n < 34; n++) limb([[-600 + n * 44 + (r % 2) * 22, 160 + r * 20], [-600 + n * 44 + (r % 2) * 22, 180 + r * 20]], 'rgba(20,14,40,.22)', 1.6); for (let r = 0; r < 8; r++) limb([[-1600, 160 + r * 20], [1900, 160 + r * 20]], 'rgba(20,14,40,.22)', 1.6); const w = p.crow * (0.75 + 0.25 * Math.sin(now * 6)); rooster(196, 142, 1.35, now, w); }); };
  const garden = ({ p, now, B }) => { const v = S.cam(p, now); X.garden(v, now, { torches: p.tor }); lens(v, 1, () => { const w = cl(p.wake), d = cl(p.doze * (1 - w)), L = p.lx; jesus(L, 243, now, { h: p.h, lean: p.lean, bright: p.br });
    const P = [['peter', 62, 0], ['james', 104, 1.7], ['john', 142, 3]]; for (const [who, x, o] of P.slice().reverse()) { const me = who === 'peter', dz = me ? d : cl(p.doze * 1.6 - (me ? 0 : w * 0.8)); person(who, x, 242, { face: 1, sit: 1, seat: 12, legs: me ? 'front' : 'cross', lean: me ? lerp(0.05, -0.16, dz) + 0.1 * p.pinch : 0.3 * dz, nod: me ? 0.75 * dz : 0.55 * dz, breath: Math.sin(now * lerp(1.3, 0.8, dz) + o) * lerp(0.7, 1.6, dz), h1: me && p.pinch > 0.3 ? [25, -31 + Math.sin(now * 5) * 1.2] : undefined, h2: me && p.pinch > 0.3 ? [28, -27] : undefined, ...lit(cl(1 - Math.abs(L - x) / 170) * 0.6) }); } }); };
  const mob = (now, x0, dx = 0) => { const Q = [['club3', -118], ['club2', -84], ['tguard', -48], ['club1', -14]]; Q.forEach(([w, u], n) => { const x = x0 + u; if (n % 2 === 0) { const h = [20, -76]; club(x + 21, 238 - 76 + 4, 0.12); person(w, x, 240, { face: 1, step: dx ? now * 6 + n : null, h1: h, breath: br(now, n) }); } else { person(w, x, 242, { face: 1, step: dx ? now * 6 + n : null, h1: [21, -66], breath: br(now, n) }); torch(x + 21, 182, 1, now, 1); } }); };
  const arrest = ({ p, now, B }) => { const v = S.cam(p, now); X.garden(v, now, { torches: 1 }); lens(v, 1, () => { const mv = go(p, B, 'jx', now), g0 = p.grab; mob(now, lerp(70, 216, g0) + (p.jx < 150 && g0 < 0.1 ? 0 : 0), g0 > 0.05 && g0 < 0.95); jesus(272, 244, now, { bright: p.br, lean: 0 }); if (g0 < 0.4) for (const [w, x] of [['john', 372], ['james', 346]]) person(w, x, 242, { face: -1, lean: -0.05, h1: [14, -58], ...lit(0.3) }); if (g0 < 0.4) person('peter', 320, 244, { face: -1, breath: br(now), ...lit(0.5) });
    if (g0 > 0.05) { person('club2', lerp(180, 244, g0), 246, { face: 1, lean: 0.16, h1: [28, -58], h2: [30, -46], ...lit(0.6) }); person('club1', lerp(360, 302, g0), 246, { face: -1, lean: 0.16, h1: [28, -56], h2: [30, -44], ...lit(0.6) }); }
    person('judas', p.jx + (g0 > 0.1 ? -60 * g0 : 0), 246, { face: 1, step: mv, lean: 0.16 * p.kiss, nod: 0.1 * p.kiss, h1: p.kiss > 0.4 ? [30, -60] : undefined, ...lit(0.6 * p.kiss) });
    if (p.cut > 0.05) { const u = Math.sin(now * 1.2) * 0.1; H.sword(359, 246 - 84, -0.9 + u); person('man2', 386, 246, { face: -1, lean: 0.1, h1: [27, -84] }); person('servant', 336, 250, { face: -1, lean: 0.55, nod: 0.3, h1: [32, -72], h2: [30, -70] }); } }); };
  const flee = ({ p, now }) => { const v = S.cam(p, now); H.nightRoad(v, now, { move: -now * 170, wood: 1 }); lens(v, 1, () => { glow(470, 190, 190, 0.45, '255,150,80'); person('thomas', 96 - 70 * p.ahead, 240, { k: 0.9, face: -1, lean: 0.3, step: now * 10 + 1, h1: [24, -60], h2: [-16, -52] }); person('andrew', 144 - 40 * p.ahead, 243, { k: 0.95, face: -1, lean: 0.28, step: now * 10.4 + 2.4, h1: [24, -56], h2: [-16, -54] }); person('peter', 214, 248, { face: -1, lean: 0.34, step: now * 9.6, h1: [26, -72], h2: [-14, -50] }); for (let n = 0; n < 3; n++) { const x = wrap(now * 260 + n * 230, 690) - 120; limb([[x, 60], [x - 34, 128 + n * 12], [x - 50, 150 + n * 12]], '#2a3a40', 3); for (let m = 0; m < 5; m++) oval(x - 12 - m * 8, 84 + m * 15 + n * 5, 8, 3, '#4a6058', 0.8); } }); };
  const linen = ({ p, now }) => { const v = S.cam(p, now); X.garden(v, now, { torches: 0 }); lens(v, 1, () => { const x = lerp(196, 322, p.run); if (p.run > 0.35) { if (p.run < 0.99) put(x - 20, 226, lerp(0.95, 0.72, p.run), () => { const q = Math.sin(now * 10); limb([[0, -44], [-10 * q, -22], [-15 * q - 5, 0]], '#1b1d38', 9); limb([[0, -44], [10 * q, -22], [15 * q - 5, 0]], '#1b1d38', 9); limb([[0, -46], [8, -78]], '#1b1d38', 17); limb([[8, -76], [22, -62 + 6 * q]], '#1b1d38', 6); limb([[8, -76], [-8, -60 - 6 * q]], '#1b1d38', 6); oval(13, -94, 8.6, 10, '#1b1d38'); }); } else person('youth', x, 244, { face: 1, step: now * 6, lean: 0.15 });
    torch(94, 184, 1, now, 1); person('club3', 72, 244, { face: 1, h1: [21, -62] }); person('club1', 132, 248, { face: 1, lean: 0.3, h1: [36, -58], h2: [32, -48] }); if (p.run > 0.35) { const w = Math.sin(now * 2) * 3; const G = K.g; G.beginPath(); G.moveTo(166, 186); G.quadraticCurveTo(171, 181, 178, 192); G.bezierCurveTo(186, 200, 190, 214, 192 + w, 230); G.bezierCurveTo(194 + w, 240, 200 + w, 246, 208 + w, 250); G.quadraticCurveTo(198 + w, 254, 188 + w, 249); G.quadraticCurveTo(178, 255, 168 + w, 250); G.quadraticCurveTo(158, 254, 150 + w, 251); G.bezierCurveTo(160, 240, 158, 214, 166, 186); G.closePath(); G.fillStyle = '#ece4d2'; G.fill(); for (const [a, b, c] of [[169, 164, 162], [172, 175, 174], [175, 184, 188]]) { G.beginPath(); G.moveTo(a, 194); G.quadraticCurveTo(b + w * 0.5, 220, c + w, 247); G.strokeStyle = '#c4b89e'; G.lineWidth = 1.7; G.stroke(); } oval(169, 185, 4.4, 4.4, '#94603d'); oval(173, 194, 4.4, 4.4, '#94603d'); } }); };
  const track = ({ p, now }) => { const v = S.cam(p, now); H.nightRoad(v, now, { city: 0, move: 60 }); lens(v, 0.72, () => { box(260, 96, 1300, 124, '#3a406e'); for (let n = 0; n < 30; n++) box(260 + n * 42, 86, 25, 12, '#3a406e'); box(300, 134, 60, 86, '#10142c', 6); glow(330, 190, 70, 0.45); const x = 232; for (let n = 0; n < 7; n++) { little(x - 52 + n * 17, 226 + (n % 3) * 2, 1.35, ['#4a3a4a', '#5a4a44', '#3f4460'][n % 3], { face: 1, skin: '#6a4638', arm: n % 2 }); if (n % 2) torch(x - 43 + n * 17, 192, 0.62, now, 1); if (n === 4) jesus(x + 8, 228, now, { h: 42, bright: 0.85 }); } }); lens(v, 1, () => { X.olive(-10, 240, 1.3, now, 'night'); person('peter', p.px, 248, { face: 1, step: now * 3.6, lean: 0.2, nod: 0.1, h1: [12, -58], h2: [14, -52] }); }); };
  const yard = ({ p, now, B }) => { const v = S.cam(p, now); H.yard(v, now, { shades: p.shade }); lens(v, 1, () => { const M = p.wx < 390; person('watch3', 318, 240, { face: -1, breath: br(now, 5), h1: [16, -56] }); if (M) person('maid', p.wx, 242, { face: -1, step: go(p, B, 'wx', now), lean: p.wx < 256 ? 0.1 : 0, h1: p.wx < 250 ? [32, -70] : undefined, rim: 0.4, rimC: '255,170,90' }); person('watch2', 296, 246, { face: -1, sit: 1, seat: 14, h1: [26, -34], breath: br(now, 2) }); person('watch1', 262, 250, { face: -1, sit: 1, seat: 14, h1: [28, -38], breath: br(now, 1), rim: 0.4, rimC: '255,170,90' }); H.fire(206, 254, now, 1);
    if (p.up < 0.5) person('peter', 150, 250, { face: 1, sit: 1, seat: 14, nod: 0.3, lean: 0.16, h1: [lerp(20, 36, p.warm), lerp(-28, -34, p.warm)], h2: [lerp(18, 33, p.warm), lerp(-26, -28, p.warm)], breath: br(now), rim: 0.6, rimC: '255,170,90' }); else person('peter', lerp(150, 60, cl(p.up * 2 - 1)), 250, { face: -1, step: p.up < 0.985 ? now * 6 : null, nod: 0.25, lean: 0.1 }); }); };
  const trial = ({ p, now, B }) => { const v = S.cam(p, now); A.council(v, now, { night: 1, seated: 8 }); if (p.br > 1) lens(v, 0.8, () => { for (let n = 0; n < 6; n++) { const a = (p.br - 1) * 1.6; oval(40 + n * 48 + Math.sin(now * 0.3 + n) * 6, 24 + (n % 3) * 9, 44, 13, `rgba(255,236,196,${0.28 * a})`); } glow(160, 30, 190, 0.5 * (p.br - 1) * 2); }); lens(v, 1, () => { jesus(150, 243, now, { bright: p.br }); person('tguard', 108, 242, { face: 1, breath: br(now, 4), ...lit(0.3) }); if (p.wit > 0.05) { person('wit1', lerp(-60, 62, p.wit), 246, { face: 1, step: p.wit < 0.95 ? now * 6 : null, h1: [34, -66 + Math.sin(now * 3) * 3], ...lit(0.3) }); person('wit2', lerp(-110, 20, p.wit), 248, { face: 1, step: p.wit < 0.95 ? now * 6 + 1 : null, h1: [30, -78 + Math.sin(now * 2.6 + 1) * 3] }); }
    const seated = p.hp > 320, t = p.tear, wob = t > 0.9 ? Math.sin(now * 9) * 0.6 : 0; if (seated) person('highpriest', COUNCIL.seat, COUNCIL.dais, { face: -1, sit: 1, seat: COUNCIL.sitH, breath: br(now) }); else { const y = p.hp > 290 ? 226 : 244; person('highpriest', p.hp, y, { face: -1, step: go(p, B, 'hp', now), lean: 0.06, h1: t > 0.1 ? [lerp(8, 20, t), -66] : p.pt > 0.3 ? [34, -72 + Math.sin(now * 2.2) * 2] : undefined, h2: t > 0.1 ? [lerp(2, -14, t), -64] : undefined, ...lit(0.5) }); if (t > 0.1) { const x = p.hp - 4; poly([[x + 6 * t + wob, y - 80], [x - 9 * t, y - 78], [x - 2, y - lerp(76, 44, t)]], '#f4ecd8'); limb([[x - 9 * t, y - 78], [x - 2, y - lerp(76, 44, t)], [x + 6 * t + wob, y - 80]], '#f4cf7d', 1.8); } } }); };
  const front = ({ p, now, B }) => { const v = S.cam(p, now); H.yard(v, now, { dawn: 0.18 }); lens(v, 1, () => { glow(250, 230, 130, 0.35, '255,150,80'); const n0 = p.near; person('maid', lerp(166, 168, n0), 242, { face: n0 > 0.4 || Math.sin(now * 1.3) < 0.2 ? -1 : 1, h1: [32, -68] }); person('watch2', lerp(262, 142, n0), 246, { face: -1, step: go(p, B, 'near', now) ?? (n0 > 0.03 && n0 < 0.97 ? now * 6 : null), breath: br(now, 2), h1: n0 > 0.6 ? [30, -64] : undefined }); person('watch1', lerp(226, 104, n0), 248, { face: -1, step: n0 > 0.03 && n0 < 0.97 ? now * 6 + 1 : null, h1: n0 > 0.6 ? [35, -72] : undefined, breath: br(now, 1) }); const b = p.back; person('peter', p.px, 249, { face: 1, step: go(p, B, 'px', now), lean: -0.1 * b, nod: 0.12 * (1 - b), h1: b > 0.4 ? [26, -76 + Math.sin(now * 6) * 3] : n0 > 0.4 ? [20, -58] : [14, -56], h2: b > 0.4 ? [22, -64] : undefined }); }); };
  return {
    town: ({ p, now }) => { const v = S.cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 0.62, () => crowd(120, 420, 206, 26, now, { k: 0.7, time: 'dusk', seed: 5, spread: 12 })); lens(v, 0.86, () => { crowd(-160, 330, 226, 22, now, { k: 1.25, time: 'dusk', seed: 40, spread: 10, face: 1 }); }); lens(v, 1, () => { S.donkey(330, 262, 1, now, { load: 1, face: -1, go: 1 }); person('shepherd', 268, 262, { face: -1, step: now * 5 }); person('woman', 60, 264, { face: 1, step: now * 5 + 1 }); person('child', 92, 264, { k: 0.62, face: 1, step: now * 6 }); }); },
    plot, plotJ: plot,
    beth: ({ p, now, B }) => { const v = S.cam(p, now); X.bethany(v, now, { time: 'dusk', lit: 1, open: 1 - cl((p.wx + 10) / 60) * 0 }); lens(v, 1, () => { const m = p.mad, y = 242;
      jesus(182, y - 2, now, { h: 84, to: [150, 184], grip: p.to * 0.9, lean: -0.15 * p.to });
      person('levi', 330, y, { face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now, 3), h1: m > 0.3 ? [30, -52 + Math.sin(now * 4) * 3] : undefined, lean: 0.12 * m }); person('thomas', 292, y, { face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now, 1), h1: m > 0.3 ? [32, -46 + Math.sin(now * 3.4 + 1) * 3] : undefined, lean: 0.16 * m }); person('peter', 238, y, { face: -1, sit: 1, seat: 12, legs: 'cross', breath: br(now), nod: 0.5 * p.nod, ...lit(0.4) });
      table(236, 256, 170, 'dusk'); for (const u of [262, 300]) loaf(u, 233, 0.8); cup(280, 233, 1); cup(222, 233, 0.9); oval(196, 232, 13, 3, '#b8743f');
      const wx = p.wx, up = p.pour, h1 = up > 0.05 ? [lerp(24, 38, up), lerp(-54, -86, up)] : [24, -54], half = p.broke; person('pourer', wx, y + 4, { face: 1, step: go(p, B, 'wx', now), h1, h2: up > 0.05 ? h1 : half > 0.5 ? undefined : [22, -50], nod: 0.35 * cl(half * 2 - up) * (1 - p.to), ...lit(0.5) }); const fx = wx + h1[0] + 3, fy = y + 4 + h1[1] + 6; flask(fx, fy, 1, half, 0.5 * up + (up > 0.05 ? 0.5 : 0)); if (up > 0.35) { const a = cl(up * 1.6 - 0.5); limb([[fx + 7, fy - 8], [fx + 13, fy + 8], [fx + 14, fy + 30]], `rgba(244,206,120,${a})`, 4.4); limb([[fx + 8, fy - 7], [fx + 14, fy + 10]], `rgba(255,246,214,${a})`, 1.6); glow(fx + 13, fy + 30, 30, 0.6 * a, '255,232,170'); }
      if (half > 0.5) for (const [x, z, r] of [[166, 262, 0.2], [192, 266, -0.5], [212, 262, 0.7], [178, 270, 1.2]]) put(x, z, 1, () => { poly([[-6, 0], [-2, -6], [6, -3], [4, 2]], '#f3ece0'); limb([[-3, 0], [3, -2]], '#d9b8a8', 1.4); }, r);
      H.scent(190, 200, p.sm, now, 260); }); },
    lane: ({ p, now, B }) => { const v = S.cam(p, now); X.road(v, now, { time: 'day', city: 1 }); lens(v, 1, () => { sheep(20, 256, 0.9, now, '#f2ead9', 1, 0); person('shepherd2', -18, 256, { face: 1, step: null }); jesus(p.lx, 250, now, { to: [168, 178], grip: p.to * (p.dx > 230 ? 0 : 1), lean: 0.1 }); person('john', p.dx - 0, 250, { face: go(p, B, 'dx', now) || p.dx > 240 ? 1 : -1, step: go(p, B, 'dx', now), ...lit(0.4) }); person('andrew', p.dx + 34, 252, { face: go(p, B, 'dx', now) || p.dx > 240 ? 1 : -1, step: go(p, B, 'dx', now), ...lit(0.3) }); person('peter', 82, 250, { face: 1, breath: br(now), ...lit(0.3) }); }); },
    street: ({ p, now, B }) => { const v = S.cam(p, now); A.street(v, now, { open: 1 }); lens(v, 0.84, () => crowd(-160, 260, 226, 16, now, { k: 1.4, seed: 12, spread: 8 })); lens(v, 1, () => { sheep(300, 262, 0.9, now, '#f2ead9', -1); person('john', p.dx, 248, { face: 1, step: go(p, B, 'dx', now), h1: [28, -70] }); person('andrew', p.dx - 34, 250, { face: 1, step: go(p, B, 'dx', now) }); const m = p.mx, st = go(p, B, 'mx', now); person('carrier', m, 252, { face: -1, step: st, h1: [20, -58], h2: [14, -44] }); jar(m - 22, 218, 1.25, '#c2713f'); limb([[m - 22, 181], [m - 20, 194]], '#8f4a2a', 3); oval(m - 28, 184, 2, 3, 'rgba(180,220,235,.9)'); glow(m - 22, 200, 40, 0.3); }); },
    room: ({ p, now, B }) => { const v = S.cam(p, now); X.supper(v, now, { time: 'day', lit: 0.2, guests: () => { person('host', p.hx + 60, 236, { face: 1, step: go(p, B, 'hx', now), h1: [36, -66] }); person('john', p.hx + 14, 236, { face: 1, step: go(p, B, 'hx', now) }); person('andrew', p.hx - 24, 236, { face: 1, step: go(p, B, 'hx', now) }); } }); },
    sup: supper, road: walk, vow,
    flock: ({ p, now }) => { const v = S.cam(p, now); X.hillside(v, now, { time: 'night', crowd: 0, lake: 0, flowers: 0 }); lens(v, 1, () => { const G = p.go, m = G > 0.05 && G < 0.97; limb([[176, 266], [236, 258]], '#b98a5a', 4); K.g.beginPath(); K.g.arc(238, 251, 7, -1.6, 1.6); K.g.strokeStyle = '#b98a5a'; K.g.lineWidth = 4; K.g.stroke(); for (const [x0, x1, y1, f] of [[150, -60, 232, -1], [172, 40, 262, -1], [188, 96, 222, -1], [214, 306, 214, 1], [236, 370, 232, 1], [252, 330, 268, 1], [200, 150, 276, -1]]) sheep(lerp(x0, x1, G), lerp(244, y1, G) - (m ? Math.abs(Math.sin(now * 9 + x0)) * 4 : 0), 0.95, now, '#c9c8d8', f); }); },
    roost, roost1: roost, roost2: roost,
    gar: garden, arr: arrest,
    temple: ({ p, now }) => { const v = S.cam(p, now); X.court(v, now, { crowd: 12 }); lens(v, 1, () => { jesus(252, COURT.floor, now, { lean: -0.05 }); person('man2', 60, 250, { face: 1, sit: 1, seat: 12, legs: 'cross', ...lit(0.2) }); person('woman2', 100, 254, { face: 1, sit: 1, seat: 12, legs: 'cross', ...lit(0.2) }); person('elder', 140, 250, { face: 1, sit: 1, seat: 12, legs: 'cross', ...lit(0.3) }); person('child', 176, 256, { k: 0.66, face: 1, sit: 1, seat: 12, legs: 'cross', ...lit(0.3) }); person('scribe', 336, 244, { face: -1, breath: br(now) }); person('peter', 304, 246, { face: -1, breath: br(now, 2), ...lit(0.4) }); }); },
    flee, linen, track, yard, yardUp: yard, yardM: yard, trial, front,
    weep: ({ p, now }) => { const v = S.cam(p, now); H.yard(v, now, { dawn: 0.5, lamp: 0.6 }); lens(v, 1, () => { const q = Math.abs(Math.sin(now * 2.2)) * 1.6; person('peter', 26, 250, { face: 1, sit: 1, seat: 10, lean: 0.42, nod: 0.75, breath: q, h1: [21, -36], h2: [19, -33] }); }); },
    moonlit: ({ p, now }) => { const v = S.cam(p, now); H.nightRoad(v, now, { city: 1, move: 140 }); lens(v, 1, () => { jesus(222, 248, now, { bright: 1.15 }); person('peter', 160, 248, { face: 1, breath: br(now), ...lit(0.8) }); }); A.dim(0.14, '30,30,80'); },
    last: ({ p, now }) => { const v = S.cam(p, now); H.yard(v, now, { dawn: 1, lamp: 0.25 }); lens(v, 1, () => { const L = p.lx; H.fire(206, 254, now, 0.05); person('watch2', 262, 246, { face: -1, sit: 1, seat: 14, nod: 0.6, lean: 0.2, breath: br(now, 1) }); const st = Math.abs(L - 40) > 3 ? now * 6 : null; person('tguard', L + 40, 246, { face: -1, step: st }); jesus(L, 247, now, { bright: 0.8 }); person('club1', L - 38, 246, { face: -1, step: st }); limb([[L + 27, 200], [L + 6, 196]], '#c9a26a', 2.6); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
