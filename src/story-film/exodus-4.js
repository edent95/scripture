// 《出埃及记》第 4 章，「讲成故事」的写法：他推了一次又一次，手杖、手、嘴，每一样都有了回答；回埃及，和哥哥见面，百姓信了。
// 去埃及往左走，去米甸往右走，全章一致。上帝只用火光和声音，不画人形；24–26 节只画帐棚外面的夜。演员与布景在 bible-stage.js、egypt-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EGYPT_FOLK } from './egypt-stage.js';
import { PALACE, exodusStage } from './exodus-stage.js';
import { RN, chain } from './people.js';

// 山脚：mx 摩西站在哪；drop 手杖落地，snake 变成蛇，away 躲开，grab 去抓尾巴，seize 抓住了、变回手杖；tuck 手伸进怀里，out 手举在身前，white 手发白；open 摊手，nod 低头，say 声音从火里来时更亮，anger 火高起来
const FOOT = { cx: 200, cy: 146, z: 1, mx: 172, drop: 0, snake: 0, away: 0, grab: 0, seize: 0, tuck: 0, out: 0, white: 0, open: 0, nod: 0.05, say: 0, anger: 0 };
const START = {
  mount: FOOT, mountSick: { ...FOOT, out: 1, white: 1 }, back: { ...FOOT, cx: 210, cy: 150, z: 1.1 },
  doubt: { cx: 200, cy: 164, z: 1.15, turn: 0 },
  nile: { cx: 200, cy: 160, z: 1.1, pour: 0 },
  hall: { cx: 200, cy: 150, z: 1.3 },
  mouths: { cx: 70, cy: 160, z: 1.4 },
  aaron: { cx: 200, cy: 150, z: 1 },
  mouthpiece: { cx: 200, cy: 164, z: 1.15 },
  jethro: { cx: 200, cy: 156, z: 1.1, bye: 0 },
  journey: { cx: 200, cy: 150, z: 1, look: 0 },
  court: { cx: 250, cy: 150, z: 1.1, hard: 0 }, courtHard: { cx: 250, cy: 150, z: 1.1, hard: 1 },
  lodge: { cx: 200, cy: 150, z: 1.1, dread: 0, dawn: 0 }, lodgeDawn: { cx: 170, cy: 156, z: 1.3, dread: 0, dawn: 1 },
  flint: { cx: 200, cy: 170, z: 1.2 },
  home: { cx: 200, cy: 156, z: 1.1, up: 0 },
  meet: { cx: 200, cy: 146, z: 1, hug: 0 }, sitting: { cx: 200, cy: 170, z: 1.3 },
  town: { cx: 200, cy: 156, z: 1.05, drop: 0, bow: 0, ease: 0 }, townBow: { cx: 200, cy: 156, z: 1.05, drop: 0, bow: 1, ease: 0 },
  palace: { cx: 330, cy: 150, z: 2 },
};
export const BEATS = chain(START, [
  ['可是他们不会信我，」摩西说', 'mount', 6, { open: 1, cx: 196, cy: 164, z: 1.75 }],
  ['摩西还光着脚，站在', 'mount', 7, { open: 0, cx: 220, cy: 124, z: 0.78 }],
  ['他想得出他们会怎么说', 'doubt', 7, { turn: 1, z: 1, cy: 158 }],
  ['你手里的这是什么', 'back', 6, { say: 1, cx: 216, cy: 154, z: 1 }],
  ['摩西低头看了看。「一根手杖', 'mount', 6, { nod: 0.4, cx: 188, cy: 178, z: 2.9 }],
  ['手杖一落地就动了', 'mount', 7, { nod: 0.1, drop: 1, snake: 1, away: 1, say: 0.2, cx: 196, cy: 178, z: 1.7 }],
  ['伸出你的手，抓住它的尾巴', 'mount', 5, { say: 1, cx: 218, cy: 170, z: 1.25 }],
  ['抓蛇不能抓尾巴', 'mount', 7, { say: 0.2, away: 0.35, grab: 0.55, cx: 216, cy: 206, z: 2.4 }],
  ['他还是抓了下去', 'mount', 6, { seize: 1, nod: 0.2, cx: 190, cy: 184, z: 2.2 }],
  ['这是要让他们相信', 'back', 6, { say: 1, cx: 170, cy: 156, z: 1.3 }],
  ['把你的手放进怀里', 'mount', 5, { tuck: 1, cx: 182, cy: 160, z: 2.5 }],
  ['摩西把手伸进衣襟', 'mount', 6, { tuck: 0, out: 1, white: 1, nod: 0.18, cx: 196, cy: 168, z: 2.8 }],
  ['他举着它，离自己远远的', 'mountSick', 6, { nod: -0.1, cx: 204, cy: 160, z: 1.4 }],
  ['把手再放回怀里', 'mountSick', 5, { out: 0, tuck: 1, say: 1, cx: 222, cy: 168, z: 1.75 }],
  ['再抽出来，手好了', 'mount', 6, { out: 1, nod: 0.18, cx: 200, cy: 166, z: 2.8 }],
  ['两个都不信，还有第三个', 'nile', 8, { pour: 1, cx: 206, cy: 184, z: 1.6 }],
  ['三样凭据都有了', 'back', 6, { nod: 0.3, cx: 214, cy: 142, z: 0.82 }],
  ['我向来不是会说话的人', 'mount', 7, { open: 1, nod: 0.2, cx: 178, cy: 158, z: 2.1 }],
  ['要他站到法老面前去说话', 'hall', 7, { z: 0.8, cy: 138 }],
  ['「我嘴笨，舌头也笨。」', 'hall', 5, { cx: 92, cy: 156, z: 2.6 }],
  ['是谁给人造了嘴', 'mouths', 9, { cx: 330, z: 1.2 }],
  ['摩西答不上来', 'back', 5, { nod: 0.35, cx: 286, cy: 158, z: 2 }],
  ['我会和你的嘴在一起，教你', 'back', 7, { nod: 0, say: 1, cx: 206, cy: 154, z: 1.05 }],
  ['能问的，他都问完了', 'mount', 5, { nod: 0.3, cx: 150, cy: 196, z: 2.3 }],
  ['你要派谁就派谁去吧', 'mount', 6, { nod: 0.35, open: 0.6, cx: 184, cy: 164, z: 1.6 }],
  ['上帝对摩西发怒了', 'mount', 6, { open: 0, away: 0.4, anger: 1, say: 1, cx: 224, cy: 140, z: 0.95 }],
  ['不是有你的哥哥、利未人亚伦吗', 'aaron', 7, { cx: 190, cy: 142, z: 0.85 }],
  ['你看，他正出来迎你', 'aaron', 6, { cx: 214, cy: 158, z: 2 }],
  ['哥哥。摩西逃出埃及以后', 'mount', 6, { nod: -0.05, cx: 180, cy: 150, z: 2.7 }],
  ['往后，摩西把话告诉亚伦', 'mouthpiece', 7, { cy: 158, z: 1.02 }],
  ['这根手杖你要拿在手里', 'mount', 6, { say: 1, cx: 192, cy: 186, z: 3 }],
  ['摩西握紧手杖', 'back', 6, { nod: -0.05, cx: 230, cy: 148, z: 1.25 }],
  ['他回到岳父叶忒罗那里', 'jethro', 6, { z: 0.95, cy: 150 }],
  ['叶忒罗没有多问', 'jethro', 6, { bye: 1, cx: 218, cy: 158, z: 2 }],
  ['摩西让妻子西坡拉', 'journey', 7, { z: 0.85, cy: 142 }],
  ['还是那根赶羊的手杖', 'journey', 6, { cx: 116, cy: 172, z: 2.4 }],
  ['我要让他的心硬起来', 'courtHard', 6, { cx: 316, cy: 142, z: 2 }],
  ['他要带给法老的话是', 'court', 7, { cx: 296, cy: 170, z: 1.5 }],
  ['摩西看了看驴背上', 'journey', 6, { look: 1, cx: 172, cy: 152, z: 1.75 }],
  ['天黑了，他们在路上停下来', 'lodge', 8, { dread: 1, z: 0.88, cy: 142 }],
  ['西坡拉拿起一块火石', 'flint', 8, { z: 1.6, cy: 190 }],
  ['天亮以后，摩西接着上路', 'lodgeDawn', 7, { z: 0.9, cx: 200, cy: 144 }],
  ['亚伦也听见了耶和华的话', 'home', 6, { up: 1, cx: 212, cy: 156, z: 1.5 }],
  ['兄弟俩在上帝的山遇见了', 'meet', 8, { hug: 1, cx: 204, cy: 156, z: 1.5 }],
  ['从头到尾讲给他听', 'sitting', 7, { cx: 200, cy: 184, z: 1.75 }],
  ['他们一起回到埃及', 'town', 7, { z: 0.8, cy: 140 }],
  ['亚伦开口说话', 'town', 6, { cx: 286, cy: 154, z: 1.75 }],
  ['那些神迹，也在百姓眼前', 'town', 7, { drop: 1, cx: 212, cy: 186, z: 1.4 }],
  ['摩西等着。他在山下说过', 'town', 6, { drop: 0, cx: 318, cy: 146, z: 2.6 }],
  ['「百姓就信了。」', 'town', 5, { cx: 120, cy: 164, z: 1.7 }],
  ['「就低头下拜」', 'town', 8, { bow: 1, cx: 190, cy: 150, z: 0.95 }],
  ['摩西握着手杖的手，松开', 'townBow', 5, { ease: 1, cx: 312, cy: 192, z: 2.9 }],
  ['可是还有一个人', 'palace', 9, { z: 0.8, cx: 240, cy: 140 }],
]);

const F = FOLK, MORE = { ...EGYPT_FOLK, elder2: { ...F.elder, cloth: '#7a8f9a', top: '#7a8f9a', shade: '#5c707a', wrap: '#d3dade', band: '#5c707a' }, son1: { ...F.child, cloth: '#6f8f9a', top: '#6f8f9a', shade: '#557079' }, prince: { ...EGYPT_FOLK.interp, top: '#f1ead8', cloth: '#f1ead8', shade: '#cfc6ae', sash: '#2f8f8a' } };
/** 荆棘的枝子：从根上散开，每枝有弯、有小叉、有叶子。只算一次，火再大它也不变 */
const TWIGS = (() => { const r = seeded(83), out = []; for (let n = 0; n < 15; n++) { const t = -Math.PI * (0.1 + (0.8 * (n + 0.5)) / 15) + (r() - 0.5) * 0.12, l = 44 + r() * 26 + 16 * Math.sin(-t), b = (r() - 0.5) * 16, at = (u) => [Math.cos(t) * l * u + b * Math.sin(Math.PI * u), Math.sin(t) * l * u]; const side = []; for (let m = 0; m < 3; m++) { const u = 0.45 + m * 0.2, [x, y] = at(u), q = t + (m % 2 ? 0.8 : -0.8); side.push([[x, y], [x + Math.cos(q) * (13 - m * 2), y + Math.sin(q) * (13 - m * 2)], q]); } out.push({ p: [at(0), at(0.35), at(0.7), at(1)], side, t }); } return out; })();

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), X = exodusStage(S, K), E = X.E, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, sheep, palm, blaze, tent, donkey, dust, ridge } = S;
  /** 一条火舌 */
  const tongue = (x, y, w, h, now, c) => { if (h < 1) return; const q = Math.sin(now * 5 + x * 0.7) * w * 0.24, t = h * (0.86 + 0.14 * Math.sin(now * 7 + x)); g.beginPath(); g.moveTo(x - w / 2, y); g.quadraticCurveTo(x - w * 0.6, y - t * 0.45, x + q, y - t); g.quadraticCurveTo(x + w * 0.62, y - t * 0.4, x + w / 2, y); g.quadraticCurveTo(x, y + w * 0.22, x - w / 2, y); g.closePath(); g.fillStyle = c; g.fill(); };
  /** 烧着的荆棘，根在 (x, y)。fire 火多大；say 声音在的时候火光更亮。枝叶画在火里面，一直是绿的 */
  const thorn = (x, y, k, now, fire = 1, say = 0) => {
    const pulse = 1 + 0.06 * Math.sin(now * 2.1); glow(x, y - 44 * k, (150 + 60 * say) * k * pulse, (0.5 + 0.3 * say) * fire, '255,184,96'); if (say > 0.02) glow(x, y - 56 * k, 96 * k * pulse, 0.6 * say * fire, '255,246,214');
    put(x, y, k, () => {
      oval(0, 1, 40, 5, 'rgba(60,34,30,.3)');
      if (fire > 0.02) { for (const [u, w, h] of [[-50, 18, 52], [-36, 26, 92], [-18, 32, 128], [4, 36, 154], [25, 32, 122], [42, 25, 88], [54, 17, 48]]) tongue(u, 2, w, h * fire, now, '#e8622c'); for (const [u, w, h] of [[-38, 20, 66], [-20, 27, 100], [2, 32, 124], [22, 27, 98], [38, 19, 62]]) tongue(u, 2, w, h * fire, now + 1, '#f7a03c'); for (const [u, w, h] of [[-22, 20, 62], [0, 26, 88], [20, 20, 64]]) tongue(u, 2, w, h * fire, now + 2, '#ffe09a'); }
      for (const { p, side } of TWIGS) { limb(p, '#4a2c26', 2.8); for (const [a, b] of side) limb([a, b], '#4a2c26', 1.6); }
      for (const { p, side, t } of TWIGS) { for (const [, b, q] of side) oval(b[0], b[1], 3.9, 2.1, '#4f8a4a', q); const e = p[3]; oval(e[0], e[1], 4.4, 2.4, '#6aa85a', t);  }
      if (fire > 0.02) for (const [u, w, h] of [[-36, 11, 40], [-14, 13, 58], [10, 13, 52], [32, 11, 38]]) fade(0.72, () => tongue(u, 3, w, h * fire, now + 3, '#ffd07a'));
      if (fire > 0.4) for (let n = 0; n < 12; n++) { const u = (((RN[n] + now * 0.32) % 1) + 1) % 1; oval((RN[n + 20] - 0.5) * 80 + Math.sin(now * 2 + n) * 4, -80 - u * 96, 1.5, 1.5, `rgba(255,214,130,${0.85 * Math.sin(Math.PI * u)})`); }
    });
  };
  const sandal = (x, y, k = 1) => put(x, y, k, () => { limb([[-6, 1.6], [8, 1.6]], '#5a3524', 2.8); limb([[-4, 1], [-3, -4], [2, -3.4], [5, 1]], '#8a5a34', 1.6); });
  /** 蛇：尾巴在 (x, y)，头朝右昂起来；u 从直的手杖变成弯的蛇 */
  const serpent = (x, y, k, now, u = 1, lift = 0) => put(x, y, k, () => {
    const q = []; for (let i = 0; i <= 16; i++) { const t = i / 16; q.push([t * 74 - (t > 0.8 ? (t - 0.8) * 40 * u : 0), Math.sin(t * 11 - now * 5) * 5.5 * u * (1 - t * 0.3) - (t > 0.72 ? ((t - 0.72) / 0.28) ** 1.4 * 34 * u : 0)]); } for (let i = 0; i < 6; i++) { q[i][1] -= lift * (1 - i / 6) ** 1.5; q[i][0] += 4 * (lift / 24) * (1 - i / 6); }
    limb(q.map(([a, b]) => [a + 2, b * 0.3 + 4]), 'rgba(50,26,34,.25)', 5); limb(q.slice(0, 5), '#5f6a34', 3.4); limb(q.slice(3), '#5f6a34', 7.4); limb(q.slice(3), '#a7ac58', 3); for (let i = 5; i < 15; i += 2) oval(q[i][0], q[i][1], 2, 2, '#3f4824');
    const [a, b] = q[16]; oval(a + 5 * u, b - 1, 8, 5, '#5f6a34', 0.15); oval(a + 7, b - 2.6, 1.2, 1.2, '#f7d271'); if (Math.sin(now * 5) > 0) limb([[a + 12, b], [a + 18, b + 1], [a + 21, b - 1.4]], '#c2413c', 1.2);
  });
  /** 手臂的中间那一节（和 people.js 同一条算法），给发白的手用 */
  const elbow = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = cl(Math.hypot(dx, dy), 2, 39.8), t = Math.atan2(dy, dx), u = t + Math.acos(cl(d / 40, -1, 1)); return [a[0] + Math.cos(u) * 20, a[1] + Math.sin(u) * 20]; };
  const moses = (p, now, y = 240) => {
    const z = p.seize, x = p.mx - 18 * p.away * (1 - ramp(z, 0.5, 1)), hold = p.drop < 0.12, tx = p.mx + 26, up = ramp(z, 0.52, 0.95), gr = (p.grab / 0.55) * (1 - up);
    // 抓住以后：蛇直起来变回手杖，跟着手立起来
    const rodA = [lerp(tx + 4, x + 19, up), lerp(y - 20, y + 2, up)], rodB = [lerp(tx + 74, x + 19, up), lerp(y + 4, y - 98, Math.sin(up * Math.PI / 2))];
    if (hold) limb([[x + 19, y + 2], [x + 19, y - 98]], '#8a5a34', 3);
    else { const sn = ramp(p.snake, 0.45, 0.8) * (1 - ramp(z, 0.32, 0.5)); if (z > 0.5) limb([rodA, rodB], '#8a5a34', 3); else if (sn < 0.05 && z < 0.1) { const t = ramp(p.drop, 0.12, 0.45); limb([[lerp(p.mx + 19, tx, t), y + 4], [lerp(p.mx + 19, tx + 74, t), lerp(y - 90, y + 4, t * t)]], '#8a5a34', 3); } else serpent(tx, y + 4, 1, now, sn, 24 * ramp(z, 0.12, 0.3)); }
    const low = 8 * ramp(z, 0, 0.3), h1 = z > 0.5 ? [lerp(rodA[0], rodB[0], 0.54 * up) - x, lerp(rodA[1], rodB[1], 0.54 * up) - y] : gr > 0.03 ? [lerp(10, 36, gr), lerp(-44, -28, gr) + low + Math.sin(now * 15) * 0.8 * (1 - ramp(z, 0, 0.2))] : p.tuck > 0.05 && p.tuck > p.out ? [lerp(12, 5, p.tuck), lerp(-46, -66, p.tuck)] : p.out > 0.05 ? [lerp(8, 34, p.out), -66] : p.open > 0.05 ? [lerp(8, 30, p.open), lerp(-42, -62, p.open)] : p.away > 0.3 && p.drop > 0.3 ? [30, -78] : undefined;
    person('mosesold', x, y, { nod: p.nod, lean: gr > 0.03 ? (0.85 + low * 0.022) * gr : -0.16 * p.away * (1 - z), rim: 0.3, rimC: '255,190,110', h1, h2: hold ? [19, -52] : gr > 0.03 ? [12, -44] : z > 0.5 ? undefined : [-14, -58] });
    if (p.tuck > 0.4 && p.tuck > p.out) { poly([[x - 1, y - 72], [x + 11, y - 74], [x + 12, y - 54], [x + 1, y - 53]], '#a8543a'); limb([[x + 3, y - 80], [x + 1, y - 53]], '#823d2a', 2.4); }
    if (p.out > 0.5) { const e = elbow([5, -77], h1), hx = x + h1[0], hy = y + h1[1], hand = (c) => { for (const [u, w] of [[7, -5], [9, -2], [9, 1.4], [7, 4.4]]) limb([[hx, hy], [hx + u, hy + w]], c, 2.2); limb([[hx, hy], [hx + 1, hy - 7]], c, 2.2); oval(hx, hy, 4.4, 4.2, c); }; hand('#a26a44'); if (p.white > 0.02) { glow(hx, hy, 18, 0.35 * p.white, '240,246,255'); fade(p.white, () => { limb([[x + lerp(e[0], h1[0], 0.62), y + lerp(e[1], h1[1], 0.62)], [hx, hy]], '#f4f6fa', 6.4); hand('#fbfcff'); }); } }
    sandal(p.mx - 46, y + 3); sandal(p.mx - 59, y + 6);
  };
  const horeb = (v, c = ['#7d5468', '#8f6170', '#6a465c']) => { lens(v, 0.4, () => { poly([[-60, 240], [40, 176], [96, 150], [150, 92], [196, 66], [232, 18], [262, 4], [300, 30], [334, 84], [392, 120], [440, 166], [560, 240]], c[0]); poly([[262, 4], [300, 30], [334, 84], [392, 120], [440, 166], [560, 240], [300, 240], [318, 170], [276, 110], [284, 60]], c[2]); limb([[150, 92], [186, 130], [176, 180]], c[1], 5); limb([[232, 18], [226, 74], [248, 120]], c[1], 4); }); };
  const seated = (w, x, y, face, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', face, ...o });
  const pole = (x, y, h = 98) => limb([[x, y + 2], [x, y - h]], '#8a5a34', 3);
  /** 驴背上的西坡拉和两个孩子，头朝左；(x, y) 驴脚 */
  const riders = (x, y, now, go) => { const b = go ? Math.abs(Math.sin(now * 5)) * -1.4 : 0; donkey(x, y, 1.4, now, { face: -1, go }); poly([[x - 16, y - 60 + b], [x + 24, y - 60 + b], [x + 26, y - 42 + b], [x - 18, y - 42 + b]], '#7a2f3a'); limb([[x - 18, y - 43 + b], [x + 26, y - 43 + b]], '#e9b878', 2); person('child', x + 26, y - 44 + b, { face: -1, k: 0.52, sit: 1, seat: 24, h1: [22, -52] }); person('zipporah', x + 6, y - 44 + b, { face: -1, k: 0.86, sit: 1, seat: 18, h1: [26, -40], h2: [22, -36], nod: 0.08 }); person('son1', x - 12, y - 42 + b, { face: -1, k: 0.46, sit: 1, seat: 24, h1: [22, -44] }); };
  const mudhouses = (v, c = '#c79a6a', d = '#a87c50', lit = 0) => lens(v, 0.8, () => { for (const [x, k] of [[-140, 1], [-70, 1.15], [6, 0.95], [82, 1.1], [330, 1.1], [404, 0.95], [474, 1.15]]) house(x, 218, k, lit, c, d); });

  return {
    /** 何烈山脚下，那丛荆棘 */
    mount({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 128, 17], hills: null }); horeb(v); lens(v, 0.55, () => ridge(212, 16, '#74485a', 0.016, 2));
      lens(v, 1, () => {
        flat(218, '#a87052'); for (let i = 0; i < 26; i++) oval(-260 + RN[i] * 980, 234 + RN[i + 40] * 90, 10, 2.6, 'rgba(90,46,44,.2)');
        glow(306, 244, 150, 0.55 + 0.3 * p.anger, '255,176,90'); for (const [x, y, k] of [[372, 230, 0.8], [428, 236, 1], [-20, 232, 0.9], [480, 240, 0.7]]) rock(x, y, k, '#a37a68', '#80594f'); for (const [x, y, k] of [[352, 226, 0.55], [452, 226, 0.7], [-70, 236, 0.8]]) bush(x, y, k, '#6f7248');
        for (const [x, y, f] of [[20, 232, 1], [48, 246, -1], [-14, 250, 1], [-50, 240, 1], [400, 254, 1]]) sheep(x, y, 0.9, now, '#f2dfc8', f, 1);
        thorn(312, 236, 0.82, now, 1 + 0.35 * p.anger, p.say); moses(p, now, 244);
      });
    },
    get mountSick() { return this.mount; },
    /** 反过来看：隔着火看摩西 */
    back({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6f4668', '#5a3a58'] });
      lens(v, 1, () => { flat(218, '#8f5c4c'); for (let i = 0; i < 24; i++) oval(-260 + RN[i] * 980, 234 + RN[i + 40] * 60, 10, 2.6, 'rgba(70,34,44,.25)'); for (const [x, y, f] of [[392, 230, -1], [426, 240, 1], [462, 232, -1], [500, 244, 1]]) sheep(x, y, 0.8, now, '#e8cfc0', f, 1); rock(210, 226, 0.7, '#8a6460', '#6c4c50'); put(480, 0, 1, () => moses(p, now, 244), 0, -1); thorn(112, 262, 1.3, now, 1, p.say); });
    },
    /** 他想得出的那些脸：一个一个转过身去 */
    doubt({ now, p }) {
      const v = cam(p, now); S.wash(['#3a2c40', '#6f4c4a']); lens(v, 0.8, () => { box(250, 70, 36, 40, '#202a56', 3); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 1000, 10 + RN[n + 30] * 180, 28, 4, 'rgba(40,22,30,.22)', 1); limb([[-1500, 24], [1900, 24]], '#2e2028', 8); });
      lens(v, 1, () => { flat(214, '#654640'); glow(230, 226, 170, 0.4, '255,190,110'); S.oil(232, 250, 1.2, now); pole(84, 246); person('mosesold', 104, 246, { h1: [30, -62], h2: [-20, -52], nod: 0.05 });
        [['man', 186, 236, 0.1], ['elder', 226, 246, 0.3], ['man2', 268, 238, 0.2], ['woman', 306, 246, 0.45], ['brother', 346, 240, 0.35]].forEach(([w, x, y, t]) => { const u = p.turn > t + 0.3; person(w, x + (u ? 8 : 0), y, { face: u ? 1 : -1, nod: u ? 0.12 : 0, h1: w === 'elder' && !u ? [26, -70 + Math.sin(now * 6) * 5] : w === 'man' && u ? [-24, -74 + Math.sin(now * 5) * 3] : undefined }); }); });
    },
    /** 尼罗河边：从罐里倒出来的水，在干地上变了颜色 */
    nile({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 120, 18], hills: null }); lens(v, 0.5, () => { box(-1500, 190, 3400, 60, '#8a6f94'); for (let n = -10; n < 16; n++) limb([[n * 84 + Math.sin(now * 0.7 + n) * 8, 200 + (n & 1) * 8], [n * 84 + 34 + Math.sin(now * 0.7 + n) * 8, 200 + (n & 1) * 8]], '#e8b0a0', 1.6); for (let n = -5; n < 10; n++) palm(n * 110 + 20, 190, 0.42, now); });
      lens(v, 1, () => { flat(216, '#b98658'); for (let n = 0; n < 30; n++) { const x = -260 + n * 32; if (x > 100 && x < 290) continue; limb([[x, 222], [x + Math.sin(now + n) * 3, 186 - RN[n] * 14]], '#6f7f4a', 2.6); } for (let n = 0; n < 14; n++) { const x = 40 + RN[n] * 330, y = 244 + RN[n + 20] * 40; limb([[x, y], [x + 12, y + 4], [x + 20, y]], '#8f603c', 1.8); }
        const u = ramp(p.pour, 0.35, 1); oval(226, 258, 48 * u, 9 * u, '#8a2a2c'); oval(222, 256.5, 34 * u, 5.4 * u, '#a83a36'); const f = ramp(p.pour, 0.25, 0.4); if (f > 0) { const w = Math.sin(now * 9) * 1.2; g.beginPath(); g.moveTo(208, 190); g.quadraticCurveTo(224, 192, 226 + w, lerp(192, 256, f)); g.lineWidth = 5; g.lineCap = 'round'; const q = g.createLinearGradient(0, 192, 0, 256); q.addColorStop(0, '#9ad0dc'); q.addColorStop(0.55, '#a86a70'); q.addColorStop(1, '#a83a36'); g.strokeStyle = q; g.stroke(); }
        pole(142, 248); person('mosesold', 160, 248, { h1: [30, -62], h2: [26, -52], nod: 0.25, lean: 0.08 }); put(196, 190, 0.8, () => S.jar(0, 10, 1), lerp(0.2, 1.45, ramp(p.pour, 0, 0.35))); person('mosesold', 160, 248, { a: 0 }); oval(190, 186, 4, 4, '#a26a44'); });
    },
    /** 法老的大殿，中间隔着很长一段地 */
    hall({ now, p }) { const v = cam(p, now); X.palace(v, now); lens(v, 1, () => { person('guard', 208, 232, { face: -1 }); pole(193, 234, 116); person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: PALACE.sitH, nod: -0.12, h1: [24, -44] }); pole(68, 250); person('mosesold', 86, 250, { h1: [12, -88 + Math.sin(now * 9) * 0.6], h2: [-16, -52], nod: 0.3 }); }); },
    /** 会说话的、听不见的、看得见的、看不见的 */
    mouths({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [340, 116, 20], hills: ['#a9788a', '#8f6078'] });
      lens(v, 1, () => { flat(220, '#b98a68'); person('woman', 60, 246, { h1: [26, -70 + Math.sin(now * 2) * 4], nod: -0.16 }); for (let n = 0; n < 3; n++) { const u = (((now * 0.3 + n / 3) % 1) + 1) % 1; oval(82 + u * 26, 140 - u * 24 + Math.sin(now * 2 + n) * 3, 2.6, 2.6, `rgba(255,244,214,${Math.sin(Math.PI * u)})`); } seated('child', 98, 250, -1, { k: 0.8, nod: -0.2 });
        person('elder2', 176, 246, { h1: [9, -92], nod: 0.14, lean: 0.08 }); person('brother', 206, 246, { face: -1, h1: [22, -62 + Math.sin(now * 4) * 6], h2: [16, -56 - Math.sin(now * 4) * 6] });
        person('elder', 300, 247, { step: now * 2.2, h1: [32, -56], h2: [14, -48] }); limb([[332, 190], [344, 249]], '#7a4f34', 2.6); person('son1', 366, 247, { k: 0.74, step: now * 2.6, h2: [-30, -62] }); person('man2', 426, 246, { h1: [34, -92], nod: -0.14 }); });
    },
    /** 亚伦从埃及那边走过来 */
    aaron({ now, p }) {
      const v = cam(p, now), X = (x, d, W = 1300) => ((((x - now * 26 * d) % W) + W) % W) - 460; sky('day', v, now, { sun: [310, 40, 18], hills: ['#c3a28c', '#b08a6c'] });
      lens(v, 0.65, () => { for (const [x, k] of [[60, 0.8], [420, 1], [760, 0.7], [1100, 0.9]]) rock(X(x, 0.5), 214, k * 1.6, '#b48f6c', '#987454'); }); lens(v, 1, () => { flat(216, '#d9b07a'); for (let n = 0; n < 16; n++) { const x = X(n * 82, 1); if (n % 4) oval(x, 256 + (n % 4) * 12, 14, 3, '#bd9260'); else bush(x, 226, 0.5, '#8f8f5a'); } limb([[226, 190], [232, 246]], '#8a5a34', 3); person('aaron', 200, 244, { step: now * 6.4, h1: [25, -56], lean: 0.1, nod: -0.04 }); dust(256, now, 0.2, '250,226,180'); });
    },
    /** 摩西说给亚伦，亚伦说给百姓 */
    mouthpiece({ now, p }) {
      const v = cam(p, now); S.wash(['#4a3240', '#8a5a48']); lens(v, 0.8, () => { box(330, 70, 36, 40, '#202a56', 3); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 1000, 10 + RN[n + 30] * 180, 28, 4, 'rgba(50,26,30,.2)', 1); limb([[-1500, 24], [1900, 24]], '#3a262e', 8); }); lens(v, 1, () => { flat(214, '#7a5040'); glow(200, 220, 190, 0.45, '255,190,110');
        pole(72, 246); person('mosesold', 92, 246, { h1: [30, -72], h2: [-20, -52], nod: 0.06, lean: 0.06 }); person('aaron', 144, 246, { h1: [34, -66 + Math.sin(now * 2.4) * 5], h2: [28, -54 - Math.sin(now * 2.4) * 4], nod: -0.02 }); ['elder', 'brother2', 'woman2', 'man', 'child', 'elder2'].forEach((w, i) => seated(w, 226 + (i % 3) * 48 + (i > 2 ? 18 : 0), i > 2 ? 256 : 236, -1, { nod: -0.16, k: w === 'child' ? 0.75 : 1 }));
        // 话像小光点，从一个人到另一个人
        for (let n = 0; n < 8; n++) { const u = (((now * 0.2 + n / 8) % 1) + 1) % 1, x = lerp(104, 290, u), y = 146 - 16 * Math.abs(Math.sin(u * Math.PI * 2.4)) + (u > 0.4 ? (u - 0.4) * 60 : 0); oval(x, y, 2, 2, `rgba(255,234,180,${0.9 * Math.sin(Math.PI * u)})`); } });
    },
    /** 叶忒罗的帐棚前 */
    jethro({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 110, 17], hills: ['#a9809a', '#8f6a80'] });
      lens(v, 1, () => { flat(218, '#c29668'); tent(330, 232, 1.25, 0.4); tent(-20, 226, 0.8, 0, '#5a4650', '#443540'); for (const [x, y, f] of [[60, 240, 1], [92, 232, 1], [40, 254, -1]]) sheep(x, y, 0.95, now, '#f7ead6', f, 1); person('zipporah', 306, 238, { face: -1, k: 0.96 }); pole(168, 248); person('mosesold', 184, 248, { h1: p.bye > 0.5 ? [32, -62] : [26, -52], h2: [-16, -52], nod: 0.16 }); person('jethro', 238, 248, { face: -1, h1: p.bye > 0.3 ? [36, -72] : [14, -50], h2: p.bye > 0.3 ? [28, -58] : undefined, nod: 0.06 }); });
    },
    /** 往左，回埃及 */
    journey({ now, p }) {
      const v = cam(p, now), W = 1300, X = (x, d) => ((((x + now * 22 * d) % W) + W) % W) - 460, still = p.look > 0.4; sky('noon', v, now, { sun: [80, 40, 19], hills: ['#c7a98c', '#b8916c'] });
      lens(v, 0.65, () => { for (const [x, k] of [[60, 0.7], [420, 0.9], [760, 0.6], [1100, 0.8]]) rock(X(x, 0.5), 214, k * 1.5, '#b48f6c', '#987454'); }); lens(v, 1, () => { flat(216, '#d9b07a'); for (let n = 0; n < 16; n++) { const x = X(n * 82, 1); if (n % 3) oval(x, 262 + (n % 4) * 10, 14, 3, '#bd9260'); else bush(x, 226, 0.5, '#8f8f5a'); }
        riders(240, 248, now, still ? 0 : 1); limb([[138, 193], [168, 200], [200, 188]], '#7a5a3a', 1.6); pole(still ? 100 : 96, 250); person('mosesold', 118, 248, { face: still ? 1 : -1, step: still ? null : now * 5, h1: still ? undefined : [22, -54], h2: [-20, -55], nod: still ? -0.02 : 0.02 }); dust(260, now, 0.18, '250,226,180'); });
    },
    /** 法老和他的长子 */
    court({ now, p }) { const v = cam(p, now); X.palace(v, now); lens(v, 1, () => { person('guard', 172, 232, { face: 1 }); pole(187, 234, 116); if (p.hard < 0.5) person('prince', 276, PALACE.dais, { k: 0.74, face: 1, h1: [24, -60] }); person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: PALACE.sitH, nod: p.hard > 0.5 ? 0.02 : -0.1, h1: p.hard > 0.5 ? [10, -46] : [32, -36], h2: p.hard > 0.5 ? [14, -42] : [16, -34] }); }); },
    get courtHard() { return this.court; },
    /** 路上过夜的地方：只看帐棚外面 */
    lodge({ now, p }) {
      const v = cam(p, now), d = p.dawn > 0.5; sky(d ? 'dawn' : 'night', v, now, { sun: d ? [70, 130, 17] : null, hills: d ? ['#a07890', '#8a6078'] : ['#1f2450', '#191d42'] });
      lens(v, 1, () => { flat(218, d ? '#b98d63' : '#2c2a4c'); rock(60, 232, 1.1, d ? '#a3826c' : '#45426a', d ? '#80634f' : '#363357'); tent(236, 238, 1.3, d ? 0 : 0.75 - 0.35 * p.dread + 0.05 * Math.sin(now * 5), d ? '#5a4650' : '#322a44', d ? '#443540' : '#262038'); if (d) { riders(196, 254, now, 1); pole(84, 256); person('mosesold', 104, 254, { face: -1, step: now * 5, h1: [20, -54] }); } else { donkey(96, 246, 1.05, now, { face: 1, c: '#6a6380' }); limb([[128, 200], [150, 244]], '#6a5a6a', 1.6); } });
      if (!d) { if (p.dread > 0.01) { g.fillStyle = `rgba(6,6,24,${0.42 * p.dread})`; g.fillRect(-1600, -900, 3800, 2400); lens(v, 1, () => { S.above(250, 206, 0.55 * p.dread, now, '214,222,255'); glow(284, 214, 60, 0.4, '255,190,110'); }); } }
    },
    get lodgeDawn() { return this.lodge; },
    /** 一块火石，一盏灯 */
    flint({ now, p }) {
      const v = cam(p, now); S.wash(['#161228', '#3a2836', '#54382f']); lens(v, 1, () => { flat(222, '#4a3230'); glow(262, 200, 170, 0.6, '255,190,110'); poly([[96, 236], [112, 216], [300, 214], [322, 236], [300, 250], [116, 252]], '#6f5a56'); poly([[96, 236], [322, 236], [300, 250], [116, 252]], '#57464a'); S.oil(264, 222, 1.9, now); put(180, 224, 1.5, () => { poly([[-24, 0], [-14, -9], [4, -12], [22, -5], [28, 1], [8, 5], [-12, 5]], '#8f97a6'); poly([[-14, -9], [4, -12], [2, -3], [-10, -1]], '#b9c1cd'); poly([[4, -12], [22, -5], [28, 1], [2, -3]], '#d6dce4'); poly([[2, -3], [28, 1], [8, 5]], '#6d7484'); }); poly([[300, 60], [420, 40], [440, 230], [318, 232]], '#2a1f33'); limb([[300, 60], [318, 232]], '#54404f', 3); });
    },
    /** 埃及，亚伦家门口 */
    home({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [60, 40, 12], hills: null }); lens(v, 0.4, () => { for (const [x, w, h] of [[20, 74, 62], [96, 50, 42]]) poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#232857'); }); mudhouses(v, '#4a466c', '#3a3659'); lens(v, 1, () => { flat(218, '#3c3658'); house(150, 236, 1.7, 1, '#6a587a', '#544566'); S.above(232, 206, 0.95 * p.up, now); person('aaron', 226, 248, { nod: -0.24 * p.up, h1: [lerp(8, 26, p.up), lerp(-40, -62, p.up)] }); });
    },
    /** 山脚下，两兄弟；荆棘绿着，没有火 */
    meet({ now, p }) {
      const v = cam(p, now), u = ramp(p.hug, 0, 0.7), h = ramp(p.hug, 0.68, 0.95); sky('day', v, now, { sun: [90, 40, 18], hills: null }); horeb(v, ['#a88a80', '#bb9c8e', '#8f7470']); lens(v, 0.55, () => ridge(212, 16, '#a98a6c', 0.016, 2));
      lens(v, 1, () => { flat(218, '#d0a572'); for (const [x, y, k] of [[372, 230, 0.8], [428, 236, 1], [-20, 232, 0.9]]) rock(x, y, k); thorn(312, 236, 0.82, now, 0, 0); const ax = lerp(20, 188, u); pole(238, 248); if (h < 0.05) person('mosesold', 220, 246, { face: -1, h1: [24, -66] }); person('aaron', ax, 248, { step: u < 0.98 ? now * 9 : null, lean: 0.14, nod: 0.12 * h, h1: h > 0.05 ? [32, -70] : [30, -78], h2: h > 0.05 ? [28, -60] : [24, -70] }); if (h >= 0.05) person('mosesold', 216, 246, { face: -1, lean: 0.12 * h, nod: 0.2 * h, h1: [32, -62], h2: [26, -70] }); });
    },
    sitting({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 18], hills: null }); horeb(v); lens(v, 0.55, () => ridge(212, 16, '#74485a', 0.016, 2)); lens(v, 1, () => { flat(218, '#9a6850'); rock(140, 250, 1.1, '#8f6c60', '#70524c'); rock(262, 250, 1.1, '#8f6c60', '#70524c'); blaze(200, 256, 24, 26, now); person('mosesold', 140, 250, { sit: 1, seat: 20, lean: 0.12, h1: [34, -52 + Math.sin(now * 2.2) * 5], h2: [28, -44 - Math.sin(now * 2.2) * 4] }); limb([[100, 262], [176, 268]], '#8a5a34', 3); person('aaron', 262, 250, { face: -1, sit: 1, seat: 20, lean: 0.16, nod: 0.08 }); });
    },
    /** 以色列人住的地方：亚伦说话，摩西站在旁边 */
    town({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 80, 18], hills: null }); lens(v, 0.4, () => { for (const [x, w, h] of [[20, 74, 62], [96, 50, 42]]) poly([[x - w, 206], [x, 206 - h], [x + w, 206]], '#c99a86'); }); mudhouses(v);
      const d = ramp(p.drop, 0.2, 0.6), b = p.bow, C2 = ['man', 'woman', 'brother2', 'elder', 'woman2', 'man2', 'elder2', 'brother', 'servant', 'woman', 'man', 'child', 'elder', 'brother2', 'child'];
      lens(v, 1, () => { flat(218, '#c79a6a'); if (b > 0.02) S.above(150, 200, 0.5 * b, now);
        C2.forEach((w, i) => { const r = i % 3, x = 172 - Math.floor(i / 3) * 44 - r * 14 - 20 * d, y = 232 + r * 13, q = ramp(b, 0.04 * i, 0.35 + 0.04 * i); E.bowing(w, x, y, q, { face: 1, k: w === 'child' ? 0.74 : 1, nod: -0.02, lean: -0.1 * d * (1 - q), h1: d > 0.4 && i % 4 === 0 && q < 0.04 ? [20, -84] : undefined }); });
        const dx = ramp(p.drop, 0.05, 0.3); if (p.drop < 0.1) pole(300, 248); else if (p.drop < 0.45) limb([[lerp(300, 230, dx), 254], [lerp(300, 280, dx), lerp(150, 254, dx * dx)]], '#8a5a34', 3); else put(284, 254, 1, () => serpent(0, 0, 1, now, ramp(p.drop, 0.45, 0.7)), 0, -1);
        person('aaron', 268, 246, { face: -1, h1: [32, -66 + Math.sin(now * 2.4) * 5 * (1 - b)], h2: [26, -54], nod: 0.04 }); person('mosesold', 318, 246, { face: -1, h1: p.drop > 0.1 ? [30, -56] : [18, -52 + 3 * p.ease], nod: 0.05 + 0.1 * p.ease }); });
    },
    get townBow() { return this.town; },
    /** 王宫里，他一个人坐着 */
    palace({ now, p }) { const v = cam(p, now); X.palace(v, now, { night: 1 }); lens(v, 1, () => { person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: PALACE.sitH, nod: -0.08, h1: [16, -40], h2: [14, -36] }); }); E.dim(0.42); lens(v, 1, () => { glow(222, 176, 60, 0.5, '255,190,110'); glow(322, 170, 90, 0.35, '255,206,130'); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
