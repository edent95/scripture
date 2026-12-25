// 《撒母耳记上》第 17 章，「讲成故事」的写法：送饼的少年听见了巨人的话，走下以拉谷；溪里五块石子，投石索转起来，石头慢慢飞出去。
// 人是平涂的（people.js），长相与布景在 bible-stage.js。歌利亚画成常人的 1.6 倍；倒下以后只画尘土、长矛和盾牌，不画身体。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { feathered } from './shiloh-stage.js';

const son = (base, cloth, shade, sash, hair) => ({ ...FOLK[base], cloth, top: cloth, shade, sash, hair, beard: hair, wrap: 0 });
const MORE = {
  jesse: { ...FOLK.elder, cloth: '#a4693f', top: '#a4693f', shade: '#80502f', sash: '#e9dcc0', wrap: '#e6d3ae', band: '#80502f' },
  eliab: son('brother', '#8f3f3a', '#6f2e2c', '#e0b860', '#4a2a1e'), abinadab: son('man', '#4f7a72', '#3b5e58', '#d9c08a', '#3a231b'), shammah: son('brother', '#a9813c', '#85632b', '#5a3a2a', '#2f1d18'),
  isr: { ...FOLK.brother2, cloth: '#a8784e', top: '#a8784e', shade: '#855c3a', sash: '#d9c08a', gown: 0 }, isr2: { ...FOLK.man, cloth: '#8b8f6a', top: '#8b8f6a', shade: '#6b6f50', sash: '#5a3a2a', gown: 0 },
  phil: { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' },
  // 约拿单在帐篷里穿着王子的外袍，第 18 章解下来给大卫
  jonrobe: { ...FOLK.jonathan, gown: 1, top: '#b5483a', cloth: '#b5483a', shade: '#8f342b', sash: '#f4cf7d', edge: '#f4cf7d' },
  // 穿上扫罗战衣的大卫
  armed: { ...FOLK.davidboy, cloth: '#7a2f4a', top: '#b98a45', shade: '#5c2137', sash: '#f0b451', edge: '#f4cf7d', armour: 1, gown: 1 },
};

const valley = { cx: 200, cy: 130, z: 0.58, gx: 900, dx: -200, dusk: 0, flee: 0, rout: 0, chase: 0, fly: 0 };
const line = { cx: 200, cy: 140, z: 1, fear: 0, flee: 0, dav: 0, giant: 0, ask: 0, eli: 0, turn: 0 };
const duel = { cx: 60, cy: 140, z: 1, dx: -120, gx: 560, nod: 0, look: 0, roar: 0, point: 0, bag: 0, day: 1 };
const tent = { cx: 200, cy: 140, z: 1, dav: 0, say: 0, up: 0, arm: 0, fall: 0, off: 0, jon: 0 };
const START = {
  valley, valley2: { ...valley, gx: 300 }, valley3: { ...valley, gx: 262, dx: 176 }, valley4: { ...valley, gx: 900, dx: 236 },
  champ: { cx: 230, cy: 150, z: 0.95, part: 0, out: 0, roar: 0 },
  line, line2: line, line3: { ...line, dav: 1, giant: 1, flee: 1 },
  tent, tent0: { ...tent, up: 0 }, tent2: { ...tent, dav: 1, off: 0, jon: 1 },
  hill: { cx: 200, cy: 140, z: 0.95 },
  home: { cx: 200, cy: 140, z: 1, give: 0, cheese: 0 },
  run: { cx: 60, cy: 150, z: 1.1, x: 0 },
  lion: { cx: 200, cy: 140, z: 1, take: 0, hit: 0, leap: 0, safe: 0 },
  brook: { cx: 180, cy: 150, z: 1.1, up: 0 },
  stones: { cx: 200, cy: 150, z: 1.4, n: 0 },
  duel, duel1: { ...duel, dx: -110, gx: 450, free: 1 },
  sling: { cx: 190, cy: 120, z: 1.6, go: 0 },
  grass: { cx: 200, cy: 138, z: 1, m: 0 }, shield: { cx: 200, cy: 138, z: 1, m: 1 },
  brow: { cx: 200, cy: 138, z: 1, hit: 0 },
  fall: { cx: 230, cy: 130, z: 0.9, fall: 0, clear: 0, sword: 0 },
  watch: { cx: 200, cy: 140, z: 1.1, ask: 0 },
};
export const BEATS = chain(START, [
  ['以拉谷不宽', 'valley', 7, { cx: 205, cy: 150, z: 0.78 }],
  ['对面的队伍让开一条路，走出', 'champ', 7, { cx: 250, cy: 140, z: 1.05, part: 1, out: 0.6 }],
  ['旁边的人只到他的胸口', 'champ', 6, { cx: 236, cy: 118, z: 1.2, out: 1 }],
  ['他叫歌利亚，是迦特城', 'champ', 8, { cx: 232, cy: 92, z: 2.3 }],
  ['粗得像织布机上的横梁', 'champ', 7, { cx: 196, cy: 95, z: 1.5 }],
  ['他站住，朝这边山上喊', 'champ', 7, { cx: 225, cy: 108, z: 1.75, roar: 1 }],
  ['给我派一个人来', 'valley2', 6, { cx: 215, cy: 140, z: 1.25 }],
  ['山谷里都是回声', 'line', 6, { cx: 190, cy: 148, z: 1.3, fear: 1, giant: 1 }],
  ['扫罗是以色列个子最高的人', 'tent0', 7, { cx: 268, cy: 146, z: 1.6 }],
  ['一连四十天', 'valley2', 7, { cx: 250, cy: 145, z: 0.95, dusk: 1, gx: 290 }],
  ['二十多公里外的伯利恒', 'hill', 7, { cx: 200, cy: 148, z: 1.35 }],
  ['他是八个儿子里最小的', 'home', 6, { cx: 236, cy: 148, z: 1.3 }],
  ['一袋烘熟的麦子', 'home', 6, { cx: 205, cy: 160, z: 1.75, give: 1 }],
  ['还有十块奶酪', 'home', 6, { cx: 218, cy: 178, z: 2.2, cheese: 1 }],
  ['背着袋子跑了一路', 'run', 6, { cx: 260, cy: 150, z: 1.3, x: 220 }],
  ['钻进了队伍里', 'line2', 6, { cx: 110, cy: 150, z: 1.2, dav: 0.45 }],
  ['话才说了一半', 'line2', 6, { cx: 190, cy: 150, z: 1.65, dav: 1 }],
  ['大卫是头一回听见', 'line2', 6, { cx: 262, cy: 135, z: 1.5, giant: 1 }],
  ['身边的人掉头就跑', 'line2', 6, { cx: 190, cy: 146, z: 1.05, flee: 1 }],
  ['怎么没有一个下去', 'line2', 5, { cx: 222, cy: 150, z: 2 }],
  ['有个兵跟他说', 'line3', 6, { cx: 180, cy: 150, z: 1.6, ask: 1 }],
  ['大卫问了赏什么', 'line3', 7, { cx: 196, cy: 148, z: 2.1, ask: 2 }],
  ['有人从后面一把抓住他', 'line3', 7, { cx: 180, cy: 142, z: 1.9, eli: 1, ask: 0 }],
  ['那天油倒在小弟弟头上', 'line3', 6, { cx: 158, cy: 124, z: 2.9 }],
  ['大卫没有提那一袋饼', 'line3', 6, { cx: 196, cy: 150, z: 2.2, eli: 0.5 }],
  ['又去问下一个人', 'line3', 6, { cx: 260, cy: 148, z: 1.3, eli: 0, turn: 1 }],
  ['门帘掀开', 'tent', 6, { cx: 170, cy: 142, z: 1.1, dav: 1 }],
  ['谁也不要因为这个人灰心', 'tent', 6, { cx: 165, cy: 150, z: 2, say: 1 }],
  ['这双细胳膊', 'tent', 6, { cx: 230, cy: 145, z: 1.55, say: 2 }],
  ['有狮子来过，也有熊来过', 'lion', 7, { cx: 230, cy: 158, z: 1.3, take: 1 }],
  ['我就追出去打它', 'lion', 6, { cx: 270, cy: 158, z: 1.5, hit: 1 }],
  ['一把揪住了它的胡须', 'lion', 6, { cx: 262, cy: 150, z: 2, leap: 1 }],
  ['抱着那只羊羔走回', 'lion', 6, { cx: 190, cy: 150, z: 1.4, leap: 1, safe: 1 }],
  ['他也会救我脱离', 'tent2', 7, { cx: 178, cy: 145, z: 1.7, say: 1, jon: 0 }],
  ['他把自己的战衣给大卫穿上', 'tent2', 7, { cx: 205, cy: 142, z: 1.35, say: 0, up: 1, arm: 1 }],
  ['铜盔滑下来，盖住了眼睛', 'tent2', 7, { cx: 176, cy: 142, z: 2, fall: 1 }],
  ['我穿着这些不能走', 'tent2', 6, { cx: 180, cy: 156, z: 1.6, off: 1, fall: 0 }],
  ['大卫蹲下来，把手伸进水里', 'brook', 7, { cx: 190, cy: 165, z: 1.6 }],
  ['一共挑了五块', 'stones', 8, { cx: 200, cy: 150, z: 1.75, n: 5 }],
  ['五块石头进了他放羊用的袋子', 'brook', 7, { cx: 180, cy: 155, z: 2.1, up: 1 }],
  ['往山谷中间走', 'duel', 7, { cx: 30, cy: 140, z: 1.05, dx: 20 }],
  ['影子已经盖住了大卫的脚', 'duel', 7, { cx: 115, cy: 178, z: 1.35, dx: 40, gx: 350 }],
  ['歌利亚低下头，才看见他', 'duel', 6, { cx: 262, cy: 112, z: 1.35, gx: 330, dx: 60, nod: 1 }],
  ['我是狗吗', 'duel', 6, { cx: 300, cy: 92, z: 1.9, roar: 1 }],
  ['大卫得仰着头', 'duel', 7, { cx: 202, cy: 130, z: 1.18, look: 1, point: 1, roar: 0 }],
  ['今天耶和华要把歌利亚交在他手里', 'duel', 6, { cx: 84, cy: 152, z: 2.3 }],
  ['他的声音不大', 'valley3', 7, { cx: 215, cy: 142, z: 1.35 }],
  ['歌利亚迈开步子', 'duel1', 5, { cx: 385, cy: 110, z: 1.4, gx: 405, nod: 1 }],
  ['他迎着他跑了过去', 'duel1', 5, { cx: 188, cy: 146, z: 0.82, dx: -20, gx: 395 }],
  ['把手伸进袋子，摸到', 'duel1', 5, { cx: 5, cy: 176, z: 3, dx: 0, bag: 1 }],
  ['投石索在他头顶上转起来', 'sling', 7, { cx: 200, cy: 118, z: 1.75 }],
  ['他松开了一头', 'sling', 5, { cx: 215, cy: 112, z: 1.6, go: 1 }],
  ['石头飞过草尖', 'grass', 7, { cx: 200, cy: 138, z: 1.1 }],
  ['飞过那面大盾牌', 'shield', 7, { cx: 200, cy: 138, z: 1.05 }],
  ['没有一点声音', 'valley3', 6, { cx: 215, cy: 142, z: 1.6, gx: 250, dx: 190, fly: 1 }],
  ['它打中了歌利亚的额头', 'brow', 5, { cx: 205, cy: 138, z: 1.08, hit: 1 }],
  ['脸朝下倒了', 'fall', 8, { cx: 225, cy: 132, z: 1, fall: 1 }],
  ['大卫站在那里喘气', 'fall', 7, { cx: 140, cy: 155, z: 1.9, clear: 1 }],
  ['拔出歌利亚自己的剑', 'fall', 7, { cx: 250, cy: 138, z: 1.35, sword: 1 }],
  ['转身就跑', 'valley4', 8, { cx: 330, cy: 140, z: 0.85, rout: 1, chase: 1 }],
  ['他问身边的元帅押尼珥', 'watch', 7, { cx: 215, cy: 142, z: 1.5, ask: 1 }],
  ['押尼珥把他带进了帐篷', 'tent2', 6, { cx: 195, cy: 142, z: 1.1, up: 0, off: 2, arm: 0, jon: 1 }],
  ['少年人哪', 'tent2', 6, { cx: 280, cy: 142, z: 1.75, say: 2, off: 2, jon: 1 }],
  ['你仆人伯利恒人耶西的儿子', 'tent2', 6, { cx: 150, cy: 145, z: 2.1, say: 1, off: 2, jon: 1 }],
  ['约拿单', 'tent2', 7, { cx: 340, cy: 134, z: 2.2, say: 0, off: 2, jon: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = feathered(bibleStage(K, MORE), ['phil']), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, sheep, jar, bush, rock, wash, staff, oil, soldier, tent: awning, banner, dust, house } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const BRONZE = '#c8923f', DEEP = '#8f6226', SHINE = '#f3cf7e';
  /** 高大的歌利亚。脚底 (x, y)，朝左；spear 1 拿着矛 */
  const giant = (x, y, k, now, { h1 = [17, -60], step = null, nod = 0, lean = 0, face = -1, spear = 1 } = {}) => put(x, y, k, () => {
    limb([[-22, -52], [14, -98]], '#6b4530', 2.6); poly([[12, -95], [20, -106], [17, -93]], BRONZE); // 背上的铜标枪
    person('goliath', 0, 0, { h1, step, nod, lean, breath: Math.sin(now * 1.2) * 0.5 });
    const w = step === null ? 0 : Math.sin(step); for (const [hx, fx] of [[-3, -4 - w * 13], [3, 4 + w * 13]]) { limb([[lerp(hx, fx, 0.62), -19], [lerp(hx, fx, 0.88), -7]], hx < 0 ? DEEP : BRONZE, 7.4); }
    const c = Math.cos(lean), sx = Math.sin(lean) * 35, sy = -47 - c * 35; for (let r = 0; r < 4; r++) for (let n = 0; n < 5; n++) oval(lerp(0, sx, 0.2 + r * 0.22) - 8 + n * 4 + (r % 2), lerp(-47, sy, 0.2 + r * 0.22), 2.3, 2.3, r % 2 ? BRONZE : '#b07f34'); // 鳞甲
    const q = lean * 0.55 + nod, hx = sx + Math.sin(q) * 15, hy = sy - Math.cos(q) * 15;
    put(hx, hy, 1, () => { g.beginPath(); g.moveTo(-12, 1); g.quadraticCurveTo(-13, -15, 1, -15.5); g.quadraticCurveTo(11, -14, 11.4, -6.4); g.lineTo(-3, -5); g.lineTo(-5, 9); g.lineTo(-12, 9); g.closePath(); g.fillStyle = BRONZE; g.fill(); limb([[-4, -5], [11, -6.6]], SHINE, 2); limb([[-13, -9], [-9, -18], [2, -20.5], [9, -16]], '#8c2f2f', 4.6); oval(-2, -11, 3.4, 1.8, SHINE, -0.4); }, q);
    if (spear) { limb([[h1[0], h1[1] + 60 - 1], [h1[0], h1[1] - 72]], '#6b4530', 4.6); poly([[h1[0] - 6, h1[1] - 70], [h1[0], h1[1] - 96], [h1[0] + 6, h1[1] - 70]], '#aeb6c0'); poly([[h1[0], h1[1] - 70], [h1[0], h1[1] - 96], [h1[0] + 6, h1[1] - 70]], '#828b97'); oval(h1[0], h1[1], 4.2, 4.2, '#9a623f'); }
  }, 0, face);
  const plate = (x, y, k, rot = 0) => put(x, y, k, () => { oval(0, 0, 20, 34, DEEP); oval(-1, 0, 17.5, 31, BRONZE); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; oval(Math.cos(t) * 13, Math.sin(t) * 25, 1.7, 1.7, SHINE); } poly([[-1, -14], [6, 0], [-1, 14], [-8, 0]], '#8c2f2f'); }, rot);
  const spearman = (who, x, y, o = {}) => { const f = o.face ?? 1, k = o.k ?? 1; limb([[x + 17 * f * k, y + 2], [x + 17 * f * k, y - 122 * k]], '#8a6442', 2.6); poly([[x + 17 * f * k - 4, y - 120 * k], [x + 17 * f * k, y - 136 * k], [x + 17 * f * k + 4, y - 120 * k]], '#c9ced6'); person(who, x, y, { h1: [17, -58], ...o }); };
  /** 大卫手里垂着的投石索，或甩出去的 */
  const cords = (x, y, sway = 0, c = '#5a3a28') => { limb([[x, y], [x + sway - 3, y + 17]], c, 1.4); limb([[x, y], [x + sway + 3, y + 17]], c, 1.4); oval(x + sway, y + 19, 5, 3.2, '#8a5a3a'); };
  const pouch = (x, y, k) => put(x, y, k, () => { limb([[-7, -30], [6, -2]], '#6b4530', 2); g.beginPath(); g.roundRect(-3, -4, 16, 15, 5); g.fillStyle = '#7d5236'; g.fill(); poly([[-3, -4], [13, -4], [11, 3], [-1, 3]], '#5f3c26'); });
  const pebble = (x, y, r, rot = 0) => { oval(x, y, r * 1.12, r * 0.9, '#8d949c', rot); oval(x - r * 0.25, y - r * 0.25, r * 0.7, r * 0.5, '#bfc6cc', rot); };
  const SK = '#b57c55';

  // 山谷的地形：中间平，两边是山
  const gy = (x) => 226 - 112 * (x < 90 ? cl((90 - x) / 330) ** 0.8 : cl((x - 330) / 330) ** 0.8);
  const slope = (dy, c) => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, gy(x) + dy]); q.push([1900, 1100]); poly(q, c); };

  const SETS = {
    /** 以拉谷全景：左边以色列人，右边非利士人 */
    valley({ now, p, s }) {
      const v = cam(p, now), d = p.dusk > 0.5; sky(d ? 'dusk' : 'noon', v, now, { sun: d ? [60, 110, 15] : [330, 20, 13], hills: d ? ['#6f5a86', '#5a4a6e'] : ['#a9ad95', '#97a07a'], y: 190 });
      const c = d ? ['#7a6a62', '#6a5b55', '#5c4f4c'] : ['#b8a468', '#a5935a', '#93834e'];
      lens(v, 1, () => { slope(-4, c[0]); for (const x of [-190, -250, -320, -400, 600, 670, 740, 820]) awning(x, gy(x) + 2, 0.36, 0, x < 200 ? '#6a5a4c' : '#6a3a34', x < 200 ? '#54463c' : '#512b28');
        slope(8, c[1]); slope(46, c[2]); poly([[90, 1100], [150, 232], [270, 232], [330, 1100]], d ? '#75675a' : '#b9a767');
        g.beginPath(); g.moveTo(128, 1100); g.bezierCurveTo(150, 320, 96, 280, 142, 250); g.quadraticCurveTo(160, 240, 152, 229); g.lineTo(158, 229); g.quadraticCurveTo(172, 242, 154, 254); g.bezierCurveTo(116, 284, 176, 320, 160, 1100); g.closePath(); g.fillStyle = d ? '#8a7fa8' : '#6fa3b8'; g.fill();
        for (const [x, k] of [[186, 0.4], [300, 0.45], [112, 0.4], [250, 0.35]]) bush(x, 240 + k * 20, k, d ? '#5f6350' : '#7f8f55');
        const bob = (m, n) => (m > 0.02 && m < 0.99 ? Math.abs(Math.sin(now * 9 + n)) * 2.4 : 0);
        for (let r = 0; r < 4; r++) for (let n = 0; n < 19; n++) { const j = RN[r * 19 + n] * 6;
          const a = 62 - n * 19 - r * 8 - j - 70 * p.flee + p.chase * (230 + j * 14); soldier(a, gy(a) + 8 + r * 12 - bob(p.chase || p.flee, n), 1.5, ['#a8784e', '#8b8f6a', '#7a6a58'][(n + r) % 3], '#c79a6a');
          const b = 358 + n * 19 + r * 8 + j + p.rout * (80 + j * 14); soldier(b, gy(b) + 8 + r * 12 - bob(p.rout, n), 1.5, ['#5f7590', '#4f6580', '#6b8096'][(n + r) % 3], '#c4573f'); }
        for (let n = 0; n < 4; n++) { const a = 20 - n * 88 + p.chase * 240; banner(a, gy(a) + 10, 46, '#c98a3c', now); const b = 392 + n * 88 + p.rout * 110; banner(b, gy(b) + 10, 46, '#b03a34', now); }
        if (p.chase > 0.02 || p.rout > 0.02) for (let n = 0; n < 14; n++) oval(140 + n * 46 + Math.sin(now + n) * 8, gy(140 + n * 46) + 20, 34, 8, 'rgba(226,204,150,.3)');
        if (p.gx < 800) { const y = gy(p.gx) + 14; giant(p.gx, y, 0.44, now, { step: gait('vg', p.gx) }); if (p.dx < 0) person('phil', p.gx - 24, y + 3, { k: 0.27, face: -1 }); if (p.dx < 0) plate(p.gx - 32, y - 12, 0.32); }
        if (p.dx > 0) { person('davidboy', p.dx, gy(p.dx) + 16, { k: 0.25, step: gait('vd', p.dx), h1: p.fly ? [30, -60] : undefined }); }
        if (p.fly > 0.02) { const u = cl(s / 6), x = lerp(p.dx + 10, p.gx - 10, u), y = lerp(216, 204, u) - Math.sin(Math.PI * u) * 12; limb([[x - 12, y + 1], [x, y]], 'rgba(255,250,230,.6)', 1); oval(x, y, 1.6, 1.4, '#fffaf0'); }
      });
    },
    /** 非利士人的阵前：队伍分开，巨人走出来 */
    champ({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 14], hills: ['#a9ad95', '#97a07a'] });
      lens(v, 0.6, () => { ridge(190, 10, '#a5935a', 0.012, 2); for (const x of [-60, 30, 330, 420, 510]) awning(x, 188, 0.6, 0, '#7a4038', '#5e302b'); for (let n = 0; n < 3; n++) banner(120 + n * 130, 190, 74, '#b03a34', now + n); for (let n = 0; n < 44; n++) soldier(-140 + n * 17, 196 + (n % 3) * 4, 1.9, ['#5f7590', '#4f6580', '#6b8096'][n % 3], '#c4573f'); });
      lens(v, 1, () => { flat(206, '#c0a866'); const w = 34 * p.part; for (const [n, x] of [[0, 96], [1, 142], [2, 188]]) spearman('phil', x - w, 216 + (n % 2) * 4, { face: 1, step: gait('l' + n, x - w), nod: p.out > 0.5 ? -0.25 : 0 }); for (const [n, x] of [[0, 236], [1, 282], [2, 328], [3, 374]]) spearman('phil', x + w * 1.5, 216 + (n % 2) * 4, { face: -1, step: gait('r' + n, x + w * 1.5), nod: p.out > 0.5 ? -0.25 : 0 });
        flat(222, '#b39b5a'); const x = lerp(300, 236, p.out), y = lerp(208, 236, p.out), k = lerp(1.4, 1.6, p.out); glow(x - 10, y - 110, 90, 0.22 * p.out); giant(x, y, k, now, { step: gait('cg', x), h1: p.roar > 0.1 ? [lerp(17, 30, p.roar), lerp(-60, -78, p.roar)] : [17, -60], nod: -0.06 * p.roar });
        const bx = lerp(250, 150, p.out); person('phil', bx, y + 4, { face: -1, step: gait('cb', bx), h1: [22, -52] }); plate(bx - 24, y - 44, 1.05); });
    },
    /** 以色列的阵前：对面的山和远处的巨人看得见；大卫来找哥哥，人跑光了，他站着 */
    line({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 20, 13], hills: ['#a9ad95', '#97a07a'], y: 170 });
      lens(v, 0.55, () => { const q = [[150, 1100]]; for (let x = 150; x <= 1900; x += 25) q.push([x, 214 - 74 * cl((x - 190) / 200) ** 0.8]); q.push([1900, 1100]); poly(q, '#a5935a'); for (let n = 0; n < 40; n++) soldier(300 + (n % 20) * 15, 184 - 22 * cl((n % 20) / 12) + Math.floor(n / 20) * 9, 1.1, n % 2 ? '#5f7590' : '#4f6580', '#c4573f'); if (p.giant > 0.02) { const x = lerp(316, 282, p.giant); giant(x, 206, 0.36, now, { step: gait('lg', x), h1: [28, -78] }); } });
      lens(v, 1, () => { poly([[-1500, 208], [250, 208], [330, 222], [440, 280], [560, 400], [560, 1100], [-1500, 1100]], '#c0a866'); poly([[-1500, 226], [250, 226], [330, 240], [430, 300], [520, 420], [520, 1100], [-1500, 1100]], '#b0985a'); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 560, y = 214 + RN[n + 40] * 60; limb([[x, y], [x + 2, y - 6]], '#948148', 1.6); }
        const f = p.flee, fr = p.fear, sh = fr * Math.sin(now * 14) * 0.6, away = (x, n) => x - f * (260 + n * 60) ;
        const row = [['isr', 20], ['isr2', 66], ['isr', 112], ['isr2', 298], ['isr', 340]];
        if (f < 0.99) row.forEach(([who, x0], n) => { const x = away(x0, n + (n > 2 ? 4 : 0)) - fr * 10, y = n > 2 ? 222 + n * 1.4 : 216 + (n % 2) * 4, run = f > 0.02; spearman(who, x + sh, y, { face: run ? -1 : 1, step: gait('i' + n, x), lean: run ? 0.2 : -0.1 * fr }); });
        // 三个哥哥
        const bro = [['shammah', 232, 218, 0.98], ['abinadab', 262, 224, 0.98]]; if (f < 0.99) for (const [who, x0, y, k] of bro) { const x = away(x0, x0 / 60) - fr * 10, run = f > 0.02; person(who, x, y, { k, face: run || (p.dav > 0.5 && p.giant < 0.4) ? -1 : 1, step: gait(who, x), lean: run ? 0.2 : -0.08 * fr, h1: [14, -50] }); }
        const ex = f > 0.99 ? lerp(40, 152, cl(p.eli * 2)) : away(152, 3) - fr * 10, e = f > 0.99 ? cl(p.eli * 2 - 1) : 0; if (f < 0.99 || p.eli > 0.02 || p.turn > 0) person('eliab', p.turn > 0.02 ? 148 : ex, 226, { k: 1.2, face: f > 0.02 && f < 0.99 ? -1 : 1, step: gait('eb', ex), lean: 0.1 * e, nod: 0.18 * e, h1: e > 0.02 ? [lerp(12, 34, e), lerp(-44, -62, e)] : [14, -48], h2: e > 0.02 ? [30, -84] : undefined });
        if (f > 0.99) { const a = cl(p.ask); if (p.turn < 0.02) { if (a > 0.02) spearman('isr2', 156 - (1 - a) * 240, 222, { step: gait('ask', 156 - (1 - a) * 240), face: 1, nod: 0.12, h1: [17, -58], h2: [26, -68] }); } else { spearman('isr', 304, 224, { face: -1, nod: 0.12 }); person('isr2', 338, 230, { face: -1, h1: [18, -56] }); } }
        if (p.dav > 0.02) { const x = lerp(-110, 206, p.dav) + 58 * p.turn, back = (p.ask > 0.02 || p.eli > 0.3) && p.turn < 0.02; person('davidboy', x, 230, { k: 0.88, face: back ? -1 : 1, step: gait('ld', x), nod: back ? -0.16 : p.giant > 0.5 && !p.turn ? 0.02 : -0.05, lean: p.dav < 0.98 ? 0.14 : 0, h1: p.ask > 1.2 ? [31, -66] : p.eli > 0.2 && p.eli < 0.8 ? [25, -50] : p.turn > 0.5 ? [28, -62] : [12, -44], h2: p.ask > 1.2 ? [-24, -58] : undefined }); }
        if (f > 0.4 && f < 0.995) dust(232, now, 0.28);
      });
    },
    /** 扫罗的帐篷里面：左边是门帘，右边是王。off 1 盔甲放在地上，2 歌利亚的兵器靠在柱子上 */
    tent({ now, p }) {
      const v = cam(p, now);
      lens(v, 1, () => { box(-1600, -900, 3600, 1112, '#6b4a42'); for (let n = -9; n < 14; n++) poly([[200 + n * 40, -200], [200 + n * 40 + 12, -200], [200 + n * 92 + 40, 214], [200 + n * 92, 214]], 'rgba(40,22,26,.16)'); flat(210, '#8a6248'); poly([[-60, 214], [440, 214], [470, 240], [-90, 240]], '#8c3a3e'); limb([[-88, 239], [468, 239]], '#e0b060', 2.4);
        poly([[-30, 212], [-10, 84], [44, 66], [92, 212]], '#f3e0ac'); poly([[-30, 212], [-10, 84], [2, 80], [6, 212]], '#8a5f4e'); poly([[92, 212], [44, 66], [62, 78], [116, 212]], '#8a5f4e'); poly([[6, 212], [92, 212], [190, 240], [40, 240]], 'rgba(255,232,170,.2)');
        for (const x of [130, 418]) limb([[x, 212], [x, -200]], '#5a3a2c', 7); oil(130, 108, 1, now, 0.8); limb([[130, 110], [138, 108]], '#3a2620', 3);
        box(268, 178, 56, 34, '#7a4a34', 3); box(264, 174, 64, 7, '#e0b060', 2);
        if (p.off > 1.5) { limb([[428, 224], [410, 40]], '#6b4530', 7); poly([[401, 44], [406, 6], [420, 42]], '#aeb6c0'); plate(424, 180, 1.05, 0.12); }
        const u = p.up, sx = lerp(296, 262, u), dx = lerp(18, 158, cl(p.dav));
        person('abner', 384, 222, { k: 1.02, face: -1, h1: [14, -46], nod: 0.05 });
        if (p.jon > 0.5) person('jonrobe', 334, 226, { k: 0.98, face: -1, h1: [12, -46], breath: Math.sin(now * 1.3) * 0.5 });
        person('saul', sx, 226, { k: 1.2, face: -1, sit: 1 - u, seat: 36, step: gait('ts', sx), nod: p.say > 1.4 ? 0.16 + (p.arm || p.off ? 0 : Math.sin(now * 3) * 0.08) : p.dav < 0.02 ? 0.34 : 0.1, lean: p.dav < 0.02 ? 0.14 : 0, h1: p.say > 1.4 ? [32, -66] : u > 0.5 && p.off < 0.5 ? [32, -80] : u > 0.5 ? [12, -46] : [20, -46], h2: u > 0.5 && p.off < 0.5 ? [28, -62] : undefined });
        if (p.dav > 0.01) { const on = p.arm > 0.45 && p.off < 0.5, w = p.fall, st = gait('td', dx), wob = w * Math.sin(now * 2.1), x = dx + (on ? wob * 6 : 0);
          person(on ? 'armed' : 'davidboy', x, 230, { k: on ? 0.94 : 0.88, face: 1, step: st ?? (w > 0.3 && on ? now * 2.1 : null), lean: on ? w * (0.1 + 0.1 * wob) : 0, nod: p.say > 0.5 ? -0.12 : p.off > 0.4 && p.off < 1.5 ? 0.12 : 0, h1: on ? [lerp(14, 26, w), lerp(-44, -66 + 8 * wob, w)] : p.say > 0.5 && p.say < 1.5 ? [30, -64] : [13, -44], h2: on && w > 0.3 ? [-24, -60] : undefined });
          if (on) { const l = w * (0.1 + 0.1 * wob), hx = x + 0.94 * (Math.sin(l) * 35 + Math.sin(l * 0.55) * 15), hy = 230 - 0.94 * (47 + Math.cos(l) * 50) - 1; put(hx, hy, 1.02, () => { g.beginPath(); g.moveTo(-14, 7); g.quadraticCurveTo(-16, -17, 1, -17); g.quadraticCurveTo(16, -16, 14, 4); g.quadraticCurveTo(0, 8, -14, 7); g.fillStyle = BRONZE; g.fill(); limb([[-14, 6], [0, 7], [14, 3]], SHINE, 2.6); limb([[0, -17], [0, -23]], DEEP, 3); oval(-4, -9, 4, 2, SHINE, -0.5); }, l); limb([[x - 8, 184], [x - 20, 226]], '#c9ced6', 3.4); limb([[x - 10, 187], [x - 4, 185]], SHINE, 3); }
          if (p.off > 0.5 && p.off < 1.5) { poly([[188, 234], [196, 212], [222, 210], [234, 234]], '#b98a45'); poly([[196, 212], [209, 220], [222, 210]], SHINE); put(246, 230, 1, () => { g.beginPath(); g.moveTo(-14, 4); g.quadraticCurveTo(-15, -17, 0, -17); g.quadraticCurveTo(15, -17, 14, 4); g.closePath(); g.fillStyle = BRONZE; g.fill(); limb([[-14, 3], [14, 3]], SHINE, 2.6); }); limb([[176, 238], [228, 236]], '#c9ced6', 3.4); } }
      });
    },
    /** 伯利恒的山坡：他一个人和羊 */
    hill({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 34, 13], hills: ['#9aa88e', '#869a6c'] });
      lens(v, 0.6, () => { poly([[-900, 230], [-500, 190], [-60, 150], [60, 168], [240, 215], [240, 600], [-900, 600]], '#8a9c56'); for (const [x, y, k] of [[-40, 156, 0.5], [-8, 160, 0.55], [26, 168, 0.5], [-74, 158, 0.45]]) house(x, y, k); });
      lens(v, 1, () => { ridge(222, 16, '#9fae66', 0.009, 1.2); flat(232, '#8a9c56'); for (let n = 0; n < 70; n++) { const x = -420 + RN[n] * 1300, y = 226 + RN[n + 90] * 66, w = Math.sin(now * 1.6 + x * 0.04) * 3; limb([[x, y], [x + w, y - 7]], '#7a8c4a', 1.6); }
        for (const [n, x, y, k, f] of [[0, 232, 226, 0.95, -1], [1, 276, 238, 1.05, 1], [2, 320, 224, 0.85, -1], [3, 86, 238, 1, 1], [4, 346, 246, 1.05, -1], [5, 40, 226, 0.85, 1], [6, -10, 242, 1, 1], [7, 400, 232, 0.95, -1]]) sheep(x, y, k, now + n, '#f2ead9', f, 0.85); person('davidboy', 170, 234, { k: 0.88, h1: [20, -58], nod: -0.05 }); staff(170 + 17.6, 234, 78, 1); });
    },
    /** 耶西家：老父亲把麦子、饼、奶酪交给大卫 */
    home({ now, p }) {
      const v = cam(p, now);
      lens(v, 1, () => { box(-1600, -900, 3600, 1114, '#b48a62'); for (let n = 0; n < 40; n++) box(-420 + RN[n] * 1240, -60 + RN[n + 40] * 250, 24, 2.6, 'rgba(80,50,32,.2)', 1); flat(212, '#8a6244');
        box(296, 78, 66, 136, '#5a3a2a', 3); poly([[301, 212], [301, 83], [357, 83], [357, 212]], '#a9cbd0'); poly([[301, 178], [357, 166], [357, 212], [301, 212]], '#a7ad6c'); g.beginPath(); g.moveTo(322, 212); g.quadraticCurveTo(338, 190, 330, 172); g.lineTo(334, 171); g.quadraticCurveTo(350, 190, 344, 212); g.closePath(); g.fillStyle = '#e0cc98'; g.fill(); // 门外那条路
        box(20, 112, 90, 7, '#6b4632', 1); jar(44, 112, 0.8); jar(84, 112, 0.65, '#a8744a');
        const G = p.give; person('jesse', 252, 222, { face: G > 0.05 ? -1 : 1, h1: G > 0.05 ? [30 * G + 8, -58] : [14, -50], nod: G > 0.05 ? 0.12 : -0.03, lean: 0.06 }); person('davidboy', lerp(70, 168, cl(0.35 + G)), 226, { k: 0.88, step: gait('hd', lerp(70, 168, cl(0.35 + G))), h1: [14 + 14 * G, -44 - 8 * G], nod: 0.08 });
        box(150, 200, 134, 6, '#7a5038', 2); limb([[158, 204], [158, 232]], '#64402c', 5); limb([[276, 204], [276, 232]], '#64402c', 5);
        put(172, 200, 1, () => { g.beginPath(); g.moveTo(-9, -28); g.quadraticCurveTo(-20, -8, -14, 0); g.lineTo(14, 0); g.quadraticCurveTo(20, -8, 9, -28); g.closePath(); g.fillStyle = '#c9a26a'; g.fill(); limb([[-9, -26], [9, -26]], '#7d5236', 3); poly([[-9, -28], [-12, -36], [0, -32], [11, -36], [9, -28]], '#dcb880'); });
        for (let n = 0; n < 10; n++) { const r = n < 5 ? 0 : n < 8 ? 1 : 2, i = n < 5 ? n : n < 8 ? n - 5 : n - 8, x = 196 + i * 8 + r * 4, y = 197 - r * 5; oval(x, y, 6.4, 3.4, '#c98a45'); oval(x - 0.6, y - 0.9, 5, 2.1, '#e6b066'); }
        fade(ramp(p.cheese, 0.1, 0.8), () => { for (let n = 0; n < 10; n++) { const x = 240 + (n % 5) * 8.4, y = 193 - Math.floor(n / 5) * 7; box(x, y, 8, 7, n % 2 ? '#f6ecd0' : '#efe0ba', 1.5); } }); });
    },
    /** 往战场跑的路上 */
    run({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 116, 15] });
      lens(v, 0.6, () => ridge(206, 22, '#94865c', 0.01, 1)); lens(v, 1, () => { ridge(214, 6, '#b8a266', 0.012, 2); poly([[-1500, 222], [1900, 220], [1900, 242], [-1500, 244]], '#dcc391'); flat(242, '#a8945a'); for (let n = 0; n < 10; n++) bush(-240 + n * 92, 214 + (n % 2) * 46, 0.5 + RN[n] * 0.4, '#8a9458'); rock(330, 218, 0.8);
        const x = p.x, st = gait('rd', x) ?? now * 9; put(x - 15, 172 - Math.abs(Math.cos(st)) * 2, 0.8, () => { g.beginPath(); g.moveTo(-6, -22); g.quadraticCurveTo(-20, -4, -12, 8); g.lineTo(12, 8); g.quadraticCurveTo(18, -6, 7, -22); g.closePath(); g.fillStyle = '#c9a26a'; g.fill(); limb([[-6, -20], [8, -20]], '#7d5236', 3); }, 0.2); person('davidboy', x, 234, { k: 0.88, step: st, lean: 0.24, h1: [14, -70], h2: [22 * Math.sin(st), -52] }); for (let n = 0; n < 5; n++) oval(x - 24 - n * 13, 234 - n * 1.5, 7 - n, 3.4 - n * 0.5, 'rgba(236,214,164,.5)'); });
    },
    /** 夜里的羊群：狮子叼走羊羔，大卫追出去 */
    lion({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 34, 14], hills: ['#2a3160', '#222850'] });
      const beast = (x, y, k, rear, lamb) => put(x, y, k, () => { const c = '#b98243', d = '#94642f'; g.save(); g.rotate(-0.72 * rear); limb([[-30, -34], [-46, -44], [-52, -30 + Math.sin(now * 3) * 4]], d, 4); oval(-53, -28 + Math.sin(now * 3) * 4, 4.6, 4.6, '#5c3a22'); for (const [u, q, f] of [[-22, d, 0], [18, d, 1], [-15, c, 0], [26, c, 1]]) { const e = f ? 16 * rear : 0; limb([[u, -26], [u + e * 0.6, -14 - e * 0.7], [u + e * 1.6 + (rear < 0.1 ? Math.sin(now * 7 + u) * 5 : 0), -2 - e]], q, 8); } oval(0, -33, 32, 14, c); oval(28, -44, 20, 21, '#5c3a22'); oval(33, -45, 13, 13, c); oval(43, -41, 8, 6.4, '#d9a868'); oval(49.6, -43, 2.6, 2, '#2a1a18'); oval(26, -57, 4.6, 4.6, d); poly([[36, -36], [48, -36], [42, -20]], '#5c3a22'); g.restore(); if (lamb) { oval(50, -26, 11, 7, '#efe6d6'); oval(59, -31, 4.6, 4, '#6a5346'); for (const u of [44, 48, 54]) limb([[u, -22], [u - 1, -11]], '#5a463c', 2); } }, 0, rear > 0.02 || p.leap > 0.02 ? -1 : 1);
      lens(v, 1, () => { ridge(220, 14, '#3b4a52', 0.009, 1.2); flat(230, '#334049'); for (let n = 0; n < 50; n++) { const x = -300 + RN[n] * 1000, y = 226 + RN[n + 60] * 60; limb([[x, y], [x + 1, y - 7]], '#465760', 1.6); }
        const run = p.take > 0.5 && p.hit < 0.9 ? 0.18 : 0; for (const [n, x, y, k] of [[0, 60, 226, 0.95], [1, 20, 238, 1.05], [2, 96, 240, 1], [3, -26, 230, 0.9], [4, -66, 242, 1]]) sheep(x + Math.sin(now * 8 + n) * run * 3, y, k, now + n, '#b9b7c6', 1);
        const safe = p.safe, bx = lerp(lerp(210, 330, p.take), 306, p.leap); if (safe < 0.35) { glow(bx, 200, 80, 0.16, '255,190,110'); beast(bx + safe * 500, 234, 1.25, p.leap, p.hit < 0.5 && p.leap < 0.1); }
        const dx = lerp(lerp(lerp(40, 160, p.take), 246, p.hit), 160, safe); if (safe < 0.35 && p.hit > 0.5) sheep(196, 242, 0.62, now, '#efe6d6', -1); // 救下来的羊羔
        person('davidboy', dx, 236, { k: 0.95, face: safe > 0.02 ? -1 : 1, step: gait('nd', dx), rim: 0.35, lean: safe > 0.02 ? 0 : 0.16 * p.take, h1: safe > 0.02 ? [15, -54] : p.leap > 0.3 ? [38, -66] : [22, lerp(-60, -100, p.hit * (1 - p.leap))], h2: safe > 0.02 ? [12, -50] : p.leap > 0.3 ? [-4, -114] : undefined });
        if (safe < 0.02) { const h = p.leap > 0.3 ? [-4, -112] : [22, lerp(-60, -100, p.hit)], hx = dx + h[0] * 0.95, hy = 236 + h[1] * 0.95, t = p.hit > 0.4 ? -0.9 : -0.3; limb([[hx - Math.sin(t) * -34, hy + Math.cos(t) * 34], [hx + Math.sin(t) * -44, hy - Math.cos(t) * 44]], '#b98a5a', 4); }
        else put(dx - 14, 192, 0.62, () => { sheep(0, 0, 1, now, '#efe6d6', -1); }); });
    },
    /** 谷底的小溪：大卫蹲着挑石头，后来站起来，手里是杖和投石索 */
    brook({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 20, 13], hills: ['#a9ad95', '#97a07a'] });
      lens(v, 0.55, () => { poly([[-1500, 90], [-300, 90], [60, 200], [60, 900], [-1500, 900]], '#a5935a'); poly([[1900, 90], [700, 90], [330, 200], [330, 900], [1900, 900]], '#a5935a'); for (let n = 0; n < 40; n++) { const e = n % 2, u = Math.floor(n / 2); soldier(e ? 380 + u * 17 : 20 - u * 17, e ? 188 - u * 4.6 : 184 - u * 4.6, 1.2, e ? '#5f7590' : '#a8784e', e ? '#c4573f' : '#a26a44'); } });
      lens(v, 1, () => { flat(204, '#b9a767'); flat(224, '#a8965a'); const q = [[-1500, 244]]; for (let x = -1500; x <= 1900; x += 25) q.push([x, 238 + Math.sin(x * 0.03) * 4]); q.push([1900, 300], [-1500, 306]); poly(q, '#5f9ab2'); for (let n = 0; n < 26; n++) { const x = -260 + (((n * 53 + now * 26) % 980) + 980) % 980, y = 246 + (n % 5) * 9; limb([[x, y], [x + 16, y - 1]], 'rgba(230,246,248,.55)', 1.5); } for (let n = 0; n < 20; n++) pebble(-60 + n * 29 + RN[n] * 10, 238 + RN[n + 20] * 10, 3 + RN[n + 40] * 3.5); flat(296, '#a8965a'); for (const x of [40, 330, 372]) for (let n = 0; n < 6; n++) limb([[x + n * 4, 242], [x + n * 4 + (n - 3) * 2 + Math.sin(now * 1.4 + n) * 2, 206 + (n % 3) * 6]], '#7f8f4a', 2);
        const u = p.up, x = 172; if (u < 0.5) { staff(120, 238, 84, 0); } person('davidboy', x, 238, { k: 0.95, sit: 1 - u, seat: 17, lean: 0.62 * (1 - u), nod: lerp(0.35, 0.1, u), h1: u > 0.5 ? [22, -58] : [33, -4 + Math.sin(now * 1.6) * 2], h2: u > 0.5 ? [-14, -46] : [24, -18] });
        if (u > 0.5) { staff(x + 21, 240, 88, 0); pouch(x - 1, 190, 0.95); cords(x - 13, 194, Math.sin(now * 1.8) * 3); } else { oval(x + 32, 238, 11 + Math.sin(now * 2) * 2, 2.6, 'rgba(236,248,250,.7)'); pouch(x + 2, 208, 0.9); } });
    },
    /** 近景：手心里的石头，一块一块，五块 */
    stones({ now, p, s }) {
      const v = cam(p, now);
      lens(v, 1, () => { wash(['#4f8aa4', '#6aa6ba', '#4b8298'], 40, 260); for (let n = 0; n < 60; n++) { const x = -260 + RN[n] * 920, y = 20 + RN[n + 60] * 250; oval(x, y, 12 + RN[n + 120] * 14, 8 + RN[n + 120] * 8, ['#5d7f88', '#7a8f8c', '#8a8a78', '#547480'][n % 4]); } for (let n = 0; n < 22; n++) { const y = 26 + n * 11, x = ((n * 71 + now * 20) % 620 + 620) % 620 - 110; limb([[x, y], [x + 24, y - 3], [x + 50, y]], 'rgba(236,250,252,.4)', 2); }
        limb([[430, 286], [330, 222], [262, 176]], '#c9a46a', 38); limb([[318, 214], [252, 172]], SK, 26); oval(212, 158, 46, 32, SK, 0.2); for (const [n, a, b] of [[0, 150, 128], [1, 142, 146], [2, 146, 164], [3, 158, 180]]) limb([[186, 146 + n * 9], [a, b]], n % 2 ? '#ad7650' : SK, 13); limb([[222, 134], [196, 112]], SK, 14); oval(208, 158, 30, 18, '#a06c48', 0.2);
        const at = [[206, 150], [186, 158], [226, 160], [203, 169], [214, 140]]; at.forEach(([x, y], n) => { const u = ramp(s, 0.5 + n * 1.2, 1.1 + n * 1.2) * cl(p.n * 2 - n * 0.2); if (u > 0.02) pebble(x, y - (1 - u) * 46, 11.5 * (0.6 + 0.4 * u), n * 0.7); }); for (let n = 0; n < 5; n++) { const u = (((now * 0.6 + n / 5) % 1) + 1) % 1; oval(180 + n * 15, 190 + u * 44, 2, 3.4, `rgba(226,246,250,${0.8 * (1 - u)})`); } });
    },
    /** 山谷中间，两个人对着走近。巨人的影子先到 */
    duel({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [372, 44, 14], hills: ['#a9ad95', '#97a07a'], y: 180 });
      lens(v, 0.5, () => { poly([[-1500, 70], [-420, 80], [40, 198], [40, 900], [-1500, 900]], '#a5935a'); poly([[1900, 70], [860, 80], [380, 198], [380, 900], [1900, 900]], '#a5935a'); for (let n = 0; n < 72; n++) { const e = n % 2, u = Math.floor(n / 2) % 18, r = n > 35 ? 8 : 0; soldier(e ? 400 + u * 19 : 20 - u * 19, 192 - u * 4.7 + r, 1.15, e ? '#5f7590' : '#a8784e', e ? '#c4573f' : '#a26a44'); } });
      lens(v, 1, () => { flat(200, '#c4b070'); flat(224, '#b8a262'); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1300, y = 212 + RN[n + 60] * 80; limb([[x, y], [x + Math.sin(now + n) * 1.5, y - 7]], '#96884c', 1.6); }
        const { gx, dx } = p; poly([[gx + 8, 236], [gx - 24, 228], [gx - 180, 226], [gx - 214, 231], [gx - 300, 233], [gx - 316, 238], [gx - 300, 243], [gx - 214, 242], [gx - 180, 248], [gx - 24, 246]], 'rgba(52,36,48,.42)'); // 长影子
        const gs = gait('dg', gx), bx = gx - 78; if (p.bag < 0.5) { person('phil', bx, 226, { face: -1, step: gait('db', bx), h1: [22, -52] }); plate(bx - 23, 178, 1.05); }
        const R = p.roar; giant(gx, 238, 1.6, now, { step: gs, nod: 0.42 * p.nod - 0.12 * R, lean: 0.07 * p.nod + 0.05 * R, h1: R > 0.05 ? [lerp(17, 27, R), lerp(-60, -84 + Math.sin(now * 5) * 2, R)] : [17 + 10 * p.nod, -60] });
        const st = gait('dd', dx), run = st !== null && (p.free || p.dx > 62), y = 240; person('davidboy', dx, y, { k: 0.88, step: st, lean: run ? 0.26 : 0, nod: -0.36 * p.look, h1: p.bag > 0.1 ? [lerp(12, 3, p.bag), lerp(-46, -47, p.bag)] : p.point > 0.1 ? [lerp(16, 33, p.point), lerp(-50, -74, p.point)] : [17, -56], h2: p.bag > 0.1 || run ? [-20, -50] : [-14, -46], breath: Math.sin(now * 2) * 0.6 });
        if (!run && p.bag < 0.1 && !p.free && p.dx < 62) { if (p.point < 0.1) staff(dx + 15, y, 84, 0); else limb([[dx - 34, y + 3], [dx + 34, y + 7]], '#8a5a34', 3); }
        if (p.bag > 0.1) { pouch(dx - 2, y - 41, 0.95); limb([[dx + 3, y - 60], [dx + 9, y - 46], [dx + 3, y - 39]], SK, 6); cords(dx - 18, y - 44, Math.sin(now * 5) * 5); } else { cords(dx - 12, y - 41, Math.sin(now * (run ? 8 : 1.8)) * (run ? 6 : 2)); pouch(dx - 2, y - 45, 0.8); }
      });
    },
    /** 投石索在头顶上转；go 松开，石头出去 */
    sling({ now, p, s }) {
      const v = cam(p, now); sky('noon', v, now, { hills: ['#a9ad95', '#97a07a'] });
      lens(v, 1, () => { for (let n = 0; n < 12; n++) { const x = (((n * 83 - now * 150) % 900) + 900) % 900 - 220; limb([[x, 180 + n * 5], [x + 70, 180 + n * 5]], 'rgba(255,248,220,.3)', 2); } flat(214, '#c4b070'); flat(236, '#b8a262');
        const out = p.go > 0.02 ? ramp(s, 0.15, 0.5) : 0, X = 172, Y = 244, k = 1, hx = X + lerp(6, 34, out), hy = Y - lerp(114, 98, out), t = -now * lerp(9, 9, 0);
        person('davidboy', X, Y, { k, lean: lerp(-0.04, 0.3, out), nod: -0.06, h1: [hx - X, hy - Y], h2: [28 - 44 * out, -74 + 16 * out], legs: 'front' }); pouch(X - 2, Y - 50, 0.95);
        if (out < 0.5) { for (let n = 9; n >= 0; n--) { const q = t + n * 0.24, px = hx + Math.cos(q) * 62, py = hy - 6 + Math.sin(q) * 17; if (n) oval(px, py, 5.4 - n * 0.35, 3.6 - n * 0.2, `rgba(122,82,54,${0.34 - n * 0.03})`); else { limb([[hx, hy], [px, py - 3]], '#5a3a28', 1.7); limb([[hx, hy], [px, py + 3]], '#5a3a28', 1.7); oval(px, py, 8.4, 5.4, '#8a5a3a'); pebble(px, py - 1.6, 4.8); } } }
        else { const w = Math.sin(now * 7) * 6 * Math.exp(-s * 0.3); limb([[hx, hy], [hx + 22, hy + 16 + w], [hx + 30, hy + 44 + w]], '#5a3a28', 1.8); limb([[hx, hy], [hx + 10, hy + 26], [hx + 8, hy + 56 + w]], '#5a3a28', 1.8); oval(hx + 31, hy + 47 + w, 7, 4.4, '#8a5a3a', 0.6); const e = cl((s - 0.4) / 4.6), x = hx + 14 + 118 * (1 - (1 - e) ** 2), y = hy - 5 - 12 * e; for (const d of [-3, 0, 3]) limb([[hx + 18, hy - 2 + d], [x - 8, y + d * 0.8]], `rgba(255,250,226,${d ? 0.35 : 0.6})`, d ? 1 : 2); pebble(x, y, 6.4, now * 2); }
      });
    },
    /** 慢镜头：跟着石头飞。m 0 草尖，1 大盾牌 */
    flight({ now, p, s }) {
      const v = cam(p, now), t = s * 46, far = p.m > 0.5; sky('noon', v, now, { sun: [330, 36, 14], hills: ['#a9ad95', '#97a07a'], y: 176 });
      lens(v, 0.5, () => { poly([[1900, 60], [820, 70], [330 - t * 0.12, 200], [330, 900], [1900, 900]], '#a5935a'); for (let n = 0; n < 40; n++) { const u = n % 20; soldier(370 - t * 0.12 + u * 18, 190 - u * 4.6 + (n > 19 ? 9 : 0), 1.25, n % 2 ? '#5f7590' : '#4f6580', '#c4573f'); } });
      lens(v, 1, () => { flat(206, '#c4b070'); const gx = far ? 440 - t * 0.55 : 560 - t * 0.5; giant(gx, 262, far ? 1.9 : 1.05, now, { nod: far ? 0.02 : 0.1 });
        flat(262, '#b8a262'); if (far) { const bx = 336 - t * 0.85; person('phil', bx + 20, 300, { k: 1.55, face: -1, nod: lerp(0, -0.55, ramp(s, 1.2, 3)), h1: [18, -44] }); plate(bx - 14, 238, 2.1, 0); }
        else for (let n = 0; n < 90; n++) { const x = (((RN[n] * 900 - t * (1.4 + RN[n + 90])) % 900) + 900) % 900 - 250, h = 60 + RN[n + 180] * 62, w = 10 + Math.sin(now * 2 + n) * 4; limb([[x, 300], [x + w * 0.3, 300 - h * 0.5], [x + w, 300 - h]], ['#8f9a4c', '#a7a85a', '#7c8a44'][n % 3], 3); if (n % 4 === 0) oval(x + w, 296 - h, 3, 7, '#d9c070', 0.3); }
        const x = 170 + (far ? 4 : 0) + Math.sin(now * 0.7) * 4, y = (far ? 104 : 140) + Math.sin(now * 0.9) * 3; glow(x, y, 56, 0.4, '255,250,226'); for (let n = -2; n <= 2; n++) { const l = 92 - Math.abs(n) * 26; limb([[x - 16 - l, y + n * 5 + 3], [x - 14, y + n * 4]], `rgba(255,252,236,${0.6 - Math.abs(n) * 0.16})`, 2.2 - Math.abs(n) * 0.5); } put(x, y, 1, () => { oval(0, 0, 15.5, 12.5, '#7f868e'); oval(-3, -3, 10.5, 7, '#b3bac0'); oval(-5, -5, 4.6, 2.6, '#dfe4e8'); limb([[3, 7], [9, 4]], '#6b7279', 1.6); }, now * 0.9); });
    },
    /** 近景：石头到了额头前面。只到碰上的那一下 */
    brow({ now, p, s }) {
      const v = cam(p, now), u = cl(s / 1.7), hit = ramp(s, 1.6, 1.9); sky('noon', v, now, { hills: ['#a9ad95', '#97a07a'] });
      lens(v, 1, () => { const jolt = hit * (1 - ramp(s, 1.9, 4.6)); giant(268 + 8 * hit, 560, 4.4, now, { nod: 0.12 - 0.34 * hit, lean: 0.02 - 0.05 * hit, spear: 0, h1: [10, -40] }); const x = lerp(-20, 214, u), y = lerp(150, 116, u); if (hit < 0.9) { limb([[x - 120, y + 16], [x - 16, y + 2]], 'rgba(255,252,236,.6)', 3); pebble(x, y, 13, now * 2); } glow(216, 116, 150, 0.95 * jolt, '255,252,236'); });
      const f = hit * (1 - ramp(s, 1.9, 3)); if (f > 0.02) box(-1600, -900, 3600, 2200, `rgba(255,250,232,${0.7 * f})`);
    },
    /** 他倒下：尘土盖住一切；落下来以后只剩矛和盾牌。sword 大卫拔出那把大剑 */
    fall({ now, p, s }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [372, 44, 14], hills: ['#a9ad95', '#97a07a'], y: 180 });
      lens(v, 0.5, () => { poly([[-1500, 70], [-420, 80], [40, 198], [40, 900], [-1500, 900]], '#a5935a'); poly([[1900, 70], [860, 80], [380, 198], [380, 900], [1900, 900]], '#a5935a'); for (let n = 0; n < 72; n++) { const e = n % 2, u = Math.floor(n / 2) % 18, r = n > 35 ? 8 : 0; soldier(e ? 400 + u * 19 : 20 - u * 19, 192 - u * 4.7 + r, 1.15, e ? '#5f7590' : '#a8784e', e ? '#c4573f' : '#a26a44'); } });
      lens(v, 1, () => { flat(200, '#c4b070'); flat(224, '#b8a262'); for (let n = 0; n < 50; n++) { const x = -420 + RN[n] * 1300, y = 212 + RN[n + 60] * 80; limb([[x, y], [x, y - 7]], '#96884c', 1.6); }
        const T = p.clear > 0.02 || p.sword > 0.02 ? 1 : cl((s - 1) / 2.2) ** 2.2, sway = p.clear > 0.02 ? 0 : Math.sin(s * 3) * 0.05 * cl(1 - s), D = p.clear > 0.02 || p.sword > 0.02 ? lerp(1, 0.22, cl(p.clear)) : ramp(s, 2.5, 3.4);
        if (T < 0.93) { g.save(); g.translate(330, 238); g.rotate(-1.5 * T + sway); giant(0, 0, 1.6, now, { spear: 0, h1: [20, -52] }); g.restore(); }
        const lay = T > 0.9 ? 1 : 0, sp = lerp(0, 1.42, T); put(368, 236, 1.6, () => { limb([[0, 0], [0, -132]], '#6b4530', 4.6); poly([[-6, -130], [0, -156], [6, -130]], '#aeb6c0'); }, lay ? 1.46 : sp); if (lay) plate(214, 234, 1, 1.35);
        const S0 = p.sword, dx = lerp(116, 250, S0), dy = 240; const arm = S0 > 0.4; person('davidboy', dx, dy, { k: 0.88, step: gait('fd', dx), nod: 0.12 * p.clear * (1 - S0), h1: arm ? [18, -88] : [18, -46], h2: arm ? [14, -80] : [-12, -44], breath: Math.sin(now * 5) * 1.5 }); if (arm) { const hx = dx + 16, hy = dy - 78; limb([[hx, hy + 9], [hx, hy - 10]], '#6b4530', 5); limb([[hx - 11, hy - 10], [hx + 11, hy - 10]], BRONZE, 5); poly([[hx - 5, hy - 12], [hx - 4, hy - 84], [hx, hy - 94], [hx + 4, hy - 84], [hx + 5, hy - 12]], '#c9ced6'); poly([[hx, hy - 12], [hx, hy - 94], [hx + 4, hy - 84], [hx + 5, hy - 12]], '#98a1ac'); glow(hx, hy - 80, 34, 0.5, '255,250,226'); } else cords(dx + 16, dy - 40, Math.sin(now * 3.2) * 8); pouch(dx - 2, dy - 45, 0.8);
        // 尘土
        if (D > 0.02) for (let n = 0; n < 30; n++) { const a = RN[n] * Math.PI, r = 20 + RN[n + 30] * 130 * (0.5 + 0.5 * D), x = 262 + Math.cos(a) * r * 1.15, y = 240 - Math.sin(a) * r * 0.55 * (0.35 + 0.65 * D) + Math.sin(now * 0.7 + n) * 3; oval(x, y, (20 + RN[n + 60] * 26) * (0.55 + 0.45 * D), (14 + RN[n + 90] * 18) * (0.5 + 0.5 * D), `rgba(${n % 2 ? '222,200,146' : '206,182,126'},${0.86 * cl(D * 1.15)})`); }
      });
    },
    /** 扫罗和押尼珥在山上看：远远的那个少年正走下山谷 */
    watch({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 20, 13], hills: ['#a9ad95', '#97a07a'], y: 170 });
      lens(v, 0.55, () => { const q = [[150, 1100]]; for (let x = 150; x <= 1900; x += 25) q.push([x, 226 - 74 * cl((x - 250) / 220) ** 0.8]); q.push([1900, 1100]); poly(q, '#a5935a'); for (let n = 0; n < 40; n++) soldier(330 + (n % 20) * 15, 200 - 26 * cl((n % 20) / 12) + Math.floor(n / 20) * 9, 1.1, n % 2 ? '#5f7590' : '#4f6580', '#c4573f'); person('davidboy', 268 + Math.sin(now * 0.1) * 1, 232, { k: 0.17, step: now * 4 }); staff(272, 232, 15); giant(330, 226, 0.36, now); });
      lens(v, 1, () => { poly([[-1500, 214], [210, 214], [260, 232], [330, 300], [400, 420], [400, 1100], [-1500, 1100]], '#c0a866'); banner(60, 216, 130, '#c98a3c', now); person('abner', 118, 224, { k: 1.02, h1: p.ask > 0.4 ? [24, -50] : [14, -46], h2: p.ask > 0.4 ? [-22, -52] : undefined, nod: 0.05 }); person('saul', 176, 226, { k: 1.2, h1: [lerp(14, 36, p.ask), lerp(-48, -70, p.ask)], nod: 0.08 }); });
    },
  };
  return { ...SETS, valley2: SETS.valley, valley3: SETS.valley, valley4: SETS.valley, line2: SETS.line, line3: SETS.line, tent0: SETS.tent, tent2: SETS.tent, duel1: SETS.duel, grass: SETS.flight, shield: SETS.flight };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
