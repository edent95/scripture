// 《创世记》第 25 章，「讲成故事」的写法：一根手杖从亚伯拉罕传到以撒门边，本来该归以扫，最后换成了一碗红汤。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。以扫从右边的野外来，也往右边走；帐篷和手杖一直在左边。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  keturah: { ...FOLK.woman, cloth: '#8a6fa0', top: '#8a6fa0', shade: '#6c5482', wrap: '#cbb8da', band: '#8a6fa0' },
  ishmael: { ...FOLK.jacob, skin: '#9a623f', hair: '#1d1518', beard: '#1d1518', top: '#d98f4a', cloth: '#d98f4a', shade: '#b06f34', sash: '#5b3a2a' }, // 跟第 17 章同一个人，长大了有胡子
};
const HOME = { cx: 220, cy: 160, z: 1.1, put: 1, jx: 190, jsit: 1, fire: 1, stir: 1, ex: 520, tired: 0, ask: 0, oath: 0, esit: 0, bowl: 0, jac: 1 };
const CAMP = { cx: 200, cy: 160, z: 1, kids: 0, give: 0, gift: 0, go: 0 };
const START = {
  camp: CAMP, leave: { ...CAMP, z: 1.3 },
  sunset: { cx: 200, cy: 150, z: 1.2, set: 0 }, lampout: { cx: 200, cy: 170, z: 1.2, out: 0 },
  dune: { cx: 210, cy: 150, z: 1 }, waste: { cx: 200, cy: 150, z: 1.4, u: 0 },
  cave: { cx: 250, cy: 150, z: 0.9, inn: 0 }, shut: { cx: 280, cy: 150, z: 1.1, roll: 0 },
  bring: { ...HOME, put: 0, jac: 0, fire: 0, cx: 190, cy: 160, z: 1.3 }, night: { cx: 200, cy: 150, z: 1.1, lit: 0, isaac: 0 },
  camps: { cx: 60, cy: 160, z: 1.3, out: 0 },
  ride: { cx: 200, cy: 140, z: 1 }, years: { cx: 200, cy: 150, z: 1 }, pray: { cx: 200, cy: 150, z: 1 },
  belly: { cx: 200, cy: 170, z: 1.2, isaac: 1, fight: 0, low: 0 }, bellyNight: { cx: 200, cy: 170, z: 1.4, isaac: 0, fight: 1, low: 1 },
  oracle: { cx: 200, cy: 150, z: 1.2, light: 0, turn: 0 }, nations: { cx: 200, cy: 150, z: 1.2, out: 0, bow: 0 },
  newborn: { cx: 200, cy: 190, z: 1.3, two: 0 }, arms: { cx: 200, cy: 170, z: 1.3 },
  wild: { cx: 200, cy: 150, z: 1 }, home: HOME, stew: { ...HOME, cx: 238, cy: 200, z: 2.4 }, meal: { cx: 200, cy: 170, z: 1.2 },
};
export const BEATS = chain(START, [
  ['亚伯拉罕很老了', 'camp', 6, { cx: 168, cy: 168, z: 1.75 }],
  ['他又娶了一个妻子，名叫基土拉', 'camp', 7, { cx: 352, cy: 172, z: 1.35, kids: 1 }],
  ['孩子多了，羊群、骆驼', 'camp', 6, { cx: 190, cy: 140, z: 0.72 }],
  ['亚伯拉罕没有让大家猜', 'camp', 7, { cx: 150, cy: 160, z: 2.1, give: 1 }],
  ['别的儿子也没有空着手', 'leave', 7, { cx: 205, cy: 162, z: 1.8, gift: 1 }],
  ['那天清早，骆驼一匹接一匹', 'leave', 7, { cx: 380, cy: 150, z: 0.85, go: 0.4, gift: 0 }],
  ['以撒站在父亲旁边', 'leave', 7, { cx: 236, cy: 160, z: 1.45, go: 2 }],
  ['亚伯拉罕活到一百七十五岁', 'sunset', 7, { set: 1, z: 1.45, cx: 190, cy: 160 }],
  ['有一天，他断了气', 'lampout', 7, { out: 1, cx: 212, cy: 184, z: 1.9 }],
  ['旷野那头，有一个人赶来了', 'dune', 7, { z: 1.35, cy: 158 }],
  ['以撒还很小的时候', 'waste', 7, { u: 1, z: 0.95 }],
  ['两兄弟站在山洞前面', 'cave', 6, { z: 1.3, cy: 164 }],
  ['他们一起把父亲葬了进去', 'cave', 7, { inn: 1, z: 1.75, cy: 172 }],
  ['现在，「亚伯拉罕和他的妻子', 'shut', 7, { roll: 1, z: 1.2, cx: 290 }],
  ['以撒把父亲的手杖带回家', 'bring', 7, { put: 1, cx: 176, cy: 180, z: 2.2 }],
  ['他住在一口井附近', 'bring', 6, { cx: 335, cy: 176, z: 1.6 }],
  ['以实玛利回旷野去了', 'camps', 6, { cx: 96, cy: 164, z: 1.8 }],
  ['十二个儿子成了', 'camps', 9, { cx: 980, cy: 150, z: 0.9 }],
  ['以实玛利活到一百三十七岁', 'camps', 6, { cx: 1246, cy: 186, z: 1.9, out: 1 }],
  ['那以撒呢？', 'night', 6, { z: 1.5, cx: 180, cy: 170, lit: 0.25 }],
  ['故事要往回走三十多年', 'ride', 7, { z: 1.35, cy: 146, cx: 190 }],
  ['一年过去了，又一年过去了', 'years', 9, { z: 1.25, cy: 158 }],
  ['以撒去恳求耶和华', 'pray', 7, { z: 1.7, cx: 205, cy: 172 }],
  ['等到第二十年', 'belly', 6, { cx: 205, cy: 190, z: 1.7 }],
  ['可是她高兴不起来', 'belly', 6, { fight: 1, cx: 190, cy: 210, z: 3 }],
  ['夜里，她按着肚子坐起来', 'bellyNight', 6, { cx: 196, cy: 178, z: 1.7 }],
  ['她走出去，求问耶和华', 'oracle', 6, { light: 0.35, z: 0.85, cy: 130 }],
  ['两个国在你肚子里', 'nations', 8, { out: 1, z: 0.85, cy: 140 }],
  ['这一族要比那一族强', 'nations', 7, { bow: 1, z: 1.05, cy: 158 }],
  ['大的服事小的', 'oracle', 6, { light: 0.7, z: 1.9, cy: 158 }],
  ['利百加站在那里，两只手护着肚子', 'oracle', 6, { light: 0, z: 2.6, cx: 206, cy: 172 }],
  ['生产的日子到了', 'night', 6, { lit: 1, isaac: 1, cx: 200, cy: 158, z: 1.2 }],
  ['先出来的那个浑身发红', 'newborn', 6, { cx: 262, cy: 200, z: 1.9 }],
  ['第二个跟得很紧', 'newborn', 7, { two: 1, cx: 182, cy: 206, z: 2.7 }],
  ['就差这么一会儿', 'arms', 6, { z: 1.6, cy: 184 }],
  ['孩子长大了。以扫坐不住', 'wild', 7, { z: 1.25, cy: 158 }],
  ['雅各「是个安分的人', 'home', 6, { cx: 214, cy: 184, z: 1.8, stir: 0 }],
  ['吃饭的时候，一家人坐成两边', 'meal', 7, { z: 1.1, cy: 166 }],
  ['帐篷门边靠着祖父的手杖', 'night', 7, { lit: 0.8, cx: 168, cy: 186, z: 2.7 }],
  ['有一天，雅各在帐篷外面煮汤', 'stew', 7, { cx: 224, cy: 172, z: 1.5 }],
  ['以扫从野外回来了', 'stew', 7, { ex: 300, tired: 1, cx: 268, cy: 158, z: 1.25 }],
  ['快把这红的、这红的东西', 'stew', 6, { ask: 1, cx: 272, cy: 170, z: 2 }],
  ['他连这是什么都说不上来', 'stew', 5, { cx: 238, cy: 200, z: 3.1 }],
  ['雅各的勺子停在锅里', 'stew', 5, { stir: 0, cx: 212, cy: 178, z: 2.5 }],
  ['你先把你长子的名分卖给我', 'stew', 6, { ask: 0, cx: 236, cy: 166, z: 1.5 }],
  ['一碗汤，换一个家的将来', 'stew', 6, { cx: 172, cy: 188, z: 2.3 }],
  ['我都快要死了', 'stew', 6, { tired: 1.5, cx: 292, cy: 160, z: 2.3 }],
  ['雅各还是没有动手盛汤', 'stew', 5, { cx: 200, cy: 172, z: 2.7 }],
  ['以扫举起一只手', 'stew', 6, { oath: 1, tired: 0.3, cx: 276, cy: 140, z: 1.7 }],
  ['雅各这才把饼和汤递过去', 'stew', 6, { oath: 0, ask: 1, jx: 222, jsit: 0, bowl: 1, cx: 260, cy: 168, z: 2.5 }],
  ['以扫坐下来，大口吃', 'stew', 7, { ask: 0, jx: 190, jsit: 1, bowl: 2, esit: 1, cx: 278, cy: 184, z: 1.9 }],
  ['以扫就这样看轻了', 'stew', 7, { bowl: 3, esit: 0, tired: 0, ex: 450, cx: 312, cy: 150, z: 1 }],
  ['空碗放在地上', 'stew', 6, { cx: 268, cy: 212, z: 2.7 }],
  ['名分是他的了', 'stew', 7, { cx: 186, cy: 172, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, put, wash, lens, person, blaze, oil, tree, cam, stars, ridge, flat, sky, above, tent, bush, rock, sheep, camel, well, jar, heldBow } = S;
  const shade = (a, c = '10,14,46') => { if (a > 0.01) box(-1600, -900, 3600, 2400, `rgba(${c},${a})`); };
  /** 地：一片颜色，上面有小石子和草 */
  const ground = (y, c, d, e) => { flat(y, c); for (let n = 0; n < 60; n++) { const x = -700 + n * 34 + RN[n] * 24, v = y + 8 + RN[n + 70] * 60; if (n % 3) oval(x, v, 5 + RN[n + 9] * 5, 1.8, d); else for (const u of [-3, 0, 3]) limb([[x + u * 0.4, v], [x + u, v - 6]], e, 1.6); } };
  /** 一只手伸到哪里（跟 person 里算的一样），好把东西放在手上 */
  const hand = (x, y, { k = 1, face = 1, sit = 0, seat = 14, lean = 0 }, h) => { const hx = lerp(0, -4, sit) + Math.sin(lean) * 35 + 5, hy = lerp(-47, -seat, sit) - Math.cos(lean) * 35 + 5, dx = h[0] - hx, dy = h[1] - hy, d = Math.hypot(dx, dy) || 1, m = Math.min(d, 39.8) / d; return [x + (hx + dx * m) * k * face, y + (hy + dy * m) * k]; };
  /** 亚伯拉罕的手杖：弯头，缠一圈蓝布，全章都是这一根。(x, y) 是杖脚 */
  const rod = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#5f3a20', 4.6); g.beginPath(); g.arc(6, -h, 6, Math.PI, TAU + 0.7); g.strokeStyle = '#5f3a20'; g.lineWidth = 4.6; g.lineCap = 'round'; g.stroke(); limb([[-0.8, -4], [-0.8, -h]], '#93633a', 1.4); box(-3.2, -h * 0.76, 6.4, 9, '#3f6f8f', 2); }, rot);
  const bundle = (x, y, k, c, skin, hair) => put(x, y, k, () => { oval(0, 0, 17, 9.5, c); oval(13, -3.4, 7.4, 7, hair); oval(14.4, -2.4, 6, 5.8, skin); limb([[-12, -5], [-2, 7]], 'rgba(255,250,236,.45)', 2); limb([[-4, -8], [6, 7]], 'rgba(255,250,236,.45)', 2); });
  /** 帐篷里面：布墙、柱子、地毯、挂着的篮子 */
  const room = (v, now, low = 0) => {
    wash(['#241722', '#4a2f34', '#6a4438']);
    lens(v, 0.8, () => { for (let n = -8; n < 14; n++) poly([[n * 62 + 200 - (n - 2) * 14, -160], [n * 62 + 230 - (n - 2) * 14, -160], [n * 62 + 32, 226], [n * 62, 226]], n % 2 ? '#543740' : '#4c313a'); for (const x of [28, 372]) { limb([[x, -160], [x, 230]], '#7a5436', 7); } for (const [x, y] of [[64, 84], [330, 96]]) { limb([[x, 20], [x, y]], '#3a2630', 2); poly([[x - 15, y], [x + 15, y], [x + 10, y + 19], [x - 10, y + 19]], '#a87a48'); limb([[x - 15, y], [x + 15, y]], '#d9b070', 2.4); } });
    lens(v, 1, () => { flat(222, '#4a3034'); poly([[-130, 232], [530, 232], [640, 330], [-240, 330]], '#93403a'); for (let n = 0; n < 24; n++) limb([[-126 + n * 28.4, 232], [-128 + n * 28.4, 226]], '#e0b878', 1.8); limb([[-150, 250], [552, 250]], '#e0b878', 2); limb([[-160, 256], [560, 256]], '#5f8f8a', 3); });
    if (low) shade(0.42 * low, '14,10,36');
  };
  const camp = ({ now, p, B }) => {
    const v = cam(p, now), going = Math.abs((B.p.go ?? 0) - p.go) > 0.01;
    sky('dawn', v, now, { sun: [330, 128, 15], hills: ['#a07a8a', '#7f6474'] });
    lens(v, 0.75, () => { tent(-170, 222, 0.8); tent(470, 222, 0.85, 0, '#5a464c', '#43343c'); });
    lens(v, 1, () => {
      ground(224, '#c79f68', '#b0895a', '#8a8a4e'); tent(40, 228, 1.35); for (let n = 0; n < 6; n++) sheep(-190 + n * 36, 240 + (n % 3) * 9, 0.82, now, n % 4 ? '#f2ead9' : '#8a6a52', n % 2 ? 1 : -1, n % 2);
      if (B.set === 'camp') {
        tent(420, 226, 1.1); if (p.kids > 0.02) { person('keturah', 372, 232, { face: -1, h1: [26, -56], h2: [18, -44] }); for (let n = 0; n < 6; n++) { const t = now * 0.7 + n * 1.05, x = 322 + Math.cos(t) * 40, y = 238 + Math.sin(t) * 9; person(n % 2 ? 'child' : 'servant', x, y, { k: 0.42 + n * 0.035, face: Math.sin(t) > 0 ? -1 : 1, step: now * 8 + n, h1: [18, -76 + Math.sin(now * 5 + n) * 6] }); } } else person('keturah', 372, 232, { face: -1 });
        camel(545, 232, 0.9, now, { face: -1 }); camel(630, 236, 0.95, now, { face: -1 });
      } else {
        const X = p.go * 300, st = going ? now * 6 : null, far = ramp(p.go, 0.4, 1.9), q0 = lerp(1, 0.3, far);
        put(lerp(280 + X, 306, far), lerp(236, 229, far), q0, () => { for (let n = 0; n < 4; n++) { camel(50 + n * 104, -2, 0.92, now + n, { load: 1, go: going ? 1 : 0 }); person(['man', 'servant', 'man2', 'brother2'][n], n * 104, 2, { k: 0.95, step: st === null ? null : st + n, face: 1, h1: [24, -52] }); limb([[n * 104 + 23, -47], [n * 104 + 86, -78]], '#e8cf9a', 1.4); } if (far > 0.05) person('brother', -54, 0, { step: st, h1: [20, -52] }); });
        const bx = 226 + X, q = p.gift; if (far <= 0.05) person('brother', bx, 234, { face: q > 0.1 || p.go < 0.02 ? -1 : 1, step: st, h1: q > 0.02 ? [30, -56] : p.go > 0.02 ? [20, -52] : undefined, nod: 0.2 * q }); if (far <= 0.05 && (q > 0.05 || p.go > 0.02)) { const gx = p.go > 0.02 ? bx + 20 : lerp(192, 202, q), gy = 180; oval(gx, gy, 11, 9, '#b8433a'); limb([[gx - 4, gy - 8], [gx + 4, gy - 8]], '#f0c46a', 3); limb([[gx, gy - 8], [gx, gy + 8]], '#f0c46a', 2); }
      }
      const G = p.give, o = { face: 1, breath: 0 };
      person('isaac', 122, 232, { face: 1, nod: 0.3 * G });
      const A = { lean: 0.16, nod: 0.12, breath: Math.sin(now * 1.3) * 0.5 };
      person('abraham', 164, 234, { ...A, ...o, face: G > 0.5 ? -1 : 1, h1: G > 0.5 ? [lerp(18, 37, ramp(G, 0.5, 1)), -80] : p.gift > 0.05 ? [30, -58] : [27, -60], h2: G > 0.5 || p.gift > 0.05 ? [-16, -52] : undefined });
      if (G > 0.5) rod(164 + 16, 236, 76, 0.04); else if (p.gift > 0.05) rod(148, 236, 76, -0.04); else rod(192, 236, 78, 0.03);
    });
    if (p.go > 0.05) lens(v, 1, () => S.dust(238, now, 0.13));
  };
  const home = (night) => ({ now, p, B, s }) => {
    const v = cam(p, now), go = Math.abs((B.p.ex ?? 520) - p.ex) > 1.5, out = B.p.ex > p.ex + 1 || p.bowl > 2.4;
    sky(B.set === 'home' ? 'day' : 'dusk', v, now, { sun: [330, B.set === 'home' ? 50 : 150, 15], hills: ['#8a5a70', '#6c4660'] });
    lens(v, 0.75, () => { bush(480, 224, 1.2, '#6a7048'); rock(560, 226, 1.3, '#94705c', '#775848'); });
    lens(v, 1, () => {
      ground(224, '#b98a58', '#a2764a', '#7f7a44'); tent(84, 228, 1.55, 0.25); well(395, 234, 1); jar(350, 238, 0.8); sheep(470, 244, 0.85, now, '#f2ead9', -1, 1); sheep(-70, 244, 0.85, now, '#f2ead9', 1, 1);
      if (B.set === 'bring') { const u = p.put, x = lerp(300, 196, u), w = u > 0.02 && u < 0.97; person('isaac', x, 234, { face: -1, step: w ? now * 6 : null, h1: [30, -58], lean: 0.14 * ramp(u, 0.85, 1) }); const [hx] = hand(x, 234, { face: -1 }, [30, -58]); rod(lerp(hx, 166, ramp(u, 0.8, 1)), 235, 78, lerp(0.04, -0.12, ramp(u, 0.8, 1))); return; }
      rod(166, 235, 78, -0.12);
      const J = { sit: p.jsit, seat: 15, lean: 0.12 }, st = p.stir * Math.sin(now * 2.2) * 4, jh = p.bowl > 0.05 && p.bowl < 1.4 ? [38, -64] : [33 + st, -56], jx = p.jx;
      if (p.fire) blaze(238, 238, 50, 25, now, 0.95); if (p.jsit > 0.6) oval(jx - 3, 229, 19, 9, '#84705e');
      person('jacob', jx, 234, { ...J, h1: jh, h2: p.jsit < 0.4 ? [20, -46] : undefined, nod: B.at.startsWith('名分') ? -0.1 : 0.16, face: B.at.startsWith('名分') && s > 1.6 ? -1 : 1 });
      const E = { sit: p.esit, seat: 12, lean: 0.24 * p.tired, face: out ? 1 : -1 }, ex = p.ex;
      if (p.ex < 610) {
        const eh = p.oath > 0.02 ? [lerp(14, 15, p.oath), lerp(-46, -114, p.oath)] : p.bowl > 1.4 && p.esit > 0.5 ? [20, -56 + Math.sin(now * 3) * 3] : p.ask > 0.02 ? [lerp(12, 36, p.ask), lerp(-44, -66, p.ask)] : undefined, low = p.esit > 0.4 || (p.bowl > 0.6 && p.bowl < 2.6);
        if (!low) { const [bx, by] = hand(ex, 234, E, [-12, -42]); put(bx + 8, by + 16, 1, () => heldBow(0, 0, 66), 0.75); }
        person('esau', ex, 234, { ...E, h1: eh, h2: low ? (p.esit > 0.5 ? [24, -46] : undefined) : [-12, -42], nod: 0.22 * p.tired, step: go ? now * (out ? 7 : 4.4) : null });
        limb([[ex + 9 * E.face * -1, lerp(158, 192, p.esit)], [ex + 16 * E.face * -1, lerp(186, 220, p.esit)]], '#5b3a2a', 8); 
        if (p.bowl > 1.4 && p.esit > 0.5) { const [bx, by] = hand(ex, 234, E, eh); bowlAt(bx - 2, by + 3, 1, 1); }
        if (low && p.esit > 0.2) { put(ex + 42, 238, 1, () => heldBow(0, 0, 66), 1.45); }
      }
      pot(238, 236, 1.05, now, 0);
      if (p.bowl < 0.1 || p.bowl > 1.4) { const [hx, hy] = p.jsit > 0.9 && jx < 195 ? hand(jx, 234, J, jh) : [230, 180]; limb([[hx, hy], [238 + st * 0.6, 201]], '#c9995c', 3.4); }
      if (p.bowl > 0.4 && p.bowl <= 1.4) { const [hx, hy] = hand(jx, 234, J, jh); bowlAt(hx + 4, hy + 2, 1.05, 1); }
      if (p.bowl > 2.4) bowlAt(272, 242, 1, 0);
    });
    if (night) shade(0.4);
  };
  /** 碗：full 1 里面有红汤，上面搁着饼 */
  const bowlAt = (x, y, k, full) => put(x, y, k, () => { oval(0, -7, 11, 3.4, '#6d4430'); g.beginPath(); g.moveTo(-11, -7); g.quadraticCurveTo(-9, 4, -4, 5); g.lineTo(4, 5); g.quadraticCurveTo(9, 4, 11, -7); g.closePath(); g.fillStyle = '#b9744a'; g.fill(); oval(0, -7, 9.4, 2.6, full ? '#c2371f' : '#7a4a34'); if (full) { oval(3, -10, 9, 3.4, '#e3b878'); oval(3, -10.8, 7, 2, '#efce98'); } else for (const u of [-4, 1, 5]) oval(u, -6.6, 1.3, 0.8, '#c2371f'); });
  const pot = (x, y, k, now, fire) => put(x, y, k, () => {
    for (const u of [-20, 20]) poly([[u - 9, 2], [u - 6, -8], [u + 6, -8], [u + 9, 2]], '#6d5a50'); limb([[-13, 0], [13, -4]], '#5d3d2c', 5); limb([[13, 0], [-13, -4]], '#74503a', 5); if (fire > 0.05) blaze(0, 0, 30 * fire, 17 * fire, now);
    g.beginPath(); g.moveTo(-19, -32); g.bezierCurveTo(-29, -12, -14, -7, 0, -7); g.bezierCurveTo(14, -7, 29, -12, 19, -32); g.closePath(); g.fillStyle = '#4a3a3a'; g.fill(); oval(0, -32, 20, 5.6, '#5f4a48'); oval(0, -32, 17.4, 4.3, '#c2371f');
    for (let n = 0; n < 9; n++) { const u = (((now * 0.5 + RN[n + 40]) % 1) + 1) % 1; oval(-13 + RN[n + 50] * 26, -32 + (RN[n + 60] - 0.5) * 4, 1.9 * Math.sin(Math.PI * u), 1.1 * Math.sin(Math.PI * u), n % 2 ? '#ef7a4a' : '#e0562f'); }
    for (let n = 0; n < 7; n++) { const u = (((now * 0.18 + n / 7) % 1) + 1) % 1; oval(Math.sin(u * 5 + n * 2) * 7 + (n - 3) * 2, -40 - u * 46, 3 + u * 7, 3 + u * 6, `rgba(255,236,214,${0.2 * Math.sin(Math.PI * u)})`); }
  });
  const reb = (x, y, o, now, big, fight) => {
    person('rebekah', x, y, { h1: o.sit ? [15, -(o.seat + 3)] : [15, -46], h2: o.sit ? [12, -(o.seat + 6)] : [12, -48], ...o }); const { k = 1, sit = 0, seat = 14, face = 1 } = o, bx = x + (sit ? 7 : 7.5) * k * face, by = y - (sit ? seat + 12 : 57) * k, w = fight * Math.sin(now * 7) * 2.2, w2 = fight * Math.sin(now * 5.3 + 1) * 2.4;
    if (sit) oval(bx - 13 * k * face, by - 2 * k, 6 * k, 9 * k, '#c9566a');
    if (big > 0.02) { oval(bx, by, 12.5 * k * big, 13.5 * k * big, '#c9566a'); if (fight) { oval(bx + (5 + w) * k * face, by - 6 * k, 6.6 * k, 5.6 * k, '#d3657a'); oval(bx + (5 - w2) * k * face, by + 5.5 * k, 6.4 * k, 5.6 * k, '#bd4b60'); } for (const [u, q] of [[-3, -11], [3, 11]]) { limb([[bx + (u - 12) * k * face, by + (q - 2) * k], [bx + u * k * face, by + q * k]], '#c9566a', 8 * k); limb([[bx + (u - 1) * k * face, by + q * k], [bx + (u + 1) * k * face, by + q * k]], '#e8cf9a', 7 * k); oval(bx + (u + 5) * k * face, by + q * k, 4.4 * k, 3.8 * k, '#b57c55'); } }
  };
  const deer = (x, y, k, t) => put(x, y - Math.abs(Math.sin(t)) * 9, k, () => { for (const [u, o, c] of [[-16, 0, '#7d5230'], [16, 2.6, '#7d5230'], [-20, 0.5, '#a26c40'], [20, 3, '#a26c40']]) { const w = Math.sin(t + o) * 13; limb([[u, -30], [u + w * 0.5, -16], [u + w, -2]], c, 3.6); } oval(0, -36, 25, 10, '#a26c40'); limb([[20, -40], [32, -60]], '#a26c40', 8); limb([[32, -62], [43, -58]], '#a26c40', 7); limb([[-24, -40], [-30, -46]], '#f0e0c4', 4); for (const d of [0, 5]) { limb([[30 + d, -66], [25 + d, -80], [30 + d, -90]], '#6b4a30', 2); limb([[26 + d, -78], [19 + d, -84]], '#6b4a30', 1.8); } });
  const nightTent = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [318, 58, 13], hills: ['#2c3260', '#232850'] });
    lens(v, 1, () => { ground(224, '#3a3c5c', '#30324f', '#4a5470'); tent(110, 228, 1.55, p.lit, '#3c3346', '#2b2536'); rod(192, 235, 78, -0.12); if (p.lit > 0.5) { const x = 200 + 0, q = Math.sin(now * 0.55), f = Math.cos(now * 0.55) >= 0 ? 1 : -1; if (p.isaac > 0.3) person('isaac', x + 62 + q * 34, 236, { face: f, step: now * 3.4, nod: 0.25, h1: [15, -52], h2: [18, -50], rim: 0.35, rimC: '255,196,110' }); } glow(150, 214, 110 * p.lit, 0.35 * p.lit, '255,190,110'); jar(300, 240, 0.8, '#7a4a44'); });
  };
  const belly = ({ now, p }) => {
    const v = cam(p, now); room(v, now, p.low); lens(v, 1, () => {
      const o = { k: 1.12, sit: 1, seat: 13, legs: 'cross', nod: lerp(0.18, 0.4, p.fight), lean: 0.1 * p.fight };
      if (p.isaac > 0.5) person('isaac', 272, 242, { k: 1.12, face: -1, sit: 1, seat: 13, legs: 'cross', lean: 0.12, h1: [33, -40], h2: [26, -34] });
      if (p.low) { poly([[40, 240], [66, 226], [150, 226], [172, 240], [160, 246], [44, 246]], '#5f7f98'); oval(58, 232, 17, 8, '#d9c9a8'); }
      reb(188, 242, o, now, 1, p.fight); oil(p.low ? 288 : 330, 246, 1.25, now, 1 - 0.3 * p.low);
    });
  };
  return {
    camp, leave: camp, home: home(0), stew: home(0), bring: home(0), night: nightTent, belly, bellyNight: belly,
    /** 老人坐在石头上，太阳落下去，星星出来 */
    sunset({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [292, lerp(110, 204, p.set), 21], hills: ['#5a3a62', '#432c50'] }); lens(v, 0.12, () => stars(p.set, now)); shade(0.26 * p.set, '20,14,54');
      lens(v, 1, () => { ground(226, '#6a4a4a', '#5a3e42', '#7a6448'); tree(40, 230, 1.5, '#4a5a48', '#3a4a40'); rock(160, 236, 1.1, '#8a7064', '#6d564e'); person('abraham', 168, 234, { sit: 1, seat: 24, nod: 0.05, h1: [29, -46], h2: [26, -42], breath: Math.sin(now * 1.1) * 0.8 }); rod(197, 238, 78, 0.02); person('isaac', 108, 236, { face: 1, h1: [10, -40] }); });
    },
    /** 灯灭了，床铺空着，手杖还靠在那里 */
    lampout({ s, now, p }) {
      const v = cam(p, now), d = ramp(p.out, 0.45, 0.9); room(v, now, 0.3 + 0.9 * d);
      lens(v, 1, () => { limb([[262, 90], [262, 240]], '#7a5436', 7); rod(250, 241, 80, 0.1); poly([[80, 244], [112, 226], [226, 226], [236, 244], [226, 252], [84, 252]], '#e9dcc0'); poly([[128, 248], [136, 226], [226, 226], [236, 244], [226, 252]], '#3f6f8f'); limb([[146, 227], [140, 250]], '#d9c49a', 3); limb([[158, 227], [153, 251]], '#d9c49a', 2); oval(104, 230, 19, 9, '#d9c49a'); oil(276, 250, 1.35, now, 1 - d); if (d > 0) for (let n = 0; n < 8; n++) { const u = (((now * 0.14 + n / 8) % 1) + 1) % 1; oval(286 + Math.sin(u * 7 + n) * (2 + u * 7), 238 - u * 70, 1.6 + u * 4, 1.6 + u * 4, `rgba(214,204,226,${0.3 * d * (1 - u)})`); } });
    },
    dune({ now, p }) {
      const v = cam(p, now); wash(['#c8713f', '#eba45e', '#f8d896']); lens(v, 0.14, () => { glow(110, 90, 150, 0.6, '255,236,180'); oval(110, 90, 20, 20, '#fff0c4'); });
      lens(v, 0.35, () => ridge(190, 34, '#d08a54', 0.012, -now * 0.03)); lens(v, 0.6, () => ridge(212, 24, '#bf7643', 0.014, 2 - now * 0.09));
      lens(v, 1, () => { ridge(238, 12, '#a9632f', 0.012, 1 - now * 0.2); const b = Math.sin(now * 5) * 1.2; camel(214, 246, 1.05, now, { face: -1, load: 1, go: 1 }); person('ishmael', 214, 176 + b, { face: -1, sit: 1, seat: 8, legs: 'cross', lean: 0.12, h1: [30, -30] }); limb([[186, 148 + b], [158, 158]], '#5b3a2a', 2); for (let n = 0; n < 6; n++) oval(268 + n * 26, 246 - (n % 3) * 5, 15 + n * 4, 5, `rgba(244,206,150,${0.4 - n * 0.055})`); });
    },
    /** 从前：母子两个走在太阳底下，水袋空了 */
    waste({ now, p }) {
      const v = cam(p, now); wash(['#e0a45a', '#f2c987', '#fbe8bd']); lens(v, 0.14, () => { glow(210, 40, 190, 0.8, '255,250,220'); oval(210, 40, 17, 17, '#fffbe6'); }); lens(v, 0.4, () => ridge(206, 18, '#dcae72', 0.012, 2));
      lens(v, 1, () => { flat(228, '#d9a464'); for (let n = 0; n < 9; n++) limb([[-200 + n * 90, 250 + (n % 3) * 8], [-150 + n * 90, 247 + (n % 3) * 8]], '#c8904f', 2); bush(346, 234, 1.15, '#9a8f56'); const x = lerp(150, 236, p.u), st = now * 3; for (let n = 0; n < 12; n++) oval(x - 26 - n * 17, 236 + (n % 2) * 4, 3.4, 1.3, '#bd8547'); person('hagar', x, 234, { step: st, lean: 0.14, nod: 0.3, h1: [27, -44], h2: [-18, -44] }); person('child', x + 32, 236, { k: 0.6, step: st + 1, nod: 0.4, lean: 0.16, h1: [-8, -80] }); poly([[x - 23, 188], [x - 14, 188], [x - 11, 208], [x - 17, 214], [x - 25, 207]], '#7a4e30'); limb([[x - 24, 196], [x - 13, 203]], '#5d3a22', 1.6); });
    },
    cave({ now, p }) { const v = cam(p, now), u = p.inn; hillside(v, now, () => { const st = u > 0.02 && u < 0.97 ? now * 4 : null, k = lerp(1, 0.86, u), y = lerp(236, 230, u), a = { k, step: st, nod: 0.25, h1: [26, -52] }; if (u > 0.4) glow(250, 200, 74, 0.8 * u, '255,190,100'); person('isaac', lerp(182, 232, u), y, { ...a, face: 1 }); person('ishmael', lerp(320, 272, u), y, { ...a, face: -1 }); oil(lerp(208, 250, u), lerp(182, 184, u), 1.05, now); if (u < 0.5) { limb([[355, 236], [355, 236]], '#000', 0.1); } oval(384, 190, 45, 45, '#a5907a'); oval(388, 194, 38, 37, '#8f7a66'); }); },
    shut({ now, p }) { const v = cam(p, now), x = lerp(360, 250, p.roll), m = p.roll > 0.02 && p.roll < 0.97, st = m ? now * 3.4 : null; hillside(v, now, () => { oval(x, 190, 46, 46, '#a5907a'); oval(x + 3, 193, 39, 38, '#8f7a66'); for (let n = 0; n < 4; n++) { const t = n * 1.6 - (p.roll * 110) / 46; limb([[x + Math.cos(t) * 20, 190 + Math.sin(t) * 20], [x + Math.cos(t + 0.4) * 30, 190 + Math.sin(t + 0.4) * 30]], '#7a6656', 3); } person('ishmael', x + 104, 236, { face: -1, lean: 0.32, step: st, h1: [37, -66], h2: [34, -60] }); person('isaac', x + 69, 238, { face: -1, lean: 0.34, step: st, h1: [37, -66], h2: [36, -56] }); }); },
    camps({ now, p }) {
      const v = cam(p, now); wash(['#0b0f2c', '#1d2350', '#4a3a68']); lens(v, 0.12, () => stars(1, now)); lens(v, 0.3, () => ridge(196, 26, '#262a55', 0.012, 1));
      lens(v, 0.62, () => { for (let n = 0; n < 12; n++) { const x = -60 + n * 96; tent(x, 212, 0.42, 0.7, '#38304a', '#2a2438'); } });
      lens(v, 1, () => { ground(224, '#3b3450', '#312b45', '#514a5e'); for (const pass of [0, 1]) for (let n = 0; n < 8; n++) { const x = 20 + n * 190; if (Math.abs(x - v.cx) > 420) continue; if (!pass) { tent(x, 226, 0.95, 0.55, '#453a50', '#332a3e'); continue; } const last = n === 6, a = last ? 1 - 0.93 * p.out : 1; blaze(x + 104, 242, 26 * (0.4 + 0.6 * a), 30 * a, now + n, a); limb([[x + 90, 243], [x + 118, 240]], '#5d3d2c', 5); if (last && p.out > 0.5) for (let e = 0; e < 5; e++) oval(x + 93 + e * 6, 241, 2.4, 1.8, `rgba(255,140,70,${0.5 + 0.3 * Math.sin(now * 2 + e)})`); if (!n) { person('ishmael', x + 66, 240, { sit: 1, seat: 12, legs: 'cross', h1: [28, -34], rim: 0.4, rimC: '255,180,90' }); person('child', x + 140, 241, { k: 0.62, face: -1, sit: 1, seat: 12, legs: 'cross' }); person('child', x + 160, 243, { k: 0.52, face: -1, sit: 1, seat: 12, legs: 'cross' }); } else { person(['man', 'brother', 'man2', 'brother2'][n % 4], x + 140, 242, { face: -1, k: 0.95, h1: [26, -48], rim: 0.35, rimC: '255,180,90' }); if (!last) person(['servant', 'man', 'brother2'][n % 3], x + 70, 242, { sit: 1, seat: 12, legs: 'cross', k: 0.95 }); } } });
    },
    ride({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 0, 5), x = lerp(330, 252, u), go = s < 4.6 ? 1 : 0, b = go * Math.sin(now * 5) * 1.2; sky('dusk', v, now, { sun: [300, 130, 17], hills: ['#a0607a', '#7d4a66'] });
      lens(v, 1, () => { ground(226, '#c08a58', '#a9764a', '#8a7a44'); for (let n = 0; n < 3; n++) camel(x + 130 + n * 100, 240, 0.9, now + n, { face: -1, load: 1, go }); camel(x, 242, 1.05, now, { face: -1, load: 1, go }); person('rebekah', x, 172 + b, { face: -1, sit: 1, seat: 8, legs: 'cross', h1: [22, -30], breath: Math.sin(now) * 0.5 }); person('isaac', lerp(74, 120, u), 240, { face: 1, step: go ? now * 5 : null, h1: go ? undefined : [30, -72] }); });
    },
    /** 树叶长了又落，太阳转了一圈又一圈，两个人还是两个人 */
    years({ s, now, p }) {
      const v = cam(p, now), t = cl((s - 0.4) / 8) * 3, day = Math.cos(t * TAU * 1.0) * 0.5 + 0.5, leaf = cl(0.5 + 0.8 * Math.cos(t * TAU)), th = Math.PI + (((t * 2) % 1) + 1) % 1 * Math.PI;
      sky('day', v, now, { hills: ['#9a8f86', '#7f7866'] }); shade(0.55 * (1 - day), '24,20,64'); lens(v, 0.14, () => { const x = 200 + Math.cos(th) * 210, y = 190 + Math.sin(th) * 160; glow(x, y, 80, 0.6, '255,226,160'); oval(x, y, 15, 15, '#ffeebd'); });
      lens(v, 1, () => {
        ground(226, '#b99a62', '#a28552', '#83884a'); tent(96, 230, 1.35);
        put(312, 234, 1.35, () => { limb([[0, 0], [2, -52]], '#5d3d33', 11); for (const [a, b, c, d] of [[2, -46, -26, -76], [2, -48, 28, -78], [2, -50, 0, -96], [-10, -60, -34, -62], [14, -62, 40, -62]]) limb([[a, b], [c, d]], '#5d3d33', 4.6); for (let n = 0; n < 40; n++) { const q = RN[n + 200] * TAU, r = 12 + RN[n + 250] * 34, x = Math.cos(q) * r * 1.15, y = -80 + Math.sin(q) * r * 0.75, up = RN[n + 300] < leaf; if (up) oval(x, y, 9, 7.6, leaf > 0.75 ? (n % 2 ? '#5f8f56' : '#4f7f4c') : n % 2 ? '#c98a3c' : '#b8683a'); else if (leaf < 0.95) { const f = (((now * 0.35 + RN[n]) % 1) + 1) % 1; oval(x + Math.sin(now + n) * 6, lerp(y, 4, f), 3.6, 2.4, '#c98a3c', now + n); } } });
        person('isaac', 196, 236, { nod: 0.2, breath: Math.sin(now) * 0.5 }); person('rebekah', 232, 236, { face: -1, nod: 0.25, h1: [22, -52] });
      });
      shade(0.22 * (1 - day), '24,20,64');
    },
    pray({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [96, 50, 13], hills: ['#2c3260', '#232850'] });
      lens(v, 1, () => { poly([[-1500, 900], [-300, 268], [20, 240], [200, 230], [380, 242], [700, 272], [1900, 900]], '#34365a'); tent(28, 244, 0.5, 0.8, '#3c3346', '#2b2536'); rock(290, 240, 0.8, '#50527a', '#41436a'); person('isaac', 200, 236, { sit: 1, seat: 13, legs: 'cross', nod: -0.35, h1: [28, -74 + Math.sin(now * 1.2)], h2: [18, -78], breath: Math.sin(now * 1.4) }); });
    },
    oracle({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#2c3260', '#232850'] });
      lens(v, 1, () => { poly([[-1500, 900], [-300, 262], [20, 238], [200, 230], [380, 238], [700, 264], [1900, 900]], '#34365a'); tent(-20, 246, 0.62, 0.7, '#3c3346', '#2b2536'); above(206, 214, p.light, now); rock(300, 240, 0.7, '#50527a', '#41436a'); reb(200, 236, { nod: lerp(0.2, -0.25, cl(p.light * 2)), breath: Math.sin(now) * 0.5 }, now, 1, 0); });
    },
    /** 两个民族从她身边往两边分出去；后来一边低下头 */
    nations({ now, p }) {
      const v = cam(p, now), o = p.out, b = p.bow; wash(['#141036', '#3a2560', '#9a5a6c']); lens(v, 0.12, () => stars(0.9, now)); above(200, 210, 0.55, now);
      lens(v, 1, () => {
        poly([[-1500, 900], [-300, 250], [200, 226], [700, 250], [1900, 900]], '#4a3158');
        for (const d of [-1, 1]) for (let n = 7; n >= 0; n--) { const u = o * (0.16 + n * 0.115), strong = d > 0 ? 1 + 0.32 * b : 1 - 0.2 * b, k = lerp(0.2, 0.74, u) * strong, x = 200 + d * lerp(10, 214, u) + d * 22 * o, y = 232 + (n % 2) * 9 + u * 10; if (u > 0.02) person(d > 0 ? (n % 3 === 1 ? 'woman2' : 'jacob') : n % 3 === 1 ? 'woman' : 'esau', x, y, { k, face: b > 0.4 && d < 0 ? 1 : b > 0.4 ? -1 : d, step: o < 0.97 ? now * 5 + n : null, lean: d < 0 ? 0.75 * b : 0, nod: d < 0 ? 0.3 * b : 0, h1: d < 0 && b > 0.4 ? [38, -40] : undefined }); }
        reb(200, 236, { k: 0.8, nod: 0.1 }, now, 1, 0);
      });
    },
    /** 毯子上两个刚出生的孩子，后一个的手抓着前一个的脚跟 */
    newborn({ now, p }) {
      const v = cam(p, now); room(v, now); lens(v, 1, () => {
        poly([[30, 226], [366, 222], [392, 250], [6, 254]], '#efe2c6'); for (let n = 0; n < 5; n++) limb([[20 + n * 3, 232 + n * 4], [374 + n * 4, 228 + n * 4]], n % 2 ? '#d9c7a0' : '#8fb0b0', 1.6);
        const w = Math.sin(now * 2) * 1.4, red = '#c0653f', fur = '#93401f';
        for (let n = 0; n < 26; n++) { const t = Math.PI + (n / 25) * Math.PI; limb([[262 + Math.cos(t) * 26, 210 + Math.sin(t) * 16], [262 + Math.cos(t + 0.12) * 32, 210 + Math.sin(t + 0.1) * 21]], fur, 2.4); }
        limb([[242, 220], [222, 208], [204, 219 + w * 0.4]], '#a24f30', 11); oval(262, 212, 30, 17, red); for (let n = 0; n < 22; n++) { const x = 240 + (n % 8) * 6 + (n % 3), y = 202 + Math.floor(n / 8) * 7; limb([[x, y], [x - 4, y + 4]], fur, 1.8); }
        limb([[244, 222], [220, 216], [198, 224]], red, 11.5); limb([[198, 224], [193, 214]], red, 8); oval(192.6, 212.4, 4.2, 4.6, red);
        limb([[276, 206], [292, 212 + w], [300, 204 + w]], red, 8.4); oval(302, 202, 17, 16, fur); oval(305, 205, 14, 13, red); poly([[288, 199], [296, 186], [314, 187], [319, 198], [304, 193]], fur);
        if (p.two > 0.02) { const X = lerp(-46, 0, p.two), sk = '#c08a62'; oval(98 + X, 212, 35, 17, '#5f8fae'); limb([[74 + X, 200], [92 + X, 227]], '#c5d6e0', 3); limb([[96 + X, 196], [112 + X, 227]], '#c5d6e0', 3); limb([[126 + X, 214], [158 + X * 0.6, 222], [190 + X * 0.3, 221]], sk, 9); oval(138 + X, 202, 16, 15, '#2a1c1a'); oval(141 + X, 205, 13.4, 12.4, sk); limb([[194 + X * 0.3, 217], [200 + X * 0.3, 219]], sk, 5.4); limb([[193 + X * 0.3, 222], [200 + X * 0.3, 225]], sk, 5.4); }
        oil(346, 228, 1, now);
      });
    },
    arms({ now, p }) {
      const v = cam(p, now); room(v, now); lens(v, 1, () => { const b = Math.sin(now * 1.2) * 1.2; oil(200, 246, 1.2, now); person('isaac', 128, 242, { k: 1.12, sit: 1, seat: 13, legs: 'cross', nod: 0.35, h1: [27, -34], h2: [22, -32] }); bundle(152, 199 + b, 1.15, '#b8653a', '#c0653f', '#93401f'); person('rebekah', 272, 242, { k: 1.12, face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.35, h1: [27, -34], h2: [22, -32] }); put(248, 199 - b, 1.15, () => bundle(0, 0, 1, '#5f8fae', '#c08a62', '#2a1c1a'), 0, -1); });
    },
    /** 以扫在野外追鹿：人和鹿在画面里跑，地往后退 */
    wild({ now, p }) {
      const v = cam(p, now), t = now * 9; sky('dusk', v, now, { sun: [96, 142, 17], hills: null }); lens(v, 0.28, () => ridge(196, 34, '#8a4a5c', 0.012, now * 0.12)); lens(v, 0.5, () => ridge(212, 20, '#6d3a4c', 0.016, now * 0.4));
      lens(v, 1, () => { flat(230, '#9a6a44'); for (let n = 0; n < 16; n++) { const x = 900 - ((((n * 113 + now * 150) % 1800) + 1800) % 1800); if (n % 3) for (const u of [-5, 0, 5]) limb([[x + u * 0.5, 244 + (n % 4) * 8], [x + u, 232 + (n % 4) * 8]], '#b8944e', 2.4); else rock(x, 246, 0.6, '#84604e', '#6a4c40'); } deer(300, 238, 1.05, t); const x = 132, h = [36, -78]; limb([[x - 17, 150], [x - 10, 184]], '#5b3a2a', 9); limb([[x - 21, 141], [x - 18, 152]], '#e8dcc0', 2); limb([[x - 16, 139], [x - 15, 151]], '#e8dcc0', 2); person('esau', x, 240, { k: 1.05, lean: 0.36, nod: -0.2, step: t * 0.8, h1: h, h2: [-20, -56] }); const [hx, hy] = hand(x, 240, { k: 1.05, lean: 0.36 }, h); heldBow(hx, hy, 74); S.dust(246, now * 3, 0.14); });
    },
    meal({ now, p }) {
      const v = cam(p, now); room(v, now); lens(v, 1, () => {
        const q = { sit: 1, seat: 13, legs: 'cross' }, b = Math.sin(now * 1.6) * 2; oval(200, 246, 60, 11, '#c9a878'); oval(200, 245, 54, 8.6, '#e3cb9c'); oval(178, 240, 15, 6, '#8a4a2c'); limb([[164, 238], [153, 233]], '#f2e6cc', 4); oval(222, 240, 13, 4.6, '#e3b878'); oval(222, 236, 12, 4, '#efce98'); glow(200, 180, 150, 0.35, '255,196,110');
        limb([[200, -120], [200, 104]], '#3a2630', 1.6); oil(198, 116, 1.3, now);
        person('isaac', 78, 243, { ...q, h1: [30, -44], nod: 0.1 }); person('esau', 134, 246, { ...q, h1: [30, -34 + b], nod: 0.12 }); oval(112, 198, 0.1, 0.1, '#000'); person('rebekah', 322, 243, { ...q, face: -1, h1: [30, -44], nod: 0.1 }); person('jacob', 266, 246, { ...q, face: -1, h1: [30, -34 - b], nod: 0.12 });
      });
    },
  };
  function hillside(v, now, f) {
    sky('dusk', v, now, { sun: [70, 130, 16], hills: ['#8a5a70', '#6c4660'] });
    lens(v, 1, () => { poly([[-20, 230], [40, 150], [96, 118], [150, 62], [236, 40], [330, 52], [404, 96], [470, 128], [560, 230]], '#9a7a68'); poly([[330, 52], [404, 96], [470, 128], [560, 230], [360, 230], [388, 130]], '#836656'); for (const [a, b, c, d] of [[120, 110, 160, 104], [180, 84, 236, 78], [300, 84, 340, 92], [92, 160, 130, 156], [150, 142, 176, 138]]) limb([[a, b], [c, d]], '#826453', 3); tree(6, 232, 1.25, '#5a6a48', '#48583c'); ground(228, '#a87a52', '#936844', '#7a7444'); g.beginPath(); g.moveTo(212, 234); g.lineTo(212, 178); g.quadraticCurveTo(214, 142, 250, 142); g.quadraticCurveTo(288, 142, 290, 178); g.lineTo(290, 234); g.closePath(); g.fillStyle = '#2a1c22'; g.fill(); f(); });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
