// 路加福音第 23 章「讲成故事」：总督说了三次没有罪；最后替他说话的，是旁边的犯人。不画十字架上的人，只画光、木头的影子和站在远处的人
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, PRAE, gospelStage } from './gospel-stage.js';
import { ACTS_FOLK, AUDIENCE } from './acts-stage.js';

const EXTRA = {
  ...GOSPEL_FOLK, councillor: ACTS_FOLK.councillor, councillor2: ACTS_FOLK.councillor2,
  joanna: { ...FOLK.woman, top: '#c98a3c', cloth: '#c98a3c', shade: '#a06c2a', sash: '#f4e6c4', wrap: '#f0d9a0', band: '#a06c2a' }, maryj: { ...FOLK.woman, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0', wrap: '#c9dfd2', band: '#46705e', skin: '#a26a44' },
};
const COURT = { cx: 200, cy: 150, z: 0.85, lx: -90, ps: 0, pf: -1, hand: 0, cry: 0, robe: 0, br: 1, low: 0 };
const POSTS = { cx: 200, cy: 150, z: 1, br: 1, dark: 0, reach: 0, near: 0, sol: 0, cent: 0, sl: 0, sr: 0 };
const START = {
  court: COURT, court2: { ...COURT, lx: 156, robe: 1, ps: 0 }, court3: { ...COURT, lx: 156, robe: 1, ps: 1 }, court4: { ...COURT, lx: 156, robe: 1, ps: 1, cry: 1 },
  court5: { ...COURT, lx: -300, robe: 1, ps: 1, cx: 260 }, herod: { cx: 200, cy: 150, z: 0.85, lx: -110, lean: 0, robe: 0, laugh: 0 }, send: { cx: 200, cy: 150, z: 0.95, hug: 0 },
  jail: { cx: 230, cy: 150, z: 0.9, open: 0, bx: 380 }, free: { cx: 300, cy: 150, z: 1.1, bx: 340 }, way: { cx: 200, cy: 150, z: 0.9, sx: 470, load: 0, turn: 0 }, way2: { cx: 200, cy: 150, z: 0.9, sx: 178, load: 1, turn: 0 },
  hill: { cx: 200, cy: 150, z: 0.9, dark: 0, br: 1 }, hillDark: { cx: 200, cy: 150, z: 0.9, dark: 1, br: 0.6 }, afar: { cx: 200, cy: 150, z: 0.95, go: 0 },
  posts: POSTS, posts2: POSTS, postsDark: { ...POSTS, dark: 0.75, br: 0.6 }, lots: { cx: 200, cy: 150, z: 1, throw: 0 },
  noon: { cx: 200, cy: 150, z: 0.9, dark: 0 }, veil: { cx: 200, cy: 140, z: 0.85, torn: 0 },
  board: { cx: 200, cy: 150, z: 0.9, alone: 0 }, ask: { cx: 200, cy: 150, z: 0.9, jx: 20 }, vault: { cx: 200, cy: 150, z: 0.95, on: 0 }, tomb: { cx: 200, cy: 150, z: 0.85, open: 1, wx: -70 },
  home: { cx: 200, cy: 150, z: 0.9, night: 0, pour: 0 },
};
export const BEATS = chain(START, [
  ['一大早，总督府的门口', 'court', 7, { cx: 90, cy: 146, z: 0.95, lx: 100 }],
  ['公会的长老、祭司长和文士带来', 'court', 7, { cx: 70, cy: 158, z: 1.5, lx: 150, cry: 1 }],
  ['彼拉多看着耶稣。一个王', 'court', 6, { cx: 240, cy: 150, z: 1.25, lx: 156, cry: 0 }],
  ['「你是犹太人的王吗？」', 'court', 6, { cx: 214, cy: 156, z: 1.75, hand: 0.5 }],
  ['彼拉多转过身，对祭司长和', 'court', 6, { cx: 260, cy: 128, z: 1.7, ps: 1, hand: 1 }],
  ['没有人走。他们说得更响了', 'court', 6, { cx: 30, cy: 154, z: 1.35, cry: 1, hand: 0 }],
  ['加利利。彼拉多抓住了', 'court', 5, { cx: 268, cy: 116, z: 2.5, cry: 1, ps: 1, hand: 0.3 }],
  ['加利利在北边，归希律管', 'herod', 7, { cx: 190, cy: 150, z: 1, lx: 130 }],
  ['希律看见耶稣，非常高兴', 'herod', 6, { cx: 300, cy: 142, z: 1.8, lean: 1 }],
  ['他问了一句，又问一句', 'herod', 6, { cx: 180, cy: 156, z: 1.6, lean: 0.7 }],
  ['祭司长和文士站在旁边', 'herod', 6, { cx: 50, cy: 154, z: 1.55, lean: 0.4 }],
  ['没有神迹可看', 'herod', 7, { cx: 156, cy: 152, z: 1.45, robe: 1, laugh: 1, lean: 0 }],
  ['「希律和彼拉多成了朋友」', 'send', 7, { cx: 200, cy: 152, z: 1.35, hug: 1 }],
  ['人又回到了彼拉多的门口', 'court2', 7, { cx: 170, cy: 146, z: 1, ps: 1 }],
  ['可见他没有做过什么该死的事', 'court2', 6, { cx: 280, cy: 126, z: 1.8, hand: 1 }],
  ['他想了一个折中的办法', 'court2', 6, { cx: 226, cy: 146, z: 1.3, hand: 0.6 }],
  ['「除掉这个人！', 'court2', 6, { cx: 40, cy: 154, z: 1.4, cry: 1, hand: 0 }],
  ['巴拉巴关在牢里', 'jail', 6, { cx: 330, cy: 158, z: 1.7 }],
  ['彼拉多又向他们喊话', 'court3', 6, { cx: 130, cy: 142, z: 0.85, cry: 1, hand: 1 }],
  ['第三次。「为什么？', 'court3', 7, { cx: 272, cy: 122, z: 2.1, hand: 1, cry: 1 }],
  ['他们不回答，只是喊', 'court3', 6, { cx: 0, cy: 158, z: 1.8, cry: 1, hand: 0 }],
  ['彼拉多坐了回去', 'court4', 7, { cx: 300, cy: 136, z: 1.9, ps: 0, low: 1, cry: 0.6 }],
  ['牢门开了，走出来的是巴拉巴', 'free', 7, { cx: 250, cy: 154, z: 1.5, bx: 236 }],
  ['耶稣被带走了', 'court4', 6, { cx: 110, cy: 150, z: 1, ps: 0, low: 1, lx: -70, cry: 0 }],
  ['有个人正从乡下进城', 'way', 7, { cx: 312, cy: 152, z: 1.05, sx: 398 }],
  ['兵伸手抓住他', 'way', 6, { cx: 190, cy: 158, z: 1.5, sx: 178, load: 1 }],
  ['木头很沉。西门弯着腰', 'way2', 6, { cx: 186, cy: 180, z: 2.2 }],
  ['后面跟着一大群人', 'way2', 6, { cx: 40, cy: 156, z: 1.45 }],
  ['耶稣转过身来，对她们说', 'way2', 8, { cx: 180, cy: 148, z: 0.95, turn: 1 }],
  ['他说，有一天人们会对大山说', 'way2', 6, { cx: 230, cy: 96, z: 0.8, turn: 1 }],
  ['哭声停了一下', 'way2', 6, { cx: 200, cy: 164, z: 1.7, turn: 0 }],
  ['同去的还有两个犯人', 'hill', 7, { cx: 160, cy: 150, z: 1 }],
  ['从城墙上望过去', 'hill', 6, { cx: 240, cy: 118, z: 1.8 }],
  ['耶稣说：「父啊，赦免他们', 'posts', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['兵蹲在地上，抽签', 'lots', 7, { cx: 200, cy: 184, z: 1.6, throw: 1 }],
  ['百姓站着看', 'hill', 6, { cx: 120, cy: 160, z: 1.45 }],
  ['兵也凑上来，拿酸酒', 'posts2', 6, { cx: 160, cy: 160, z: 1.6, sol: 1 }],
  ['他上方有一块牌子', 'hill', 6, { cx: 226, cy: 100, z: 2.5 }],
  ['连挂在旁边的犯人', 'posts2', 6, { cx: 110, cy: 150, z: 1.35, sol: 0, sl: 1 }],
  ['另一边的那个犯人，听不下去了', 'posts2', 6, { cx: 300, cy: 150, z: 1.45, sl: 0, sr: 1 }],
  ['他没有替自己说好话', 'posts2', 6, { cx: 262, cy: 172, z: 1.5, near: 0.4 }],
  ['这话，总督今天说过三次', 'court5', 6, { cx: 316, cy: 160, z: 2 }],
  ['他手里什么也没有了', 'posts2', 6, { cx: 330, cy: 200, z: 2.3, near: 0.2 }],
  ['「耶稣啊，你在你的国里', 'hill', 6, { cx: 236, cy: 104, z: 3, dark: 0 }],
  ['「我实在告诉你，」', 'posts2', 7, { cx: 270, cy: 168, z: 1.7, reach: 1, sr: 0.5 }],
  ['今天。那个人安静下来了', 'posts2', 6, { cx: 312, cy: 206, z: 2.6, reach: 1 }],
  ['到了中午，天黑了', 'hill', 8, { cx: 200, cy: 130, z: 1, dark: 1, br: 0.7 }],
  ['街上的人停下脚步', 'noon', 6, { cx: 170, cy: 146, z: 1.2, dark: 1 }],
  ['圣殿里挂着一道幔子', 'veil', 7, { cx: 200, cy: 142, z: 1.1, torn: 1 }],
  ['耶稣大声喊着说', 'postsDark', 7, { cx: 200, cy: 156, z: 1.35, br: 0.75 }],
  ['山头上，天色更暗了', 'hillDark', 7, { cx: 230, cy: 116, z: 1.5, dark: 1, br: 0 }],
  ['守在那里的百夫长', 'postsDark', 7, { cx: 232, cy: 150, z: 1.45, br: 0, cent: 1 }],
  ['来看的人都没有说话', 'afar', 6, { cx: 60, cy: 156, z: 1.25, go: 1 }],
  ['认识耶稣的人「都远远地站着」', 'afar', 8, { cx: 220, cy: 146, z: 1.1, go: 1 }],
  ['公会里有一个议员', 'board', 6, { cx: 200, cy: 156, z: 1.25, alone: 1 }],
  ['他们定下来的事', 'ask', 7, { cx: 220, cy: 148, z: 1.2, jx: 160 }],
  ['他把身体取下来', 'vault', 7, { cx: 190, cy: 166, z: 1.35, on: 1 }],
  ['太阳快下山了', 'tomb', 7, { cx: 250, cy: 150, z: 1.1, open: 0 }],
  ['那些妇女跟在后面', 'tomb', 7, { cx: 90, cy: 156, z: 1.5, wx: 40 }],
  ['她们赶回去，「预备了香料', 'home', 7, { cx: 210, cy: 168, z: 1.6, pour: 1 }],
  ['第二天是安息日', 'home', 7, { cx: 200, cy: 152, z: 1, pour: 0 }],
  ['过了这一夜', 'home', 7, { cx: 180, cy: 134, z: 1.5, night: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), X = gospelStage(S, K), A = X.A, { mix, tone } = X, { poly, limb, box, oval, glow, fade, put, wash, lens, person, sky, flat, cam, jar } = S;
  const going = (p, B, key, now, w = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * w : null), br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55;
  const spear = (x, y, f = 1) => { limb([[x + 15 * f, y], [x + 15 * f, y - 124]], '#8a5a34', 2.8); poly([[x + 15 * f - 4, y - 122], [x + 15 * f, y - 138], [x + 15 * f + 4, y - 122]], '#d7dee4'); };
  const roman = (x, y, o = {}) => { person('gsoldier', x, y, { h1: [15, -60], ...o }); spear(x, y, o.face ?? 1); };
  /** 华丽的衣服：一件紫色的长衣，搭在 (x, y)（上边中点）；w 宽 */
  const robe = (x, y, k = 1, now = 0) => put(x, y, k, () => { const q = Math.sin(now * 1.3) * 2; for (const f of [-1, 1]) { limb([[f * 15, 6], [f * 33, 26 + q]], '#6a2860', 13); limb([[f * 32, 24 + q], [f * 36, 29 + q]], '#f4cf7d', 13); } poly([[-19, 0], [-6, -2], [0, 7], [6, -2], [19, 0], [18, 34], [28 + q, 84], [-28 + q, 84], [-18, 34]], '#7a2f6a'); for (const u of [-10, 10]) limb([[u, 12], [u * 1.7 + q, 80]], '#5d2150', 2.4); limb([[-7, -1], [0, 8], [7, -1]], '#f4cf7d', 3.4); limb([[0, 8], [q, 82]], '#f4cf7d', 3); limb([[-27 + q, 82], [27 + q, 82]], '#f4cf7d', 4); });
  const court = ({ now, p, B }) => {
    const v = cam(p, now), day = B.set === 'court' ? 'dawn' : 'day'; X.praetorium(v, now, { time: day, crowd: 26, chair: 1 });
    lens(v, 1, () => {
      const l = going(p, B, 'lx', now), back = p.lx > (B.p.lx ?? 0) + 1, c = p.cry, fist = (n) => Math.sin(now * 5 + n * 2) * 6;
      if (p.ps < 2) person('pilate', lerp(PRAE.seat, 274, p.ps), PRAE.dais, { face: -1, k: 1.04, sit: 1 - p.ps, seat: 32, nod: 0.05 + 0.4 * p.low, lean: 0.2 * p.low, breath: br(now), h1: p.hand > 0.05 ? [lerp(10, 36, p.hand), lerp(-42, -70 + Math.sin(now * 2) * 2, p.hand)] : p.low > 0.3 ? [16, lerp(-44, -74, p.low)] : null, h2: p.hand > 0.6 ? [lerp(0, 26, p.hand), -52] : null });
      roman(400, PRAE.dais, { face: -1, k: 0.98 });
      X.jesus(p.lx, 246, now, { bright: p.br, lean: l === null ? 0 : back ? -0.15 : 0.15 }); if (p.robe > 0.05) X.cloak(118, 262, 0.8, '#7a2f6a', '#5d2150');
      if (B.set !== 'court5') roman(p.lx + 30, 252, { face: back ? -1 : 1, step: l, k: 1 });
      [['scribe', -84, 0], ['man', -48, 1], ['pharisee', -14, 2], ['highpriest', 24, 3], ['warmman', 62, 4]].forEach(([w, x, n]) => person(w === 'warmman' ? 'scribe2' : w, Math.min(x, p.lx - 34 + (n - 4) * 34 + 0) < x && p.lx < 90 && B.set === 'court' ? p.lx - 34 + (n - 4) * 34 : x, 250 + (n % 2) * 5, { face: 1, step: B.set === 'court' ? l : null, breath: br(now, n) * (1 + c), h1: c > 0.05 ? [lerp(12, n % 2 ? 20 : 34, c), lerp(-44, (n % 2 ? -112 : -76) + fist(n), c)] : [14, -46], lean: 0.1 * c, nod: -0.1 * c }));
    });
  };
  /** 一根压在肩上的木头（横梁），肩膀在 (x, y) */
  const beam = (x, y, rot = -0.2) => put(x, y, 1, () => { box(-92, -8, 150, 15, '#7a5236', 1); box(-92, -8, 150, 5, '#9a6d47', 1); for (const u of [-60, -14, 30]) limb([[u, 1], [u + 18, 2]], '#5a3a28', 1.6); box(-94, -9, 4, 17, '#5a3a28'); }, rot);
  const way = ({ s, now, p, B }) => {
    const v = cam(p, now), on = p.load > 0.6, st = s < B.dur - 0.1 && p.turn < 0.4 ? now * 4.2 : null, d = B.set === 'way2' ? s * 2.6 * (1 - p.turn) : 0; X.road(v, now, { time: 'day', city: 0 });
    lens(v, 0.5, () => { box(-1500, 128, 1590, 74, '#d2b88c'); box(-1500, 190, 1590, 12, '#b89b6e'); for (let n = -36; n < 3; n++) box(n * 42, 118, 25, 11, '#d2b88c'); box(30, 104, 62, 98, '#c2a679'); for (let n = 0; n < 4; n++) box(28 + n * 17, 95, 10, 10, '#c2a679'); g.beginPath(); g.moveTo(44, 202); g.lineTo(44, 160); g.arc(61, 160, 17, Math.PI, 0); g.lineTo(78, 202); g.closePath(); g.fillStyle = '#5a463c'; g.fill(); poly([[250, 204], [330, 170], [390, 158], [450, 172], [560, 204]], '#a08a68'); });
    lens(v, 0.9, () => A.crowd(-420, 40, 236, 18, now, { k: 1.7, seed: 40, spread: 8, face: 1 }));
    lens(v, 1, () => {
      const L = 300 + d; X.jesus(L, 250, now, { bright: 0.9, lean: lerp(0.18, -0.12, p.turn) }); roman(L + 46, 252, { step: B.set === 'way2' ? st : null });
      if (B.set === 'way') { person('gsoldier', 232, 248, { face: -1, breath: br(now), h1: [lerp(10, 34, p.load), lerp(-44, -62, p.load)] }); }
      const w = B.set === 'way' ? going(p, B, 'sx', now) : st, x = p.sx + d; person('cyrene', x, 256, { face: on || B.set === 'way2' ? 1 : -1, step: w, lean: 0.55 * p.load, nod: 0.3 * p.load, breath: br(now), h1: p.load > 0.5 ? [26, -80] : null, h2: p.load > 0.5 ? [2, -84] : null, k: 1.04 }); if (p.load > 0.5) beam(x + 20, 174 + (st === null ? 0 : Math.sin(now * 8.4) * 1.2)); else if (B.set === 'way') { put(222, 250, 1, () => beam(20, -4, 0)); }
      const cr = Math.max(0, Math.sin(now * 3)); [['woman', 4, 0], ['woman2', -34, 1], ['maryj', 40, 2], ['widowp', -72, 3]].forEach(([q, u, n]) => person(q, u + d, 254 + (n % 2) * 5, { step: B.set === 'way2' ? (st === null ? null : st + n) : null, nod: 0.34 - 0.36 * p.turn, lean: 0.1, breath: br(now, n) * 1.6, h1: n % 2 ? [11 + 5 * cr, -66] : [15, -86], h2: n % 2 ? null : [11, -80] }));
    });
  };
  const hill = ({ now, p, B }) => {
    const v = cam(p, now); X.skull(v, now, { dark: p.dark, crowd: 12 });
    lens(v, 0.5, () => { glow(258, 112, 64, 0.8 * p.br, '255,220,150'); glow(258, 106, 26, 0.95 * p.br, '255,246,220'); box(250, 84, 16, 7, p.dark > 0.5 ? '#6a5f62' : '#efe2c4', 0.6); });
    lens(v, 1, () => { if (p.dark < 0.5 || B.set === 'hill') { const dm = p.dark; [['councillor', 60, 1], ['scribe', 96, 1], ['man', 24, 1], ['woman2', -14, 1], ['man2', 364, -1]].forEach(([w, x, f], n) => person(w, x, 254 + (n % 2) * 5, { face: f, breath: br(now, n), nod: -0.12, h1: n < 2 ? [26, -80 + Math.sin(now * 2 + n) * 3] : [12, -44] })); if (dm > 0.02) X.dim(0.3 * dm, '12,11,30'); } });
  };
  /** 木头脚下：只看得见三根木头的下半截、地上的影子和中间的光 */
  const posts = ({ now, p, B }) => {
    const v = cam(p, now), d = p.dark, dm = (c) => mix(c, '#141330', d * 0.7); wash(d > 0.4 ? ['#0f0f24', '#211f3a', '#4a3a48'] : ['#7fb0c8', '#c3d3c4', '#f0dcae'], -140, 210);
    lens(v, 0.4, () => { S.ridge(186, 24, dm('#a58f86'), 0.011, 2); box(-1500, 186, 3400, 500, dm('#b59c74')); });
    lens(v, 0.7, () => A.crowd(-260, 660, 214, 16, now, { k: 1, seed: 77, spread: 6, time: d > 0.4 ? 'night' : 'day' }));
    lens(v, 1, () => {
      poly([[-1500, 236], [40, 224], [360, 222], [1900, 240], [1900, 1200], [-1500, 1200]], dm('#b89c70'));
      for (const x of [70, 200, 330]) poly([[x - 8, 236], [x + 10, 236], [x - 96, 330], [x - 134, 330]], `rgba(50,34,40,${0.34 - 0.18 * d})`);
      const L = 200, b = p.br; if (b > 0.02) { glow(L, 120, 190, 0.6 * b, '255,226,160'); g.save(); g.translate(L, 240); g.scale(1, 0.22); glow(0, 0, 150, 0.95 * b, '255,236,186'); g.restore(); g.save(); g.translate(L, 60); g.scale(0.55, 1.5); glow(0, 0, 110, 1 * b, '255,248,224'); g.restore(); }
      const post = (x, w) => { const c = dm('#5f4434'), e = dm('#7d5a42'); poly([[x - w, -900], [x + w, -900], [x + w * 1.05, 240], [x - w * 1.05, 240]], c); box(x - w, -900, w * 0.6, 1138, e); for (let n = 0; n < 9; n++) limb([[x - w * 0.2 + RN[n] * w, -60 + n * 32], [x - w * 0.1 + RN[n] * w, -42 + n * 32]], dm('#432e24'), 1.8); for (const [a, r] of [[-w - 9, 11], [w + 8, 10], [-3, 12], [w - 6, 8]]) { oval(x + a, 240, r, r * 0.62, dm('#8f7c68')); oval(x + a - 2, 238, r * 0.6, r * 0.3, dm('#b3a08a')); } };
      if (p.reach > 0.02) { const q = p.reach; g.save(); g.translate(lerp(L, 330, q * 0.5), 238); g.scale(1, 0.2); glow(0, 0, 60 + 130 * q, 0.95 * q, '255,240,196'); g.restore(); g.save(); g.translate(330, 60); g.scale(0.55, 1.5); glow(0, 0, 100, 0.9 * q, '255,240,200'); g.restore(); for (let n = 0; n < 12; n++) { const u = (((now * 0.14 + n / 12) % 1) + 1) % 1; oval(lerp(L, 330, u), 120 - Math.sin(u * Math.PI) * 26 + Math.sin(n * 2) * 9, 2, 2, `rgba(255,248,220,${q * Math.sin(u * Math.PI)})`); } }
      if (p.near > 0.02) glow(330, 70, 120, 0.4 * p.near, '255,226,160');
      post(200, 14); for (const [x, q] of [[70, p.sl], [330, p.sr]]) post(x, 11); /* 谁在说话，光就在谁的木头上，另一根暗下去 */ for (const [x, q, o] of [[70, p.sl, p.sr], [330, p.sr, p.sl]]) { if (o > 0.02) poly([[x - 12, -900], [x + 12, -900], [x + 12, 240], [x - 12, 240]], `rgba(24,16,30,${0.6 * o})`); if (q > 0.02) { poly([[x - 11, -900], [x + 11, -900], [x + 11.5, 240], [x - 11.5, 240]], `rgba(255,206,130,${0.5 * q})`); g.save(); g.translate(x, 70); g.scale(0.5, 1.7); glow(0, 0, 120, 0.85 * q, '255,214,140'); g.restore(); g.save(); g.translate(x, 240); g.scale(1, 0.2); glow(0, 0, 90, 0.9 * q, '255,226,160'); g.restore(); } } if (b > 0.02) glow(L, 70, 84, 0.5 * b, '255,244,214');
      put(364, 250, 1, () => { for (const [u, w] of [[-9, 0], [9, 5]]) { oval(u, w, 11, 4, dm('#6b4a34')); limb([[u - 6, w - 1], [u, w - 6], [u + 5, w - 1]], dm('#a8784a'), 2.2); } }); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(292, 252 - n * 2.6, 15 - n * 1.5, 5, 0, 0, 6.283); g.strokeStyle = dm(n % 2 ? '#a88a5a' : '#c9a86a'); g.lineWidth = 2.8; g.stroke(); }
      if (p.sol > 0.02) { person('gsoldier', 118, 256, { h1: [34, lerp(-60, -98, p.sol)], breath: br(now), k: 1.04 }); X.cup(154, 256 - 104 * p.sol, 0.9); person('gsoldier', 66, 260, { h1: [30, -72 + Math.sin(now * 3) * 3], breath: br(now, 2) }); }
      if (p.cent > 0.02) person('centurion', 262, 258, { face: -1, k: 1.08, nod: -0.16, h1: [9, -62], breath: br(now) });
    });
  };
  return {
    court, court2: court, court3: court, court4: court, court5: court, way, way2: way, hill, hillDark: hill, posts, posts2: posts, postsDark: posts,
    herod: ({ now, p, B }) => {
      const v = cam(p, now); A.audience(v, now); const l = going(p, B, 'lx', now), q = Math.sin(now * 5) * p.laugh;
      lens(v, 1, () => {
        person('herod', AUDIENCE.seat, AUDIENCE.dais, { face: -1, k: 1.04, sit: 1, seat: 29, lean: 0.34 * p.lean - 0.14 * p.laugh, nod: -0.2 * p.laugh, breath: br(now) + q * 0.6, h1: p.lean > 0.1 ? [34, -52 + Math.sin(now * 2.2) * 5] : [22, -46] });
        X.jesus(p.lx, 246, now, { bright: 0.95, lean: l === null ? 0 : 0.15 }); person('scribe', p.lx - 116, 242, { step: l, h1: [32, -78 + Math.sin(now * 4) * 5], breath: br(now, 1) }); person('highpriest', p.lx - 78, 244, { step: l === null ? null : l + 1, k: 1.03, h1: [36, -72 + Math.sin(now * 4 + 2) * 5], h2: [24, -54], breath: br(now, 2) });
        const r = p.robe; person('herodian', 212, 252, { face: -1, breath: br(now) + q, h1: r > 0.05 ? [lerp(12, 40, r), lerp(-44, -86, r)] : null, h2: r > 0.05 ? [lerp(0, 18, r), lerp(-44, -90, r)] : null, nod: -0.12 * p.laugh }); if (r > 0.1) fade(r, () => robe(188, 164, 1, now)); person('soldier', 258, 256, { face: -1, breath: br(now, 3) + q, nod: -0.16 * p.laugh, h1: p.laugh > 0.1 ? [26, -66 + q * 4] : null });
      });
    },
    send: ({ now, p }) => { const v = cam(p, now); A.audience(v, now, { chair: false }); lens(v, 1, () => { const h = p.hug; person('pilate', lerp(110, 164, h), 244, { step: h < 0.98 ? now * 6 : null, breath: br(now), h1: [lerp(8, 34, h), lerp(-42, -56, h)] }); person('herod', lerp(290, 236, h), 244, { face: -1, step: h < 0.98 ? now * 6 + 1 : null, breath: br(now, 1), h1: [lerp(8, 34, h), lerp(-42, -56, h)], h2: h > 0.9 ? [26, -62] : null }); person('servant', 60, 240, { h1: [22, -56], breath: br(now, 2) }); X.cup(82, 184, 0.9); }); },
    jail: ({ now, p, B }) => { const v = cam(p, now); A.prison(v, now, { torch: 1 - 0.5 * p.open, open: p.open, day: 0.5 * p.open }); lens(v, 1, () => { const q = going(p, B, 'bx', now), out = p.open > 0.6 && q === null; if (p.open < 0.02) { person('barabbas', 262, 244, { sit: 1, seat: 12, nod: 0.3, breath: br(now), h1: [22, -26], h2: [16, -24] }); A.chainOf(204, 156, 284, 220, 12); } else { glow(120, 120, 200, 0.5 * p.open, '255,236,186'); person('barabbas', p.bx, 246, { face: -1, step: q, breath: br(now), h1: out ? [14, -100] : null, nod: out ? -0.1 : 0.1 }); person('gsoldier', 392, 244, { face: -1, breath: br(now, 1) }); } }); },
    free: ({ now, p, B }) => { const v = cam(p, now); A.street(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { const q = going(p, B, 'bx', now); person('gsoldier', 402, 216, { face: -1, breath: br(now, 1) }); spear(402, 216, -1); person('barabbas', p.bx, lerp(246, 216, cl((p.bx - 270) / 50)), { face: -1, step: q, breath: br(now), h1: q === null ? [15, -101] : [12, -92], nod: 0.06 }); }); },
    lots: ({ now, p }) => {
      const v = cam(p, now); wash(['#c3d3c4', '#e9d9ae'], -100, 200); lens(v, 0.6, () => { box(-1500, 180, 3400, 600, '#b59c74'); });
      lens(v, 1, () => { flat(208, '#b89c70'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 216 + RN[n + 60] * 90, 4 + RN[n + 90] * 10, 2, n % 2 ? '#a0855c' : '#cdb386'); box(196, -200, 26, 420, '#5f4434'); box(196, -200, 8, 420, '#7d5a42'); poly([[196, 218], [222, 218], [120, 330], [70, 330]], 'rgba(50,34,40,.3)');
        for (const [x, f, n] of [[108, 1, 0], [300, -1, 1], [56, 1, 2]]) person('gsoldier', x, 252 - (n === 2 ? 8 : 0), { face: f, sit: 1, seat: 20, lean: 0.36, nod: 0.2, breath: br(now, n), h1: n === 0 ? [44, -26 - Math.abs(Math.sin(now * 2)) * 10 * p.throw] : [40, -22], h2: [30, -18] });
        X.cloak(204, 268, 1.25, '#e4d2ae', '#c4ae86'); for (let n = 0; n < 4; n++) { const u = Math.abs(Math.sin(now * 2 + n * 0.3)) * 10 * p.throw; poly([[176 + n * 15, 262 - u], [182 + n * 15, 256 - u], [188 + n * 15, 262 - u], [182 + n * 15, 266 - u]], n % 2 ? '#8a5a4a' : '#f3ead8'); } });
    },
    noon: ({ now, p }) => { const v = cam(p, now); A.street(v, now, { time: 'day' }); X.dim(0.72 * p.dark, '14,12,34'); lens(v, 1, () => { [['man2', 60, 1], ['woman', 104, 1], ['carrier2', 170, 1], ['child', 208, -1], ['elder', 244, -1]].forEach(([w, x, f], n) => person(w === 'carrier2' ? 'farmer' : w, x, 250 + (n % 2) * 4, { face: f, k: w === 'child' ? 0.66 : 1, nod: -0.34 * p.dark, lean: -0.08 * p.dark, breath: br(now, n), h1: n % 2 ? [16, lerp(-44, -104, p.dark)] : [10, -44] })); }); X.dim(0.3 * p.dark, '14,12,34'); },
    veil: ({ now, p }) => {
      const v = cam(p, now); wash(['#2a1f2e', '#4a3436', '#6a4a3c'], -120, 220);
      lens(v, 0.8, () => { box(-1600, -900, 3600, 850, '#33262e'); for (let n = -9; n < 14; n++) if (n < 0 || n > 2) { box(n * 104, -50, 100, 280, '#8a6440'); box(n * 104 + 5, -44, 90, 268, '#a0774a'); limb([[n * 104 + 14, 80], [n * 104 + 86, 80]], '#c9963f', 4); limb([[n * 104 + 14, 180], [n * 104 + 86, 180]], '#c9963f', 4); } box(-1600, -56, 3600, 12, '#e0a848'); });
      lens(v, 1, () => { flat(236, '#5a4036'); for (let n = -14; n < 22; n++) limb([[n * 60, 238], [(n * 60 - 200) * 1.7 + 200, 330]], 'rgba(20,10,14,.25)', 1.5); box(88, -40, 224, 278, '#1d1420'); const t = p.torn; if (t > 0.02) { glow(200, 90, 180 * t, 0.9 * t, '255,240,200'); poly([[180, 236], [220, 236], [300, 330], [100, 330]], `rgba(255,240,200,${0.3 * t})`); } X.curtain(200, -30, 212, 264, now, t); for (const x of [66, 334]) { A.pillar(x, 240, 290, 26, '#d9a848'); X.lampstand(x + (x < 200 ? -46 : 46), 242, 96, now, 1); } });
    },
    afar: ({ s, now, p }) => {
      const v = cam(p, now); X.skull(v, now, { dark: 0.62, crowd: 0 });
      lens(v, 1, () => { const q = s < 5.9 ? now * 6 : null, d = -p.go * 60 - s * 5; [['man', 70, 0], ['councillor2', 116, 1], ['woman', 20, 2], ['man2', -34, 3]].forEach(([w, x, n]) => person(w, x + d, 256 + (n % 2) * 6, { face: -1, step: q === null ? null : q + n, nod: 0.45, h1: [12, -66 + Math.max(0, Math.sin(now * 3 + n)) * 4] }));
        [['josephx', 372, 0], ['magdalene', 214, 1], ['joanna', 252, 2], ['maryj', 292, 3], ['andrew', 334, 4]].forEach(([w, x, n]) => person(w === 'josephx' ? 'john' : w, x, 250 + (n % 2) * 5, { face: -1, breath: br(now, n), nod: 0.06, h1: n === 1 ? [13, -72] : [11, -50], h2: n === 1 ? [9, -66] : [6, -47], a: 1 })); X.dim(0.16, '14,12,34'); });
    },
    board: ({ now, p }) => { const v = cam(p, now); A.council(v, now, { night: 0.15, lamps: 0.4, seated: 0 }); lens(v, 0.95, () => { for (let n = 0; n < 7; n++) person(n % 2 ? 'councillor' : 'councillor2', [-60, -20, 20, 60, 330, 372, 414][n], 226, { face: n > 3 ? 1 : 1, k: 0.9, h1: [16, -104 + Math.sin(now * 2 + n) * 3], breath: br(now, n) }); }); lens(v, 1, () => person('arimathea', 210, 256, { face: 1, nod: 0.3, h1: [9, -50], h2: [4, -47], breath: br(now) })); },
    ask: ({ now, p, B }) => { const v = cam(p, now); A.audience(v, now, { night: 0.35 }); lens(v, 1, () => { person('pilate', AUDIENCE.seat, AUDIENCE.dais, { face: -1, k: 1.03, sit: 1, seat: 29, breath: br(now), nod: 0.1, h1: [26, -50] }); const q = going(p, B, 'jx', now); person('arimathea', p.jx, 246, { step: q, breath: br(now, 1), nod: 0.12, h1: q === null ? [30, -54] : null, h2: q === null ? [22, -48] : null }); person('gsoldier', 420, 246, { face: -1, breath: br(now, 2) }); }); },
    vault: ({ now, p }) => { const v = cam(p, now); X.vault(v, now, { glow: 0.35, linen: p.on, night: 0.4 }); lens(v, 1, () => { S.oil(320, 196, 1, now, 1); person('arimathea', 104, 250, { face: 1, lean: 0.3, nod: 0.3, h1: [42, -56], h2: [32, -54], breath: br(now) }); }); },
    tomb: ({ now, p, B }) => {
      const v = cam(p, now); X.tomb(v, now, { time: 'dusk', open: p.open }); const rolling = p.open > 0.03;
      lens(v, 1, () => { const x = 262 + 92 * p.open + 52; person('arimathea', x, 246, { face: -1, lean: 0.3, step: rolling ? now * 4 : null, h1: [30, -62], h2: [27, -50], breath: br(now) }); person('servant', x + 34, 250, { face: -1, lean: 0.34, step: rolling ? now * 4 + 1 : null, h1: [34, -58], h2: [30, -46], breath: br(now, 1) }); const q = going(p, B, 'wx', now); [['magdalene', 40, 0], ['joanna', 2, 1], ['maryj', -36, 2]].forEach(([w, u, n]) => person(w, p.wx + u, 252 + (n % 2) * 5, { step: q === null ? null : q + n, breath: br(now, n), h1: n ? [11, -52] : [14, -64], nod: 0.06 })); });
    },
    home: ({ now, p }) => {
      const v = cam(p, now); X.bethany(v, now, { time: p.night > 0.5 ? 'night' : 'day', lit: p.night > 0.5 ? 1 : 0.2 });
      lens(v, 1, () => { const u = p.pour; person('joanna', 108, 252, { sit: 1, seat: 18, breath: br(now, 1), nod: 0.2, h1: [30, -34], h2: [24, -32] }); person('maryj', 306, 252, { face: -1, sit: 1, seat: 18, breath: br(now, 2), nod: 0.24, h1: [28, -32], h2: [22, -30] }); A.table(204, 262, 120); for (const [x, k, c] of [[164, 0.62, '#e6dcc4'], [190, 0.5, '#b8683c'], [244, 0.66, '#d9a35c']]) jar(x, 240, k, c); X.linen(218, 240, 0.4); person('magdalene', 258, 250, { face: -1, lean: 0.24 * u, breath: br(now), nod: 0.24, h1: [lerp(10, 40, u), lerp(-48, -54, u)], h2: [lerp(4, 30, u), lerp(-46, -40, u)] }); if (u > 0.3) { put(218, 200, 0.42, () => jar(0, 0, 1, '#8f5a4a'), -1.2); limb([[205, 200], [196, 224]], '#e9b84a', 2); } });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
