// 《列王纪下》第 9 章，「讲成故事」的写法：军官耶户头上被倒了一瓶油；这一天人人见他都问「平安吗」；塔上的人看着一团尘土越来越近。
// 死都不画：约兰只画空车和落在田里的王冠，耶洗别只画空了的窗和飘着的帘子。耶户从东边来，一路朝左走；约兰从城里出来，朝右。
// 平安城门、卧房借用 david-stage.js 的画法（换了石头的颜色）；镜头：p 里的 cx、cy、z。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { davidStage } from './david-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const MORE = {
  young: Q('servant', { hair: '#3a2218', short: 1, cloth: '#d9c08a', top: '#d9c08a', shade: '#b39a66', sash: '#6f8a5a' }),
  bidkar: Q('jehu', { hair: '#4a2f22', beard: '#4a2f22', cloth: '#5d6a4a', shade: '#465137', top: '#5d6a4a', sash: '#b8733a' }),
  off1: Q('jehu', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#4f6274', shade: '#3b4b5a', top: '#4f6274', sash: '#c9a26a' }),
  off2: Q('jehu', { beard: 0, cloth: '#8a6a3a', shade: '#6b5029', top: '#8a6a3a', sash: '#4f3a2a', turban: '#c9b48a' }),
  off3: Q('jehu', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#6f4a5f', shade: '#54374a', top: '#6f4a5f', sash: '#c9a26a' }),
  joram: { ...FOLK.man, hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, // 约兰、亚哈谢和第 8 章同一个长相
  ahaziah: { ...FOLK.rehoboam, top: '#4f8a94', cloth: '#4f8a94', shade: '#3a6870', sash: '#f0b451' },
  watch: Q('soldier', { cloth: '#6f7f5a', top: '#6f7f5a', shade: '#566345', sash: '#c9a26a', turban: '#b89a5a', beard: '#2a1c1a' }),
  rider1: Q('soldier', { cloth: '#3f6f8f', top: '#3f6f8f', shade: '#2e546d' }), rider2: Q('soldier', { cloth: '#8a7a3e', top: '#8a7a3e', shade: '#6b5e2c' }),
  court1: Q('servant', { cloth: '#c9b0c4', top: '#c9b0c4', shade: '#a58da0', sash: '#7c2148' }), court2: Q('servant', { hair: '#5a4636', cloth: '#a9bfae', top: '#a9bfae', shade: '#869c8b', sash: '#7c2148' }),
};
const YARD = { cx: 180, cy: 150, z: 0.9, yx: -90, jx: 196, up: 0 };
const ROOM = { cx: 210, cy: 150, z: 1.1, pour: 0, wet: 0, open: 0, yx: 176, nod: 0, li: 0 };
const STEPS = { cx: 200, cy: 150, z: 1, n: 0, horn: 0, h: 0, nod: 0 };
const RIDE = { cx: 210, cy: 150, z: 0.85, hx: -160, turn: 0, n: 0 };
const TOWER = { cx: 200, cy: 130, z: 0.9, d: 0.15, hr: 0 };
const BED = { cx: 250, cy: 150, z: 0.95, h: 0 };
const WIN = { cx: 200, cy: 130, z: 0.8, jx: 640, look: 0, men: 0, her: 1 };
const FIELD = { cx: 200, cy: 150, z: 0.85, a: -200, b: 600, t: 0 };
const DINE = { cx: 200, cy: 150, z: 1, cup: 0, nod: 0, sx: -40 };
const START = {
  give: { cx: 200, cy: 150, z: 0.9, g: 0, tuck: 0, h: 0, nod: 0 }, walk: { cx: 200, cy: 150, z: 0.8 }, yard: YARD, room: ROOM, roomEnd: { ...ROOM, wet: 1, yx: -160, open: 1 }, dark: { cx: 200, cy: 130, z: 0.9, out: 0 },
  steps: STEPS, bed: BED, shut: { cx: 230, cy: 140, z: 0.8, open: 1 }, ride: RIDE, tower: TOWER, bed2: BED, tower2: { ...TOWER, d: 0.35 }, ride2: RIDE, tower3: { ...TOWER, d: 0.5, z: 1.2 }, ride3: { ...RIDE, n: 1, hx: -160 }, tower4: { ...TOWER, d: 0.6 },
  out: { cx: 200, cy: 150, z: 0.75, x: 60 }, vine: { cx: 200, cy: 160, z: 1, v: 1 }, meet: FIELD, flee: { ...FIELD, a: 90, b: 420 }, bow: { cx: 220, cy: 140, z: 1.3, pull: 0, shot: 0 }, past: { cx: 200, cy: 140, z: 0.8, li: 0 }, vineN: { cx: 200, cy: 130, z: 0.9, v: 1, li: 0 },
  left: { cx: 180, cy: 150, z: 0.8 }, away: { cx: 200, cy: 150, z: 0.9 }, ride4: { ...RIDE, n: 2 },
  mirror: { cx: 210, cy: 150, z: 0.95, h: 0 }, win: WIN, winE: { ...WIN, her: 0, jx: 250, cy: 90, z: 1.5 }, dine: DINE, foot: { cx: 200, cy: 160, z: 0.9 }, dine2: { ...DINE, sx: 96, cup: 1 }, grass: { cx: 200, cy: 150, z: 1.1 }, towerN: { ...TOWER, d: 0, z: 1.4, cy: 90 }, letter: { cx: 200, cy: 160, z: 1.1, w: 0 },
};
export const BEATS = chain(START, [
  ['以利沙叫来一个年轻人', 'give', 7, { cx: 206, cy: 150, z: 1.15, g: 1 }],
  ['你束上腰，手里拿着这瓶油', 'give', 7, { cx: 200, cy: 172, z: 2.7 }],
  ['找一个叫耶户的军官', 'give', 7, { cx: 240, cy: 148, z: 1.7, h: 1 }],
  ['以色列已经有一个王了', 'give', 5, { cx: 172, cy: 150, z: 2.3, h: 0, nod: 0.35 }],
  ['以利沙还有最后一句吩咐', 'give', 6, { cx: 216, cy: 150, z: 1.35, h: 1, nod: 0 }],
  ['把瓶子塞进怀里', 'walk', 6, { cx: 210, cy: 156, z: 1.25 }],
  ['他到了拉末', 'yard', 7, { cx: 150, cy: 154, z: 1.05, yx: 24 }],
  ['坐着的全是长官', 'yard', 7, { cx: 150, cy: 168, z: 1.6 }],
  ['那就是耶户', 'yard', 7, { cx: 280, cy: 150, z: 1.15, jx: 338, yx: 372, up: 1 }],
  ['年轻人拔开瓶塞', 'room', 8, { cx: 208, cy: 146, z: 1.9, pour: 1, wet: 1 }],
  ['我膏你作王，管耶和华的子民', 'room', 8, { cx: 210, cy: 130, z: 1.05, li: 1, pour: 0 }],
  ['耶户没有动', 'room', 6, { cx: 226, cy: 158, z: 2.7, li: 0.4, nod: 0.12 }],
  ['从前许多先知流了血', 'dark', 9, { cx: 200, cy: 136, z: 1.12, out: 1 }],
  ['至于耶洗别，她会死在耶斯列', 'room', 6, { cx: 190, cy: 152, z: 1.75, li: 0, pour: 0, wet: 1, nod: 0.05 }],
  ['年轻人拉开门', 'room', 6, { cx: 130, cy: 150, z: 1.1, open: 1, yx: -160 }],
  ['屋里只剩下耶户一个人', 'roomEnd', 7, { cx: 228, cy: 164, z: 2.4, nod: 0.3 }],
  ['军官们都看着他湿了的头发', 'steps', 6, { cx: 210, cy: 146, z: 1.05 }],
  ['这个疯子为什么来找你', 'steps', 6, { cx: 146, cy: 164, z: 1.75, h: 1 }],
  ['耶户想把话带过去', 'steps', 6, { cx: 286, cy: 126, z: 2.0, h: 0 }],
  ['这是假话', 'steps', 5, { cx: 170, cy: 150, z: 1.35, h: 1 }],
  ['耶户看着他们，一个一个看过去', 'steps', 7, { cx: 296, cy: 116, z: 2.7, h: 0, nod: 0.18 }],
  ['一个人解下外衣', 'steps', 8, { cx: 250, cy: 190, z: 1.9, n: 5, nod: 0.2 }],
  ['羊角号响了', 'steps', 7, { cx: 200, cy: 146, z: 0.92, horn: 1, nod: 0 }],
  ['另一个王不在这里', 'bed', 8, { cx: 280, cy: 160, z: 1.35 }],
  ['耶户只要他们做一件事', 'shut', 7, { cx: 230, cy: 156, z: 1.2, open: 0 }],
  ['他上了车，往耶斯列去', 'ride', 7, { cx: 190, cy: 160, z: 1.15 }],
  ['有一个守望的人', 'tower', 9, { cx: 236, cy: 124, z: 1.1, d: 0.3 }],
  ['约兰王躺着养伤', 'bed2', 8, { cx: 262, cy: 156, z: 1.25, h: 1 }],
  ['一匹马出了城门', 'tower2', 7, { cx: 212, cy: 146, z: 1.0, d: 0.42, hr: 1 }],
  ['耶户没有停车', 'ride2', 9, { cx: 262, cy: 158, z: 0.92, hx: 60, turn: 1 }],
  ['等着那匹马往回跑', 'tower3', 6, { cx: 132, cy: 76, z: 2.4, d: 0.55 }],
  ['王派出第二个', 'ride3', 8, { cx: 330, cy: 150, z: 0.78, hx: 40, turn: 1 }],
  ['尘土更近了', 'tower4', 8, { cx: 230, cy: 140, z: 1.1, d: 1 }],
  ['他带着伤，自己去迎', 'out', 7, { cx: 250, cy: 150, z: 0.95, x: 230 }],
  ['那块田，原来是拿伯的', 'vine', 10, { cx: 210, cy: 170, z: 1.35, v: 0 }],
  ['约兰喊出来的', 'meet', 7, { cx: 215, cy: 146, z: 0.78, a: 60, b: 392 }],
  ['这一次，耶户回答了', 'meet', 7, { cx: 372, cy: 146, z: 1.9, t: 1 }],
  ['约兰掉转车头就跑', 'flee', 6, { cx: 90, cy: 150, z: 0.95, a: -60 }],
  ['耶户拉满了弓', 'bow', 8, { cx: 210, cy: 132, z: 1.9, pull: 1, shot: 1 }],
  ['耶户转头对副将毕甲说', 'past', 8, { cx: 190, cy: 150, z: 1.05, li: 1 }],
  ['我昨天确实看见了拿伯的血', 'vineN', 8, { cx: 210, cy: 140, z: 1.15, li: 1, v: 1 }],
  ['就是这块地', 'left', 8, { cx: 150, cy: 178, z: 1.4 }],
  ['亚哈谢跑了。耶户追了上去', 'away', 9, { cx: 220, cy: 156, z: 1.25 }],
  ['耶户的车往城里去', 'ride4', 6, { cx: 220, cy: 146, z: 0.85 }],
  ['耶洗别已经听见了', 'mirror', 6, { cx: 200, cy: 154, z: 1.25 }],
  ['她坐到镜子前面', 'mirror', 8, { cx: 196, cy: 158, z: 2.2, h: 1 }],
  ['然后她走到窗户前面', 'win', 6, { cx: 204, cy: 74, z: 2.2 }],
  ['车进了城门', 'win', 8, { cx: 236, cy: 130, z: 0.86, jx: 300 }],
  ['耶户没有答她', 'win', 7, { cx: 256, cy: 136, z: 1.32, look: 1 }],
  ['两三个宫里的官员', 'win', 6, { cx: 206, cy: 74, z: 2.5, men: 1 }],
  ['把她扔下来', 'win', 5, { cx: 270, cy: 140, z: 1.15, look: 1 }],
  ['窗口空了', 'winE', 8, { cx: 200, cy: 70, z: 2.4 }],
  ['耶户进了王宫', 'dine', 7, { cx: 214, cy: 158, z: 1.3 }],
  ['然后他才说起她', 'dine', 7, { cx: 200, cy: 152, z: 1.7, sx: 96, cup: 1 }],
  ['派去的人很快回来了', 'foot', 7, { cx: 206, cy: 176, z: 1.35 }],
  ['耶户放下杯子', 'dine2', 7, { cx: 250, cy: 160, z: 2.4, cup: 0, nod: 0.25 }],
  ['没有坟，也没有一块石头', 'grass', 7, { cx: 200, cy: 140, z: 0.85 }],
  ['天黑了。这一天', 'towerN', 9, { cx: 190, cy: 130, z: 0.85 }],
  ['亚哈还有七十个儿子', 'letter', 8, { cx: 196, cy: 180, z: 1.9, w: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, oil, cam, flat, sky, blaze, above, heldBow } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, mod = (x) => ((x % 1) + 1) % 1;
  const go = (who, x, tx, y, now, o = {}, pace = 6) => { const w = moving(x, tx); person(who, x, y, { breath: w ? 0 : br(now, x), ...o, face: w ? (tx > x ? 1 : -1) : o.face ?? 1, step: w ? now * pace : null }); };
  const WALL = '#c9b9a2', WALL2 = '#a8967e';
  /** 马，头朝右；run 跑得多快 0–1 */
  const horse = (x, y, k, now, run, c = '#8a5a3e', d = '#6c442f', mane = '#33241f') => put(x, y - (run ? Math.abs(Math.sin(now * 9 + x)) * 4 * run : 0), k, () => {
    const t = Math.sin(now * 1.2 + x) * 1.6 * (1 - run), leg = (u, ph, q) => { const a = Math.sin(now * 9 + ph) * run, f = Math.max(0, Math.cos(now * 9 + ph)) * run; limb([[u, -36], [u + a * 11 + 1.5, -19], [u + a * 20 - f * 5, -2 - f * 11]], q, 6.2); };
    leg(-25, 0.6, d); leg(20, 3.4, d); limb([[-31, -46], [lerp(-40, -48, run), lerp(-36, -48, run)], [lerp(-41, -62, run), lerp(-16, -40, run)]], mane, 6);
    oval(0, -43, 34, 14, c); poly([[14, -53], [34, -79 + t], [45, -74 + t], [34, -36]], c); limb([[38, -77 + t], [55, -65 + t]], c, 11.5); poly([[34, -83 + t], [37, -92 + t], [42, -81 + t]], c); poly([[10, -54], [29, -83 + t], [35, -84 + t], [25, -58]], mane);
    leg(-19, 0, c); leg(26, 2.8, c); limb([[47, -74 + t], [43, -62 + t]], '#d9b060', 2.2); limb([[8, -56], [13, -42], [8, -30]], '#7a2f2a', 3.4);
  });
  /** 双马战车，朝右；(x, y) 轮子着地；rider 在车板上画（原点是车板）。用 flip -1 就朝左 */
  const chariot = (x, y, k, now, { run = 1, c = '#7a3a2f', rim = '#d9a24a', flip = 1, coat = ['#8a5a3e', '#6c442f'], rider } = {}) => put(x, y, k, () => {
    const b = Math.sin(now * 17) * 1.3 * run; horse(116, -5, 0.96, now + 0.35, run, coat[1], '#4f3224'); limb([[14, -22], [70, -36], [110, -44]], '#6b4530', 4.4); horse(102, 2, 1, now, run, ...coat);
    if (rider) put(-4, -20 + b, 1, rider); poly([[-32, -20 + b], [-28, -46 + b], [20, -60 + b], [28, -20 + b]], c); limb([[-28, -46 + b], [20, -60 + b], [28, -20 + b], [-32, -20 + b]], rim, 3.2); limb([[-22, -33 + b], [22, -42 + b]], rim, 1.8);
    const r = 18, a = now * 9 * run + 0.4; g.beginPath(); g.arc(-4, -r, r - 2, 0, TAU); g.strokeStyle = '#3f281d'; g.lineWidth = 5; g.stroke(); for (let n = 0; n < 3; n++) { const q = a + (n * Math.PI) / 3; limb([[-4 - Math.cos(q) * 15, -r - Math.sin(q) * 15], [-4 + Math.cos(q) * 15, -r + Math.sin(q) * 15]], '#5a3a28', 2.8); } oval(-4, -r, 3.8, 3.8, rim);
  }, 0, flip);
  const reins = { h1: [31, -58], h2: [27, -54] };
  const drive = (who, now, o = {}) => () => { person(who, 0, 0, { lean: 0.16, ...reins, ...o }); if (!o.noRein) limb([[32, -57], [80, -50], [146, -56]], '#3f281d', 1.3); };
  /** 骑马的人，头朝右 */
  const mounted = (who, x, y, k, now, run, flip = 1) => put(x, y, k, () => { const b = run ? Math.abs(Math.sin(now * 9)) * 4 * run : 0; horse(0, 0, 1, now, run, '#a87a52', '#855c3a'); person(who, -4, -36 - b, { sit: 1, seat: 18, lean: 0.12, h1: [26, -42], h2: [22, -38] }); }, 0, flip);
  /** 车后面扬起的尘土：从 (x, y) 往 dir 那边散开 */
  const trail = (x, y, now, dir, a = 1, k = 1, c = '236,206,160') => { for (let n = 0; n < 12; n++) { const u = mod(now * 0.7 + n / 12); oval(x + dir * u * 210 * k, y - 4 - u * 38 * k * (0.5 + RN[n]), (14 + u * 40) * k, (8 + u * 24) * k, `rgba(${c},${0.4 * a * (1 - u) * Math.min(1, u * 8)})`); } };
  /** 路边往后退的石头、草，dir 往哪边退 */
  const passing = (now, dir, y, c1, c2) => { for (let n = 0; n < 16; n++) { const u = mod(now * 0.32 + n / 16 + RN[n] * 0.03), x = 200 + dir * (u - 0.5) * 1700, yy = y + (n % 3) * 15; if (n % 3) S.rock(x, yy, 0.35 + RN[n + 9] * 0.4, c1, c2); else S.bush(x, yy, 0.7, '#7f8a5a'); } };
  /** 远处的耶斯列城：一座塔、城墙、王宫 */
  const town = (x, y, k, t = (c) => c, lit = 0) => put(x, y, k, () => { box(-150, -44, 300, 60, t(WALL)); for (let n = 0; n < 19; n++) box(-150 + n * 16, -51, 9, 9, t(WALL)); for (const [u, h, w] of [[-90, 74, 40], [-36, 90, 56], [30, 70, 44], [84, 62, 36]]) { box(u - w / 2, -h, w, h - 40, t('#d8c9b0')); box(u + w / 2 - 10, -h, 10, h - 40, t(WALL2)); box(u - 6, -h + 10, 7, 9, lit ? '#ffcf82' : t('#5a4838')); } box(-150, -120, 30, 136, t('#d8c9b0')); box(-130, -120, 10, 136, t(WALL2)); for (const u of [-152, -140, -128]) box(u, -128, 7, 9, t(WALL)); box(6, -20, 22, 36, t('#5a3d2c'), 4); });
  /** 葡萄架一行 */
  const vines = (x, y, k, a, grapes = 1) => fade(a, () => put(x, y, k, () => { for (const u of [-46, 0, 46]) limb([[u, 0], [u, -46]], '#7a5a3c', 4); limb([[-54, -44], [54, -44]], '#7a5a3c', 3); for (let n = 0; n < 11; n++) oval(-52 + n * 10.4, -45 + (n % 2) * 6, 11, 9, n % 2 ? '#5f8248' : '#749a55'); if (grapes) for (const u of [-34, -8, 22, 42]) for (const [q, w] of [[-3, 0], [3, 0], [0, 5], [-3, 5], [1, 10]]) oval(u + q, -34 + w, 3.4, 3.4, '#6a3a6e'); }));
  const flask = (x, y, k = 1, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-2.6, -15); g.lineTo(2.6, -15); g.lineTo(3, -10); g.quadraticCurveTo(9, -6, 6, 1); g.lineTo(-6, 1); g.quadraticCurveTo(-9, -6, -3, -10); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); limb([[-6, -4], [6, -4]], '#f0c98a', 1.4); limb([[-3.4, -15], [3.4, -15]], '#8f4a2a', 2.2); }, rot);
  const horn = (x, y, k, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(16, 2, 24, -14); g.quadraticCurveTo(29, -12, 33, -13); g.quadraticCurveTo(24, 10, 0, 3); g.closePath(); g.fillStyle = '#e6d3a8'; g.fill(); }, rot);
  /** 头发上的油光：hx, hy 是头 */
  const wet = (hx, hy, a, f = 1) => { if (a < 0.02) return; glow(hx, hy, 28, 0.25 * a, '255,220,140'); fade(0.85 * a, () => put(hx, hy, 1, () => { limb([[-11, -1], [-9, -8], [-3, -11.4], [5, -10.4]], '#ffd678', 2); limb([[-12, 0], [-12.4, 9]], '#ffd678', 1.4); limb([[-7, -5], [-8, 5]], '#e8b860', 1.6); limb([[7, 8], [6.4, 16]], '#e8b860', 1.6); }, 0, f)); };
  const inside = (c0, c1, floor, y = 236) => { box(-1600, -900, 3600, 900 + y, c0); for (let r = 0; r < 9; r++) for (let n = -7; n < 14; n++) if (RN[(r * 23 + n + 40) % 500] > 0.5) box(n * 60 + (r % 2) * 28, 6 + r * 26, 50, 20, c1, 3); box(-1600, y, 3600, 1100, floor); };
  const crown = (x, y, k, rot) => put(x, y, k, () => { poly([[-11, 0], [-12, -10], [-6, -5], [0, -13], [6, -5], [12, -10], [11, 0]], '#f0b451'); limb([[-11, -1], [11, -1]], '#b87f2c', 2.4); oval(0, -4, 1.8, 1.8, '#c2413c'); }, rot);

  // ── 院子 ──
  const yardBack = () => { box(-1600, 236, 3600, 1100, '#c9a877'); for (let n = 0; n < 30; n++) box(-400 + RN[n] * 1200, 246 + RN[n + 30] * 60, 12, 2, '#ab8a5c', 1); box(-1600, 104, 3600, 134, '#d3b88e'); box(-1600, 98, 3600, 9, '#b99c70'); for (let r = 0; r < 5; r++) for (let n = -8; n < 16; n++) if (RN[(r * 17 + n + 30) % 400] > 0.55) box(n * 58 + (r % 2) * 26, 114 + r * 25, 46, 18, '#c6a97e', 3);
    box(236, 20, 170, 200, '#dcc49c'); box(230, 14, 182, 10, '#8f5634'); box(284, 78, 74, 124, '#6d3f27', 2); box(291, 85, 60, 117, '#2c1f22');
    for (const [y, x, w, c] of [[200, 262, 118, '#e6d2ac'], [212, 250, 142, '#d3bb90'], [224, 238, 166, '#bfa67c']]) box(x, y, w, 13, c, 1); };
  const yard = ({ now, p, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 15], hills: ['#a9a68c', '#94906f'], y: 150 });
    lens(v, 1, () => { yardBack(); S.jar(424, 238, 1.1); S.palm(-130, 238, 1.5, now);
      const T = B.p, j = p.up;
      if (p.yx < 360) go('young', p.yx, T.yx, lerp(240, 202, cl((p.yx - 236) / 50)), now, { h1: j < 0.1 && !moving(p.yx, T.yx) ? [26, -62] : null });
      for (const [x, w, f, n] of [[84, 'off1', 1, 0], [134, 'off2', 1, 1], [250, 'off3', -1, 2]]) { box(x - 14, 222, 28, 6, '#8a5f3c', 2); for (const q of [-10, 8]) box(x + q, 226, 4, 13, '#6d4530'); person(w, x - 2 * f, 240, { sit: 1, seat: 21, face: j > 0.3 ? 1 : p.yx > -40 ? -1 : f, breath: br(now, n), h1: n === 1 ? [26, -40] : null, nod: j > 0.3 ? -0.05 : 0 }); }
      box(182, 222, 28, 6, '#8a5f3c', 2); for (const q of [186, 204]) box(q, 226, 4, 13, '#6d4530');
      if (j < 0.12) person('jehu', p.jx, 240, { sit: 1, seat: 21, face: -1, breath: br(now), h1: p.yx > 0 ? [24, -48] : null }); else if (p.jx < 336) go('jehu', p.jx, T.jx, lerp(240, 202, cl((p.jx - 236) / 50)), now, {});
      box(150, 230, 26, 4, '#7a5a3a', 1); S.jar(163, 230, 0.42); });
  };
  const steps = ({ now, p, s, B }) => {
    const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 15], hills: ['#a9a68c', '#94906f'], y: 150 });
    lens(v, 1, () => { yardBack(); S.jar(424, 238, 1.1); S.palm(-130, 238, 1.5, now);
      const cs = ['#4f6274', '#8a6a3a', '#a85a4a', '#6f4a5f', '#5d6a4a'];
      for (let n = 0; n < 5; n++) { const u = cl(p.n - n); if (u < 0.02) continue; const x = 278 + (n % 2) * 40 - (n > 2 ? 24 : 0) + (n === 4 ? 46 : 0), y = [199, 199, 211, 211, 223][n]; fade(u, () => poly([[x - 24, y - 2], [x + 24, y - 2], [x + 26, y + 9], [x + 30, y + 11], [x + 28, y + 22], [x - 30, y + 22], [x - 27, y + 10]], cs[n])); fade(u, () => limb([[x - 27, y + 19], [x + 27, y + 19]], '#e8cf9a', 1.6)); }
      const mad = p.h; person('jehu', 312, 200, { face: -1, breath: br(now), nod: p.nod, h1: B.at.startsWith('耶户想') ? [26, -56 + Math.sin(now * 2) * 3] : null }); wet(312, 103, 1, -1);
      const L = [['off1', 60, 0], ['off2', 104, 1], ['bidkar', 152, 2], ['off3', 206, 3]];
      for (const [w, x, n] of L) { const c = p.n > n + 0.4; person(w, x + (c ? 8 : 0), 242, { face: 1, breath: br(now, n), nod: -0.12, lean: p.n > n && p.n < n + 1 ? 0.5 : 0, h1: p.horn > 0.4 && n === 1 ? [18, -92] : p.horn > 0.4 ? [18, -112 - Math.sin(now * 5 + n) * 4] : mad > 0.4 && n === 2 ? [38, -72] : null, h2: p.horn > 0.4 && n !== 1 ? [6, -112 + Math.sin(now * 5 + n) * 4] : null }); }
      if (p.horn > 0.4) { horn(119, 148, 1.15, -0.35); for (let n = 0; n < 3; n++) { const u = mod(now * 0.7 + n / 3); limb([[162 + u * 26, 116 - u * 16], [170 + u * 30, 108 - u * 18]], `rgba(255,240,200,${0.7 * (1 - u)})`, 2.4); } } });
  };
  // ── 最里面的屋子 ──
  const room = ({ now, p, s, B }) => {
    const v = cam(p, now); lens(v, 1, () => { inside('#5c4a48', '#665350', '#46373a'); box(-1600, -900, 3600, 920, '#38292d'); for (let n = -8; n < 16; n++) box(n * 60, 14, 14, 10, '#59403a', 1);
      box(24, 82, 76, 156, '#3c2a26', 2); box(32, 90, 60, 146, p.open > 0.03 ? '#ffe2a6' : '#6d4a34'); if (p.open > 0.03) { fade(p.open, () => poly([[32, 236], [92, 236], [210, 300], [20, 300]], 'rgba(255,226,166,.3)')); glow(62, 160, 130, 0.45 * p.open); } box(32, 90, 60 * (1 - p.open * 0.86), 146, '#7f5638'); if (p.open < 0.5) for (const q of [112, 160, 208]) box(32, q, 60 * (1 - p.open), 5, '#5d3d28');
      box(296, 96, 34, 40, '#463638', 4); oil(312, 132, 1, now); glow(300, 130, 190, 0.3); S.jar(380, 238, 1.2, '#9a5a38'); S.jar(350, 240, 0.8, '#a8683f');
      if (p.li > 0.02) above(228, 150, p.li, now);
      box(212, 210, 34, 6, '#8a5f3c', 2); for (const q of [216, 238]) box(q, 214, 4, 26, '#6d4530');
      person('jehu', 226, 240, { sit: 1, seat: 32, breath: br(now), nod: p.nod, face: 1 }); const hx = 222 + Math.sin(p.nod) * 13, hy = 240 - 32 - 35 - 15 * Math.cos(p.nod); wet(hx, hy, p.wet);
      if (p.wet > 0.5) { const u = mod(now * 0.55); oval(hx + 6, lerp(hy + 20, 236, u * u), 1.8, 2.8, `rgba(255,214,120,${0.9 * (1 - u)})`); }
      if (p.yx > -150) { const t = B.p.yx, near = !moving(p.yx, t), up = near && B.at.startsWith('年轻人拔') ? ramp(s, 0.3, 1.6) : 0; go('young', p.yx, t, 240, now, { h1: up > 0.02 ? [lerp(16, 37, up), lerp(-50, -104, up)] : near ? [28, -66] : null }, 9); if (near) flask(p.yx + (up > 0.02 ? lerp(16, 39, up) : 28), 240 - (up > 0.02 ? lerp(50, 104, up) : 66), 0.78, up * 2.1); if (up > 0.9) { const q = Math.min(1, (s - 1.4) / 0.6); limb([[227, 143], [225, lerp(144, 150, cl(q))]], '#ffd678', 3); } } });
  };
  // ── 塔 ──
  const tower = ({ now, p, B }) => {
    const v = cam(p, now), nt = B.set === 'towerN', t = nt ? D.tone('night') : (c) => c; sky(nt ? 'night' : 'day', v, now, nt ? { sun: [310, 30, 11], hills: ['#28305a', '#20274b'], y: 176 } : { sun: [330, 30, 14], hills: ['#9fae93', '#8b9b74'], y: 168 });
    lens(v, 0.7, () => { box(-1600, 170, 3600, 1100, t('#c8b57e')); poly([[60, 420], [150, 420], [330, 176], [324, 176]], t('#dfca97')); for (let n = 0; n < 26; n++) box(-300 + RN[n] * 1000, 180 + RN[n + 40] * 60, 26, 2, t(n % 2 ? '#a9a25f' : '#b39c66'), 1);
      if (p.d > 0.02) { const k = lerp(0.12, 0.7, p.d * p.d), x = lerp(328, 296, p.d), y = lerp(178, 214, p.d * p.d); trail(x + 6, y, now, 0.35, 1.5, 0.3 + k * 0.9, '244,222,180'); if (p.d > 0.7) { chariot(x, y + 2, 0.42, now, { flip: -1, rider: drive('jehu', now) }); for (const q of [1, 2]) mounted(q > 1 ? 'rider2' : 'rider1', x + 32 * q + 10, y - 3 * q, 0.34, now + q, 1, -1); } else for (let n = 0; n < 5; n++) oval(x + n * 5 * (0.4 + k), y - 3 - (n % 2) * 2, 1.6 + k * 3, 2.4 + k * 5, '#4a3430'); }
      if (p.hr > 0.02) mounted('rider1', lerp(190, 300, p.hr), lerp(250, 192, p.hr), lerp(0.62, 0.17, p.hr), now, 1); });
    lens(v, 1, () => { box(-1600, 168, 1690, 400, t(WALL)); for (let n = 0; n < 24; n++) box(74 - n * 20, 158, 12, 12, t(WALL)); for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) if (RN[r * 13 + n] > 0.5) box(40 - n * 48 + (r % 2) * 20, 180 + r * 26, 38, 18, t('#b8a78f'), 3);
      box(62, 98, 112, 400, t('#d8c9b0')); box(140, 98, 34, 400, t(WALL2)); for (let r = 0; r < 7; r++) for (let n = 0; n < 3; n++) if (RN[r * 5 + n + 60] > 0.4) box(68 + n * 25 + (r % 2) * 8, 118 + r * 26, 20, 16, t('#c9b99f'), 2); box(108, 134, 10, 28, t('#4a3a34'), 2);
      person('watch', 122, 100, { face: 1, k: 0.82, breath: br(now), h1: nt ? null : [20, -92 + Math.sin(now * 0.6)] }); S.staff(108, 88, 82); poly([[105, 8], [108, -4], [111, 8]], t('#c9c4b8')); if (nt) { oil(152, 88, 0.9, now); }
      box(54, 92, 128, 10, t(WALL2)); for (let n = 0; n < 6; n++) box(54 + n * 23, 80, 13, 13, t('#d8c9b0'), 1); if (nt) for (const [x, y] of [[20, 196], [-24, 210], [-80, 190]]) { box(x, y, 9, 12, '#ffcf82', 1); glow(x + 4, y + 6, 24, 0.4); } });
  };
  // ── 路上 ──
  const ride = ({ now, p, s, B }) => {
    const v = cam(p, now), dusk = B.set === 'ride4'; sky(dusk ? 'dusk' : 'day', v, now, dusk ? { sun: [70, 118, 18], hills: ['#7f4d68', '#64405f'], y: 190 } : { sun: [330, 34, 14], hills: ['#a5a988', '#8f966e'], y: 190 });
    if (dusk) lens(v, 0.5, () => town(50, 204, 0.9, D.tone('dusk'), 1));
    lens(v, 1, () => { const t = dusk ? D.tone('dusk') : (c) => c; flat(206, t('#cdb27c')); poly([[-1600, 226], [2000, 226], [2000, 268], [-1600, 268]], t('#dfc896')); passing(now, 1, 214, t('#a08a70'), t('#806c58'));
      trail(290, 246, now, 1, 1.3, 1.1); const ns = p.n; if (ns >= 0.9) mounted('rider1', 396, 238, 0.86, now + 1, 1, -1); if (ns >= 1.9) mounted('rider2', 476, 246, 0.88, now + 2, 1, -1);
      chariot(262, 252, 1.05, now, { flip: -1, rider: drive('jehu', now, { nod: p.turn > 0.2 ? -0.06 : 0 }) });
      if (p.hx > -155) { const w = ns >= 0.9 ? 'rider2' : 'rider1', u = ramp(s, 4.2, 5), z = ramp(s, 4.8, 7); mounted(w, lerp(p.hx - 30, ns >= 0.9 ? 476 : 396, z), lerp(258, 240, z), 0.88, now + 1, s < 3.4 || s > 4.8 ? 1 : 0.35, u > 0.5 ? -1 : 1); } });
  };
  // ── 养伤的王 ──
  const bed = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'day' }); lens(v, 1, () => {
    person('joram', 344, 214, { sit: 1, seat: 18, legs: 'cross', face: -1, lean: -0.16, breath: br(now), h1: p.h > 0.02 ? [lerp(16, 34, p.h), lerp(-30, -50, p.h)] : [18, -26] }); limb([[344, 166], [356, 180]], '#f1ead8', 6); poly([[222, 194], [338, 190], [366, 204], [364, 226], [220, 226]], '#5f7fae'); limb([[222, 210], [364, 210]], '#f0b451', 2);
    D.stool(180, 238); person('ahaziah', 178, 238, { sit: 1, seat: 25, face: 1, breath: br(now, 2), lean: 0.1, h1: [26, -44] }); box(118, 214, 30, 4, '#8f5634', 1); for (const q of [122, 140]) box(q, 217, 3, 22, '#6d3f27'); D.cup(128, 214); S.jar(140, 214, 0.45); }); };
  // ── 田里 ──
  const plot = (v, now, kind = 'day', n0 = 1) => { const t = kind === 'day' ? (c) => c : D.tone(kind); sky(kind, v, now, { sun: kind === 'day' ? [320, 34, 14] : kind === 'night' ? [300, 34, 10] : [330, 118, 18], hills: kind === 'day' ? ['#a5a988', '#8f966e'] : kind === 'night' ? ['#28305a', '#20274b'] : ['#7f4d68', '#64405f'], y: 188 }); lens(v, 0.5, () => town(-10, 206, 0.95, t, kind !== 'day')); lens(v, 1, () => { flat(212, t('#b89a68')); for (let n = 0; n < 5; n++) limb([[-1500, 224 + n * 15], [1900, 224 + n * 15]], t('#a08355'), 3); if (n0) for (let n = -6; n < 18; n++) { limb([[n * 62 + 10, 226 + (((n % 2) + 2) % 2) * 26], [n * 62 + 13, 214 + (((n % 2) + 2) % 2) * 26]], t('#7a5a3c'), 4); } }); return t; };
  const kings = (now, a, run, o = {}) => { if (o.two !== 0) chariot(a - 150, 238, 0.9, now + 2, { run, c: '#3a6870', coat: ['#e2d6c4', '#c2b39c'], flip: o.f ?? 1, rider: drive('ahaziah', now, o.f === -1 ? {} : { lean: 0.04 }) }); chariot(a, 252, 1.02, now + 1, { run, c: '#5e376b', coat: ['#d9cbb8', '#b5a48c'], flip: o.f ?? 1, rider: drive('joram', now, o.f === -1 ? { lean: 0.22 } : { lean: 0.02, h1: o.call ? [30, -88] : [31, -58] }) }); };
  const wall = (t) => { box(-1600, -300, 3600, 540, t(WALL)); for (let r = 0; r < 14; r++) for (let n = -8; n < 16; n++) if (RN[(r * 29 + n + 50) % 500] > 0.52) box(n * 56 + (r % 2) * 26, -110 + r * 25, 46, 18, t('#bcab93'), 3); box(-1600, 236, 3600, 1100, t('#b39b78')); for (let n = 0; n < 28; n++) box(-300 + RN[n] * 1100, 246 + RN[n + 30] * 56, 15, 2, t('#9b8462'), 1); };
  const curtain = (x, y, now, out, c = '#a02f5f') => { const w = Math.sin(now * 1.7) * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20, y); g.bezierCurveTo(x + 22 + out * 14, y + 30, x + 12 + out * 34 + w, y + 54, x + 20 + out * 44 + w, y + 92); g.lineTo(x + 2 + out * 26 + w, y + 96); g.bezierCurveTo(x - 4 + out * 20 + w, y + 56, x + out * 6, y + 30, x, y); g.closePath(); g.fillStyle = c; g.fill(); };
  /** 王宫的墙和高处的窗，窗正中 (204, 72) */
  const win = ({ now, p, B }) => {
    const v = cam(p, now), e = B.set === 'winE', t = e ? D.tone('dusk') : (c) => c, T = B.p;
    lens(v, 1, () => { wall(t); box(-1600, -28, 3600, 12, t('#8f5634')); for (const x of [40, 368]) { box(x - 26, 18, 52, 72, t(WALL2), 3); box(x - 20, 24, 40, 62, t('#4a3834'), 2); for (const q of [-10, 0, 10]) limb([[x + q, 24], [x + q, 86]], t('#8f5634'), 2.6); }
      box(146, 4, 116, 116, t(WALL2), 4); box(154, 12, 100, 102, '#3c2430'); glow(204, 60, 66, 0.35); curtain(236, 12, now, -0.1, t('#8a2852'));
      g.save(); g.beginPath(); g.rect(154, -40, 100, 154); g.clip(); if (p.men > 0.05) { person('court1', lerp(132, 172, p.men), 164, { face: 1, nod: 0.2, breath: br(now, 1) }); person('court2', lerp(280, 236, p.men), 164, { face: -1, nod: 0.2, breath: br(now, 2) }); }
      if (p.her > 0.5) person('jezebel', 204, 160, { face: 1, breath: br(now), nod: 0.12, h1: [18, -44], h2: [12, -44] }); g.restore();
      curtain(154, 12, now, e ? 1.1 : 0.12, t('#a02f5f')); box(140, 112, 128, 11, t('#8f5634'), 2);
      if (!e) { const mv = moving(p.jx, T.jx) ? 1 : 0; if (p.jx < 620) { if (mv) trail(p.jx + 30, 250, now, 1, 0.8); chariot(p.jx + 40, 254, 1.02, now, { flip: -1, run: mv, rider: drive('jehu', now, { lean: lerp(0.12, -0.1, p.look), nod: -0.45 * p.look, h2: p.look > 0.3 ? [26, -96] : [27, -54] }) }); } } else { S.jar(330, 240, 1); } });
  };
  const board = (x, y, w) => { box(x, y - 40, w, 8, '#8f5634', 2); for (const q of [x + 8, x + w - 16]) box(q, y - 32, 8, 32, '#6d3f27', 1); };
  const dine = ({ now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { inside('#7f5a4e', '#8a6456', '#5a3f3a'); box(-1600, -900, 3600, 916, '#432b28'); box(-1600, 196, 3600, 40, '#6d4a40'); for (const x of [-30, 352]) D.column(x, 238, 222, 17, (c) => c); poly([[80, 24], [160, 24], [156, 130], [84, 130]], '#7c2148'); limb([[84, 130], [156, 130]], '#f0b451', 3); D.lampstand(340, 238, 100, now); D.lampstand(20, 238, 100, now); glow(230, 140, 210, 0.25);
    D.throne(290, 238); person('jehu', 286, 238, { sit: 1, seat: 34, face: -1, breath: br(now), nod: p.nod, h1: [lerp(31, 22, p.cup), lerp(-49, -72, p.cup)], h2: [28, -47] }); board(168, 240, 98); oval(198, 199, 15, 3.4, '#e8d8b4'); for (const u of [-7, 0, 7]) oval(198 + u, 195, 5, 3.6, '#a8703c'); for (const u of [-5, 0, 5]) oval(228 + u, 197, 4, 4, '#7a3f6a'); D.cup(286 - lerp(33, 24, p.cup), 238 - lerp(37, 62, p.cup));
    if (p.sx > -36) { go('court2', p.sx, B.p.sx, 240, now, { face: 1, nod: 0.25 }); go('court1', p.sx - 36, B.p.sx - 36, 242, now + 1, { face: 1, nod: 0.25 }); } }); };

  return {
    give({ now, p, s }) { const v = cam(p, now); lens(v, 1, () => { inside('#b9966f', '#c4a27a', '#8f6f50'); box(-1600, -900, 3600, 918, '#6d4a34'); for (let n = -8; n < 16; n++) box(n * 52, 12, 12, 9, '#8a5f40', 1); box(66, 66, 40, 48, '#8f7050', 3); box(71, 71, 30, 38, '#cfe0d2', 2); poly([[71, 109], [101, 109], [200, 262], [110, 262]], 'rgba(255,240,200,.14)');
        box(300, 186, 78, 8, '#7a5236', 2); for (const q of [306, 364]) box(q, 192, 7, 46, '#5d3d28'); S.jar(320, 186, 0.6); S.jar(350, 186, 0.8, '#a8683f'); limb([[262, 60], [262, 66]], '#5d3d28', 3); poly([[250, 66], [276, 66], [282, 140], [244, 140]], '#8a6a48'); poly([[262, 66], [276, 66], [282, 140], [264, 140]], '#75583b');
        const k = p.g, hy = 172; person('elisha', 238, 240, { face: -1, breath: br(now), h1: [lerp(16, 34, k), lerp(-42, -66, k)], h2: p.h > 0.05 ? [lerp(10, 26, p.h), lerp(-44, -92 - Math.sin(now * 2) * 2, p.h)] : null }); person('young', 162, 240, { face: 1, breath: br(now, 1), nod: 0.1 + p.nod, h1: [lerp(20, 36, k), lerp(-46, -64, k)], h2: [lerp(16, 33, k), lerp(-44, -62, k)] }); flask(200, hy + 1, 0.72); glow(200, hy - 4, 26, 0.35 * k); }); },
    walk({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [320, 120, 17], hills: ['#a8909a', '#8c7f7c'], y: 190 }); lens(v, 0.6, () => { box(-1600, 200, 3600, 300, '#a9a07c'); poly([[-1600, 208], [2000, 200], [2000, 212], [-1600, 221]], '#7fa8b4'); for (let n = -10; n < 24; n++) S.bush(n * 60 - mod(now * 0.05) * 60, 222, 0.6 + RN[n + 20] * 0.4, '#6f8a5a'); }); lens(v, 1, () => { flat(224, '#c9ab7c'); poly([[-1600, 238], [2000, 238], [2000, 258], [-1600, 258]], '#dcc494'); passing(now * 0.7, -1, 230, '#a08a70', '#806c58'); person('young', 200, 248, { face: 1, step: now * 8.5, lean: 0.2, h1: [14, -58], h2: [-16, -58] }); }); },
    yard, steps, room, roomEnd: room,
    dark({ now, p, s }) { const v = cam(p, now); sky('night', v, now, { sun: [320, 28, 10], hills: ['#28305a', '#20274b'], y: 200 }); lens(v, 1, () => { const t = D.tone('night'); box(-1600, 226, 3600, 1100, '#1a1d38'); box(30, 60, 340, 180, t('#b8a894')); box(120, 6, 160, 60, t('#b8a894')); for (const [x, y, w] of [[24, 52, 352], [114, -2, 172]]) box(x, y, w, 10, t('#8f7a68')); for (let n = 0; n < 17; n++) box(30 + n * 20.5, 42, 11, 11, t('#b8a894')); box(178, 164, 44, 76, '#14132a', 3); let i = 0; for (const [y, xs] of [[22, [146, 188, 230]], [82, [56, 104, 152, 200, 248, 296, 336]], [130, [56, 104, 152, 248, 296, 336]]]) for (const x of xs) { const on = 1 - cl(p.out * 17 - ((i * 7) % 16)); i++; box(x, y, 17, 24, on > 0.03 ? `rgb(${Math.round(lerp(26, 255, on))},${Math.round(lerp(26, 207, on))},${Math.round(lerp(50, 130, on))})` : '#1a1a32', 2); if (on > 0.05) glow(x + 8, y + 12, 34, 0.4 * on); } }); },
    bed, bed2: bed,
    shut({ now, p }) { const v = cam(p, now); D.gate(v, now, { time: 'day', open: p.open, c: '#cbb392', d: '#ab9272' }); lens(v, 1, () => { person('off1', 150, 242, { face: 1, breath: br(now), h1: [22, -58] }); S.staff(172, 184, 74); person('off3', 312, 242, { face: -1, breath: br(now, 1), h1: [22, -58] }); S.staff(290, 184, 74); S.staff(172, 238, 60); S.staff(290, 238, 60); }); },
    ride, ride2: ride, ride3: ride, ride4: ride, tower, tower2: tower, tower3: tower, tower4: tower, towerN: tower,
    out({ now, p, B }) { const v = cam(p, now); D.gate(v, now, { time: 'day', c: WALL, d: WALL2 }); lens(v, 1, () => { const u = 1; trail(p.x - 200, 250, now, -1, 0.6); kings(now, p.x + 40, moving(p.x, B.p.x) ? 1 : 0.7 * u); }); },
    vine({ now, p }) { const v = cam(p, now); plot(v, now); lens(v, 1, () => { box(-1600, 206, 3600, 9, '#a8967e'); const a = p.v; for (let n = -4; n < 9; n++) vines(n * 116 - 20, 226, 0.95, a); fade(a, () => person('naboth', 226, 246, { face: 1, breath: br(now), h1: [28, -72 + Math.sin(now * 2) * 3], lean: 0.08, nod: -0.05 })); for (let n = -4; n < 8; n++) vines(n * 122 + 44, 262, 1.1, a, 1); }); },
    meet({ now, p, B }) { const v = cam(p, now); plot(v, now); lens(v, 1, () => { const m = moving(p.a, B.p.a) ? 1 : 0; kings(now, p.a - 30, m, { call: p.t < 0.3 && !m }); if (moving(p.b, B.p.b)) trail(p.b + 30, 250, now, 1); chariot(p.b + 20, 252, 1.05, now, { flip: -1, run: m, rider: drive('jehu', now, { lean: 0.06, nod: p.t * -0.06, h2: p.t > 0.3 ? [35, -84] : [27, -54] }) }); }); },
    flee({ now, p }) { const v = cam(p, now); plot(v, now); lens(v, 1, () => { trail(p.a + 20, 250, now, 1, 1.4, 1.1); kings(now, p.a, 1, { f: -1 }); }); },
    bow({ now, p, s }) { const v = cam(p, now); plot(v, now); lens(v, 1, () => { const off = s > 3.6, k = off ? 0 : p.pull; chariot(262, 252, 1.05, now, { flip: -1, run: 0, rider: () => { const hx = lerp(26, 2, k), hy = -77; person('jehu', 0, 0, { lean: -0.04, h1: [43, -77], h2: [hx, hy], breath: br(now) }); g.beginPath(); g.moveTo(34 - k * 3, -118); g.quadraticCurveTo(52, -98, 44, -77); g.quadraticCurveTo(52, -56, 34 - k * 3, -36); g.strokeStyle = '#4a2320'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#e0a04a'; g.lineWidth = 2.4; g.stroke(); limb([[34 - k * 3, -118], [off ? 34 : hx, hy], [34 - k * 3, -36]], '#fbf5e6', 1.1); if (!off) { limb([[hx, hy], [hx + 50, hy]], '#e6d3a8', 1.8); poly([[hx + 50, hy - 3], [hx + 58, hy], [hx + 50, hy + 3]], '#d8dde2'); } } }); if (off) { const u = (s - 3.6) * 900; if (u < 900) { limb([[200 - u, 150], [160 - u, 150]], '#e6d3a8', 2); limb([[240 - u, 150], [200 - u, 150]], 'rgba(255,250,230,.5)', 1); } } }); },
    past({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 116, 18], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 1, () => { const t = D.tone('dusk'); flat(208, t('#cdb27c')); poly([[-1600, 226], [2000, 226], [2000, 268], [-1600, 268]], t('#e6cf9c')); passing(now * 0.4, 1, 214, t('#a08a70'), t('#806c58')); above(70, 170, p.li, now, '255,232,190'); chariot(110, 250, 0.95, now * 0.6, { run: 0.6, flip: -1, c: '#432153', coat: ['#d9cbb8', '#b5a48c'], rider: drive('ahab', now) }); chariot(356, 252, 0.98, now * 0.6 + 1, { run: 0.6, flip: -1, rider: () => { person('bidkar', -16, 0, { lean: 0.06 }); drive('jehu', now, { lean: 0.06, noRein: 1 })(); } }); }); },
    vineN({ now, p }) { const v = cam(p, now); const t = plot(v, now, 'night', 0); lens(v, 1, () => { box(-1600, 206, 3600, 9, t('#a8967e')); for (let n = -4; n < 9; n++) put(n * 116 - 20, 226, 0.95, () => { for (const u of [-46, 0, 46]) limb([[u, 0], [u, -46]], '#33304a', 4); limb([[-54, -44], [54, -44]], '#33304a', 3); for (let q = 0; q < 11; q++) oval(-52 + q * 10.4, -45 + (q % 2) * 6, 11, 9, q % 2 ? '#28385a' : '#304566'); }); above(206, 200, p.li, now); poly([[196, 252], [226, 248], [232, 252], [204, 257]], '#5a4a50'); limb([[196, 254], [172, 262]], '#6d5648', 4); poly([[226, 248], [246, 238], [250, 243], [232, 252]], '#aeb4c4'); }); }, // 地上只剩修枝的刀
    left({ now, p }) { const v = cam(p, now); plot(v, now, 'dusk'); lens(v, 1, () => { const t = D.tone('dusk'); chariot(110, 246, 1, 0.2 + now * 0.02, { run: 0, flip: -1, c: '#5e376b', coat: ['#d9cbb8', '#b5a48c'] }); crown(208, 252, 1, 0.5); glow(208, 246, 26, 0.35); for (let n = 0; n < 9; n++) { const u = mod(now * 0.25 + RN[n]); limb([[-100 + u * 620, 196 + RN[n + 9] * 60], [-60 + u * 620, 194 + RN[n + 9] * 60]], `rgba(255,226,180,${0.35 * Math.sin(Math.PI * u)})`, 1.6); } for (let n = 0; n < 12; n++) { const x = -60 + n * 44, w = Math.sin(now * 2 + n) * 4; limb([[x, 262], [x + 3 + w, 248]], t('#a9a25f'), 2); limb([[x + 4, 262], [x + 9 + w, 251]], t('#a9a25f'), 2); } }); },
    away({ now, p, s }) { const v = cam(p, now); sky('dusk', v, now, { sun: [310, 118, 18], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 0.5, () => { const t = D.tone('dusk'); put(330, 200, 0.8, () => { D.block(-60, 10, 0.9, { t, lit: 1 }); D.block(-10, 4, 1.1, { t, lit: 1 }); D.block(44, 8, 1, { t }); box(-100, -4, 200, 24, t('#cbb392')); for (let n = 0; n < 12; n++) box(-100 + n * 17, -11, 10, 9, t('#cbb392')); }); }); lens(v, 1, () => { const t = D.tone('dusk'); flat(210, t('#c2a878')); poly([[-1600, 230], [2000, 230], [2000, 266], [-1600, 266]], t('#dcc597')); passing(now * 0.25, -1, 216, t('#a08a70'), t('#806c58')); chariot(196, 252, 1, now * 0.45, { run: 0.45, c: '#3a6870', coat: ['#e2d6c4', '#c2b39c'], rider: () => { box(-34, -44, 58, 26, '#6d3f27', 3); poly([[-38, -46], [26, -50], [30, -34], [-36, -32]], '#4f8a94'); } }); for (const [x, n] of [[56, 0], [96, 1], [372, 2]]) person(n === 1 ? 'man2' : 'servant', x, 254, { step: now * 3 + n, nod: 0.45, face: 1 }); }); },
    mirror({ now, p, s }) { const v = cam(p, now); D.chamber(v, now, { time: 'day', bed: 0 }); lens(v, 1, () => { box(146, 200, 60, 7, '#8f5634', 2); for (const q of [150, 194]) box(q, 206, 6, 34, '#6d3f27'); limb([[166, 200], [166, 176]], '#a8843f', 4); g.save(); oval(166, 156, 20, 24, '#a8843f'); oval(166, 156, 16.5, 20.5, '#e6c884'); oval(161, 149, 6, 9, 'rgba(255,248,220,.5)', 0.4); g.restore(); S.jar(188, 200, 0.4, '#3f6f8f'); S.jar(198, 200, 0.3, '#7a3f6a'); D.stool(238, 240); const k = p.h, hair = Math.sin(now * 1.6); person('jezebel', 236, 240, { sit: 1, seat: 26, face: -1, breath: br(now), nod: 0.04, h1: k > 0.05 ? [lerp(17, 14, k), lerp(-38, -78 + hair * 2, k)] : null, h2: k > 0.05 ? [lerp(12, -14, k), lerp(-36, -74 + hair * 9, k)] : null }); if (k > 0.6) { limb([[222, 162 + hair * 2], [226, 165 + hair * 2]], '#1d1518', 2.4); } person('court1', 306, 240, { face: -1, breath: br(now, 1), nod: 0.2, h1: [22, -46], h2: [18, -46] }); }); },
    win, winE: win, dine, dine2: dine,
    foot({ now, p }) { const v = cam(p, now); lens(v, 1, () => { wall(D.tone('night')); glow(196, 190, 150, 0.55); poly([[130, 236], [270, 236], [310, 268], [90, 268]], 'rgba(255,206,130,.16)'); for (const [w, x, f] of [['court2', 128, 1], ['court1', 268, -1], ['servant', 306, -1]]) { person(w, x, 246, { face: f, nod: 0.5, lean: 0.12, breath: br(now, x), h1: w === 'servant' ? null : [30, -58] }); if (w !== 'servant') { oil(x + f * 33, 190, 1.1, now); } } poly([[176, 252], [214, 249], [226, 253], [186, 257]], '#7c2148'); limb([[178, 253], [222, 252]], '#f4cf7d', 1.4); }); }, // 地上只有一条掉下来的帘子
    grass({ now, p }) { const v = cam(p, now); plot(v, now, 'night', 0); lens(v, 1, () => { for (let n = 0; n < 110; n++) { const x = -420 + n * 11.5, y = 226 + RN[n] * 40, w = Math.sin(now * 1.5 + x * 0.03) * 6, h = 14 + RN[n + 120] * 16; limb([[x, y], [x + w * 0.4, y - h * 0.6], [x + w, y - h]], n % 3 ? '#3a4a5e' : '#4a5a6e', 2); } }); },
    letter({ now, p, s }) { const v = cam(p, now); lens(v, 1, () => { inside('#5a4048', '#64484f', '#463238'); glow(262, 176, 170, 0.5); D.stool(130, 240); person('jehu', 128, 240, { sit: 1, seat: 26, face: 1, lean: 0.22, nod: 0.35, breath: br(now), h1: [42 + p.w * 14 * mod(now * 0.3) * 0.7, -46], h2: [32, -43] }); board(158, 240, 150); poly([[166, 199], [232, 199], [226, 193], [172, 193]], '#efe0b8'); const w = p.w; for (let r = 0; r < 2; r++) limb([[176, 195 + r * 2], [176 + 44 * cl(w * 2 - r), 195 + r * 2]], '#6a4a34', 0.9); limb([[176 + 9 * mod(now * 0.3), 192], [184 + 9 * mod(now * 0.3), 178]], '#8a5a34', 2); oil(270, 199, 1.2, now); for (let n = 0; n < 3; n++) { oval(246 + n * 3, 196 - n * 3, 3.4, 3.4, '#efe0b8'); } }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
