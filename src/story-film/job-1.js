// 《约伯记》第 1 章，「讲成故事」的写法：约伯为儿女担心的那句话，在他看不见的地方被人拿来说他；一天之内四个人跑来报信，他撕了袍，俯伏在地。
// 地上和天上两套布景：天上没有地平线，光在上、云在下，从云缝里看得见约伯的小山坡。报信的人从右边来，大儿子的家在右边远处的小山上。
// 死人不画：倒下的犁、空了的山坡、散开的脚印、塌下来的房子。人物长相与共用布景在 job-stage.js。p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { GIRLS, SONS, jobStage } from './job-stage.js';

const C0 = { cx: 200, cy: 150, z: 1 }, at = (cx, cy, z, o) => ({ cx, cy, z, ...o });
const ALTAR = { ...C0, fire: 0, n: 0, day: 0 }, HEAVEN = { ...C0, gap: 0, light: 1, sx: 520, sy: 110, sa: 0 };
const START = {
  hill: { ...C0, near: 0 }, herds: C0, honor: C0, pure: C0, file: C0,
  houses: { ...C0, h: 0 }, feast: C0, wash: C0, light: ALTAR, count: { ...ALTAR, fire: 1 }, worry: C0,
  heaven: { ...at(200, 206, 1.3), gap: 1, light: 0.5, sx: 560, sy: 130, sa: 0 }, heaven2: { ...HEAVEN, sx: 268, sy: 158, sa: 1 }, silent: { ...HEAVEN, sx: 278, sy: 160, sa: 1, gap: 0 }, roam: { ...C0, u: 0 },
  hedge: { ...at(200, 170, 1.15), dim: 0, near: 0 }, eve: C0,
  eldest: C0, porch: { ...C0, r: 0 }, field: C0, raid: C0,
  porch2: { ...C0, r: 0.35 }, fire: C0, porch3: { ...C0, r: 0.45, up: 0 }, camels: C0, look: { ...C0, r: 0, storm: 0.2 },
  look2: { ...C0, r: 0, storm: 0.6 }, feast2: at(200, 170, 1.2), gale: { ...at(220, 176, 1.25), w: 0 }, fall: C0, four: C0,
  tear: at(170, 165, 1.4), ash: C0, bow: { ...C0, up: 0 }, gone: { ...C0, full: 1 }, bowFoe: { ...C0, foe: 0 }, bless: { ...C0, up: 1 }, still: C0, night: at(190, 170, 1.3),
};
export const BEATS = chain(START, [
  ['牲口已经站满了山坡', 'hill', 8, at(210, 140, 0.9)],
  ['乌斯地有一个人，名叫约伯', 'hill', 7, at(122, 196, 2.1, { near: 1 })],
  ['七千只羊往坡上走', 'herds', 9, at(214, 142, 0.86)],
  ['这个人最有地位', 'honor', 7, at(196, 176, 1.45)],
  ['可是书上先说的，是另一件事', 'pure', 8, at(206, 150, 1.25)],
  ['他听脚步声就知道是哪一个', 'file', 9, at(236, 176, 1.16)],
  ['他们轮流摆宴席', 'houses', 8, at(196, 160, 1.02, { h: 1 })],
  ['十个人坐在一起吃喝', 'feast', 9, at(200, 172, 1)],
  ['让他们洁净自己', 'wash', 7, at(196, 176, 1.55)],
  ['那天，天还黑着，他就起来了', 'light', 8, at(196, 176, 1.25, { fire: 1 })],
  ['一份给老大，一份给老二', 'count', 9, at(200, 200, 1.12, { n: 9 })],
  ['也许我的儿女犯了罪', 'count', 7, at(158, 158, 2.4)],
  ['他只是担心', 'worry', 7, at(236, 154, 1.1)],
  ['第十份烧完，太阳出来了', 'count', 8, at(204, 172, 0.98, { n: 10, day: 1 })],
  ['在约伯看不见的地方', 'heaven', 9, at(200, 146, 0.98, { light: 1, gap: 0.6 })],
  ['撒旦也来到他们中间', 'heaven', 7, at(222, 142, 1.12, { gap: 0, sx: 270, sy: 156, sa: 1 })],
  ['「你从哪里来？」耶和华问', 'heaven', 6, at(236, 118, 1.35, { light: 1.15 })],
  ['来来回回地走了一趟', 'roam', 9, at(200, 150, 0.95, { u: 1 })],
  ['你留意过我的仆人约伯没有', 'heaven2', 8, at(204, 170, 0.98, { gap: 1 })],
  ['看一只小羊的脚', 'heaven2', 8, at(200, 232, 3)],
  ['难道是没有缘故的吗', 'silent', 7, at(262, 146, 1.75)],
  ['耶和华在约伯四周围起了篱笆', 'hedge', 9, at(200, 196, 0.92)],
  ['碰一碰他所有的一切', 'hedge', 7, at(300, 214, 1.7, { near: 1 })],
  ['现在，这句话说的是他自己', 'hedge', 7, at(196, 206, 2.2)],
  ['他所有的一切都在你手里', 'hedge', 9, at(200, 200, 0.98, { near: 0, dim: 1 })],
  ['耶和华为什么这样回答', 'silent', 7, at(206, 142, 0.9)],
  ['撒旦就从耶和华面前出去了', 'silent', 8, at(208, 172, 1.05, { sx: 206, sy: 262, sa: 0.85, gap: 0.8 })],
  ['约伯赶着最后几只羊', 'eve', 9, at(206, 160, 1.12)],
  ['又轮到在大哥家摆宴席', 'eldest', 8, at(200, 160, 1.02)],
  ['约伯在自己家门口坐着', 'porch', 8, at(214, 172, 1.18, { r: 0.72 })],
  ['母驴在旁边吃草', 'field', 7, at(200, 176, 1.15)],
  ['示巴人突然冲过来', 'raid', 9, at(206, 168, 0.98)],
  ['这个人还在说话，又来了一个', 'porch2', 6, at(214, 184, 1.5, { r: 1 })],
  ['上帝的火从天上落下来', 'fire', 9, at(200, 146, 0.95)],
  ['约伯站起来，扶住门框', 'porch3', 6, at(202, 176, 1.66, { r: 1, up: 1 })],
  ['迦勒底人分成三队', 'camels', 8, at(204, 168, 0.95)],
  ['同一句话，约伯听了三遍', 'look', 7, at(210, 146, 1.12, { storm: 0.6 })],
  ['第四个人从那个方向跑来', 'look2', 5, at(212, 152, 1.24, { r: 1, storm: 1 })],
  ['你的儿女正在大哥家里吃饭喝酒', 'feast2', 6, at(204, 186, 1.6)],
  ['忽然一阵大风从旷野那边刮来', 'gale', 8, at(206, 116, 0.74, { w: 1 })],
  ['房子塌下来，压在这些年轻人身上', 'fall', 9, at(206, 172, 1.12)],
  ['院子里没有一点声音', 'four', 8, at(210, 170, 1.12)],
  ['约伯抓住自己的外袍，撕开了', 'tear', 9, at(158, 176, 2.1)],
  ['现在，坛上的灰是冷的', 'ash', 9, at(200, 212, 1.3)],
  ['他俯伏在地上敬拜', 'bow', 8, at(210, 190, 1.4)],
  ['我光着身子从母亲的肚子里出来', 'bow', 8, at(206, 196, 2.05, { up: 1 })],
  ['耶和华给的，耶和华又收走了', 'gone', 9, at(208, 144, 0.86, { full: 0 })],
  ['撒旦说过，他一定会咒骂', 'bowFoe', 8, at(240, 182, 1.3, { foe: 1 })],
  ['愿耶和华的名受称颂', 'bless', 8, at(204, 180, 1.85, { up: 2 })],
  ['也没有说上帝做得不对', 'still', 8, at(214, 128, 0.62)],
  ['天黑了，没有人去点灯', 'night', 14, at(200, 154, 0.92)],
]);

const sets = (K) => {
  const { g } = K, S = jobStage(K);
  const { slow, man, dark, ground, torn, bowed, dusty, puff, ox, plough, rider, dot, smoke, thread, offering, yard, hall, heavens, veilclouds, host, foe, hedge, RING, person, poly, limb, box, oval, glow, fade, put, wash, lens, sky, flat, ridge, tent, house, palm, bush, rock, sheep, camel, donkey, jar, altar, staff, blaze, oil, dust } = S;
  const br = (now, o = 0) => Math.sin(now * 1.2 + o) * 0.5;
  /** 约伯家的山坡：full 有牲口 → 0 空了，只剩脚印 */
  const HY = (x) => 226 - 44 * ramp(x, 40, 460) + 6 * Math.sin(x * 0.012);
  const slope = (now, { c = '#8f9a62', d = '#7a8653', full = 1, run = 3, mark = 0 } = {}) => {
    const q = [[-1500, 1100], [-1500, 236]]; for (let x = -700; x <= 1000; x += 20) q.push([x, HY(x)]); q.push([1900, 180], [1900, 1100]); poly(q, c);
    for (let n = 0; n < 40; n++) { const x = -340 + RN[n + 300] * 1080; oval(x, HY(x) + 10 + RN[n + 340] * 90, 14, 2, d); }
    if (mark > 0.02) for (let n = 0; n < 150; n++) { const x = -340 + RN[n] * 1080, w = RN[(n * 3 + 7) % 600]; limb([[x, HY(x) + 8 + w * 86], [x + 4, HY(x) + 7 + w * 86]], `rgba(70,50,40,${0.34 * mark})`, 1.8); }
    fade(full, () => {
      for (let n = 0; n < 9; n++) camel(-250 + n * 98 + ((now * run) % 30), HY(-250 + n * 98) + 2, 0.36 + RN[n] * 0.05, now + n, { go: run > 4 });
      for (let n = 0; n < 150; n++) { const w = n / 150, x = -380 + (((RN[n] * 1140 + now * run * (0.6 + w)) % 1140) + 1140) % 1140; dot(x, HY(x) + 9 + w * 74, 0.55 + w * 0.8, n % 9 ? (n % 3 ? '#f2ead9' : '#e4d8c0') : '#8d7463'); }
    });
  };
  const child = (n) => (n < 7 ? SONS[n] : GIRLS[n - 7]);
  /** 云缝里往下看见的山坡和约伯 */
  const below = (now) => {
    box(40, 170, 330, 130, '#b9b47a'); poly([[40, 236], [110, 214], [190, 224], [270, 206], [370, 226], [370, 320], [40, 320]], '#97a263'); poly([[40, 262], [130, 246], [230, 254], [370, 240], [370, 320], [40, 320]], '#84915a');
    for (let n = 0; n < 20; n++) dot(84 + RN[n + 5] * 240, 222 + n * 2.6, 0.32 + n * 0.008); house(118, 226, 0.26); house(134, 228, 0.2);
    sheep(214, 251, 0.62, now, '#f7f0e0', -1); person('job', 186, 252, { k: 0.37, lean: 0.95 + Math.sin(now * 0.7) * 0.03, nod: 0.2, h1: [44, -24], h2: [40, -14] }); sheep(236, 247, 0.44, now + 2); sheep(160, 249, 0.42, now + 4);
  };
  const doorJob = (now, o = {}) => man('job', 128, 240, { h2: [-19, -84], breath: br(now), ...o });
  const messenger = (w, x, y, now, o = {}) => dusty(w, x, y, { face: -1, breath: Math.sin(now * 3.4 + x) * 1.2, ...o });
  /** 路上跑过来的人：r 0 在远处 → 1 到跟前 (x, y) */
  const runner = (w, r, x, y, now, go) => { const u = r * r * 0.55 + r * 0.45, k = lerp(0.24, 1, u), X = lerp(334, x, u), Y = lerp(211, y, u); if (go) puff(X, Y, k, now, -1); if (go) dusty(w, X, Y, { face: -1, k, step: now * 11, lean: 0.24, h1: [24, -66 + Math.sin(now * 11) * 7], h2: [-14, -54 - Math.sin(now * 11) * 7] }); else messenger(w, X, Y, now, { k, lean: 0.42, nod: -0.2, h1: [15, -38], h2: [30, -58] }); };
  const yardsky = (kind, v, now, o = {}) => sky(kind, v, now, { sun: null, hills: ['#a99a94', '#8f7f78'], y: 206, ...o });
  /** 宴席：长桌，后面坐六个，两头各两个 */
  const SEATS = [['son3', 40, 247, 1, 1], ['girl3', 78, 251, 1, 1], ['son7', 322, 251, -1, 1], ['son6', 361, 247, -1, 1], ['son1', 112, 229, 1, 0], ['girl1', 147, 227, 1, 0], ['son2', 183, 227, 1, 0], ['son4', 219, 227, -1, 0], ['girl2', 255, 227, -1, 0], ['son5', 291, 229, -1, 0]];
  const banquet = (v, now, s, wind = 0) => {
    wash(['#4a3038', '#6b4540', '#8a5c48']); const W = Math.sin(now * 5) * wind;
    lens(v, 0.85, () => { box(-1600, 40, 3600, 176, '#b98d62'); for (let n = 0; n < 60; n++) box(-500 + RN[n] * 1400, 50 + RN[n + 60] * 150, 26, 4, 'rgba(110,70,46,.2)', 2); box(-1600, 28, 3600, 16, '#6b4530'); for (let n = 0; n < 24; n++) box(-600 + n * 68, 18, 14, 12, '#7a5236'); for (const x of [58, 300]) { box(x, 78, 44, 60, '#3c3358'); box(x + 3, 81, 38, 54, wind ? '#6a5a5c' : '#4a4676'); limb([[x - 5, 76], [x + 49, 76]], '#7a5236', 6); poly([[x + 2, 78], [x + 14, 78], [x + 12 + 30 * wind + W * 9, 138 - 14 * wind], [x + 1 + 26 * wind + W * 8, 141 - 14 * wind]], '#c96a4c'); } for (const x of [-120, 200, 520]) { limb([[x, 28], [x + W * 5, 84]], '#4a3427', 2); oil(x + W * 5, 96, 1.1, now, wind ? 0.45 + 0.3 * Math.sin(now * 9) : 1); } });
    lens(v, 1, () => {
      flat(214, '#9a6a4e'); poly([[-300, 262], [-240, 216], [640, 216], [700, 262]], '#a8443f'); for (let n = 0; n < 24; n++) limb([[-240 + n * 40, 224], [-226 + n * 40, 224]], '#f0c46a', 2.4); glow(200, 180, 210, 0.4);
      const eat = (w, x, y, f, n) => { const c = Math.sin(now * 0.9 + n * 1.7), up = n % 3 === 0 ? cl(c * 2) : 0; oval(x, y + 2, 22, 4, 'rgba(50,20,30,.25)'); person(w, x, y, { k: 0.86, face: f, sit: 1, seat: 11, legs: 'cross', lean: 0.06 + 0.05 * c, nod: n % 3 === 1 ? -0.12 : 0.05, breath: br(now, n), h1: [lerp(28, 17, up), lerp(-32, -66, up)], h2: n % 2 ? [24, -46 + c * 4] : null }); if (n % 3 === 0) { const hx = x + f * 0.86 * lerp(30, 19, up), hy = y + 0.86 * lerp(-36, -70, up); poly([[hx - 4, hy - 5], [hx + 4, hy - 5], [hx + 2.6, hy + 4], [hx - 2.6, hy + 4]], '#e0a85a'); } };
      SEATS.slice(4).forEach(([w, x, y, f], n) => eat(w, x, y, f, n + 1)); box(98, 226, 206, 9, '#8a5a38', 3); box(98, 233, 206, 12, '#6b4229', 3); for (const x of [110, 288]) box(x, 240, 8, 11, '#5a3622');
      for (let n = 0; n < 6; n++) { const x = 120 + n * 32.5; oval(x, 225, 11, 3.6, n % 2 ? '#e9d3a6' : '#c97a4c'); if (n % 2) for (const u of [-4, 0, 4]) oval(x + u, 222.4, 2.6, 2.6, '#8a3f5a'); else oval(x, 222, 7, 3, '#f0d6a0'); } jar(214, 228, 0.7); jar(168, 228, 0.6, '#a85f3a'); if (wind) poly([[250, 226], [266, 220], [268, 226]], '#c97a4c');
      SEATS.slice(0, 4).forEach(([w, x, y, f], n) => eat(w, x, y, f, n + 7));
    });
    if (wind) for (let n = 0; n < 26; n++) { const u = (((now * 0.9 + RN[n]) % 1) + 1) % 1; limb([[-200 + u * 800, 60 + RN[n + 30] * 190], [-176 + u * 800, 62 + RN[n + 30] * 190]], 'rgba(240,214,170,.4)', 1.6); }
  };
  /** 俯伏的地方：坛（冷的）在左，家在右，暗下去的黄昏 */
  const mourn = (v, now, { c = ['#3d3a58', '#70586c', '#a8807a', '#c09a88'], g0 = '#8a7468', ten = 0 } = {}) => { wash(c); lens(v, 0.28, () => ridge(196, 26, '#6d5c6c', 0.011, 1)); lens(v, 0.45, () => ridge(204, 15, '#645464', 0.017, 4)); lens(v, 1, () => { ground(212, g0, 'rgba(50,34,44,.2)', 90); box(318, 128, 420, 96, '#8d7768'); box(312, 121, 440, 10, '#75614f', 2); box(352, 158, 30, 66, '#2a2230'); box(430, 160, 20, 22, '#2a2230', 1); altar(76, 228, 1.1, now, 0); poly([[56, 190], [66, 184], [82, 185], [96, 190]], '#9a9aa2'); }); };
  /** 大风：从左边旷野压过来的一堵沙墙，w 0 → 1 走过来 */
  const wall = (v, now, X, a = 1, C = ['#a87c58', '#7e573f', '#573a32', '#3a2829']) => lens(v, 1, () => C.forEach((c, m) => { const q = [[-1900, 290], [-1900, -1000]]; for (let i = 0; i <= 60; i++) { const y = -760 + i * 17.5, h = 250 - y, b = Math.abs(Math.sin(y * 0.031 + m * 1.7 + now * 0.5)) * 34 + Math.sin(y * 0.083 - now * 1.6 + m) * 9; q.push([X - m * 62 + Math.min(h, 330) * 0.62 + b, y]); } fade(a * [0.62, 0.72, 0.78, 0.8][m], () => poly(q, c)); }));
  const streaks = (now, a, sp = 1, c = '244,214,166') => { for (let n = 0; n < 54; n++) { const u = (((now * sp * (0.7 + RN[n + 7] * 0.6) + RN[n]) % 1) + 1) % 1, x = -420 + u * 1240, y = -90 + RN[n + 60] * 350, l = 40 + RN[n + 120] * 70; limb([[x, y], [x + l * 0.5, y + Math.sin(n + now * 3) * 4], [x + l, y + 3]], `rgba(${c},${a * Math.sin(Math.PI * u)})`, 1.2 + RN[n + 180] * 2.6); } };

  const hillset = ({ now, p, s, B }) => {
    const h = B.set === 'herds', gone = B.set === 'gone', v = slow(p, now, s), full = p.full ?? 1;
    if (gone) { wash(['#6f7f92', '#a8aaa8', '#cbbfa8']); lens(v, 0.28, () => ridge(190, 28, '#8f8f92', 0.011, 1)); lens(v, 0.45, () => ridge(204, 17, '#84847e', 0.017, 4)); } else sky(h ? 'day' : 'dawn', v, now, { sun: h ? [330, 50, 15] : null, hills: h ? ['#a3a68c', '#8d9670'] : ['#7f6c8c', '#6a5a78'], y: 196 });
    lens(v, 1, () => {
      slope(now, { c: h ? '#a3a765' : gone ? '#9a9478' : '#7f8060', d: h ? '#8d9254' : gone ? '#867f66' : '#6c6d52', full, run: h ? 11 : 1.5, mark: gone ? 1 - full : 0 });
      if (h) { for (let n = 0; n < 4; n++) { ox(20 + n * 92 + now * 2 % 20, 262 + (n % 2) * 5, 0.62, now + n, { go: 0.8, c: n % 2 ? '#a8683c' : '#c99a6a', d: n % 2 ? '#86502c' : '#a87c50' }); } for (let n = 0; n < 5; n++) donkey(-10 + n * 88, 292, 0.72, now + n, { go: 1 }); [['hand', 64, 246], ['hand2', 236, 238], ['hand', 372, 226]].forEach(([w, x, y], n) => { person(w, x, y, { k: 0.5, step: now * 4 + n, h1: [18, -60] }); staff(x + 9, y, 44); }); }
      if (!h) { const y = 238; if (!gone) { house(34, y, 0.95, 0.7); tent(-70, y + 4, 0.8, 0.3); } else { house(34, y, 0.95, 0); tent(-70, y + 4, 0.8, 0); } }
      if (!h && !gone) { man('job', 122, 250, { k: 0.62, h1: [20, -60], breath: br(now) }); staff(134.4, 250, 54); sheep(158, 254, 0.8, now); sheep(182, 250, 0.7, now + 2, '#e4d8c0', 1, 1); sheep(92, 258, 0.78, now + 4, '#f2ead9', -1); }
      if (gone) { box(196, 236, 58, 11, '#8a7a68', 3); box(200, 235, 50, 4, '#5d5450', 2); limb([[286, 246], [318, 250]], '#7a5030', 3); }
    });
    if (!h && !gone) dark(0.12, '30,24,66');
  };
  const feastset = ({ now, p, s, B }) => banquet(slow(p, now, s), now, s, B.set === 'feast2' ? ramp(s, 1.4, 4.5) : 0);
  const altarset = ({ now, p, s, B }) => {
    const v = slow(p, now, s), D = p.day, lit = B.set === 'light', walk = lit ? ramp(s, 0, 2.6) : 1, f = lit ? ramp(s, 3.2, 5.6) : 1;
    sky('night', v, now, { hills: ['#2c3260', '#262a52'], y: 208 }); if (D > 0.01) fade(D, () => sky('dawn', v, now, { sun: [316, 128, 18], hills: ['#a07a90', '#83657c'], y: 208 }));
    lens(v, 1, () => { ground(214, '#4a4560', 'rgba(20,16,40,.25)'); if (D > 0.01) fade(D, () => ground(214, '#b98f6c', 'rgba(100,60,50,.2)'));
      offering(232, 232, now, { fire: lit ? f : 1 - 0.55 * D, n: p.n }); const x = lerp(30, lit ? 172 : 158, walk), tend = lit && f > 0.05 && f < 0.98;
      const o = lit ? (walk < 0.98 ? { step: s * 7, h1: [22, -52], h2: [18, -46] } : { lean: tend ? 0.22 : 0.05, h1: tend ? [36, -74] : [12, -48], h2: tend ? [32, -66] : null }) : D > 0.5 ? { nod: -0.1 } : { lean: 0.1, nod: 0.18, h1: [33, -70], h2: [20, -52] };
      if (lit && s < 2.8) { for (let n = 0; n < 5; n++) limb([[x + 4, 190 - n * 5], [x + 36, 187 - n * 5]], n % 2 ? '#7a5236' : '#96683f', 5); } man('job', x, 238, { ...o, breath: br(now) }); if (!lit && D < 0.5) { limb([[190, 168], [212, 174]], '#7a5236', 4); }
    });
  };
  const sky3 = ({ now, p, s }) => {
    const v = slow(p, now, s); heavens(v, now, { light: p.light, gap: p.gap, lamb: () => below(now) });
    lens(v, 1, () => { host(now); foe(p.sx + Math.sin(now * 0.6) * 9, p.sy + Math.sin(now * 0.9) * 4, lerp(1.15, 0.62, cl((p.sy - 180) / 80)), now, p.sa, p.sy > 180 ? 0.1 : 0.35); }); if (p.z < 1.8) veilclouds(v, now);
  };
  const porch = ({ now, p, s, B }) => {
    const v = slow(p, now, s), m = B.set, r = p.r, go = r < B.p.r - 0.015; yardsky('day', v, now);
    lens(v, 1, () => { yard(now, { son: m === 'four' ? 2 : 1 });
      if (m === 'porch') { man('job', 146, 241, { sit: 1, seat: 14, nod: s > 3 ? -0.05 : 0.1, h1: s > 3 ? [20, -34] : null, breath: br(now) }); runner('msg1', r, 226, 246, now, true); }
      if (m === 'porch2') { man('job', 146, 241, { sit: 1, seat: 14, lean: 0.14, h1: [23, -34], breath: br(now) }); messenger('msg1', 206, 245, now, { lean: 0.2, h1: [27, -72 + Math.sin(now * 4) * 5], nod: 0.05 }); runner('msg2', r, 262, 250, now, go); }
      if (m === 'porch3') { const u = p.up; if (u < 0.5) man('job', 146, 241, { sit: 1 - u * 1.4, seat: 14, lean: 0.24, breath: br(now) }); else doorJob(now, { lean: -0.08, nod: 0.04 }); messenger('msg1', 194, 244, now, { nod: 0.35 }); messenger('msg2', 238, 249, now, { lean: 0.16, nod: 0.3, h1: [12, -44] }); runner('msg3', r, 288, 246, now, go); }
      if (m === 'four') { doorJob(now, { nod: 0.12, h1: null }); [['msg1', 206, 244], ['msg2', 246, 249], ['msg3', 286, 245], ['msg4', 328, 250]].forEach(([w, x, y]) => dusty(w, x, y, { face: -1, nod: 0.5, lean: 0.1, breath: br(now, x) })); }
    });
    if (m === 'four') { dark(0.2, '70,52,56'); }
  };
  /** 约伯在前景，望着远处小山上大儿子的家 */
  const lookset = ({ now, p, s, B }) => {
    const v = slow(p, now, s), st = p.storm; yardsky('day', v, now, { hills: ['#a79a92', '#97877c'], y: 190 }); fade(st, () => wash(['#6a5a58', '#a88468', '#d0a676']));
    lens(v, 0.6, () => { for (const [h, c, o] of [[92, '150,110,80', 0.5], [62, '122,84,62', 0.55], [34, '96,66,54', 0.5]]) { const q = [[-1500, 400]]; for (let x = -1500; x <= 1900; x += 14) q.push([x, 204 - h * st * (0.72 + 0.2 * Math.sin(x * 0.012 + h + now * 0.12) + 0.16 * Math.abs(Math.sin(x * 0.034 - now * 0.2 + h)))]); q.push([1900, 400]); poly(q, `rgba(${c},${o * st})`); } });
    lens(v, 1, () => { ground(204, '#c2a072', 'rgba(100,66,42,.18)', 20); poly([[180, 205], [236, 190], [286, 178], [330, 178], [384, 192], [440, 205]], '#b8956a'); poly([[290, 180], [306, 180], [330, 206], [300, 226], [250, 300], [420, 600], [60, 600], [180, 290], [272, 224], [310, 204]], '#dcc194'); house(302, 180, 0.62, 0); palm(334, 181, 0.36, now * (1 + st * 2)); { const h = ramp(st, 0.25, 0.95); for (let n = 0; n < 40; n++) { const w = RN[n + 35]; oval(312 + (RN[n + 5] - 0.5) * 230 * (1 - w * 0.55) + Math.sin(now * 0.8 + n) * 6, 184 - w * 52 * h, 40 + RN[n] * 26, 8 + RN[n + 65] * 8, `rgba(${n % 2 ? '196,154,114' : '176,134,98'},${0.24 * h})`); } }
      if (B.set === 'look2') runner2(p.r, now, p.r < 0.985); });
    lens(v, 1.35, () => { person('job', 104, 330, { k: 1.75, breath: br(now), nod: -0.02 + 0.02 * Math.sin(now * 0.6) }); });
    if (st > 0.5) streaks(now, 0.2 * st, 0.5);
  };
  const runner2 = (r, now, go) => { const k = lerp(0.2, 1.02, r * r), x = lerp(304, 262, r), y = lerp(186, 252, r * r); if (go) { puff(x, y, k, now, -1); dusty('msg4', x, y, { face: -1, k, step: now * 12, lean: 0.28, h1: [24, -70], h2: [-14, -50] }); } else messenger('msg4', x, y, now, { k, lean: 0.36, nod: -0.15, h1: [32, -72], h2: [14, -40] }); };
  const kneel = (x, y, up, now, k = 1) => { if (up < 0.5) bowed(x, y, k, 1, now); else torn(x, y, { k, kneel: 1, lean: up > 1.5 ? -0.04 : 0.12, nod: up > 1.5 ? -0.22 : 0.24, h1: up > 1.5 ? [30, -84 + Math.sin(now * 0.8)] : [32, -52], h2: up > 1.5 ? [22, -92] : [25, -46], breath: br(now) }); };
  const mournset = ({ now, p, s, B }) => {
    const v = slow(p, now, s), m = B.set; mourn(v, now, m === 'still' ? { c: ['#2a2a48', '#4a4260', '#77607a', '#8f7680'], g0: '#6a5a64' } : {});
    lens(v, 1, () => { if (m === 'bowFoe') foe(lerp(470, 306, p.foe) + Math.sin(now * 0.5) * 10, 176, 0.9, now, 0.95 * cl(p.foe * 2), -0.3); kneel(196, 240, p.up ?? 0, now); for (const [x, y] of [[262, 246], [270, 249], [257, 250]]) limb([[x, y], [x + 6, y - 2]], 'rgba(170,162,152,.7)', 1.4); });
  };
  const gale = ({ now, p, s, B }) => {
    const F = B.set === 'fall', v = slow(p, now, F ? 0 : s), f = F ? ramp(s, 0.5, 3.4) * 1.02 : 0, blow = F ? 1 - ramp(s, 3.2, 7) : ramp(p.w, 0.3, 1), jolt = (F ? 1 - ramp(s, 2.6, 4.2) : ramp(p.w, 0.5, 1)); v.cx += Math.sin(now * 31) * 2.2 * jolt; v.cy += Math.sin(now * 37) * 1.6 * jolt;
    wash(['#54505e', '#94786a', '#d3a878']); if (F) fade(1 - 0.5 * ramp(s, 3.5, 7.5), () => wash(['#3a2829', '#6b4a3c', '#a87c58'])); lens(v, 0.4, () => ridge(204, 14, '#8a6c56', 0.012, 2)); if (!F) wall(v, now, lerp(-760, 150, p.w) + 10 * Math.sin(now * 0.9));
    lens(v, 1, () => { ground(214, '#b08a60', 'rgba(80,50,36,.22)', 30); put(344, 240, 1, () => palm(0, 0, 1.25, 0), 0.34 * blow + Math.sin(now * 6) * 0.04 * blow);
      if (F) for (let n = 0; n < 9; n++) { const u = ramp(s, 1.2 + RN[n] * 0.6, 5); oval(200 + (n - 4) * 46 * (0.6 + u), 232 - u * 34 * RN[n + 9], 40 + u * 44, 18 + u * 26, `rgba(214,180,138,${0.62 * (1 - ramp(s, 2.6, 7.6)) * cl(u * 5)})`); }
      hall(196, 244, 1.28, { fall: f, sway: F ? 0 : Math.sin(now * 19) * 0.018 * blow + 0.05 * blow, lit: F ? 0 : 1 - blow });
      // 四股风分别撞在四个角上
      if (!F && blow > 0.02) [[74, 108], [74, 238], [378, 92], [326, 236]].forEach(([x, y], m) => { for (let n = 0; n < 5; n++) { const u = (((now * 1.5 + n / 5 + m * 0.23) % 1) + 1) % 1, a = Math.sin(Math.PI * u) * blow, q = []; for (let i = 0; i <= 7; i++) { const w = cl(u * 1.25 - 0.25 + i * 0.045); q.push([lerp(x - 330, x, w), y + Math.sin(w * 7 + n + m) * 15 * (1 - w) + (n - 2) * 7 * (1 - w)]); } limb(q, `rgba(255,236,200,${0.9 * a})`, 7 - n * 0.8); } for (let n = 0; n < 6; n++) { const u = (((now * 2 + n / 6 + m * 0.3) % 1) + 1) % 1, a = -2.4 + n * 0.55; oval(x + Math.cos(a) * u * 44, y + Math.sin(a) * u * 38, 5 + u * 17, 4 + u * 13, `rgba(240,212,168,${0.7 * (1 - u) * blow})`); } });
      if (F) for (let n = 0; n < 7; n++) smoke(110 + n * 32, 226, 90, now + n, 0.13 * ramp(s, 3, 6), '222,196,160', 0.8);
    });
    if (blow > 0.02) { if (!F) lens(v, 1, () => { for (let n = 0; n < 15; n++) oval(-330 + n * 44 + Math.sin(now * 1.6 + n) * 16 - (1 - blow) * 300, 250 + RN[n] * 16, 66, 20 + RN[n + 8] * 16, `rgba(190,148,106,${0.4 * blow})`); }); streaks(now, 0.62 * blow, 1.4); for (let n = 0; n < 16; n++) { const u = (((now * 0.9 + RN[n + 3]) % 1) + 1) % 1; put(-300 + u * 1050, 20 + RN[n + 40] * 210 - Math.sin(u * 5) * 20, 1, () => box(-7, -2, 14, 4, n % 2 ? '#6b4530' : '#8a6a44', 1), now * 7 + n); } }
  };

  return {
    hill: hillset, herds: hillset, gone: hillset, feast: feastset, feast2: feastset, light: altarset, count: altarset, heaven: sky3, heaven2: sky3, silent: sky3,
    porch, porch2: porch, porch3: porch, four: porch, look: lookset, look2: lookset, bow: mournset, bowFoe: mournset, bless: mournset, still: mournset, gale, fall: gale,
    /** 东方各族的人向约伯行礼 */
    honor({ now, p, s }) {
      const v = slow(p, now, s); sky('day', v, now, { sun: [70, 40, 15], hills: ['#b0a48c', '#9a9270'], y: 200 });
      lens(v, 1, () => { ground(214, '#c4aa72'); tent(20, 230, 1.7, 0); tent(-150, 226, 1.3, 0); for (const [x, y, k] of [[398, 226, 0.8], [330, 220, 0.66], [470, 232, 0.9]]) camel(x, y, k, now + x, { face: -1, load: 1 }); const b = 0.3 + 0.12 * Math.sin(now * 0.7); man('job', 132, 244, { h1: [27, -62], breath: br(now) }); man('east1', 208, 246, { face: -1, lean: b, nod: 0.25, h1: [11, -62] }); man('east2', 254, 243, { face: -1, lean: b * 0.8, nod: 0.2, h1: [11, -62] }); man('east3', 300, 247, { face: -1, lean: 0.12, h1: [11, -62] }); man('hand2', 78, 242, { h1: [16, -48] }); });
    },
    /** 一个人站在高处，举着手 */
    pure({ now, p, s }) {
      const v = slow(p, now, s); sky('dawn', v, now, { sun: [306, 122, 17], hills: ['#94748c', '#7a627c'], y: 214 });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 330], [-100, 292], [70, 246], [150, 236], [262, 236], [350, 254], [560, 300], [1900, 340], [1900, 900]], '#7a6a58'); for (let n = 0; n < 16; n++) oval(60 + RN[n] * 290, 250 + RN[n + 20] * 40, 13, 2, 'rgba(50,34,40,.22)'); rock(120, 243, 0.8, '#8f7a68', '#6f5d50'); bush(300, 250, 0.8, '#66704e'); man('job', 200, 240, { nod: -0.28, h1: [24, -96 + Math.sin(now * 0.8)], h2: [14, -100], breath: br(now) }); });
    },
    /** 十个儿女从门外走过；七个儿子、三个女儿 */
    file({ now, p, s, B }) {
      const v = slow(p, now, s), go = s < B.dur - 1.2, d = Math.min(s, B.dur - 1.2) * 7; yardsky('day', v, now);
      lens(v, 1, () => { yard(now, { son: 0 }); man('job', 146, 241, { sit: 1, seat: 14, nod: -0.06, h1: [18, -26], breath: br(now) }); ['son1', 'son2', 'girl1', 'son3', 'son4', 'girl2', 'son5', 'son6', 'girl3', 'son7'].forEach((w, n) => man(w, 326 - n * 21 + d * 0.9, 230 + (n % 2) * 17, { k: 0.66 + (n % 2) * 0.05, step: go ? s * 5 + n * 1.3 : null, face: go || n % 3 ? 1 : -1, breath: br(now, n) })); });
    },
    /** 七座房子，灯从这一家移到下一家 */
    houses({ now, p, s }) {
      const v = slow(p, now, s), h = ramp(s, 2.4, 5.4); sky('dusk', v, now, { sun: null, hills: ['#7a4f6e', '#5f4262'], y: 200 });
      lens(v, 1, () => { ground(212, '#7f5a5c', 'rgba(40,20,44,.22)'); poly([[-900, 246], [1300, 246], [1300, 266], [-900, 266]], '#a07a6c');
        [[16, 236, 0.86], [80, 226, 0.76], [138, 238, 0.9], [204, 226, 0.78], [262, 238, 0.88], [324, 226, 0.76], [384, 237, 0.88]].forEach(([x, y, k], n) => house(x, y, k, n === 2 ? 1 - h : n === 4 ? h : 0, ['#c9a98c', '#bd9a80', '#d0b090'][n % 3], '#94745f')); palm(174, 238, 0.7, now); palm(426, 240, 0.9, now);
        for (let n = 0; n < 6; n++) { const u = cl((s - 0.6 - n * 0.42) / 4), w = [0, 7, 1, 4, 8, 6][n]; if (u < 1 && u > 0) person(child(w), lerp(146, 262, u), 256 + (n % 2) * 4, { k: 0.36, step: s * 7 + n }); }
        if (s > 5) for (let n = 0; n < 2; n++) person(child(n * 7 + 1), 284 + n * 18, 254, { k: 0.36, face: -1 }); });
    },
    /** 约伯派去的仆人倒水，儿女一个个洗手 */
    wash({ now, p, s }) {
      const v = slow(p, now, s); sky('day', v, now, { sun: null, hills: ['#b0a48c', '#9a9270'], y: 200 });
      lens(v, 1, () => { ground(214, '#c4a274'); house(330, 226, 2.2); house(-20, 224, 1.8); man('hand', 162, 246, { lean: 0.1, h1: [28, -72], h2: [24, -62] }); put(194, 178, 0.8, () => jar(0, 14, 1), 1.05); for (let n = 0; n < 6; n++) { const u = (((now * 1.4 + n / 6) % 1) + 1) % 1; oval(208 + u * 3, 182 + u * 44, 1.7, 4, `rgba(190,224,240,${0.9 - u * 0.4})`); } poly([[190, 228], [234, 228], [226, 244], [198, 244]], '#b5693a'); oval(212, 228, 22, 4.6, '#a9d0de'); man('son1', 250, 246, { face: -1, lean: 0.3, nod: 0.2, h1: [38, -54 + Math.sin(now * 3) * 2], h2: [35, -52 - Math.sin(now * 3) * 2] }); man('girl1', 292, 244, { face: -1, h1: [14, -50] }); man('son2', 124, 243, { h1: [12, -46], h2: [16, -48] }); man('girl2', 92, 246, { nod: 0.08 }); });
    },
    /** 坛边的约伯，望着远处儿女们黑着灯的房子 */
    worry({ now, p, s }) {
      const v = slow(p, now, s); sky('night', v, now, { hills: ['#2c3260', '#262a52'], y: 206 });
      lens(v, 1, () => { ground(216, '#433f5c', 'rgba(20,16,40,.25)'); poly([[150, 218], [220, 200], [300, 192], [420, 196], [900, 206], [900, 230], [150, 230]], '#363455'); [[232, 203, 0.4], [258, 199, 0.44], [286, 196, 0.42], [314, 195, 0.46], [342, 196, 0.42], [370, 197, 0.45], [398, 199, 0.4]].forEach(([x, y, k]) => house(x, y, k, 0, '#5a5676', '#474364')); altar(40, 238, 1.3, now, 34); glow(110, 200, 110, 0.4, '255,170,90'); man('job', 116, 244, { nod: 0.04 + Math.sin(now * 0.5) * 0.02, h1: [17, -64], h2: [14, -60], breath: br(now) }); });
    },
    /** 影子在地上来来回回 */
    roam({ now, p, s }) {
      const v = slow(p, now, s), x = 200 + Math.sin(s * 1.25 - 1.4) * 150, y = 146 + Math.sin(now * 0.8) * 7; wash(['#1d2444', '#3f4a70', '#7d7f94']);
      lens(v, 0.5, () => { ridge(150, 34, '#5a6080', 0.011, 1); ridge(170, 22, '#4e5472', 0.016, 3); }); lens(v, 1, () => { flat(186, '#5c5a68'); poly([[-900, 230], [-100, 214], [120, 224], [300, 206], [520, 218], [1300, 206], [1300, 900], [-900, 900]], '#524f60'); limb([[-600, 268], [-60, 250], [90, 240], [210, 246], [340, 232], [900, 240]], '#7a7484', 7);
        [[34, 218, 0.5], [58, 222, 0.56], [84, 219, 0.48], [196, 226, 0.55], [222, 223, 0.5], [318, 212, 0.5], [344, 215, 0.56], [370, 212, 0.48]].forEach(([hx, hy, k]) => house(hx, hy, k, 0.9 * ramp(Math.abs(hx - x), 26, 74), '#8a8494', '#6e687a')); palm(140, 226, 0.5, now); palm(270, 218, 0.46, now); for (let n = 0; n < 9; n++) dot(120 + n * 15 + RN[n] * 8, 250 + RN[n + 9] * 14, 0.6, '#b9b6c0'); oval(x, 226, 84, 17, 'rgba(26,32,58,.5)'); foe(x, y, 1.1, now, 1, Math.cos(s * 1.25 - 1.4) > 0 ? 0.5 : -0.5); });
    },
    /** 篱笆围着约伯、他的家和他所有的一切 */
    hedge({ now, p, s }) {
      const v = slow(p, now, 0), D = p.dim, a = lerp(now * 0.42, 0.42 + Math.sin(now * 0.7) * 0.12, cl(p.near * 1.4)), r = lerp(1.17, 1.02, p.near), fx = RING.x + Math.cos(a) * RING.rx * r, fy = RING.y + Math.sin(a) * RING.ry * r - 20; wash(['#272a50', '#4b4a78', '#86749a']); lens(v, 0.4, () => { ridge(150, 24, '#4b4870', 0.012, 2); });
      lens(v, 1, () => { flat(152, '#5a5676'); oval(200, 216, 196, 66, D < 0.5 ? '#8f9068' : '#77766c'); fade(1 - D, () => oval(200, 216, 182, 58, '#a5a673')); const behind = Math.sin(a) < 0, f = () => foe(fx, fy, 0.86, now, 1, 0.3 * (1 - p.near) * Math.sign(Math.sin(a))); if (behind) f(); hedge(now, D, 1);
        house(150, 206, 0.98, 0.8 * (1 - D)); house(96, 200, 0.72, 0.6 * (1 - D)); tent(248, 200, 0.62, 0.6 * (1 - D)); for (const [x, y, k] of [[300, 210, 0.42], [326, 216, 0.44], [286, 222, 0.42]]) camel(x, y, k, now + x, { face: x > 310 ? -1 : 1 }); for (const [x, y] of [[62, 222], [84, 232]]) ox(x, y, 0.46, now); donkey(106, 244, 0.5, now); donkey(134, 252, 0.52, now, { face: -1 }); [['son1', 112, 212], ['girl1', 124, 214], ['son4', 136, 212], ['girl3', 148, 214]].forEach(([w, x, y], n) => person(w, x, y, { k: 0.34, face: n % 2 ? -1 : 1 })); for (let n = 0; n < 15; n++) dot(232 + RN[n + 2] * 92, 236 + n * 1.7, 0.72); altar(232, 230, 0.5, now, 10);
        if (D > 0.02) { fade(D, () => { dark(0.36, '24,26,56'); g.save(); g.translate(192, 235); g.scale(1, 0.34); glow(0, 0, 54, 1, '255,226,150'); g.restore(); for (let n = 0; n < 18; n++) { const t = (n / 18) * Math.PI * 2; oval(192 + Math.cos(t) * 25, 236 + Math.sin(t) * 7.5, 1.8, 1.5, `rgba(255,240,186,${0.7 + 0.3 * Math.sin(now * 2 + n)})`); } }); }
        person('job', 192, 237, { k: 0.56, lean: 0.12, nod: 0.12, h1: [27, -56], breath: br(now) }); hedge(now, D, 0); if (!behind) f(); });
    },
    /** 天快黑，约伯赶羊回家 */
    eve({ now, p, s, B }) {
      const v = slow(p, now, s), go = s < B.dur - 0.6, x = 286 - Math.min(s, B.dur - 0.6) * 9; sky('dusk', v, now, { sun: null, hills: ['#7a4f6e', '#5f4262'], y: 196 });
      lens(v, 0.6, () => { const fx = 400 - s * 10; foe(fx, 162, 0.62, now, 0.8, -0.6); });
      lens(v, 1, () => { ground(214, '#7d5c5a', 'rgba(40,20,44,.22)'); poly([[-60, 238], [500, 246], [1300, 240], [1300, 262], [500, 264], [-60, 252]], '#9f7a6a'); house(34, 236, 1.7, 0.8); tent(-120, 236, 1.2, 0.5); for (let n = 0; n < 5; n++) sheep(x - 118 + n * 25, 249 + (n % 2) * 8, 0.92, go ? now * 3 : now, n === 3 ? '#8d7463' : '#efe2cc', -1); man('job', x + 22, 252, { face: -1, step: go ? s * 3.4 : null, nod: 0.12, h1: [19, -58] }); staff(x + 3, 252, 86, 1); });
    },
    /** 大儿子的家，在旷野边上 */
    eldest({ now, p, s, B }) {
      const v = slow(p, now, s), d = Math.min(s, B.dur - 1) * 8, go = s < B.dur - 1; sky('day', v, now, { sun: null, hills: ['#c2a88c', '#b0926e'], y: 206 });
      lens(v, 1, () => { ground(214, '#ccab78'); poly([[-900, 250], [170, 246], [226, 246], [330, 262], [1300, 270], [1300, 290], [200, 276], [-900, 268]], '#e2ca9c'); hall(210, 240, 1.15, { lit: 1 }); palm(352, 240, 1.2, now); bush(30, 238, 0.7, '#8f8a5a'); rock(-60, 244, 0.8);
        [['girl1', 0], ['girl2', 1], ['girl3', 2]].forEach(([w, n]) => man(w, 24 + n * 30 + d, 256, { k: 0.66, step: go ? s * 5 + n : null, h1: n === 1 ? [22, -44] : null })); man('son1', 222, 252, { k: 0.68, face: -1, h1: [30, -72], h2: [-8, -44] }); man('son3', 254, 250, { k: 0.66, face: -1, nod: -0.05 }); man('son7', 282, 254, { k: 0.66, face: -1 }); });
    },
    /** 牛在耕地，驴在吃草 */
    field({ now, p, s }) {
      const v = slow(p, now, s), d = s * 3; sky('day', v, now, { sun: [320, 44, 15], hills: ['#a8a488', '#93946c'], y: 200 });
      lens(v, 1, () => { ground(212, '#a07a50'); for (let n = 0; n < 7; n++) limb([[-700, 224 + n * 9], [1100, 224 + n * 9]], n % 2 ? '#8c6840' : '#b38c60', 3); donkey(64, 224, 0.7, now); donkey(330, 222, 0.66, now, { face: -1 }); donkey(368, 226, 0.7, now + 2); ox(190 + d, 242, 0.95, now, { go: 1, c: '#c99a6a', d: '#a87c50' }); ox(182 + d, 250, 1, now + 1, { go: 1 }); plough(96 + d, 252, 1); man('msg1', 60 + d, 252, { lean: 0.22, step: now * 3, h1: [16, -48], h2: [12, -50] }); man('hand', 330, 256, { k: 0.95, face: -1, lean: 0.4, h1: [30, -30], h2: [24, -26] }); });
    },
    /** 示巴人冲过来，把牛和驴赶走；最后只剩倒了的犁和脚印，一个人躲在石头后面 */
    raid({ now, p, s }) {
      const v = slow(p, now, 0), t = s, after = ramp(t, 2.3, 3.3); sky('day', v, now, { sun: null, hills: ['#a8a488', '#93946c'], y: 200 }); dark(0.12, '110,60,30');
      lens(v, 1, () => { ground(212, '#a07a50'); for (let n = 0; n < 7; n++) limb([[-700, 224 + n * 9], [1100, 224 + n * 9]], n % 2 ? '#8c6840' : '#b38c60', 3);
        const run = Math.max(0, t - 1) ** 1.6 * 42; if (t < 7) { donkey(60 - run, 226, 0.72, now * 2, { face: -1, go: 1 }); donkey(100 - run * 0.95, 222, 0.7, now * 2 + 1, { face: -1, go: 1 }); ox(150 - run * 0.9, 240, 0.95, now, { face: -1, go: 2 }); ox(196 - run * 0.88, 250, 1, now + 1, { face: -1, go: 2, c: '#c99a6a', d: '#a87c50' }); }
        if (after < 0.98) fade(1 - after, () => { man('hand', 236, 252, { face: -1, lean: 0.1, step: now * 9, h1: [24, -88], h2: [-10, -70] }); man('hand2', 118, 244, { face: -1, k: 0.95, step: now * 9 + 1, h1: [22, -84] }); });
        fade(after, () => { for (let n = 0; n < 70; n++) { const x = -330 + RN[n] * 1060, y = 220 + RN[n + 80] * 60; oval(x, y, 3.4, 1.7, 'rgba(66,42,30,.5)'); oval(x + 5, y + 2.4, 2.6, 1.4, 'rgba(66,42,30,.4)'); } plough(180, 246, 1.05, -0.62); limb([[96, 250], [142, 243]], '#8a5a34', 3); });
        for (let n = 0; n < 6; n++) { const x = 560 + n * 74 - t * 208; if (x > -760) { puff(x, 238 + (n % 3) * 8, 1.5, now, -1); rider('sabean', x, 236 + (n % 3) * 9, 0.95, now, { face: -1, on: 'camel', o: n * 1.7 }); } }
        const c = Math.sin(Math.PI * cl((t - 1.8) / 5.4)); for (let n = 0; n < 13; n++) oval(-300 + n * 82 + Math.sin(now + n) * 12 - t * 10, 236 + (n % 3) * 9, 78, 24, `rgba(226,190,140,${0.5 * c})`);
        if (t > 2.6) dusty('msg1', 330, 258, { face: 1, sit: 0.72, seat: 20, lean: 0.62, nod: 0.3, h1: [20, -44], h2: [16, -40], a: ramp(t, 2.6, 4), breath: Math.sin(now * 3) }); rock(306, 262, 1.9, '#a08468', '#80664f'); });
    },
    /** 天上的火落在羊群上；最后山坡空了，烧黑了 */
    fire({ now, p, s }) {
      const v = slow(p, now, 0), hit = ramp(s, 1.2, 2.6), burn = ramp(s, 2, 4.6), end = ramp(s, 5.4, 8.4); wash(['#241a30', '#5a3040', '#a8543c', '#e09050']); lens(v, 0.5, () => { for (let n = 0; n < 14; n++) oval(-420 + n * 96 + Math.sin(now * 0.3 + n) * 12, -20 + (n % 3) * 26, 100, 32, n % 2 ? '#2c2032' : '#3d2838'); if (s < 6) glow(210, 0, 300, 0.8 * hit * (1 - end), '255,190,110'); });
      lens(v, 1, () => { const Y = (x) => 214 - 26 * Math.sin(cl((x + 100) / 640) * Math.PI), q = [[-1500, 900], [-1500, 216]]; for (let x = -200; x <= 640; x += 20) q.push([x, Y(x)]); q.push([1900, 216], [1900, 900]); poly(q, '#7c6a48'); fade(burn, () => poly(q, '#33262c'));
        if (burn < 0.98) fade(1 - burn, () => { for (let n = 0; n < 46; n++) { const x = -60 + RN[n + 14] * 520 + Math.sin(now * 9 + n) * 2 * hit; dot(x, Y(x) + 8 + n * 1.25, 0.75 + n * 0.012); } man('hand2', 120, 232, { k: 0.7, face: 1, nod: -0.3, h1: [20, -92] }); staff(136, 232, 60, 1); });
        const F = [[96, 226, 1.5], [176, 212, 1.2], [250, 232, 1.8], [328, 214, 1.35], [30, 238, 2.0], [292, 252, 2.4], [148, 250, 1.7], [-90, 230, 1.4], [450, 226, 2.1], [560, 238, 1.6]];
        F.forEach(([x, y, t0], n) => { const u = cl((s - t0) / 0.5), o = 1 - ramp(s, t0 + 0.7, t0 + 1.8); if (u > 0 && o > 0.01) { const tx = x + 74, hx = lerp(tx, x, u), hy = lerp(-240, y, u); const L = (m, w) => { const l = [], e = []; for (let i = 0; i <= 8; i++) { const k = i / 8, z = w * k ** 1.5 * (1 + 0.24 * Math.sin(i * 2.6 + now * 16 + n)), X = lerp(tx + 14, hx, k) + Math.sin(i * 1.7 + n) * 4 * (1 - k), Y1 = lerp(hy - 330 * m, hy, k); l.push([X - z, Y1]); e.push([X + z, Y1]); } return [...l, [hx, hy + w * 0.7], ...e.reverse()]; }; poly(L(1, 19), `rgba(232,96,44,${0.7 * o})`); poly(L(0.8, 12), `rgba(250,164,72,${0.9 * o})`); poly(L(0.55, 6), `rgba(255,240,200,${o})`); } const b = ramp(s, t0 + 0.4, t0 + 1.4) * lerp(1, n % 2 ? 0.16 : 0.34, end); if (b > 0.02) blaze(x, y + 2, 30 + 34 * b, 74 * b, now + n); });
        if (end > 0.02) { for (let n = 0; n < 5; n++) smoke(40 + n * 78, 222, 150, now + n * 3, 0.24 * end, '60,48,56', 1.2); limb([[176, 246], [226, 238]], '#8a5a34', 3); limb([[226, 238], [233, 233], [231, 227]], '#8a5a34', 3); for (let n = 0; n < 30; n++) { const x = -60 + RN[n + 14] * 520; oval(x, Y(x) + 10 + n * 1.6, 1.6, 1.2, `rgba(255,${130 + (n % 4) * 20},70,${end * (0.5 + 0.4 * Math.sin(now * 2 + n))})`); } }
        if (s > 2.6) dusty('msg2', 356, 262, { face: 1, sit: 0.72, seat: 20, lean: 0.66, nod: 0.35, h1: [14, -74], h2: [10, -70], a: ramp(s, 2.6, 4), breath: Math.sin(now * 3) }); });
    },
    /** 三队人从三面冲向骆驼；最后三道脚印并成一道，往天边去了 */
    camels({ now, p, s }) {
      const v = slow(p, now, 0), t = s, on = ramp(t, 0, 2.6), off = ramp(t, 3.4, 5.2), gone = ramp(t, 4.2, 6); sky('noon', v, now, { sun: null, hills: ['#c9ab88', '#b8946c'], y: 172 }); dark(0.1, '120,60,30');
      lens(v, 1, () => { ground(176, '#d0a870', 'rgba(120,76,44,.18)', 10);
        fade(gone, () => { const T = (a) => { for (let m = 0; m < a.length - 1; m++) { const N = Math.round(Math.abs(a[m + 1][0] - a[m][0]) / 4) + 8; for (let n = 0; n < N; n++) { const u = n / N, x = lerp(a[m][0], a[m + 1][0], u) + (RN[n + m * 40] - 0.5) * 16, y = lerp(a[m][1], a[m + 1][1], u) + (RN[n + m * 40 + 200] - 0.5) * 26 * ((lerp(a[m][1], a[m + 1][1], u) - 160) / 90), k = (y - 150) / 80; oval(x, y, 3.6 * k, 1.8 * k, 'rgba(92,54,34,.55)'); } } }; T([[-420, 262], [-60, 246], [190, 222]]); T([[820, 272], [460, 250], [210, 222]]); T([[64, 176], [130, 200], [190, 222]]); T([[200, 222], [280, 202], [352, 180]]); });
        if (off < 0.99) fade(1 - off, () => { const J = Math.sin(now * 10) * 2 * on; for (let n = 0; n < 11; n++) { const x = 128 + (n % 6) * 30 + (n > 5 ? 14 : 0), y = 212 + (n > 5 ? 22 : 0) + (n % 2) * 5; camel(x + J * (n % 2 ? 1 : -1), y, 0.62, now + n, { face: n % 3 ? 1 : -1, go: t > 1, c: n % 2 ? '#c99a62' : '#b98750', d: '#9a7040' }); } man('hand', 206, 246, { k: 0.66, face: -1, h1: [22, -88], step: now * 8 }); });
        if (off < 0.99) fade(1 - off, () => { for (let n = 0; n < 4; n++) { const u = on; const b = lerp(-60, 0, u); rider('chaldean', lerp(26 + n * 26, 130 + n * 14, 0) + b - n * 34, 226 + n * 9, 0.62 + n * 0.03, now, { o: n * 1.3 }); puff(26 + b - n * 34, 226 + n * 9, 1, now, 1); rider('chaldean', 372 - b * 1.4 + n * 30, 228 + n * 9, 0.62 + n * 0.03, now, { face: -1, o: n * 1.1 + 1 }); puff(372 - b * 1.4 + n * 30, 228 + n * 9, 1, now, -1); if (n < 3) rider('chaldean', lerp(40, 118, u) + n * 34, lerp(172, 188, u) - n * 4, lerp(0.3, 0.44, u), now, { o: n + 2 }); } });
        if (gone > 0.02) fade(gone, () => { for (let n = 0; n < 9; n++) camel(300 + n * 15 + Math.min(3, Math.max(0, t - 4.5)) * 8, 183 - n * 0.7, 0.2, now + n, { go: t < 7.8 }); for (let n = 0; n < 5; n++) { const x = 288 + n * 27 + Math.min(3, Math.max(0, t - 4.5)) * 8; person('chaldean', x, 178, { k: 0.12, sit: 1 }); } box(150, 214, 50, 9, '#8a7058', 3); box(154, 213, 42, 3.6, '#5f8a9a', 1); limb([[214, 236], [252, 230]], '#8a5a34', 3); });
        const c = Math.sin(Math.PI * cl((t - 1.6) / 5)); for (let n = 0; n < 13; n++) oval(-240 + n * 74 + Math.sin(now + n) * 12, 216 + (n % 3) * 12, 74, 22, `rgba(236,204,152,${0.62 * c})`);
        if (t > 2.6) dusty('msg3', 92, 262, { face: -1, k: 0.9, sit: 0.72, seat: 20, lean: 0.6, nod: 0.3, h1: [22, -38], h2: [16, -34], a: ramp(t, 2.6, 4), breath: Math.sin(now * 3) }); rock(120, 268, 1.7, '#b08e6c', '#8e6f52'); });
    },
    /** 撕开外袍，剃了头 */
    tear({ now, p, s }) {
      const v = slow(p, now, s * 0.6), t = ramp(s, 0.9, 2.4), h = ramp(s, 4.4, 5.6); yardsky('day', v, now); lens(v, 1, () => { yard(now, { son: 2 }); }); dark(0.24, '62,48,62');
      lens(v, 1, () => { const pull = ramp(s, 0.2, 0.9) * (1 - ramp(s, 2.8, 3.8)), o = { nod: 0.18 + 0.12 * h, lean: 0.06, h1: pull > 0.02 ? [lerp(7, 13 + 13 * t, pull), lerp(-41, -72 - 4 * t, pull)] : [7, -40], h2: pull > 0.02 ? [lerp(-5, 7 - 22 * t, pull), lerp(-40, -72, pull)] : null, breath: br(now) }; if (h < 0.99) torn(160, 242, { ...o, t, shorn: 0 }); if (h > 0.01) fade(h, () => torn(160, 242, { ...o, t, shorn: 1 })); fade(h, () => { for (let n = 0; n < 12; n++) { const x = 134 + RN[n] * 50, y = 243 + RN[n + 9] * 8; limb([[x, y], [x + 4, y - 2], [x + 8, y]], n % 2 ? '#b5ada2' : '#8f877e', 1.7); } }); });
    },
    /** 冷了的坛，十块石头上只剩灰 */
    ash({ now, p, s }) {
      const v = slow(p, now, s); wash(['#6b7080', '#94928f', '#b8a898']); lens(v, 0.28, () => ridge(196, 26, '#85828a', 0.011, 1)); lens(v, 0.45, () => ridge(206, 15, '#7b7678', 0.017, 4));
      lens(v, 1, () => { ground(214, '#93836f', 'rgba(60,46,44,.2)'); offering(232, 232, now, { cold: 1 }); torn(128, 238, { nod: 0.42, lean: 0.08, breath: br(now) }); for (let n = 0; n < 9; n++) { const u = (((now * 0.12 + n / 9) % 1) + 1) % 1; oval(230 + u * 150, 172 + Math.sin(u * 5 + n) * 10 + u * 36, 1.7, 1.1, `rgba(214,214,220,${0.7 * Math.sin(Math.PI * u)})`); } });
    },
    /** 天黑了，没点灯的家 */
    night({ now, p, s }) {
      const v = slow(p, now, 0); wash(['#10142c', '#1e2442', '#343a5a']); lens(v, 0.45, () => ridge(204, 17, '#242a48', 0.017, 4));
      lens(v, 1, () => { yard(now, { c: '#3b3d58', d: 'rgba(16,18,38,.3)', wall: '#575872', wall2: '#46475f', path: '#484a66', son: 0 }); }); dark(0.14, '10,12,34');
      lens(v, 1, () => { oval(196, 247, 30, 4, 'rgba(8,10,26,.35)'); torn(196, 246, { sit: 1, seat: 9, legs: 'cross', nod: 0.4, lean: 0.24, breath: br(now), h1: [19, -14] }); oil(140, 224, 0.95, now, 0); }); dark(0.3, '14,18,46');
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
