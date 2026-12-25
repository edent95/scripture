// 《创世记》第 16 章，「讲成故事」的写法：夏甲是使女，没有人问过她，也没有人叫她的名字；她逃进旷野，在水泉边被人叫出名字，然后提起水罐回去。
// 离开营地往右走（往南），回营地往左走，全章一致。上帝的使者不画，只有 above 的光。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const YARD = { cx: 200, cy: 160, z: 1.1, t: 0, go: 0, shake: 0, shut: 0, turn: 0 };
const SPRING = { cx: 200, cy: 170, z: 1.1, t: 0, god: 0, kneel: 1, drink: 0, up: 0, hold: 0, walk: 0 };
const START = {
  tent: { cx: 200, cy: 165, z: 1.2, stand: 0, dark: 0 }, tentEmpty: { cx: 200, cy: 175, z: 1.6, stand: 0, dark: 1 },
  talk: YARD, lead: { ...YARD, t: 1 }, flap: { ...YARD, t: 1 }, proud: { ...YARD, shut: 1 }, quarrel: { ...YARD, shut: 1, t: 1 }, leave: { ...YARD, t: 2 }, home: { ...YARD, t: 0 }, birth: { ...YARD, t: 2, shut: 1 },
  youth: { cx: 200, cy: 150, z: 1.1, u: 0 },
  belly: { cx: 200, cy: 150, z: 1.1 },
  chores: { cx: 200, cy: 165, z: 1.2, late: 0 },
  desert: { cx: 200, cy: 150, z: 1.1, u: 0, see: 0 },
  spring: SPRING, springNight: { ...SPRING, t: 2 }, springDawn: { ...SPRING, t: 3 },
  pool: { cx: 200, cy: 150, z: 1.1, face: 0, still: 0 }, poolFace: { cx: 200, cy: 150, z: 1.1, face: 1, still: 0 },
  cry: { cx: 200, cy: 170, z: 1.3, soft: 0 },
  wild: { cx: 200, cy: 160, z: 1.1 },
  ridge: { cx: 200, cy: 150, z: 1.1 },
  later: { cx: 200, cy: 160, z: 1.15 },
  baby: { cx: 200, cy: 170, z: 1.2, take: 0, lift: 0 },
  stars: { cx: 200, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['夏甲端着水，走进撒莱的帐篷', 'tent', 7, { cx: 236, cy: 160, z: 1.15 }],
  ['这一天，撒莱没有接水', 'tent', 6, { cx: 196, cy: 176, z: 1.75 }],
  ['她等一个孩子', 'youth', 7, { u: 1, cx: 200, cy: 160, z: 1.2 }],
  ['出去找亚伯兰', 'talk', 7, { cx: 250, cy: 164, z: 1.4 }],
  ['也许我能靠她得孩子', 'talk', 7, { cx: 196, cy: 156, z: 0.92 }],
  ['罐子里的水晃了一下', 'talk', 6, { shake: 1, cx: 62, cy: 184, z: 2 }],
  ['没有人问她一句', 'talk', 6, { shake: 0.3, cx: 176, cy: 158, z: 1.1 }],
  ['走过两座帐篷中间的空地', 'lead', 8, { go: 1, cx: 214, cy: 162, z: 1.15 }],
  ['门帘放下来了', 'flap', 7, { t: 2, shut: 1, cx: 300, cy: 174, z: 1.55 }],
  ['夏甲知道自己怀了孕', 'proud', 6, { cx: 122, cy: 160, z: 1.2 }],
  ['她把手放在肚子上', 'belly', 6, { cx: 206, cy: 176, z: 1.9 }],
  ['头抬起来了', 'proud', 8, { go: 1, cx: 204, cy: 150, z: 1.35 }],
  ['撒莱全看在眼里', 'proud', 5, { cx: 66, cy: 168, z: 1.9 }],
  ['我受的这委屈', 'quarrel', 6, { cx: 256, cy: 164, z: 1.4 }],
  ['愿耶和华在你我之间判断', 'quarrel', 6, { cx: 262, cy: 158, z: 1.9 }],
  ['夏甲就站在旁边', 'quarrel', 6, { cx: 158, cy: 164, z: 1.8 }],
  ['她肚子里是他的孩子', 'quarrel', 6, { cx: 214, cy: 156, z: 1.05 }],
  ['他转过身去了', 'quarrel', 6, { turn: 1, cx: 250, cy: 160, z: 1.5 }],
  ['从那天起，撒莱虐待她', 'chores', 8, { late: 1, cx: 200, cy: 176, z: 1.5 }],
  ['夏甲放下水罐，走出了营地', 'leave', 8, { go: 1, cx: 240, cy: 166, z: 1.05 }],
  ['旷野很大', 'desert', 8, { u: 0.5, cx: 200, cy: 130, z: 0.75 }],
  ['没有水，没有饼', 'desert', 6, { u: 0.6, cx: 206, cy: 176, z: 1.8 }],
  ['前面有一点绿', 'desert', 6, { u: 1, see: 1, cx: 260, cy: 160, z: 1.1 }],
  ['有一个声音说', 'spring', 6, { drink: 1, god: 0.8, cx: 206, cy: 170, z: 1.3 }],
  ['水从她手里漏光了', 'spring', 5, { drink: 0.6, cx: 194, cy: 208, z: 2.6 }],
  ['头一次有人叫她的名字', 'spring', 7, { drink: 0, up: 1, god: 1, cx: 176, cy: 176, z: 1.9 }],
  ['你从哪里来', 'spring', 7, { cx: 214, cy: 130, z: 0.8 }],
  ['前一句，她答得出来', 'spring', 6, { cx: 170, cy: 182, z: 1.6, t: 0 }],
  ['后一句，她没有回答', 'spring', 6, { t: 1, god: 0.5, up: 0, cx: 236, cy: 166, z: 1.1 }],
  ['在她手下忍受苦待', 'spring', 6, { god: 1, up: 1, cx: 186, cy: 150, z: 1.05 }],
  ['夏甲没有动', 'spring', 6, { up: 0, god: 0.6, cx: 164, cy: 192, z: 2.3 }],
  ['天黑下来了', 'springNight', 7, { god: 0.9, up: 1, cx: 212, cy: 140, z: 0.85 }],
  ['泉水里映着星星', 'pool', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['你要给他起名叫以实玛利', 'springNight', 7, { god: 1, hold: 1, up: 1, cx: 172, cy: 180, z: 1.8 }],
  ['她哭的时候总是捂着嘴', 'cry', 6, { cx: 186, cy: 182, z: 1.7 }],
  ['原来有人听见了', 'cry', 6, { soft: 1, cx: 196, cy: 150, z: 1.1 }],
  ['他这个人要像一头野驴', 'wild', 7, { cx: 236, cy: 156, z: 0.95 }],
  ['它们跑得飞快', 'wild', 6, { cx: 206, cy: 186, z: 1.7 }],
  ['他的日子不会太平', 'ridge', 8, { cx: 200, cy: 156, z: 1.2 }],
  ['这个孩子已经有名字了', 'springNight', 7, { god: 0.4, hold: 1, up: 0, cx: 160, cy: 200, z: 2.5 }],
  ['起了一个名字', 'springNight', 6, { god: 0.8, up: 1, hold: 0, cx: 200, cy: 150, z: 1.1 }],
  ['你是看见我的上帝', 'springNight', 7, { god: 1, cx: 172, cy: 178, z: 1.7 }],
  ['水面静下来了', 'poolFace', 7, { still: 1, cx: 200, cy: 158, z: 1.4 }],
  ['那口井就叫庇耳拉海莱', 'later', 8, { cx: 214, cy: 160, z: 1 }],
  ['天亮了。往南是埃及', 'springDawn', 8, { kneel: 0, walk: 1, cx: 150, cy: 160, z: 1 }],
  ['撒莱站在帐篷门口', 'home', 7, { cx: 134, cy: 166, z: 1.5 }],
  ['夏甲弯下腰', 'home', 6, { go: 1, cx: 176, cy: 200, z: 2 }],
  ['传出了婴儿的哭声', 'birth', 7, { cx: 280, cy: 156, z: 1.15 }],
  ['亚伯兰把孩子接过来', 'baby', 7, { take: 1, cx: 200, cy: 170, z: 1.3 }],
  ['他给孩子起名叫以实玛利', 'baby', 6, { lift: 0.6, cx: 232, cy: 152, z: 1.8 }],
  ['每次有人喊这个孩子', 'baby', 7, { lift: 0.2, cx: 110, cy: 184, z: 2.1 }],
  ['他抱着孩子走到外面', 'stars', 8, { cx: 204, cy: 96, z: 0.85 }],
  ['怀里是空的', 'tentEmpty', 6, { cx: 138, cy: 192, z: 2.1 }],
  ['往后十三年', 'stars', 8, { cx: 200, cy: 30, z: 0.62 }],
]);

// 撒莱年轻的时候、长大以后的以实玛利、替亚伯兰管家的以利以谢（和第 15 章同一个样子）
const MORE = {
  saraiyoung: { ...FOLK.sarah, skin: '#b57c55', hair: '#2a1a18' },
  ishmael: { ...FOLK.jacob, skin: '#9a623f', hair: '#1d1518', beard: '#1d1518', top: '#d98f4a', cloth: '#d98f4a', shade: '#b06f34', sash: '#5b3a2a' }, // 和第 17、25 章同一个人
  eliezer: { ...FOLK.man, cloth: '#8a6f9a', top: '#8a6f9a', shade: '#6b5479', sash: '#e0c07a', wrap: '#dccfe0', band: '#6b5479', hair: '#4a3a34', beard: '#4a3a34' },
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, bush, rock, sheep, donkey, camel, well, jar, oil, tent, dust, ridge, above, staff, palm, wash } = S;
  const skies = (list, t, v, now) => { const i = Math.min(list.length - 1, Math.floor(t)), f = t - i; sky(list[i][0], v, now, list[i][1]); if (f > 0.02 && list[i + 1]) fade(f, () => sky(list[i + 1][0], v, now, list[i + 1][1])); };
  const mixes = (l, t) => { const i = Math.min(l.length - 2, Math.floor(cl(t, 0, l.length - 1))), f = cl(t - i); return `rgb(${l[i].map((q, n) => Math.round(lerp(q, l[i + 1][n], f))).join(',')})`; };
  const heaven = (v, now, d = 0.5) => lens(v, d, () => {
    for (let n = 0; n < 12; n++) { g.save(); g.translate(-190 + n * 72, 70 - n * 30); g.rotate(-0.4); g.scale(1, 0.4); glow(0, 0, 105, 0.13, '180,190,240'); g.restore(); }
    for (let n = 0; n < 300; n++) { const x = -420 + RN[n] * 1240, y = -330 + RN[n + 300] * 545, r = 0.6 + RN[(n * 7) % 600] * 1.3; oval(x, y, r, r, `rgba(240,238,255,${0.5 + 0.35 * Math.sin(now * 1.3 + n)})`); }
  });
  /** 端着的水罐：罐底在 (x, y)，水面晃 */
  const water = (x, y, k, now, shake = 0) => { const q = Math.sin(now * 13) * shake * 1.6; put(x + q * 0.4, y, k, () => { jar(0, 0, 1); oval(0, -31, 7.4, 2.4, '#8fc0d4'); if (shake > 0.2) for (let n = 0; n < 3; n++) { const t = (((now * 1.3 + n / 3) % 1) + 1) % 1; oval((n - 1) * 9 + q, -34 - Math.sin(Math.PI * t) * 10 + t * 16, 1.7, 2.2, `rgba(160,208,226,${shake * (1 - t)})`); } }, q * 0.03); };
  /** 夏甲。b 肚子多大；carry 两手端着水罐；touch 手按在肚子上 */
  function hagar(x, y, { face = 1, k = 1, b = 0, carry = 0, touch = 0, shake = 0, now = 0, ...o } = {}) {
    const lean = o.lean ?? 0, hug = touch ? ((o.sit ?? 0) > 0.5 ? { h1: [6, -30], h2: [8, -26] } : { h1: [3, -52], h2: [6, -48] }) : carry ? { h1: [25, -58], h2: [23, -50] } : {};
    person('hagar', x, y, { face, k, ...hug, ...o });
    if (b > 0.01) { const seated = (o.sit ?? 0) > 0.5, by = seated ? -(o.seat ?? 14) - 8 : -53, bx = seated ? 2 : 4; put(x, y, k, () => { oval(bx + b * 4 + Math.sin(lean) * 8, by, 6 + b * 6, 9 + b * 5, '#c98a4a'); limb([[bx - 9, by + 9], [bx + 6 + b * 6, by + 10 + b * 2]], '#5b3a2a', 3.4); if (touch) {
      // 手臂绕过来按在肚子上：重画靠近我们的这一只，另一只只露出手
      const hip = seated ? [-4, -(o.seat ?? 14)] : [0, -47], sh = [hip[0] + Math.sin(lean) * 35 + 5, hip[1] - Math.cos(lean) * 35 + 5], to = [bx + b * 7 + 3, by - 3], dx = to[0] - sh[0], dy = to[1] - sh[1], d = Math.min(39, Math.hypot(dx, dy)), h = Math.sqrt(Math.max(0, 400 - (d * d) / 4)), el = [sh[0] + dx / 2 - (dy / d) * -h * 0.8, sh[1] + dy / 2 + (dx / d) * -h * 0.8], back = [sh[0] + dx / 2 - Math.abs(el[0] - sh[0] - dx / 2), sh[1] + dy / 2 + 2];
      oval(bx + b * 6 + 3, by + 8, 4, 3.6, '#6f452f'); limb([sh, back, to], '#a26a44', 6.6); limb([sh, [lerp(sh[0], back[0], 0.95), lerp(sh[1], back[1], 0.95)]], '#c98a4a', 9.5); limb([[lerp(back[0], to[0], 0.62), lerp(back[1], to[1], 0.62)], [lerp(back[0], to[0], 0.7), lerp(back[1], to[1], 0.7)]], '#e8cf9a', 7.4); oval(to[0], to[1], 4.4, 4, '#a26a44');
    } }, 0, face); }
    if (carry) { water(x + face * 28 * k, y - 46 * k, 0.8 * k, now, shake); put(x, y, k, () => { limb([[14, -54], [24, -55]], '#a26a44', 6.4); oval(25, -55, 4.2, 4.2, '#a26a44'); }, 0, face); }
  }
  /** 襁褓里的孩子，头朝右上 */
  const infant = (x, y, k = 1, face = 1) => put(x, y, k, () => { oval(0, 0, 15, 8, '#f3e6c8', -0.3); limb([[-10, 5], [-2, -5]], '#d8c79a', 1.8); limb([[-3, 6], [5, -5]], '#d8c79a', 1.8); oval(12, -5.4, 6.4, 6.2, '#f3e6c8'); oval(13.4, -5, 4.6, 4.9, '#a86f4c'); oval(12, -8.6, 3.4, 1.8, '#2a1a18', -0.2); }, 0, face);
  const inside = (v, now, d = 0) => {
    wash(d > 0.5 ? ['#1d1520', '#3e2b32', '#5d4038'] : ['#3a2a2e', '#7a5644', '#a47a58']); lens(v, 0.8, () => { for (let n = 0; n < 13; n++) { const x = -330 + n * 82; poly([[x, 214], [x + 41, 214], [x + 41 + (200 - x) * 0.1, 40], [200, -10], [x + (200 - x) * 0.1, 44]], n % 2 ? 'rgba(20,12,20,.2)' : 'rgba(236,184,124,.08)'); }
      poly([[286, 214], [292, 74], [352, 70], [366, 214]], d > 0.5 ? '#141a3e' : '#f6dfa8'); if (d > 0.5) for (let n = 0; n < 9; n++) oval(300 + RN[n] * 50, 84 + RN[n + 9] * 100, 1.2, 1.2, '#e6e6ff'); else { poly([[288, 214], [289, 176], [364, 184], [366, 214]], '#d9b278'); glow(324, 140, 130, 0.5, '255,232,180'); } poly([[352, 70], [380, 62], [400, 214], [366, 214]], '#6a4c40'); limb([[-20, 214], [-20, -80]], '#7a5438', 7); limb([[420, 214], [420, -80]], '#7a5438', 7); });
  };
  const rug = (c = '#8f4a42') => { flat(216, '#6b4a3c'); poly([[30, 228], [370, 228], [420, 272], [-20, 272]], c); for (let n = 0; n < 9; n++) limb([[44 + n * 39, 230], [2 + n * 49, 270]], '#d9a868', 1.8); };

  /** 营地：左边撒莱的帐篷，右边亚伯兰的帐篷。shut 右边的门帘放下多少；f 画人 */
  const yard = ({ now, p }, lit, f, back) => {
    const v = cam(p, now), t = p.t; skies([['day', { sun: [250, 34, 17], hills: ['#a9a08e', '#948a72'] }], ['dusk', { sun: [240, 146, 18], hills: ['#7a5078', '#654166'] }], ['night', { sun: [250, 24, 13], hills: ['#262d5a', '#20264c'] }]], t, v, now);
    const c = (a, b, d) => mixes([a, b, d], t);
    lens(v, 0.75, () => { tent(204, 206, 0.62, 0, c([110, 88, 86], [72, 48, 72], [50, 46, 74]), c([88, 68, 70], [56, 36, 60], [38, 34, 60])); for (let n = 0; n < 5; n++) sheep(140 + n * 27, 214 + (n % 2) * 4, 0.55, now + n, t > 1.5 ? '#a9a6c0' : '#f2ead9', n % 2 ? 1 : -1, 0.8); });
    lens(v, 1, () => { flat(214, c([205, 172, 120], [148, 98, 82], [60, 60, 98])); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 232 + RN[n + 40] * 90, 11, 2.4, 'rgba(40,24,40,.14)'); if (back) back(v);
      tent(2, 236, 1.9, lit[0], c([104, 84, 100], [82, 58, 88], [66, 56, 88]), c([82, 64, 82], [62, 42, 72], [48, 40, 70])); tent(356, 236, 1.9, lit[1]);
      if (p.shut > 0.02) { const q = p.shut; put(356, 236, 1.9, () => { poly([[2, -39], [31, -41], [lerp(31, 39, q), lerp(-40, 0, q)], [lerp(3, -5, q), lerp(-37, 0, q)]], lit[1] > 0.3 ? '#a5744c' : '#77605c'); for (const u of [0.25, 0.5, 0.75]) limb([[lerp(3, 31, u), -39], [lerp(-4, 38, u), lerp(-38, -2, q)]], 'rgba(40,24,30,.25)', 1.2); }); }
      f(v); });
  };

  return {
    /** 撒莱的帐篷：夏甲端着水进来 */
    tent({ s, now, p, B }) {
      const v = cam(p, now), alone = p.dark > 0.5; inside(v, now, p.dark); lens(v, 1, () => { rug(); jar(20, 238, 0.9); jar(-8, 242, 0.7, '#a86038'); if (alone) { oil(196, 246, 1.2, now); person('sarah', 130, 250, { sit: 1, seat: 11, legs: 'cross', nod: 0.52, lean: 0.12, h1: [26, -15], h2: [22, -11] }); return; }
        const first = B.at.startsWith('夏甲端着'), u = first ? cl(s / 4.5) : 1, x = lerp(332, 236, u); hagar(x, 242, { face: -1, carry: 1, now, step: u < 1 ? now * 5.4 : null, nod: 0.18, shake: 0.05 }); person('sarah', 146, 250, { sit: 1, seat: 11, legs: 'cross', nod: -0.12, h1: [22, -22], h2: [16, -18] }); });
    },
    /** 她从年轻等到老：同一扇门，同一个人 */
    youth({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [lerp(90, 320, u), lerp(70, 140, u), 18], hills: ['#8a6480', '#6d4d6c'], y: 186 }); lens(v, 1, () => { flat(212, '#a87860'); tent(96, 236, 1.9, 0.5, '#685464', '#524052'); poly([[230, 240], [292, 240], [302, 246], [222, 246]], '#8a5a34'); for (const x of [236, 288]) limb([[x, 240], [x, 222]], '#8a5a34', 3); poly([[232, 224], [292, 224], [284, 240], [240, 240]], '#b98d5a'); poly([[238, 224], [286, 224], [282, 230], [242, 230]], '#f0e4c8');
        const a = ramp(u, 0.2, 0.75); if (a < 0.5) person('saraiyoung', 190, 244, { nod: 0.24, h1: [30, -46 + Math.sin(now * 1.4) * 2] }); else person('sarah', 190, 244, { nod: 0.4, lean: 0.14, h1: [34, -40] }); const f = 1 - Math.abs(a - 0.5) * 2; if (f > 0) glow(192, 196, 90, f, '255,220,170'); });
    },
    /** 撒莱对亚伯兰说话，夏甲在帐篷后面听见 */
    talk(o) { const { now, p } = o; yard(o, [0, 0], () => { hagar(64, 246, { carry: 1, now, nod: 0.24 - p.shake * 0.2, shake: p.shake }); person('sarah', 226, 244, { h1: [30, -58 + Math.sin(now * 2.2) * 4], h2: [-8, -40] }); person('abraham', 288, 245, { face: -1, nod: 0.12 }); staff(268, 246, 62); }); },
    lead(o) { const { now, p } = o; yard(o, [0, 0], () => { const x = lerp(120, 236, p.go), st = p.go < 0.98 ? now * 5 : null; person('abraham', 316, 245, { face: -1, nod: 0.06 }); hagar(x - 44, 247, { step: st === null ? null : st + 1, nod: 0.42, h1: [22, -46] }); person('sarah', x, 245, { step: st, h2: [-22, -46], h1: [22, -52] }); oval(x - 22, 200, 4.6, 4.6, '#ad7449'); jar(74, 246, 0.85); }); },
    flap(o) { yard(o, [0.2, 0.8], () => { jar(74, 246, 0.85); }); },
    /** 她走路的样子变了 */
    proud(o) { const { s, now, p } = o; yard(o, [0, 0], () => { person('sarah', 52, 242, { nod: lerp(0.05, 0.16, p.go), h1: [14, -56], h2: [12, -50] }); const u = p.go, x = lerp(140, 232, u), mv = u > 0.01 && u < 0.985; well(300, 246, 0.9); if (u < 0.02) hagar(140, 246, { b: 0.3, touch: 1, nod: 0.4 }); else { hagar(x, 246, { b: 0.45, step: mv ? now * 3.4 : null, nod: -0.2, lean: -0.08, h1: [6, -104], h2: [-14, -44] }); water(x - 2 - 4 * 1, 246 - 105, 0.72, now, 0); } }); },
    /** 近看：手放在肚子上 */
    belly({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [96, 110, 18], hills: ['#a88498', '#8c6a82'], y: 186 }); lens(v, 1, () => { flat(214, '#b98d63'); tent(20, 234, 1.3, 0, '#6b5560', '#53414e'); jar(286, 244, 0.95); glow(214, 190, 70, 0.35 + 0.1 * Math.sin(now * 1.6), '255,226,170'); hagar(200, 246, { b: 0.5, touch: 1, nod: 0.5 }); }); },
    /** 撒莱冲到亚伯兰面前 */
    quarrel(o) { const { now, p } = o; yard(o, [0, 0], () => { const j = Math.sin(now * 5) * 3; person('sarah', 236, 244, { lean: 0.16, h1: [34, -70 + j], h2: [30, -52 - j] }); const q = p.turn; person('abraham', lerp(298, 318, q), 245, { face: q > 0.5 ? 1 : -1, nod: q > 0.5 ? 0.3 : 0.08, step: q > 0.02 && q < 0.98 ? now * 5 : null }); hagar(150, 246, { b: 0.7, touch: 1, nod: q > 0.5 ? 0.4 : 0 }); }); },
    /** 天不亮就起来，天黑还不许停 */
    chores({ now, p }) {
      const v = cam(p, now), l = p.late; skies([['dawn', { hills: ['#7a6484', '#5f4a6c'] }], ['dusk', { hills: ['#7a5078', '#654166'] }], ['night', { sun: [100, 40, 12], hills: ['#262d5a', '#20264c'] }]], l * 2, v, now);
      lens(v, 1, () => { flat(214, mixes([[150, 110, 96], [128, 84, 78], [56, 56, 92]], l * 2)); tent(330, 236, 1.7, 0.8, '#5c4e6a', '#463a54'); person('sarah', 296, 243, { face: -1, h1: [30, -64], h2: [10, -44] });
        const m = Math.sin(now * 3.2) * 6; hagar(172, 248, { b: 0.85, sit: 1, seat: 17, lean: 0.55, nod: 0.3, h1: [42 + m, -20], h2: [36 + m, -18] }); poly([[192, 250], [198, 234], [250, 240], [256, 250]], '#8c7a6a'); limb([[198, 234], [250, 240]], '#b5a18c', 3); box(208 + m, 223, 20, 9, '#6f6054', 5); for (let n = 0; n < 7; n++) oval(240 + n * 3, 238 + (n % 2), 1.6, 1.2, '#f0dca8'); jar(96, 248, 1.15); jar(66, 250, 1.05, '#a86038'); jar(122, 252, 0.9, '#b56a3c'); for (let n = 0; n < 4; n++) limb([[118 + n * 3, 256 - n * 3], [168 + n * 2, 258 - n * 3]], '#7a4f34', 3.6); });
    },
    /** 夜里，水罐放在地上，她走了 */
    leave(o) { const { s, now, p } = o; yard(o, [0, 0.35], () => { const u = p.go, x = lerp(150, 318, u); jar(132, 250, 1); glow(132, 236, 40, 0.3, '200,215,255'); hagar(x, 252, { b: 0.8, step: now * 6, lean: 0.12, nod: 0.05, h1: [18, -44] }); }); },
    /** 旷野：石头、风，后来有一点绿 */
    desert({ now, p }) {
      const v = cam(p, now), W = 1100, X = (x) => ((((x - now * 9) % W) + W) % W) - 380; sky('noon', v, now, { sun: [120, 6, 21], hills: ['#d0a884', '#bd8f6a'], y: 176 }); lens(v, 0.6, () => { ridge(196, 26, '#c79a6c', 0.008, 3); ridge(206, 14, '#b98a5c', 0.015, 1); });
      lens(v, 1, () => { const Y = (x) => 226 + Math.sin(x * 0.008) * 7, q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, Y(x)]); q.push([1900, 900]); poly(q, '#d9b27c'); for (let n = 0; n < 13; n++) { const x = X(n * 86); rock(x, Y(x) + 6 + (n % 3) * 12, 0.45 + RN[n] * 0.8, '#b08c66', '#93714f'); } for (let n = 0; n < 6; n++) { const x = X(n * 180 + 40); limb([[x, Y(x) + 8], [x - 6, Y(x) - 6], [x - 3, Y(x) - 13]], '#8d7a55', 2); limb([[x, Y(x) + 8], [x + 7, Y(x) - 4]], '#8d7a55', 2); } if (p.see > 0.01) { const x = lerp(520, 352, p.see); oval(x, 226, 42, 5, '#7fb4c4'); palm(x + 14, 226, 0.62, now); palm(x - 12, 225, 0.48, now + 2); bush(x - 34, 228, 0.6, '#6f9a5a'); bush(x + 36, 229, 0.7, '#5f8a50'); }
        const x = 200; hagar(x, Y(x) + 14, { b: 0.8, step: p.see > 0.95 ? null : now * 3.8, lean: lerp(0.22, 0.05, p.see), nod: lerp(0.34, -0.1, p.see), touch: p.see < 0.5 ? 1 : 0, h1: p.see > 0.5 ? [22, -92] : undefined }); });
      for (let n = 0; n < 12; n++) { const y = 60 + RN[n] * 170, x = ((((RN[n + 20] * 1200 + now * 90) % 1200) + 1200) % 1200) - 400; limb([[x, y], [x + 34, y - 2]], 'rgba(255,240,208,.4)', 1.4); }
    },
    /** 水泉边。t 0 白天 → 1 黄昏 → 2 夜 → 3 天亮 */
    spring({ now, p }) {
      const v = cam(p, now), t = p.t; skies([['noon', { sun: [80, 50, 17], hills: ['#c9a486', '#b48c6c'] }], ['dusk', { sun: [80, 140, 19], hills: ['#7a5078', '#654166'] }], ['night', { hills: ['#262d5a', '#20264c'] }], ['dawn', { sun: [110, 128, 18], hills: ['#a88498', '#8c6a82'] }]], t, v, now); const nt = cl(1 - Math.abs(t - 2)); if (nt > 0.4) heaven(v, now, 0.4);
      const c = (...l) => mixes(l, t), gr = c([214, 178, 124], [150, 98, 84], [58, 58, 96], [196, 156, 118]), wa = c([104, 172, 188], [150, 104, 130], [38, 50, 104], [168, 150, 170]), lf = c([111, 146, 84], [92, 92, 78], [44, 66, 84], [116, 132, 88]);
      lens(v, 0.7, () => { rock(-30, 214, 1.6, c([184, 148, 112], [126, 84, 92], [52, 52, 90], [170, 130, 116]), c([156, 122, 92], [102, 66, 78], [40, 40, 76], [142, 106, 98])); rock(420, 216, 2, c([184, 148, 112], [126, 84, 92], [52, 52, 90], [170, 130, 116]), c([156, 122, 92], [102, 66, 78], [40, 40, 76], [142, 106, 98])); });
      lens(v, 1, () => { flat(216, gr); fade(1, () => { palm(338, 232, 1.35, now); palm(372, 238, 1.05, now + 3); });
        oval(254, 250, 98, 19, c([176, 142, 98], [116, 76, 74], [42, 42, 78], [152, 116, 94])); oval(254, 249, 90, 15, wa); for (let n = 0; n < 7; n++) { const x = 186 + RN[n + 5] * 130, y = 242 + RN[n + 15] * 13, w = 9 + 4 * Math.sin(now * 1.4 + n); limb([[x - w, y], [x + w, y]], 'rgba(240,248,250,.4)', 1.3); } if (nt > 0.3) for (let n = 0; n < 12; n++) oval(182 + RN[n + 60] * 144, 240 + RN[n + 80] * 17, 1.2, 0.9, `rgba(244,240,255,${nt})`);
        for (let n = 0; n < 12; n++) { const x = 306 + n * 5, sw = Math.sin(now * 1.2 + n) * 3; limb([[x, 244 - (n % 3) * 3], [x + sw, 220 - RN[n] * 18]], lf, 2.4); } bush(176 - 80, 230, 0.7, lf); rock(214, 266, 0.6); rock(330, 264, 0.75);
        above(178, 234, p.god, now); const d = p.drink; if (p.walk > 0.02) { const x = lerp(150, 78, p.walk); hagar(x, 252, { face: -1, b: 1, step: now * 4.6, nod: -0.06, h1: [18, -46] }); } else { hagar(150, 250, { b: 0.9, touch: p.hold > 0.5 && d < 0.1 ? 1 : 0, sit: 1, seat: 16, lean: lerp(0.1, 0.36, d), nod: lerp(lerp(0.36, -0.36, p.up), 0.3, d), h1: [lerp(24, 32, d), lerp(-22, -42, d)], h2: [lerp(18, 28, d), lerp(-20, -40, d)] });
          if (d > 0.05) { oval(150 + 29, 250 - 37, 6 * d, 2.6 * d, '#a8dbe6'); for (let n = 0; n < 9; n++) { const q = (((now * 1.1 + RN[n]) % 1) + 1) % 1; oval(179 + (RN[n + 5] - 0.5) * 9, 217 + q * 28, 1.4, 2.2, `rgba(150,214,230,${d})`); } } } });
    },
    /** 近看水面：满池星星；后来照出她的脸 */
    pool({ now, p }) {
      const v = cam(p, now); wash(['#3a3a62', '#33335a', '#2a2a4c']); lens(v, 1, () => { for (let n = 0; n < 30; n++) oval(-200 + RN[n] * 800, -20 + RN[n + 30] * 330, 16, 6, 'rgba(20,18,46,.3)'); oval(200, 152, 196, 116, '#20214a'); g.save(); g.beginPath(); g.ellipse(200, 152, 180, 103, 0, 0, TAU); g.clip(); const q = g.createLinearGradient(0, 50, 0, 256); q.addColorStop(0, '#101744'); q.addColorStop(1, '#34457f'); g.fillStyle = q; g.fillRect(0, 30, 400, 240); const st = 1 - p.still * 0.8, rip = (y) => Math.sin(y * 0.16 + now * 2) * 5 * st;
        for (let n = 0; n < 110; n++) { const y = 52 + RN[n + 150] * 200, x = 24 + RN[n] * 352 + rip(y); if (p.face > 0.5 && Math.hypot((x - 200) / 56, (y - 150) / 80) < 1) continue; const r = 0.9 + RN[n + 300] * 1.6; oval(x, y, r, r * 0.8, `rgba(246,240,255,${0.6 + 0.3 * Math.sin(now * 1.6 + n)})`); if (n < 10) glow(x, y, 13, 0.5, '220,226,255'); }
        if (p.face > 0.5) { const a = 0.55 + 0.45 * p.still; glow(200, 140, 120, 0.4 * a, '255,232,190'); g.save(); g.translate(200 + rip(150), 168); g.scale(1, 1); oval(0, -30, 41, 49, '#b98c62'); poly([[-41, -30], [41, -30], [62, 70], [-62, 70]], '#b98c62'); oval(0, -20, 27, 35, '#7b4e3c'); poly([[-28, -26], [-18, -50], [0, -57], [18, -50], [28, -26], [14, -40], [0, -45], [-14, -40]], '#221823'); limb([[-37, -46], [-20, -63], [0, -69], [20, -63], [37, -46]], '#96663a', 7); poly([[-14, 10], [14, 10], [20, 40], [-20, 40]], '#6f4536'); poly([[-60, 70], [-20, 32], [0, 44], [20, 32], [60, 70], [70, 130], [-70, 130]], '#a5744a'); g.restore(); }
        for (let n = 0; n < 6; n++) { const y = 78 + n * 28, w = 34 + RN[n] * 40, x = 90 + RN[n + 9] * 220; limb([[x - w, y], [x - w * 0.2, y + 2 * Math.sin(now * 2 + n)], [x + w, y]], `rgba(214,224,255,${0.1 + 0.18 * st})`, 1.6); } g.restore();
        for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU, x = 200 + Math.cos(a) * 193, y = 152 + Math.sin(a) * 114; oval(x, y, 24 + RN[n] * 8, 15 + RN[n + 6] * 5, n % 3 ? '#56547e' : '#66648e', (RN[n + 12] - 0.5) * 0.5); oval(x - 4, y - 4, 12, 5, 'rgba(180,180,220,.16)'); } });
    },
    /** 从前夜里，她捂着嘴哭 */
    cry({ now, p }) { const v = cam(p, now); wash(['#0f0c18', '#221a2a', '#33262f']); lens(v, 0.8, () => { for (let n = 0; n < 13; n++) { const x = -330 + n * 82; poly([[x, 214], [x + 41, 214], [x + 41 + (200 - x) * 0.1, 40], [200, -10], [x + (200 - x) * 0.1, 44]], 'rgba(170,140,170,.05)'); } }); lens(v, 1, () => { flat(216, '#2a1f2a'); above(186, 240, p.soft, now, '236,226,255'); jar(270, 242, 1.1, '#6a4540'); jar(304, 246, 0.95, '#5a3a3a'); jar(108, 240, 0.9, '#5a3a3a'); const q = Math.sin(now * 4.2) * 0.03 * (1 - p.soft); glow(186, 200, 70, 0.22, '190,180,230'); hagar(184, 250, { b: 0.6, sit: 1, seat: 12, lean: 0.34 + q, nod: lerp(0.4, 0.1, p.soft), h1: [lerp(24, 24, p.soft), lerp(-50, -34, p.soft)], h2: [lerp(25, 18, p.soft), lerp(-46, -18, p.soft)] }); for (let n = 0; n < 3; n++) { const t = (((now * 0.5 + n / 3) % 1) + 1) % 1; oval(217, 200 + t * 40, 1.5, 2.3, `rgba(190,220,240,${(1 - t) * (1 - p.soft)})`); } }); },
    /** 野驴在旷野里跑 */
    wild({ now, p }) {
      const v = cam(p, now), W = 1000, X = (x, d) => ((((x - now * 95 * d) % W) + W) % W) - 330; sky('dawn', v, now, { sun: [320, 100, 20], hills: ['#c49080', '#a8746c'], y: 182 }); lens(v, 0.7, () => { for (let n = 0; n < 5; n++) bush(X(n * 200, 0.5), 214, 0.6, '#97854f'); }); lens(v, 1, () => { flat(214, '#cf9f68'); for (let n = 0; n < 15; n++) { const x = X(n * 67, 1); if (n % 3) oval(x, 262 + (n % 4) * 9, 14, 2.6, '#a87c4e'); else rock(x, 226, 0.4, '#b08c66', '#93714f'); }
        [[330, 230, 0.8, 0], [30, 232, 0.82, 2], [122, 238, 0.95, 4], [226, 252, 1.35, 1]].forEach(([x, y, k, o]) => { const t = now * 9 + o, hop = Math.abs(Math.sin(t)) * 7 * k, xx = x + Math.sin(now * 0.7 + o) * 12; oval(xx, y + 2, 28 * k, 3.4, 'rgba(60,34,30,.2)'); for (let n = 0; n < 4; n++) { const q = (((now * 1.6 + n / 4 + o) % 1) + 1) % 1; oval(xx - (24 + q * 46) * k, y - q * 13, (4 + q * 9) * k, (3 + q * 5) * k, `rgba(240,212,170,${0.5 * (1 - q)})`); }
          put(xx, y - hop, k, () => { const c = '#b98a62', d = '#94694a', L = (u, ph, col) => { const a = Math.sin(t + ph) * 0.95; limb([[u, -26], [u + Math.sin(a) * 13, -14], [u + Math.sin(a) * 22 - 3, -3 - Math.max(0, Math.cos(t + ph)) * 7]], col, 4.8); }; L(-17, 0.5, d); L(14, 3, d); oval(0, -33, 24, 11, c); oval(2, -27, 18, 6, '#e2c49a'); L(-12, 0, c); L(19, 2.6, c); poly([[10, -40], [28, -56], [36, -51], [25, -27]], c); limb([[32, -54], [45, -47]], c, 8); oval(46, -46, 4, 3.6, '#e2c49a'); limb([[28, -57], [19, -67]], c, 3.6); limb([[32, -57], [24, -69]], d, 3.6); limb([[10, -43], [27, -58]], '#5a3d30', 3.4); limb([[-22, -36], [-34, -33 + Math.sin(t) * 3], [-40, -26]], d, 2.8); }, Math.sin(t) * 0.05); }); dust(252, now * 4, 0.16, '248,220,176'); });
    },
    /** 一个人站在高处，四面都有人望着他 */
    ridge({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [318, 100, 22], hills: ['#7f4f70', '#6a4164'], y: 190 }); lens(v, 0.8, () => { for (const [x, k] of [[36, 0.55], [92, 0.42], [330, 0.45], [386, 0.58]]) tent(x, 214, k, 0.4, '#4a3348', '#3a283c'); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [40, 236], [130, 206], [200, 194], [270, 206], [360, 236], [1900, 236], [1900, 900]], '#5a3548'); person('ishmael', 200, 198, { nod: -0.08, h1: [24, -78], h2: [-24, -60], legs: 'front' }); [[44, 246, 1, 'brother'], [96, 240, 1, 'man2'], [308, 240, -1, 'brother2'], [358, 246, -1, 'man']].forEach(([x, y, f, w], i) => person(w, x, y, { face: f, k: 0.74, nod: -0.12, h1: [30, -76 + Math.sin(now * 1.8 + i) * 4] })); });
    },
    /** 很多年以后，赶路的人在那口井边停下来 */
    later({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [310, 34, 17], hills: ['#c0a48a', '#aa8c70'] }); lens(v, 0.7, () => { bush(40, 216, 0.8, '#8f9a5e'); bush(400, 218, 0.7, '#8f9a5e'); }); lens(v, 1, () => { flat(216, '#d3ab74'); palm(276, 228, 1.4, now); palm(312, 232, 1.1, now + 2); well(214, 250, 1.35); camel(78, 246, 1.1, now, { load: 1 }); person('man2', 158, 250, { lean: 0.22, nod: 0.2, h1: [32, -46] }); limb([[190, 204], [208, 222]], '#e6d0a0', 1.6); jar(250, 254, 0.85); person('woman', 290, 252, { face: -1, nod: 0.1, h1: [20, -40] }); person('child', 328, 253, { face: -1, k: 0.66 }); dust(260, now, 0.1); }); },
    /** 她回来了 */
    home(o) { const { s, now, p } = o; yard(o, [0, 0], () => { person('sarah', 88, 243, { nod: 0.02 }); const u = p.go, b = Math.sin(Math.PI * cl(u)) , held = u > 0.6; if (!held) jar(166, 250, 0.95); hagar(200, 248, { face: -1, b: 1, lean: lerp(0, 0.75, b), nod: lerp(0.02, 0.2, u), ...(held ? { carry: b < 0.35 ? 1 : 0, now } : {}), ...(b > 0.35 ? { h1: [34, -30 + (held ? 2 : 0)], h2: [30, -26] } : {}) }); if (held && b >= 0.35) jar(166, lerp(250, 226, ramp(u, 0.6, 0.9)), 0.9); }); },
    /** 夜里，帐篷里传出哭声 */
    birth(o) { const { now, p } = o; yard(o, [0.25, 0.95], () => { person('abraham', 236, 247, { nod: -0.06, h1: [20, -52], h2: [12, -48] }); staff(256, 248, 62); person('eliezer', 196, 249, { k: 0.95, nod: 0.1 }); }, (v) => heaven(v, now, 0.2)); },
    /** 亚伯兰头一次抱着自己的儿子 */
    baby({ now, p }) { const v = cam(p, now); inside(v, now, 1); lens(v, 1, () => { rug('#7a5a4a'); oil(196, 254, 1.2, now); poly([[62, 250], [70, 238], [176, 238], [184, 250]], '#d9c49a'); limb([[62, 250], [184, 250]], '#b89c6c', 3); hagar(122, 244, { sit: 1, seat: 9, legs: 'cross', nod: lerp(0.1, -0.22, p.take), h1: [lerp(34, 18, p.take), lerp(-40, -20, p.take)], h2: [lerp(30, 14, p.take), lerp(-36, -17, p.take)] });
        const t = p.take, l = p.lift, r = Math.sin(now * 1.2) * 1.4, ax = 252; person('abraham', ax, 250, { face: -1, lean: lerp(0.36, 0.04, t), nod: 0.36, h1: [lerp(38, 24, t), lerp(-58, -60, t) - l * 14 + r], h2: [lerp(34, 17, t), lerp(-52, -54, t) - l * 14 + r] }); infant(lerp(196, ax - 21, t), lerp(192, 190, t) - l * 14 + r, 1.05, 1); put(ax, 250, 1, () => { oval(lerp(38, 25, t), lerp(-52, -55, t) - l * 14 + r, 4, 4, '#a26a44'); }, 0, -1); }); },
    /** 他抱着孩子看星星 */
    stars({ now, p }) { const v = cam(p, now); wash(['#090c28', '#121a44', '#2a3166', '#454a80'], -260, 230); heaven(v, now, 0.5); lens(v, 0.5, () => { const w = 1 + 0.12 * Math.sin(now * 2); glow(246, 34, 34, 0.7, '255,226,160'); for (const [u, q] of [[11, 0], [0, 11]]) limb([[246 - u * w, 34 - q * w], [246 + u * w, 34 + q * w]], 'rgba(255,232,176,.8)', 1.3); oval(246, 34, 3.4, 3.4, '#fff3d0'); }); lens(v, 0.8, () => ridge(226, 16, '#1c2148', 0.012, 2)); lens(v, 1, () => { poly([[-1500, 900], [-1500, 246], [-40, 246], [120, 232], [260, 232], [460, 246], [1900, 246], [1900, 900]], '#2c2f5a'); tent(28, 248, 1.25, 0.7, '#2e2a42', '#231f35'); const r = Math.sin(now * 1.2) * 1.2; person('abraham', 196, 240, { nod: -0.42, lean: -0.06, h1: [25, -62 + r], h2: [18, -56 + r] }); infant(217, 176 + r, 1.05, 1); oval(222, 184 + r, 4, 4, '#a26a44'); }); },
  };
};
const make = (K) => { const o = sets(K); o.tentEmpty = o.tent; o.springNight = o.springDawn = o.spring; o.poolFace = o.pool; return o; };
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: make }, opts);
