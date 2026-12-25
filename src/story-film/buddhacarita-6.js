// 《佛所行赞》第 6 章，「讲成故事」：养马的车匿想把王子带回家。他得了一捧首饰、一堆要带的话，最后牵着一匹空马往回走。
// 王子不画样子，只画一团光；换上赭色衣以后，光的四周多几条赭色的云带。人物、林子、王宫、白马都在 buddhacarita-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  ride: { cx: 200, cy: 140, z: 0.9, night: 0, x: 120, light: 1 },
  // 林子边。hx 白马，kx 车匿，lx 王子的光；time 0 清晨 → 1 白天
  glade: { cx: 215, cy: 148, z: 0.95, time: 0, hx: 130, hn: 0.12, kx: 60, kf: 1, lx: 140, ly: 96, pat: 0, nod: 0, lean: 0, palm: 0, hold: 0, give: 0, kneel: 0, beg: 0, tear: 0, look: 0, sword: 0, cut: 0, toss: 0, hunter: 0, swap: 0, god: 0, robe: 0, fall: 0, hug: 0, warm: 0 },
  hands: { cx: 200, cy: 150, z: 1, gold: 0, pearl: 0 },
  court: { cx: 200, cy: 150, z: 1.05, bow: 0 },
  cycle: { cx: 120, cy: 184, z: 1.5 },
  parting: { cx: 200, cy: 150, z: 1.2, part: 0 },
  shade: { cx: 200, cy: 140, z: 1, near: 0 },
  mud: { cx: 200, cy: 160, z: 1.1, sink: 0 },
  stable: { cx: 200, cy: 150, z: 1.1, untie: 0 },
  home: { cx: 90, cy: 150, z: 1.3 },
  gate: { cx: 200, cy: 150, z: 0.95, x: 380, ask: 0, wait: 0 },
  moon: { cx: 200, cy: 130, z: 1 },
  canopy: { cx: 200, cy: 145, z: 1 },
  roost: { cx: 200, cy: 140, z: 1.05, fly: 0 },
  leaves: { cx: 200, cy: 130, z: 1, drift: 0, turn: 0 },
  heaven: { cx: 200, cy: 170, z: 1, rise: 0 },
  road: { cx: 260, cy: 150, z: 1.1, x: 330, down: 0, late: 0, pearl: 0 },
};
// 同一个地方，隔了别的画面再回来：每一段另写起始的样子，免得走过的路再走一次
const G = START.glade, T1 = { ...G, time: 1, hx: 118, kx: 216, lx: 292, ly: 152 };
Object.assign(START, {
  gladeTell: { ...T1, hold: 1, nod: 0.12, cx: 215, cy: 148, z: 1.7 },
  gladeBeg: { ...T1, kneel: 1, palm: 1, tear: 1, nod: 0.1, cx: 236, cy: 180, z: 1.6 },
  gladeStay: { ...T1, nod: 0.25, cx: 230, cy: 150, z: 1.1 },
  gladeHorse: { ...T1, hx: 206, hn: 1.1, kx: 92, ly: 150, cx: 230, cy: 160, z: 1.3 },
  gladeSword: { ...T1, hx: 118, kx: 216, cx: 240, cy: 150, z: 1.3 },
  gladeRobe: { ...T1, cx: 270, cy: 150, z: 1.4 },
  gladeGo: { ...T1, robe: 1, swap: 1, god: 1, hunter: 1, tear: 1, nod: 0.1, warm: 1, cx: 270, cy: 150, z: 1.2 },
  gladeHug: { ...T1, robe: 1, swap: 1, god: 1, hunter: 1, warm: 1, hug: 1, hx: 126, hn: 0.12, lx: 600, cx: 210, cy: 146, z: 1.3 },
  rideNight: { ...START.ride, night: 1, x: 130 },
  roadLate: { ...START.road, late: 1, x: 260, cx: 230 },
  wait: { cx: 200, cy: 150, z: 0.95, x: -900, ask: 0, wait: 1 },
});
export const BEATS = chain(START, [
  ['它跑了一整夜', 'ride', 7, { x: 215, cx: 210, cy: 146, z: 1.1 }],
  ['车匿一路跟着马跑', 'ride', 6, { x: 235, cx: 170, cy: 164, z: 1.9 }],
  ['那片林子到了', 'glade', 7, { cx: 330, cy: 164, z: 1.25 }],
  ['王子从马背上下来', 'glade', 7, { lx: 292, ly: 152, kx: 78, pat: 1, cx: 215, cy: 154, z: 1.3 }],
  ['车匿听见他声音里的高兴', 'glade', 6, { kx: 216, hx: 118, pat: 0, cx: 220, cy: 142, z: 2 }],
  ['让我看到了你对我的忠心', 'glade', 6, { cx: 256, cy: 146, z: 1.6 }],
  ['车匿低下头', 'glade', 5, { nod: 0.5, cx: 214, cy: 140, z: 2.8 }],
  ['像你这样的，在世上很难找到', 'glade', 6, { nod: 0.3, cx: 292, cy: 150, z: 2.2 }],
  ['车匿越听越不安', 'glade', 5, { nod: 0.1, look: 1, cx: 200, cy: 144, z: 1.9 }],
  ['你牵着马回去吧', 'glade', 6, { cx: 180, cy: 152, z: 1.05 }],
  ['王子取下身上的首饰', 'glade', 7, { look: 0, give: 1, hold: 1, nod: 0.3, cx: 248, cy: 152, z: 1.9 }],
  ['最后是头冠上的一颗明珠', 'hands', 8, { gold: 1, pearl: 1, cx: 200, cy: 152, z: 1.25 }],
  ['他要车匿把话记住', 'court', 8, { bow: 1, cx: 190, cy: 160, z: 1.35 }],
  ['一圈一圈没有尽头', 'cycle', 9, { cx: 212, cy: 164, z: 1.0 }],
  ['相聚就算维持得再久', 'parting', 8, { part: 1, cx: 204, cy: 158, z: 1.12 }],
  ['车匿想，国王一定会说', 'gladeTell', 5, { cx: 212, cy: 142, z: 2.3 }],
  ['王子把这一句也答了', 'shade', 8, { near: 1, cx: 200, cy: 142, z: 1.12 }],
  ['最后一句，车匿以为自己听错了', 'gladeTell', 6, { look: 1, nod: -0.1, cx: 236, cy: 144, z: 1.7 }],
  ['车匿合起双掌', 'gladeTell', 6, { look: 0, palm: 1, hold: 0, kneel: 1, tear: 1, nod: 0.1, cx: 232, cy: 172, z: 2.1 }],
  ['主人，你这个让亲人受苦的念头', 'mud', 8, { sink: 1, cx: 196, cy: 172, z: 1.35 }],
  ['他看着满地又尖又硬的草芽', 'gladeBeg', 6, { cx: 256, cy: 214, z: 2.8 }],
  ['然后他说出了压在心里一夜的事', 'stable', 7, { untie: 1, cx: 196, cy: 154, z: 1.3 }],
  ['昨夜解开缰绳的', 'stable', 5, { cx: 192, cy: 166, z: 3 }],
  ['他替家里的人求情', 'home', 7, { cx: 70, cy: 148, z: 1.65 }],
  ['还有王后', 'home', 6, { cx: 235, cy: 150, z: 1.8 }],
  ['还有王妃耶输陀罗', 'home', 7, { cx: 402, cy: 154, z: 1.9 }],
  ['车匿替所有的人都求过了', 'gladeBeg', 6, { beg: 1, cx: 244, cy: 184, z: 1.75 }],
  ['他想到城门口', 'gate', 7, { x: 250, cx: 214, cy: 176, z: 1.4 }],
  ['宫里的女子会围上来', 'gate', 6, { ask: 1, x: 250, cx: 236, cy: 190, z: 1.9 }],
  ['至于说王子没有德行', 'moon', 8, { cx: 206, cy: 124, z: 1.15 }],
  ['求你可怜可怜我', 'gladeBeg', 6, { beg: 0.3, tear: 1, nod: -0.12, cx: 214, cy: 184, z: 2.6 }],
  ['王子听完了，声音还是很平静', 'gladeBeg', 6, { beg: 0, cx: 292, cy: 156, z: 2.1 }],
  ['他说起生他的母亲', 'canopy', 7, { cx: 206, cy: 150, z: 1.2 }],
  ['就像鸟儿聚在过夜的树上', 'roost', 9, { fly: 1, cx: 205, cy: 126, z: 1.05 }],
  ['云聚到一起，又散开', 'leaves', 8, { drift: 1, turn: 1, cx: 200, cy: 128, z: 1.12 }],
  ['车匿说不出话来', 'gladeStay', 6, { cx: 234, cy: 158, z: 1.35 }],
  ['还有一句话，要带给城里等他的人', 'wait', 8, { cx: 214, cy: 176, z: 1.5 }],
  ['车匿把这句话记住了', 'gladeStay', 5, { nod: 0.4, cx: 208, cy: 144, z: 2.7 }],
  ['白马走上前来', 'gladeHorse', 7, { cx: 262, cy: 196, z: 2.2 }],
  ['王子摸着它', 'gladeHorse', 6, { hn: 0.5, ly: 142, cx: 256, cy: 166, z: 1.7 }],
  ['他从车匿手里拿过了剑', 'gladeSword', 6, { sword: 1, cx: 264, cy: 148, z: 1.9 }],
  ['剑柄镶着宝石', 'gladeSword', 5, { sword: 2, cx: 300, cy: 118, z: 3 }],
  ['车匿还没来得及喊', 'gladeSword', 5, { cut: 1, look: 1, cx: 262, cy: 146, z: 1.6 }],
  ['王子把它们抛向空中', 'gladeSword', 7, { toss: 1, sword: 0, cx: 262, cy: 92, z: 1.2 }],
  ['它们没有落回地上', 'heaven', 7, { rise: 1, cx: 200, cy: 112, z: 1.2 }],
  ['王子身上还有一件细布衣', 'gladeRobe', 6, { robe: 1, cx: 290, cy: 160, z: 2.5 }],
  ['这时候，林子边走来一个猎人', 'gladeRobe', 7, { hunter: 1, cx: 320, cy: 158, z: 1.5 }],
  ['两件衣服换了手', 'gladeRobe', 8, { swap: 1, god: 1, cx: 326, cy: 134, z: 1.35 }],
  ['车匿看呆了', 'gladeRobe', 5, { look: 1, cx: 246, cy: 150, z: 2 }],
  ['王子叫满脸是泪的车匿回去', 'gladeGo', 7, { lx: 372, cx: 300, cy: 154, z: 1.5 }],
  ['红褐色的衣服在树干中间闪了几下', 'gladeGo', 6, { lx: 470, ly: 178, cx: 380, cy: 164, z: 1.8 }],
  ['车匿举起双臂', 'gladeGo', 7, { fall: 1, lx: 540, cx: 236, cy: 172, z: 1.35 }],
  ['他爬起来，又望了一眼', 'gladeHug', 7, { cx: 172, cy: 148, z: 1.9 }],
  ['他牵着马往回走', 'road', 8, { x: 240, down: 1, cx: 214, cy: 158, z: 1.2 }],
  ['昨天夜里，也是这条路', 'rideNight', 7, { x: 250, cx: 226, cy: 144, z: 1.1 }],
  ['身体往城里走', 'roadLate', 7, { x: 150, cx: 214, cy: 146, z: 0.9 }],
  ['布包里那颗明珠还亮着', 'roadLate', 7, { pearl: 1, cx: 66, cy: 166, z: 2.3 }],
]);

const sets = (K) => {
  const { g } = K, S = bcStage(K), { poly, limb, box, oval, glow, fade, put, lens, person, heldBow, tree, tusker, cam, u1, curve, shape, flat, siddhartha, kanthaka, devas, leafhut, crowd, throne, couch, dusky, petals, jewels, sword, locks, baby } = S;
  const moving = (p, B, k, e = 1.5) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  /** 小鸟：flap 0 收着翅膀，1 在飞 */
  const bird = (x, y, k, now, flap = 0, f = 1, c = '#fdf3de', d = '#d9b48a') => put(x, y, k, () => { oval(0, -4, 6.4, 4, c, -0.15); oval(5.6, -8, 3, 3, c); poly([[8, -9], [12, -7.6], [8, -6.6]], '#e08a3c'); poly([[-5, -5], [-13, -2], [-5, -2]], d); if (flap) { const w = Math.sin(now * 11 + x * 0.1) * 11; poly([[-3, -5], [3, -5], [-3, -6 - w], [-7, -5 - w]], d); } else oval(-1, -4, 4.4, 2.6, d, 0.2); }, 0, f);
  /** 趴着睡的鹿 */
  const dozy = (x, y, k, now, f = 1) => put(x, y, k, () => { oval(0, -9 - Math.sin(now * 1.2 + x) * 0.5, 21, 9.6, '#c98a4e'); limb([[-14, -1], [2, -1]], '#a8703c', 3.4); limb([[8, -2], [20, -2]], '#a8703c', 3.4); limb([[14, -13], [22, -20]], '#c98a4e', 7); limb([[22, -20], [31, -13]], '#c98a4e', 6.4); limb([[20, -23], [14, -27]], '#a8703c', 3); for (let n = 0; n < 5; n++) oval(-11 + n * 5, -13 + (n % 2) * 3.4, 1.5, 1.5, '#fbe9cc'); }, 0, f);
  const cloud = (x, y, k, a = 0.95) => put(x, y, k, () => { const c = `rgba(255,252,244,${a})`; oval(0, 0, 46, 11, c); oval(-15, -8, 21, 13, c); oval(11, -12, 24, 17, c); oval(29, -3, 17, 9, c); });
  const pearl = (x, y, r, now, a = 1) => { glow(x, y, r * 8, 0.8 * a, '255,240,196'); oval(x, y, r, r, '#fffdf2'); oval(x + r * 0.24, y + r * 0.24, r * 0.66, r * 0.66, '#f8e6bd'); oval(x - r * 0.3, y - r * 0.32, r * 0.3, r * 0.24, '#ffffff'); for (let n = 0; n < 4; n++) { const t = (n / 4) * TAU + 0.78, q = r * (1.7 + 0.4 * Math.sin(now * 3 + n)); limb([[x + Math.cos(t) * r * 1.4, y + Math.sin(t) * r * 1.4], [x + Math.cos(t) * q * 1.3, y + Math.sin(t) * q * 1.3]], `rgba(255,244,206,${a})`, r * 0.14); } };
  /** 光下面飘着的一幅布：不画人，也不画成衣服穿着的样子，像一条晚霞横在月亮底下 */
  const drape = (x, y, now, c, d, a, geese = 0) => { if (a <= 0.02) return; const M = 22, Y = (u, o) => 24 + Math.sin(u * 7.4 - now * 1.6 + o) * 4.4 - (u - 0.4) * (u - 0.4) * 34, X = (u) => -42 + u * 92;
    const strip = (y0, h, col, o) => { const top = [], bot = []; for (let i = 0; i <= M; i++) { const u = i / M, w = h * (0.4 + 0.6 * Math.sin(Math.PI * Math.min(1, u * 0.8 + 0.2))); top.push([X(u), y0 + Y(u, o) - w / 2]); bot.push([X(u), y0 + Y(u, o) + w / 2]); } const m = [X(0) + 9, y0 + Y(0.05, o)]; poly([...top, ...bot.slice().reverse(), m], col); return bot; };
    fade(a, () => put(x, y, 1, () => { strip(9, 13, d, 0.7); const bot = strip(0, 18, c, 0); limb(bot, geese ? '#f0b451' : '#eaa35e', 1.8); if (geese) for (let n = 0; n < 4; n++) { const u = 0.17 + n * 0.19, gx = X(u), gy = Y(u, 0) + (n % 2 ? 3 : -3); oval(gx, gy, 4, 2.1, '#e5a63c'); limb([[gx + 2.6, gy - 0.4], [gx + 5.4, gy - 4.4]], '#e5a63c', 1.4); poly([[gx - 2, gy], [gx + 1, gy - 1], [gx - 4, gy - 5]], '#e5a63c'); } })); };
  /** 王子：光，落在地上的一圈亮，还有衣服 */
  const prince = (p, now, x, y, r = 13, ground = 1) => { if (ground) { g.save(); g.translate(x, 234); g.scale(1, 0.24); glow(0, 0, 62, 0.75); g.restore(); } const w = cl(p.robe) * (1 - p.swap), o = cl(p.robe) * p.swap; siddhartha(x, y, now, { r, cool: 1 }); if (r > 9) { drape(x, y, now, '#fdf6e6', '#e2d3b4', w, 1); drape(x, y, now, '#cf7a38', '#a8582a', o); } };
  /** 割下来的头冠和头发，头巾拖在后面 */
  const cutHair = (x, y, k, now, rot = 0, fly = 1) => put(x, y, k, () => { shape('#efc98a', () => { g.moveTo(-9, 2); g.bezierCurveTo(-34 * fly - 6, -4 + Math.sin(now * 4) * 5, -58 * fly - 6, 15 + Math.sin(now * 4 + 1) * 6, -92 * fly - 6, 3 + Math.sin(now * 4 + 2) * 7); g.bezierCurveTo(-60 * fly - 6, 25, -34 * fly - 6, 17, -9, 14); }); put(0, 12, 1, () => locks(0, 0, 1)); poly([[-15, 1], [15, 1], [17, -13], [9, -5], [1, -19], [-7, -5], [-16, -13]], '#f0b451'); limb([[-15, 1], [15, 1]], '#fff0c0', 2.6); oval(1, -7, 2.8, 2.8, '#c2413c'); }, rot);

  /** 车匿：站着、合掌、跪下、捧着首饰 */
  const groom = (p, B, now) => {
    const x = p.kx, walk = moving(p, B, 'kx'), kn = ramp(p.kneel, 0.15, 0.95), sob = p.tear * Math.sin(now * 5.2) * 0.018, o = { face: p.kf, k: 1, nod: p.nod - 0.16 * p.look + sob, lean: p.lean + 0.03 + sob, breath: Math.sin(now * (1.3 + p.tear)) * (0.6 + p.tear * 0.5), step: walk ? now * 6 : null };
    if (p.fall > 0.02) { const f = p.fall, up = cl(f / 0.4), dn = ramp(f, 0.42, 1); person('chandaka', x, 234, { ...o, sit: dn, seat: 13, lean: lerp(-0.08, 1.12, dn), nod: lerp(-0.2, 0.4, dn), h1: dn > 0 ? [lerp(16, 58, dn), lerp(-116, -3, dn)] : [lerp(8, 16, up), lerp(-40, -116, up)], h2: dn > 0 ? [lerp(-10, 50, dn), lerp(-114, -2, dn)] : [lerp(-5, -10, up), lerp(-40, -114, up)] }); return; }
    if (kn > 0.02) { const b = p.beg, palm = p.palm > 0.5; person('chandaka', x, 234, { ...o, step: null, sit: kn, seat: 17, lean: 0.1 + b * 0.5 + sob, nod: p.nod + b * 0.1 + sob, h1: b > 0.05 ? [lerp(20, 52, b), lerp(-48, -20, b)] : palm ? [21, lerp(-66, -49, kn)] : undefined, h2: b > 0.05 ? [lerp(18, 45, b), lerp(-46, -17, b)] : palm ? [20, lerp(-64, -47, kn)] : undefined }); if (p.tear > 0.3) drops(x + 13 + b * 22, 234 - 68 + b * 12, now, p.tear); return; }
    const h = p.hold > 0.05, palm = p.palm > 0.5; person('chandaka', x, 234, { ...o, h1: h ? [24, -50] : palm ? [20, -66] : p.pat > 0.4 ? [26, -66] : undefined, h2: h ? [16, -47] : palm ? [19, -64] : undefined }); if (h) jewels(x + p.kf * 20, 185, 0.72 * cl(p.hold * 1.2)); if (p.tear > 0.3) drops(x + p.kf * 9, 146, now, p.tear);
  };
  const drops = (x, y, now, a = 1) => { for (let n = 0; n < 2; n++) { const u = u1(now * 0.5 + n / 2); oval(x + n * 3, y + u * u * 44, 1.7, 2.5, `rgba(206,238,255,${a * (1 - u * 0.8)})`); } };
  /** 林子深处的几间叶子屋、睡着的鹿、枝头的鸟 */
  const grove = (now, day) => { tree(-46, 232, 1.5, day ? '#5d9a68' : '#6f8f74', day ? '#4a8455' : '#5d7c66'); leafhut(520, 232, 1.1); leafhut(612, 236, 1.3); tree(404, 230, 1.55, day ? '#5fa06a' : '#7a9a78', day ? '#4d8a58' : '#668468'); for (const [x, y, f] of [[372, 128, 1], [392, 86, -1], [416, 92, 1], [440, 124, -1]]) bird(x, y - 8, 0.95, now, 0, f); dozy(356, 238, 1, now, 1); dozy(438, 243, 1.1, now, -1); S.deer(470, 236, 1, now, -1, 1); };

  const glade = ({ s, now, p, B }) => {
    const v = cam(p, now), day = p.time > 0.5; S.forest(v, now, { time: day ? 'day' : 'dawn', deep: 0.4 });
    lens(v, 1, () => {
      grove(now, day);
      const far = ramp(p.lx, 330, 540), r = lerp(13, 6.5, far), lx = p.lx, ly = p.ly;
      if (lx > 335) { prince(p, now, lx, ly, r, far < 0.5); for (const x of [506, 574]) { shape(day ? '#7d6048' : '#7a5f58', () => { g.moveTo(x - 15, 235); g.quadraticCurveTo(x - 7, 190, x - 7, 60); g.lineTo(x - 7, -180); g.lineTo(x + 9, -180); g.lineTo(x + 8, 60); g.quadraticCurveTo(x + 8, 195, x + 17, 235); }); } }
      const walkH = moving(p, B, 'hx'); if (p.hug > 0.02) { const q = Math.sin(now * 5) * 0.8, X = p.hx; person('chandaka', X + 16, 235, { lean: 0.14, nod: 0.34 + q * 0.02, h1: [20, -60], breath: Math.sin(now * 2.2) }); kanthaka(X, 234, 1.05, now, { nod: p.hn, rein: 0 }); limb([[X + 24, 158 + q], [X + 38, 168 + q], [X + 53, 160 + q]], '#94603d', 7); limb([[X + 22, 157 + q], [X + 33, 165 + q]], '#3f7f8a', 10); limb([[X + 45, 164.4 + q], [X + 47, 163.2 + q]], '#f4cf7d', 7.6); oval(X + 54, 159 + q, 4.2, 4.2, '#94603d'); drops(X + 32, 148, now); return; }
      kanthaka(p.hx, 234, 1.05, now, { nod: p.hn, go: walkH ? 0.4 : 0, pace: 6, hand: p.kx > p.hx + 60 && p.kneel < 0.3 && p.hold < 0.3 && p.fall < 0.02 ? [(p.kx + 4 - p.hx) / 1.05, -42] : undefined });
      if (p.hn > 0.6) drops(p.hx + 54, 188, now);
      groom(p, B, now);
      // 首饰一件一件飞到车匿手里
      if (p.give > 0.01 && p.give < 0.995) for (let n = 0; n < 5; n++) { const u = ramp(p.give, n * 0.16, n * 0.16 + 0.34); if (u > 0 && u < 1) { const x = lerp(lx - 6, p.kx + 22, u), y = lerp(ly, 182, u) - Math.sin(Math.PI * u) * 26; curve('#f0b451', 3, () => g.ellipse(x, y, 9 - n % 3 * 2, 6, now + n, 0, TAU)); oval(x, y + 6, 2.4, 2.4, n % 2 ? '#c2413c' : '#3a979c'); } }
      if (lx <= 335) prince(p, now, lx, ly, r);
      // 剑：从车匿手里到光的旁边，出鞘
      if (p.sword > 0.02 || p.cut > 0.02) { const a = cl(p.sword), d = cl(p.sword - 1), x = lerp(p.kx + 26, lx + 25, a), y = lerp(196, ly + 22, a), rot = lerp(0.9, 0.12, a); if (p.toss < 0.9) fade(1 - p.toss, () => { glow(x + 3, y - 30, 40, 0.6 * d, '170,226,240'); sword(x, y, 66, rot); put(x, y, 1.1, () => { limb([[0, -13 - d * 0], [0, -56]], 'rgba(90,190,206,.55)', 2.4); if (d < 0.98) limb([[0, -14 - d * 48], [0, -57 - d * 48 * 0.2]], '#7a3f34', 9.4 * (1 - d)); }, rot); }); if (d > 0.5) put(lx - 40, 232, 1, () => { limb([[0, 0], [44, -4]], '#7a3f34', 8); limb([[0, 0], [6, -0.6]], '#f0b451', 9); limb([[38, -3.6], [44, -4]], '#f0b451', 9); }); }
      if (p.cut > 0.02) { const c = p.cut, t = p.toss, x = lerp(lx, lx - 54, t), y = lerp(ly - 27, -4, t); if (c < 0.98) curve(`rgba(226,248,255,${Math.sin(Math.PI * c)})`, 5, () => { g.moveTo(lx - 44, ly - 8); g.quadraticCurveTo(lx, ly - 38, lx + 48, ly - 24); }); if (c > 0.4) cutHair(x, y - (c - 0.4) * 14, 0.95, now, lerp(0.05, -0.5, t), 0.3 + 0.7 * t); }
      // 猎人和两件衣服
      if (p.hunter > 0.02) {
        const at = B.at.startsWith('两件衣服'), sw = p.swap, up = at ? ramp(s, 3.8, 7.4) : p.god > 0.98 ? 1 : 0, hx = lerp(560, 372, p.hunter), go = p.hunter < 0.98;
        if (up < 0.03) { person(sw > 0.5 ? 'page' : 'hunter', hx, 235, { face: -1, step: go ? now * 5 : null, h1: go ? [16, -46] : [34, -56], h2: [12, -45] }); if (sw < 0.5) heldBow(hx + (go ? -14 : 24), 188, 74, 1); }
        else if (up < 0.99) { const y = lerp(170, -60, up); glow(hx, y, 90, 0.9 * (1 - up * 0.4), '226,238,255'); oval(hx, y, 7, 11, '#fbfcff'); for (const d of [-1, 1]) oval(hx + d * 17, y + 20, 24, 6, 'rgba(240,246,255,.75)'); shape('#fdf6e6', () => { const w = Math.sin(now * 3) * 4; g.moveTo(hx - 7, y + 4); g.quadraticCurveTo(hx - 26, y + 40 + w, hx - 10, y + 82); g.quadraticCurveTo(hx + 10, y + 62, hx + 16, y + 84 + w); g.quadraticCurveTo(hx + 20, y + 40, hx + 8, y + 4); }); if (up < 0.6) for (let n = 0; n < 10; n++) oval(hx - 30 + RN[n] * 60, y + 70 + RN[n + 9] * 60, 1.8, 1.8, 'rgba(250,252,255,.9)'); }
        if (sw > 0.02 && sw < 0.98) { const u = sw, a = lerp(hx - 34, lx + 10, u), b = lerp(lx + 10, hx - 30, u); S.cloth(a, 186 - Math.sin(Math.PI * u) * 22, 0.9, '#cf7a38', '#a8582a'); S.cloth(b, 190 + Math.sin(Math.PI * u) * 14, 0.9, '#fdf6e6', '#e2d3b4'); }
      }
      if (p.warm > 0.02) { glow(lx, ly, 150, 0.3 * p.warm * (1 - far), '240,150,90'); }
      // 前面几丛草
      for (let n = 0; n < 16; n++) { const x = 226 + n * 8.6 + RN[n + 3] * 5, y = 243 + RN[n + 13] * 11; poly([[x - 2.6, y], [x + (RN[n + 33] - 0.5) * 6, y - 13 - RN[n + 23] * 8], [x + 2.6, y]], n % 2 ? '#4f7f46' : '#6b9a50'); }
    });
  };

  const ride = ({ now, p }) => {
    const v = cam(p, now), n0 = p.night > 0.5; S.wild(v, now, { time: n0 ? 'night' : 'dawn' });
    lens(v, 0.85, () => { for (let n = 0; n < 12; n++) { const x = u1((n * 170 + RN[n] * 60 - now * 74) / 2040) * 2040 - 800; tree(x, 226, 0.95 + RN[n + 9] * 0.4, n0 ? '#26485a' : '#7f9478', n0 ? '#1f3a4c' : '#6a7f68'); } });
    lens(v, 1, () => { box(-1600, 226, 3600, 26, n0 ? '#46507a' : '#c9ab84'); for (let n = 0; n < 30; n++) { const x = u1((n * 61 - now * 150) / 1830) * 1830 - 700; limb([[x, 231 + RN[n] * 17], [x + 13, 231 + RN[n] * 17]], n0 ? '#5a6692' : '#b3936c', 2.4); }
      if (n0) devas(p.x + 40, 30, 0.6, now, 5, 60);
      kanthaka(p.x, 242, 1.05, now, { go: 1, pace: 8.5, night: n0, rider: () => siddhartha(0, -24, now, { r: 13, cool: 1 }) });
      person('chandaka', p.x - 66, 246, { lean: 0.24, nod: 0.05, step: now * 10, h1: [36, -72 + Math.sin(now * 8) * 2], h2: [-12, -54 + Math.sin(now * 10) * 6] });
      for (let n = 0; n < 7; n++) { const u = u1(now * 1.2 + n / 7); oval(p.x - 54 - u * 72, 244 - u * 10, 4 + u * 9, 3 + u * 4, `rgba(${n0 ? '150,160,210' : '232,208,176'},${0.5 * (1 - u)})`); } });
  };

  const road = ({ s, now, p, B }) => {
    const v = cam(p, now), n0 = p.late > 0.5, tm = n0 ? 'night' : 'dusk', X = p.x, first = B.at.startsWith('他牵着'); S.wild(v, now, { time: tm, sun: n0 ? [330, 34, 15] : [90, 128, 20] });
    lens(v, 1, () => { box(-1600, 228, 3600, 24, n0 ? '#46507a' : '#b48a6c'); for (let n = 0; n < 26; n++) limb([[-500 + n * 48 + RN[n] * 20, 233 + RN[n + 9] * 15], [-488 + n * 48 + RN[n] * 20, 233 + RN[n + 9] * 15]], n0 ? '#5a6692' : '#9c745a', 2.4);
      if (n0) { for (const [x, k] of [[380, 1.1], [446, 1.4], [512, 1.2]]) tree(x, 228, k, '#26485a', '#1f3a4c'); siddhartha(420, 196, now, { r: 5, cool: 1, bright: 0.8 }); }
      const dn = first ? p.down * ramp(s, 3, 4) * (1 - ramp(s, 6.2, 7.4)) : 0, go = moving(p, B, 'x') || (first && s > 7.5) ? 1 : 0, kx = X - 106;
      kanthaka(X, 240, 1.05, now, { face: -1, go: go * 0.42, pace: 5, nod: 0.5 + 0.2 * dn, night: n0, hand: [98, dn > 0.3 ? -26 : -44] });
      if (n0) glow(kx - 20, 186, 50 + 30 * p.pearl, 0.75, '255,240,196');
      person('chandaka', kx, 243, { face: -1, step: go && dn < 0.1 ? now * 5 : null, sit: dn, seat: 13, lean: 0.14 + 0.62 * dn + Math.sin(now * 1.7) * 0.04, nod: 0.34, h1: dn > 0.1 ? [lerp(12, 42, dn), lerp(-42, -3, dn)] : n0 ? [25, -50] : undefined, h2: dn > 0.1 ? [-8, -34] : n0 ? [15, -47] : undefined });
      if (n0) { const px = kx - 20, py = 186; glow(px, py, 20, 0.6, '255,240,196'); oval(px, py, 4.6, 4.6, '#fffdf2'); oval(px + 1, py + 1, 3, 3, '#f8e6bd'); shape('#e3bf94', () => { g.moveTo(px - 13, py - 1); g.quadraticCurveTo(px, py + 5, px + 13, py - 1); g.quadraticCurveTo(px + 11, py + 13, px, py + 13); g.quadraticCurveTo(px - 11, py + 13, px - 13, py - 1); }); curve('#c09a6c', 1.4, () => { g.moveTo(px - 6, py + 4); g.quadraticCurveTo(px - 3, py + 9, px + 1, py + 11); }); oval(px - 7, py + 9, 4.2, 4, '#94603d'); oval(px + 6, py + 10, 4, 3.8, '#8f5c3c'); } });
    if (n0) dusky(0.35);
  };

  /** 城门口。x 牵着空马的车匿走到哪；ask 女子围上来；wait 只有等的人 */
  const gate = ({ now, p, B }) => {
    const v = cam(p, now), w = p.wait > 0.5; S.sky('dusk', v, now, { snow: 1, sun: [320, 126, 20], hills: ['#8a6a94', '#7f7480'], y: 200 });
    lens(v, 1, () => { flat(226, '#c9a47c'); S.wall(-1500, 60, 230, 96); S.gate(100, 232, 1.05, { open: 1, inside: () => { box(-40, -112, 80, 112, '#f0b27a'); crowd(-34, 34, -4, 6, 0.9, now, { rows: 2 }); } }); poly([[60, 230], [140, 230], [330, 520], [40, 520]], '#dcb98c');
      if (w) { person('king', 176, 238, { h1: [22, -86], nod: -0.04 }); person('gotami', 212, 240, { h1: [16, -56], h2: [14, -54] }); person('yasodhara', 252, 241, { h1: [22, -48], h2: [16, -44] }); baby(275, 192, 0.8, now); person('lady', 128, 238, { h1: [20, -84] }); person('minister', 88, 240); person('page', 296, 244, { k: 0.8, h1: [18, -88] }); }
      else { person('king', 150, 238, { nod: 0.06, h1: [30, -56 - Math.sin(now * 1.6) * 3], h2: [24, -48] }); const go = moving(p, B, 'x'), a = p.ask, kx = p.x - 24; kanthaka(p.x + 82, 240, 1.05, now, { face: -1, go: go ? 0.4 : 0, pace: 5, nod: 0.55, hand: [96, -42] }); person('chandaka', kx, 243, { face: -1, step: go ? now * 5 : null, lean: 0.1, nod: 0.46 }); if (a > 0.02) for (const [who, x, f, q] of [['lady', 176, 1, 0], ['lady3', 144, 1, 1], ['lady2', 292, -1, 2], ['lady4', 326, -1, 3], ['lady5', 112, 1, 4]]) { const xx = x - f * (1 - a) * 190; person(who, xx, 246 + (q % 2) * 3, { face: f, step: a < 0.97 ? now * 7 + q : null, h1: [28, -58 - Math.sin(now * 2.6 + q) * 6], h2: [22, -50], lean: 0.08 }); } } });
  };

  const own = {
    ride, rideNight: ride, road, roadLate: road, gate, wait: gate,
    glade, gladeTell: glade, gladeBeg: glade, gladeStay: glade, gladeHorse: glade, gladeSword: glade, gladeRobe: glade, gladeGo: glade, gladeHug: glade,
    /** 车匿的两只手，金子堆在里面，最后落下一颗明珠 */
    hands({ now, p }) {
      const v = cam(p, now); S.forest({ ...v, z: 2, cy: 120 }, now, { time: 'day', deep: 0.6 }); dusky(0.55);
      lens(v, 1, () => { const y = lerp(-20, 143, ramp(p.pearl, 0.35, 1)); g.save(); g.translate(0, Math.sin(now * 2) * 0.8);
        for (const d of [-1, 1]) { limb([[200 + d * 180, 332], [200 + d * 94, 228]], '#3f7f8a', 54); limb([[200 + d * 110, 248], [200 + d * 92, 224]], '#e8dcc2', 44); limb([[200 + d * 98, 232], [200 + d * 66, 200]], '#94603d', 35); }
        shape('#7d4f33', () => { g.moveTo(116, 152); g.quadraticCurveTo(200, 134, 284, 152); g.quadraticCurveTo(272, 212, 200, 224); g.quadraticCurveTo(128, 212, 116, 152); });
        glow(200, 150, 110, 0.5);
        for (const [x, yy, a, b, q] of [[158, 166, 30, 13, -0.2], [240, 166, 30, 13, 0.25], [198, 172, 36, 13, 0], [176, 153, 24, 10, 0.3], [228, 152, 22, 10, -0.2]]) { curve('#b57a24', 8, () => g.ellipse(x, yy + 2, a, b, q, 0, TAU)); curve('#f0b451', 6, () => g.ellipse(x, yy, a, b, q, 0, TAU)); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + q; oval(x + Math.cos(t) * a, yy + Math.sin(t) * b, 3.6, 3.6, ['#c2413c', '#fdf3de', '#3a979c'][n % 3]); } }
        pearl(200, y, 13, now);
        for (const d of [-1, 1]) { shape(d < 0 ? '#9d6844' : '#94603d', () => { g.moveTo(200, 240); g.quadraticCurveTo(200 + d * 62, 244, 200 + d * 94, 208); g.quadraticCurveTo(200 + d * 106, 178, 200 + d * 94, 146); g.quadraticCurveTo(200 + d * 81, 138, 200 + d * 75, 153); g.quadraticCurveTo(200 + d * 58, 184, 200, 188); }); for (let n = 0; n < 4; n++) limb([[200 + d * (10 + n * 14), 228 - n * 4], [200 + d * (5 + n * 15), 192 - n * 2]], '#77492d', 2); limb([[200 + d * 87, 174], [200 + d * 73, 146]], d < 0 ? '#9d6844' : '#94603d', 14); }
        g.restore(); });
    },
    /** 想着见到国王的样子：跪下，把明珠捧上去 */
    court({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'dusk' });
      lens(v, 1, () => { throne(92, 230, 1); person('king', 86, 208, { sit: 1, seat: 24, lean: 0.16, nod: 0.3, h1: [30, -52 - p.bow * 4], h2: [14, -32], breath: Math.sin(now * 1.2) * 0.7 }); const b = 0.55 + 0.45 * Math.sin(now * 1.1); person('chandaka', 232, 234, { face: -1, sit: p.bow, seat: 17, lean: 0.2 + 0.26 * b * p.bow, nod: 0.24 + 0.2 * b, h1: [42, lerp(-66, -58, b)], h2: [38, lerp(-62, -54, b)] }); pearl(187, 168 + 8 * b, 5.4, now); person('minister', 318, 236, { face: -1, nod: 0.1 }); });
    },
    /** 生、老、死，又生：走过一棵棵树，每次走出来就换了年纪 */
    cycle({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [40, 116, 22], hills: ['#94688a', '#80627c'], y: 196 });
      lens(v, 1, () => { flat(222, '#8a7a62'); box(-1600, 226, 3600, 22, '#c9a07a'); const T = [-28, 92, 212, 332, 452];
        for (let n = 0; n < 18; n++) { const u = u1(n / 18 + now * 0.028), x = lerp(-388, 692, u), i = Math.floor((x + 28) / 120), j = ((i % 4) + 4) % 4; if (j === 3) { fade(0.9, () => { glow(x, 206, 15, 0.7, '214,222,255'); oval(x, 206 + Math.sin(now * 2 + n) * 3, 3, 3, '#f3f1ff'); }); continue; } person(['child', 'man', 'oldman'][j], x, 240, { k: [0.62, 1, 0.94][j], step: now * [6, 4.4, 3][j] + n, lean: [0.02, 0.03, 0.26][j], nod: [0, 0, 0.12][j], h1: j === 2 ? [22, -50] : undefined }); if (j === 2) limb([[x + 21, 241], [x + 21, 176]], '#8a5a34', 3.2); }
        for (const x of [-508, -388, -268, -148, ...T, 572, 692]) { shape('#5f4650', () => { g.moveTo(x - 26, 252); g.quadraticCurveTo(x - 14, 218, x - 13, 60); g.lineTo(x - 12, -180); g.lineTo(x + 12, -180); g.lineTo(x + 13, 60); g.quadraticCurveTo(x + 14, 218, x + 28, 252); }); curve('#4c3742', 2.6, () => { g.moveTo(x - 5, 60); g.quadraticCurveTo(x - 6, 180, x - 12, 246); }); oval(x, 14, 72, 34, '#6f7a5a'); oval(x - 34, 30, 34, 22, '#7f8a66'); oval(x + 30, 33, 32, 20, '#63704f'); } });
    },
    /** 一家人在一起，然后各走各的 */
    parting({ now, p }) {
      const v = cam(p, now), t = p.part, st = t > 0.02 && t < 0.97 ? now * 5 : null; S.terrace(v, now, { time: 'dusk' });
      lens(v, 1, () => { person('gotami', lerp(122, 34, t), 236, { face: t > 0.02 ? -1 : 1, step: st, nod: 0.2 * t }); person('king', lerp(158, 92, t), 238, { face: 1, nod: 0.24 * t, h1: t > 0.5 ? [28, -60] : [20, -52] }); person('yasodhara', lerp(246, 274, t), 238, { face: t > 0.4 ? 1 : -1, h1: [22, -48], h2: [16, -44], nod: 0.12 }); baby(lerp(246, 274, t) + (t > 0.4 ? 23 : -23), 189, 0.8, now); siddhartha(lerp(202, 372, t), lerp(168, 150, t), now, { r: 13 - 3 * t, cool: 1 }); });
    },
    /** 死亡站在面前：一个大影子，没有脸 */
    shade({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'late', sun: [70, 30, 12] }); const x = lerp(470, 306, p.near);
      lens(v, 1, () => { box(-1600, 228, 3600, 24, '#3a4470'); for (const [d, c] of [[26, 'rgba(12,8,30,.4)'], [0, '#0d0920']]) shape(c, () => { const w = Math.sin(now * 0.9) * 6; g.moveTo(x - 74 - d, 252); g.bezierCurveTo(x - 60 - d + w, 170, x - 44 - d, 60 - d, x - 14 + w, 6 - d); g.bezierCurveTo(x + 14, -14 - d, x + 50 + d, 20 - d, x + 62 + d, 80); g.bezierCurveTo(x + 84 + d, 150, x + 90 + d, 210, x + 120 + d, 252); }); for (let n = 0; n < 5; n++) curve('rgba(70,60,120,.55)', 2, () => { g.moveTo(x - 6 + n * 9, 26 + n * 8); g.quadraticCurveTo(x - 26 + n * 18, 140, x - 48 + n * 32, 248); }); g.save(); g.translate(120, 238); g.scale(1, 0.24); glow(0, 0, 80, 0.8); g.restore(); siddhartha(120, 160, now, { r: 13, cool: 1 }); });
    },
    mud({ now, p }) {
      const v = cam(p, now), k = p.sink; S.wild(v, now, { time: 'day' });
      lens(v, 1, () => { box(-1600, 214, 3600, 900, '#6f9aa0'); put(204, lerp(232, 262, k) + Math.sin(now * 1.4) * 1.2, 1.7, () => tusker(0, 0, 1, '#8b8a94'), Math.sin(now * 1.1) * 0.03 + 0.05 * k); shape('#8a6a4c', () => { g.moveTo(-1500, 236); g.lineTo(60, 234); g.quadraticCurveTo(130, 226, 204, 231); g.quadraticCurveTo(290, 226, 350, 235); g.lineTo(1900, 236); g.lineTo(1900, 900); g.lineTo(-1500, 900); }); for (let n = 0; n < 3; n++) curve('#6f523a', 2.6, () => g.ellipse(208, 244 + n * 7, 70 + n * 24 + Math.sin(now * 2 + n) * 3, 6 + n * 2.4, 0, 0.1, Math.PI - 0.1)); for (let n = 0; n < 7; n++) { const u = u1(now * 0.7 + n / 7); oval(140 + n * 21, 240 - u * 4, 4 * Math.sin(Math.PI * u), 3 * Math.sin(Math.PI * u), '#a5835f'); } for (let n = 0; n < 18; n++) limb([[-80 + n * 34, 262], [-78 + n * 34 + Math.sin(now + n) * 2, 238 - RN[n] * 14]], n % 2 ? '#6f8f52' : '#5a7c46', 3); });
    },
    /** 昨夜的马厩 */
    stable({ now, p }) {
      const v = cam(p, now), u = p.untie; S.sky('night', v, now, { sun: [90, 34, 14], hills: ['#2a3166', '#262a58'] });
      lens(v, 1, () => { flat(222, '#3a3c62'); S.wall(-1500, 1900, 226, 60, 1); box(118, 66, 300, 160, '#2c2648'); shape('#4b355e', () => { g.moveTo(96, 70); g.lineTo(136, 26); g.lineTo(404, 26); g.lineTo(440, 70); }); limb([[96, 70], [440, 70]], '#a8804a', 4); for (const x of [126, 300, 412]) box(x - 6, 70, 12, 160, '#6a4a5e'); for (let n = 0; n < 14; n++) limb([[320 + n * 6, 230], [316 + n * 7, 214 - RN[n] * 8]], '#b99a5a', 2.6); S.lampstand(76, 232, 0.9, now); kanthaka(258, 234, 1.05, now, { face: -1, night: 1, nod: 0.12, rein: 0 });
        limb([[157, 232], [157, 162]], '#7a5a4a', 8); const hx = 186, hy = 170; curve('#d8c09a', 3, () => { g.moveTo(258 - 66, 146); g.quadraticCurveTo(196, 176, hx, hy); }); if (u < 0.6) curve('#d8c09a', 3, () => { g.moveTo(hx, hy); g.quadraticCurveTo(172, 178, 157, 172); }); else curve('#d8c09a', 3, () => { g.moveTo(hx, hy); g.quadraticCurveTo(181, 200, 184 + Math.sin(now * 2) * 2, 218); }); if (u < 0.6) for (let n = 0; n < 3; n++) limb([[152, 168 + n * 4], [162, 170 + n * 4]], '#d8c09a', 3);
        person('chandaka', 214, 236, { face: -1, nod: 0.36, lean: 0.12, h1: [27, -64 + Math.sin(now * 7) * 1.6 * (1 - u)], h2: [23, -58 - Math.sin(now * 7) * 1.6 * (1 - u)] }); siddhartha(24, 156, now, { r: 12, cool: 1, bright: 0.9 }); });
      dusky(0.3);
    },
    /** 夜里的王宫：三个等着的人 */
    home({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.7 });
      lens(v, 1, () => { throne(60, 230, 1); person('king', 54, 208, { sit: 1, seat: 24, lean: 0.24, nod: 0.44, h1: [15, -50], h2: [17, -30], breath: Math.sin(now * 1.1) * 0.7 });
        box(262, 198, 48, 8, '#d8a045', 3); for (const u of [268, 304]) limb([[u, 230], [u, 204]], '#d8a045', 4); S.cloth(286, 198, 0.9, '#f3c25a', '#d39c38'); person('gotami', 226, 234, { nod: 0.4, lean: 0.14, h1: [38, -46], h2: [32, -44], breath: Math.sin(now * 1.2) * 0.7 });
        couch(412, 232, 1.1); person('yasodhara', 398, 214, { sit: 1, seat: 18, nod: 0.36, lean: 0.12, h1: [20, -38], h2: [12, -34], breath: Math.sin(now * 1.2) * 0.7 }); baby(414, 177, 0.95, now); S.oil(470, 196, 1, now); });
      dusky(0.35);
    },
    /** 凉凉的月亮，没有人怕它烫 */
    moon({ now, p }) {
      const v = cam(p, now); S.garden(v, now, { time: 'night', pondAt: 210, hall: 0, fall: 0 });
      lens(v, 0.14, () => { glow(300, 40, 190, 0.8, '206,220,255'); oval(300, 40, 38, 38, '#f6f1df'); oval(289, 31, 7, 6, '#e6dfca'); oval(311, 51, 9, 7, '#e6dfca'); oval(313, 27, 4, 4, '#e6dfca'); });
      lens(v, 1, () => { oval(214, 247, 26, 5, 'rgba(246,241,223,.75)'); person('woman2', 92, 236, { nod: -0.1 }); person('child', 124, 238, { k: 0.66, nod: -0.3, h1: [14, -112 + Math.sin(now * 2) * 4], h2: [2, -110] }); person('man', 330, 238, { face: -1, nod: -0.14, h1: [22, -88], h2: [16, -46] }); });
    },
    /** 生母躺过的那张床，空了很多年 */
    canopy({ now, p }) {
      const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0 });
      lens(v, 1, () => { for (const x of [122, 278]) limb([[x, 228], [x, 74]], '#b98a4a', 4.4); shape('#c98078', () => { g.moveTo(114, 80); g.quadraticCurveTo(156, 50, 200, 42); g.quadraticCurveTo(244, 50, 286, 80); }); for (let n = 0; n < 11; n++) oval(118 + n * 16.4, 82 + (n % 2) * 2, 4, 4, n % 2 ? '#e9d9c0' : '#d8a045'); for (const d of [-1, 1]) shape('#d99488', () => { const x = 200 + d * 78, w = Math.sin(now * 1.1 + d) * 6; g.moveTo(x, 82); g.lineTo(x - d * 34, 82); g.quadraticCurveTo(x - d * 20 + w, 140, x - d * 8 + w, 166); g.quadraticCurveTo(x - d * 18 + w, 196, x - d * 9 + w, 224); g.lineTo(x, 224); }); couch(200, 232, 1.1, '#cf8f84', '#a86a5e'); for (let n = 0; n < 13; n++) oval(148 + n * 8.4, 191 + RN[n] * 4, 3.8, 2, n % 2 ? '#f7b7c0' : '#fdf3de'); for (let n = 0; n < 10; n++) oval(110 + n * 19, 236 + RN[n + 9] * 9, 3.8, 1.9, n % 2 ? '#f7b7c0' : '#f3d8a0'); });
    },
    /** 鸟：飞来，过一夜，各自飞走 */
    roost({ s, now, p, B }) {
      const t = B.dur ? s : 0, v = cam(p, now), away = ramp(t, 5, 9), nt = ramp(t, 2.2, 3.6) * (1 - ramp(t, 4.4, 5.6)); S.wild(v, now, { time: 'dusk', sun: [330, 128, 18] });
      lens(v, 1, () => { put(200, 236, 1.95, () => tree(0, 0, 1, '#5f8262', '#4c6d54')); const P = [[-62, 98], [-40, 72], [-18, 48], [6, 40], [28, 52], [50, 74], [66, 96], [-50, 122], [-10, 88], [20, 90], [46, 118], [-30, 104]]; P.forEach(([dx, y], n) => { const a = ramp(t, RN[n] * 0.8, 1.4 + RN[n] * 1.2), o = n / P.length * TAU + 0.4, x0 = 200 + Math.cos(o) * 420, y0 = 40 + Math.sin(o) * 150, e = ramp(t, 4.9 + RN[n + 20] * 1.4, 9), th = -Math.PI * (0.02 + 0.96 * ((n * 5) % 12) / 11), x1 = 200 + dx + Math.cos(th) * 185, y1 = y + Math.sin(th) * 95 - 10; const x = a < 1 ? lerp(x0, 200 + dx, a) : lerp(200 + dx, x1, e), yy = a < 1 ? lerp(y0, y, a) : lerp(y, y1, e); bird(x, yy, 1.5, now + n, (a > 0.01 && a < 0.99) || e > 0.01 ? 1 : 0, a < 1 ? (x0 < 200 ? 1 : -1) : e > 0.01 ? (x1 > 200 ? 1 : -1) : n % 2 ? 1 : -1); }); });
      if (nt > 0.02) { g.fillStyle = `rgba(12,14,46,${0.6 * nt})`; g.fillRect(-1600, -900, 3600, 2200); } if (away > 0.02) glow(330, 100, 300, 0.4 * away);
    },
    /** 云合了又散，叶子绿了又黄 */
    leaves({ s, now, p }) {
      const v = cam(p, now), t = s, m = ramp(t, 0.2, 3.4) * (1 - ramp(t, 4.2, 8)), c = p.turn, mix = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], c))).join(',')})`; S.wild(v, now, { time: 'day', sun: [330, 20, 15] });
      lens(v, 0.8, () => { for (const [x, y, k, d] of [[204, 66, 1.35, -1], [196, 54, 1.15, 1], [222, 78, 1, 1], [176, 80, 1, -1]]) cloud(x + d * (1 - m) * (120 + k * 40), y + (1 - m) * d * 8, k); });
      lens(v, 1, () => { put(98, 240, 1.75, () => { poly([[-7, 0], [-4, -50], [5, -50], [9, 0]], '#6d4a3c'); limb([[0, -44], [-17, -66]], '#6d4a3c', 5); limb([[1, -46], [22, -66]], '#6d4a3c', 5); for (const [u, w, r, q] of [[-24, -70, 21, 0], [26, -72, 20, 0], [0, -88, 25, 1], [-14, -76, 19, 1], [16, -78, 18, 1]]) oval(u, w, r * 1.12, r * (1 - 0.12 * c), q ? mix([95, 160, 106], [226, 158, 66]) : mix([77, 138, 88], [198, 120, 52])); }); for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.13); if (c > 0.3) put(lerp(50, 150, RN[n + 10]) + u * 90 + Math.sin(now * 2 + n) * 9, 100 + u * 142, 1, () => oval(0, 0, 5, 2.6, ['#e29e42', '#d07a34', '#eabf5c'][n % 3]), now * 1.6 + n); } for (let n = 0; n < 14 * c; n++) oval(52 + n * 13, 242 + RN[n + 5] * 9, 5, 2.4, ['#e29e42', '#d07a34', '#eabf5c'][n % 3]); });
    },
    /** 天上：诸神接住头冠和头发 */
    heaven({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { hills: null }); lens(v, 0.2, () => glow(200, 70, 260, 0.8, '255,240,200'));
      lens(v, 1, () => { devas(200, 48, 1, now, 7, 56); const y = lerp(270, 112, p.rise); for (let n = 0; n < 9; n++) cloud(-260 + n * 116 + Math.sin(now * 0.3 + n) * 8, 214 + (n % 3) * 11, 1.5, 0.85); glow(204, y, 90, 0.9 * p.rise, '255,238,190'); cutHair(204, y, 1.25, now, -0.12 + Math.sin(now) * 0.05, 1); for (const d of [-1, 1]) { glow(204 + d * 66, y + 18, 44, 0.9 * p.rise, '220,234,255'); oval(204 + d * 66, y + 14, 5, 8, '#fbfcff'); oval(204 + d * 70, y + 32, 30, 6, 'rgba(240,246,255,.8)'); } petals(now, p.rise, ['#ffffff', '#fbe3a8', '#f7c7d0'], 22); });
    },
  };
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
