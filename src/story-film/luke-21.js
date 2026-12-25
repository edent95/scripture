// 路加福音第 21 章「讲成故事」：一个跪在地上修石板的老石匠，看见两个小钱落进箱子，又听见「一块石头也不会留」。耶稣只画成一团光
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';
import { AUDIENCE, GATE } from './acts-stage.js';

const F = (from, cloth, shade, more = {}) => ({ ...FOLK[from], top: cloth, cloth, shade, ...more });
const EXTRA = {
  ...GOSPEL_FOLK,
  mason: F('man', '#a8604a', '#824735', { beard: '#d9d2c4', hair: '#d9d2c4', wrap: '#e3d6b6', band: '#824735', sash: '#6b4a30' }),
  masonboy: F('child', '#a8604a', '#824735', { sash: '#6b4a30' }), masonyoung: F('brother', '#a8604a', '#824735', { sash: '#6b4a30', gown: 0 }), masonfather: F('man', '#7f8a6a', '#5f694e', { beard: '#8a7a6a', hair: '#8a7a6a', wrap: '#d9c49a', band: '#5f694e', gown: 0 }),
  lord1: F('man', '#5f3f8f', '#482e6f', { beard: '#1d1518', turban: '#e6c77a', sash: '#f0b451', edge: '#f4cf7d' }), lord2: F('elder', '#2f7f7a', '#22605c', { wrap: '#efe4c8', band: '#22605c', sash: '#f0b451', edge: '#f4cf7d', beard: '#6a5a4c' }), lord3: F('man', '#b0483f', '#87332c', { turban: '#f1ead8', sash: '#f0b451', edge: '#f4cf7d', beard: '#5a4636' }),
  crier: F('man', '#b0466a', '#863350', { sash: '#e0b050', edge: '#f4cf7d', beard: undefined, turban: '#e0b050' }), son: F('john', '#6f9f8a', '#527a69', { beard: undefined }), motherw: F('woman', '#8f6f4f', '#6d5339', { wrap: '#e0cba6', band: '#6d5339' }), nurse: F('woman2', '#b8704a', '#8f5434', { wrap: '#f0d9b8', band: '#8f5434' }),
};
const YARD = { cx: 200, cy: 150, z: 1, st: 0, up: 0, low: 0, look: 0, br: 1, tool: 0, wx: 60 };
const START = {
  boxes: { cx: 180, cy: 150, z: 0.85, go: 0 }, mend: { cx: 180, cy: 190, z: 1.6, go: 0 }, feet: { cx: 200, cy: 160, z: 1, go: 0 }, feetW: { cx: 200, cy: 160, z: 1, go: 0 }, palm: { cx: 200, cy: 150, z: 1, d: 0 }, palmB: { cx: 200, cy: 150, z: 1.3, d: 0 }, past: { cx: 200, cy: 160, z: 1, go: 0 }, leave: { cx: 190, cy: 150, z: 1.1, go: 0 },
  yard: YARD, yardB: { ...YARD, look: 1 }, yardC: { ...YARD, look: 1 }, yardD: { ...YARD, look: 1, low: 1 }, yardE: { ...YARD, st: 1, look: 1 }, wall: { cx: 200, cy: 130, z: 0.9 }, quarry: { cx: 200, cy: 150, z: 1 }, mortar: { cx: 200, cy: 150, z: 1.1 },
  cross: { cx: 200, cy: 150, z: 0.95 }, armies: { cx: 200, cy: 150, z: 0.9 }, quake: { cx: 200, cy: 150, z: 1, d: 0 }, judge: { cx: 200, cy: 150, z: 0.95 }, taken: { cx: 200, cy: 150, z: 1, go: 0 }, chisel: { cx: 200, cy: 170, z: 1.6 },
  siege: { cx: 200, cy: 150, z: 0.9, on: 0 }, runin: { cx: 200, cy: 150, z: 1 }, runout: { cx: 200, cy: 150, z: 1 }, mothers: { cx: 200, cy: 150, z: 1.2 }, trample: { cx: 200, cy: 150, z: 1 }, ruin: { cx: 200, cy: 150, z: 0.95 }, dove: { cx: 200, cy: 130, z: 1.1, fly: 0 },
  signs: { cx: 200, cy: 150, z: 0.95 }, cloud: { cx: 200, cy: 130, z: 0.95, on: 0 }, fig: { cx: 200, cy: 130, z: 1, k: 0 }, figB: { cx: 230, cy: 110, z: 2, k: 0.05 }, load: { cx: 200, cy: 150, z: 1 }, snare: { cx: 200, cy: 170, z: 1.3, d: 0 },
  leaveCity: { cx: 200, cy: 150, z: 0.95, go: 0 }, roof: { cx: 200, cy: 150, z: 0.95 }, street: { cx: 200, cy: 150, z: 1, go: 0 }, gate: { cx: 200, cy: 150, z: 0.9, go: 0 }, touch: { cx: 200, cy: 150, z: 1.1, go: 0 }, sit: { cx: 200, cy: 150, z: 1 }, door: { cx: 200, cy: 150, z: 0.9 },
};
export const BEATS = chain(START, [
  ['圣殿的院子里，奉献箱旁边', 'boxes', 8, { cx: 190, cy: 152, z: 1.05 }],
  ['他在圣殿干了大半辈子', 'mend', 7, { cx: 214, cy: 196, z: 2.1, go: 1 }],
  ['先过来的是一双双好鞋子', 'feet', 7, { cx: 206, cy: 166, z: 1.15, go: 1 }],
  ['接着来了一双旧凉鞋', 'feetW', 7, { cx: 190, cy: 184, z: 1.5, go: 1 }],
  ['一只手垂下来', 'palm', 6, { cx: 196, cy: 146, z: 1.5 }],
  ['两声响，轻得像石头屑', 'palmB', 6, { cx: 214, cy: 176, z: 1.25, d: 1 }],
  ['「我实在告诉你们，」', 'yard', 7, { cx: 180, cy: 160, z: 1.35, look: 1, wx: 88 }],
  ['石匠量了一辈子尺寸', 'yard', 6, { cx: 132, cy: 184, z: 2.2, tool: 1 }],
  ['「这些人都是从自己多余的钱里', 'leave', 7, { cx: 170, cy: 154, z: 1.2 }],
  ['全部的。石匠低下头', 'past', 7, { cx: 206, cy: 180, z: 1.35, go: 1 }],
  ['旁边有人在夸圣殿', 'wall', 8, { cx: 196, cy: 132, z: 1.05 }],
  ['石匠直起了腰，这个他爱听', 'quarry', 8, { cx: 200, cy: 164, z: 1.3 }],
  ['「你们看见的这些，」', 'yardB', 7, { cx: 214, cy: 150, z: 1.15 }],
  ['石匠的手还按在石板上', 'mortar', 6, { cx: 200, cy: 160, z: 1.4 }],
  ['「老师，那么这些事什么时候发生', 'yardB', 6, { cx: 296, cy: 156, z: 1.6, up: 1 }],
  ['耶稣没有说是哪一年', 'cross', 8, { cx: 200, cy: 154, z: 1.15 }],
  ['「你们听到打仗和动乱的事', 'armies', 7, { cx: 210, cy: 156, z: 1.1 }],
  ['国要攻打国，各处会有', 'quake', 8, { cx: 200, cy: 156, z: 1.15, d: 1 }],
  ['「但在这一切以前，」', 'yardC', 7, { cx: 276, cy: 158, z: 1.55 }],
  ['他们会被关进监牢', 'judge', 7, { cx: 210, cy: 152, z: 1.1 }],
  ['「不要事先准备怎样申辩', 'judge', 6, { cx: 126, cy: 156, z: 1.9 }],
  ['下面的话更难听进去', 'taken', 8, { cx: 206, cy: 156, z: 1.2, go: 1 }],
  ['耶稣接着说', 'yardC', 7, { cx: 262, cy: 158, z: 1.9, low: 1, br: 1.25 }],
  ['「你们要靠着坚忍', 'chisel', 7, { cx: 204, cy: 178, z: 1.9 }],
  ['耶稣说到了这座城', 'siege', 8, { cx: 200, cy: 150, z: 1.05, on: 1 }],
  ['一打仗，乡下人都往城里跑', 'runin', 7, { cx: 220, cy: 156, z: 1.2 }],
  ['耶稣说的正好相反', 'runout', 7, { cx: 180, cy: 154, z: 1.15 }],
  ['怀孕的和给孩子喂奶的女人', 'mothers', 7, { cx: 200, cy: 158, z: 1.6 }],
  ['有人会倒在刀下', 'trample', 7, { cx: 200, cy: 166, z: 1.25 }],
  ['大约四十年以后', 'ruin', 7, { cx: 210, cy: 156, z: 1.1 }],
  ['那天下午，墙还好好地立着', 'dove', 8, { cx: 216, cy: 116, z: 1.5, fly: 1 }],
  ['耶稣说到更远的事', 'signs', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['「那时人们要看见人子', 'cloud', 8, { cx: 200, cy: 122, z: 1.1, on: 1 }],
  ['听的人都低着头', 'yardD', 7, { cx: 200, cy: 154, z: 1.1, low: 0, br: 1.2 }],
  ['「你们看无花果树', 'fig', 7, { cx: 214, cy: 132, z: 1.2, k: 0.1 }],
  ['「它们一发芽', 'figB', 7, { cx: 236, cy: 96, z: 2.5, k: 1 }],
  ['看见这些事发生，也就知道', 'yardE', 7, { cx: 230, cy: 152, z: 1.3 }],
  ['「天和地都要过去', 'yardE', 6, { cx: 226, cy: 160, z: 2, br: 1.3 }],
  ['那日子会「忽然临到你们」', 'snare', 7, { cx: 200, cy: 178, z: 1.65, d: 1 }],
  ['太阳下山，石匠收起了工具', 'leaveCity', 8, { cx: 200, cy: 150, z: 1.1, go: 1 }],
  ['半夜，石匠的膝盖', 'roof', 8, { cx: 200, cy: 148, z: 1.1 }],
  ['街上已经有人了', 'street', 8, { cx: 186, cy: 156, z: 1.2, go: 1 }],
  ['「所有的百姓清早', 'gate', 8, { cx: 216, cy: 152, z: 1.05, go: 1 }],
  ['进门的时候，石匠在墙脚', 'touch', 7, { cx: 214, cy: 164, z: 1.6, go: 1 }],
  ['院子边上有一扇门还关着', 'door', 8, { cx: 214, cy: 150, z: 1.1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), X = gospelStage(S, K), A = X.A, { tone, mix } = X, { poly, limb, box, oval, glow, fade, put, wash, lens, person, sky, flat, cam } = S;
  const br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55, wrapN = (n, m) => ((n % m) + m) % m;
  const offering = (x, y, k = 1, time = 'day') => put(x, y, k, () => { const t = (c) => tone(c, time); box(-20, -34, 40, 34, t('#8a5f3c'), 2); box(-23, -38, 46, 7, t('#a87c50'), 2); for (const u of [-12, 8]) box(u, -31, 4, 31, t('#6b4730')); poly([[-6, -38], [6, -38], [9, -52], [19, -64], [-19, -64], [-9, -52]], t('#d9a546')); oval(0, -64, 19, 5, t('#f2cd7c')); oval(0, -63.4, 14, 3, '#6b4320'); });
  const hammer = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -24]], '#8a5a34', 3.4); box(-9, -31, 18, 9, '#7d828c', 2); }, rot);
  const chisel = (x, y, rot = 0, k = 1) => put(x, y, k, () => { limb([[0, 0], [0, -19]], '#9aa3ac', 3.6); poly([[-2.6, -1], [2.6, -1], [0, 5]], '#dfe4e8'); limb([[0, -19], [0, -21]], '#6f7780', 5.6); }, rot);
  const toolbag = (x, y, k = 1, time = 'day') => put(x, y, k, () => { hammer(8, -12, 0.35, 0.8); chisel(-4, -10, -0.2, 0.9); poly([[-17, -16], [17, -16], [14, 0], [-14, 0]], tone('#9a7448', time)); limb([[-17, -16], [17, -16]], tone('#c49a5c', time), 2.6); });
  const slab = (x, y, k = 1, wet = 0) => put(x, y, k, () => { poly([[-34, 0], [-26, -11], [32, -11], [40, 0]], wet ? '#8d8171' : '#a89672'); poly([[-31, -1.4], [-24.5, -10], [30.5, -10], [36.6, -1.4]], '#efdfb9'); limb([[-14, -4], [-4, -7]], 'rgba(120,90,60,.35)', 1.2); });
  /** 老石匠：st 0 跪在地上 → 1 站直 */
  const mason = (x, y, now, { st = 0, face = 1, look = 0, tool = 0, work = 0, h1, k = 1 } = {}) => {
    const t = work ? Math.abs(Math.sin(now * 3)) : 0;
    if (st < 0.98) { X.kneel('mason', x, y, { k, face, breath: br(now), sit: 1 - st, seat: lerp(22, 47, st), legs: st > 0.35 ? 'front' : 'cross', lean: lerp(work ? 0.42 : 0.26, 0.02, st), nod: lerp(0.34, -0.34, look) * (1 - st * 0.6), h1: h1 ?? (tool ? [21, -44] : work ? [34, -10 - t * 7] : [lerp(26, 12, st), lerp(-20, -46, st)]), h2: tool ? [15, -36] : work ? [27, -6] : undefined }); }
    else person('mason', x, y, { k, face, breath: br(now), nod: tool ? 0.34 : -0.06 * look, h1: h1 ?? (tool ? [18, -62] : undefined), h2: tool ? [12, -52] : undefined });
    if (tool) chisel(x + (st > 0.9 ? 19 : 22) * face, y - (st > 0.9 ? 60 : 42), 0.5 * face, 1); if (work) limb([[x + 28 * face, y - 5 - t * 7], [x + 46 * face, y - 3 - t * 4]], '#a7adb3', 3.4);
  };
  const DISC = [['peter', 292, 248, 0], ['john', 328, 244, 1], ['andrew', 364, 250, 2], ['james', 400, 245, 3], ['levi', 438, 250, 4]];
  // ── 院子：奉献箱在左，石匠在箱子旁边，光在中间偏右，门徒在右边 ──
  const yard = ({ now, p, B }) => {
    const v = cam(p, now), wd = B.set === 'yard'; const late = B.set === 'yardE' ? 'dusk' : 'day'; if (B.set === 'yardC') A.portico(v, now, { time: 'day' }); else X.court(v, now, { time: late, crowd: 12 });
    lens(v, 0.86, () => { A.crowd(-340, 40, 226, 12, now, { k: 1.5, seed: 12, spread: 10, face: 1 }); A.crowd(440, 700, 226, 8, now, { k: 1.5, seed: 66, spread: 10, face: -1 }); });
    lens(v, 1, () => {
      for (let n = 0; n < 3; n++) offering(-76 + n * 54, 236, 0.98);
      if (!wd) [['woman', -92, 250, 0], ['farmer', -46, 246, 1], ['mourner', 2, 252, 2], ['brother', 44, 246, 3]].forEach(([w, x, y, n]) => person(w, x, y, { face: 1, breath: br(now, n), nod: 0.04 + 0.44 * p.low }));
      X.jesus(222, 246, now, { bright: p.br, lean: -0.08 });
      DISC.forEach(([w, x, y, n]) => person(w, x, y, { face: -1, breath: br(now, n + 1), nod: 0.03 + 0.42 * p.low, h1: n === 0 && p.up > 0.05 ? [lerp(8, 27, p.up), lerp(-40, -66, p.up) + Math.sin(now * 2) * 2 * p.up] : undefined }));
      if (wd) person('widowp', p.wx, 243, { face: -1, k: 0.94, breath: br(now, 5), nod: 0.2, h1: [15, -52], h2: [10, -46] });
      slab(158, 257, 0.9, 1); if (!p.tool) limb([[176, 252], [192, 254]], '#a7adb3', 3); toolbag(84, 258, 0.9);
      mason(116, 256, now, { st: p.st, look: p.look && !p.tool ? 1 : 0, tool: p.tool > 0.5 ? 1 : 0 });
    });
  };
  // ── 贴着地面看 ──
  const ground = (v) => { wash(['#e6d3a6', '#e9dab6', '#dcc694']); lens(v, 0.6, () => { for (let n = -6; n < 9; n++) { box(n * 170 + 20, -200, 58, 404, '#f1e6cc'); box(n * 170 + 58, -200, 20, 404, '#d8c6a2'); box(n * 170 + 8, 186, 82, 18, '#e2d2ae'); } }); lens(v, 1, () => { box(-1600, 204, 3600, 500, '#dfcca4'); limb([[-1600, 204], [1900, 204]], '#b9a27c', 3); limb([[-1600, 246], [1900, 246]], '#c4ae86', 2.4); for (let n = -9; n < 14; n++) limb([[n * 130, 206], [(n * 130 - 200) * 1.6 + 200, 320]], '#c4ae86', 2.4); }); };
  /** 一只穿凉鞋的脚，(x, y) 是脚跟底；朝左 f -1 */
  const foot = (x, y, f, { skin = '#a56d47', cloth = '#5f3f8f', shade = '#482e6f', strap = '#c9923f', trim = '#f4cf7d', mend = 0, lift = 0, top = -190, plain = 0 } = {}) => put(x, y - lift, 1, () => {
    limb([[2, -26], [0, -92]], skin, 27); poly([[-12, -30], [14, -32], [40, -17], [66, -8], [68, 0], [-14, 0]], skin); limb([[52, -7], [66, -5]], skin, 9); for (const u of [54, 61]) limb([[u, -9], [u + 2, -3]], 'rgba(70,36,30,.35)', 1.3);
    limb([[-15, 4], [70, 4]], plain ? '#6b4a34' : '#7a4a2c', 7); limb([[-13, -4], [4, -30], [20, -28]], strap, plain ? 5 : 7); limb([[20, -26], [42, 0]], strap, plain ? 5 : 7); limb([[14, -29], [30, 2]], strap, plain ? 4 : 6);
    if (!plain) for (const [a, b] of [[8, -29], [31, -13]]) oval(a, b, 3.6, 3.6, '#ffe6a4'); if (mend) { for (const w of [-3, 0, 3]) limb([[27 + w, -21], [35 + w, -12]], '#efe0b4', 2.2); limb([[33, -20], [43, -27]], '#efe0b4', 1.8); limb([[33, -20], [45, -19]], '#efe0b4', 1.8); }
    poly([[-32, top], [40, top], [34, -62], [26, -58], [-30, -56]], cloth); poly([[-32, top], [-12, top], [-14, -57], [-30, -56]], shade); limb([[-30, -57], [26, -59], [34, -62]], trim, plain ? 2.4 : 6);
  }, 0, f);
  const steps = (x, y, now, on, f, o) => { const t = now * 3.4, a = on ? Math.sin(t) : 0; foot(x - 26 - a * 26 * f, y - 8, f, { ...o, lift: on ? Math.max(0, -Math.cos(t)) * 10 : 0 }); foot(x + 22 + a * 26 * f, y, f, { ...o, lift: on ? Math.max(0, Math.cos(t)) * 10 : 0 }); };
  const masonHand = (now, flat0 = 0) => { const t = flat0 ? 0 : Math.sin(now * 2.4) * 5; limb([[470, 200], [404, 238]], '#a8604a', 46); limb([[404, 238], [352 + t, 262]], '#a26a44', 26); oval(344 + t, 264, 19, 11, '#a26a44', -0.2); for (let n = 0; n < 4; n++) limb([[338 + t, 260 + n * 3], [318 + t, 262 + n * 4]], '#a26a44', 6.4); };
  // ── 寡妇的手，和喇叭口 ──
  const palm = ({ now, p }) => {
    const v = cam(p, now), d = p.d; wash(['#cdb68c', '#e2cfa4', '#d9c294']); lens(v, 0.5, () => { for (let n = -5; n < 8; n++) box(n * 150, -200, 56, 700, 'rgba(255,250,232,.35)'); });
    lens(v, 1, () => {
      poly([[126, 330], [282, 330], [262, 262], [306, 206], [102, 206], [146, 262]], '#d9a546'); poly([[232, 330], [282, 330], [262, 262], [306, 206], [262, 206], [234, 262]], '#b98630'); oval(204, 206, 102, 22, '#f2cd7c'); oval(204, 207, 84, 16, '#4a2c18');
      const sk = '#a8714a', dk = '#8a5a3a', t = ramp(d, 0, 0.3), rx = lerp(0, 0.5, t), px = 200, py = 128;
      put(px, py, 1, () => { limb([[-230, -96], [-120, -46]], '#6b6675', 74); limb([[-226, -104], [-124, -56]], '#8a8494', 52); limb([[-128, -76], [-104, -20]], '#c8c4d0', 6); limb([[-112, -42], [-46, -14]], sk, 38); for (const [y, l] of [[-20, 58], [-7, 68], [6, 66]]) limb([[-4, y + 4], [l, y - 1 + 3 * Math.sin(now * 0.9)]], y < -10 ? dk : sk, 13); oval(-22, -4, 42, 24, sk); oval(-14, -4, 27, 13, '#bd8459'); limb([[14, 16], [60, 13]], sk, 12); limb([[-40, 8], [-14, 20], [10, 13]], dk, 12); }, rx);
      // 两个最小的铜钱，一前一后滑下去
      [[-20, 0, 0.25], [6, 3, 0.6]].forEach(([x, y, t0], n) => { const u = cl((d - t0) / 0.32), cx = px + x + u * (n ? 8 : 40), cy = py - 6 + y + (u > 0 ? u * u * 88 + 4 : 0); if (u >= 0.98) return; oval(cx + 1, cy + 1.6, 9, 5.4, '#5d3320', u * 5); oval(cx, cy, 9, 5.2, n ? '#b87040' : '#a8623a', u * 5); limb([[cx - 4, cy - 1], [cx + 3, cy - 2]], '#e6a878', 1.4); });
      for (const t0 of [0.57, 0.92]) { const q = cl((d - t0) / 0.08); if (q > 0 && q < 1) glow(204, 206, 40, 0.5 * (1 - q), '255,220,150'); }
      if (d > 0.4) { g.save(); g.beginPath(); g.rect(80, 200, 250, 24); g.clip(); g.restore(); }
    });
  };
  const ashlar = (x0, x1, y0, rows, h, w, seed, time = 'day') => { box(x0, y0 - rows * h, x1 - x0, rows * h, tone('#b39a70', time)); for (let r = 0; r < rows; r++) for (let x = x0 - (r % 2) * w * 0.45; x < x1; x += w) { const a = Math.max(x0, x), b = Math.min(x1, x + w - 3); if (b - a < 4) continue; const c = mix('#ead9b4', '#cdb588', RN[Math.abs(Math.round(x * 3 + r * 57 + seed)) % 560] * 0.7); box(a, y0 - (r + 1) * h, b - a, h - 3, tone(c, time), 1); limb([[a + 5, y0 - (r + 1) * h + 5], [b - 5, y0 - (r + 1) * h + 5]], tone('#f6ead0', time), 2); limb([[a + 5, y0 - r * h - 8], [b - 5, y0 - r * h - 8]], tone('#b39a70', time), 1.6); } };
  const cityFar = (v, time, k = 0.62, x = 200, y = 176) => { box(x - 200 * k, y - 34 * k, 400 * k, 60 * k, tone('#cdb288', time)); for (let n = 0; n < 17; n++) box(x + (-198 + n * 24) * k, y - 44 * k, 13 * k, 11 * k, tone('#cdb288', time)); for (const u of [-200, -80, 70, 178]) box(x + u * k, y - 62 * k, 26 * k, 86 * k, tone('#b99c70', time)); };
  const baby = (x, y) => { oval(x, y, 9, 6.4, '#f1ead8', -0.4); oval(x - 6, y - 5, 4.6, 4.6, '#b57c55'); };

  return {
    yard, yardB: yard, yardC: yard, yardD: yard, yardE: yard, palm, palmB: palm,
    boxes: ({ now, p }) => {
      const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 14 }); lens(v, 0.86, () => A.crowd(-300, 660, 226, 20, now, { k: 1.45, seed: 5, spread: 9 }));
      lens(v, 1, () => { for (let n = 0; n < 4; n++) offering(-60 + n * 62, 238, 1.02); [['lord1', 12, 250, 1], ['lord2', 306, 246, -1], ['lord3', 350, 250, -1]].forEach(([w, x, y, f], n) => person(w, x, y, { face: f, breath: br(now, n), h1: n === 1 ? [24, -62] : [14, -50] })); slab(214, 260, 0.95, 1); toolbag(110, 260, 0.9); mason(162, 258, now, { work: 1 }); });
    },
    mend: ({ now, p }) => {
      const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 0 }); lens(v, 1, () => { offering(120, 238, 1.02); offering(320, 238, 1.02); ['lord3', 'woman2', 'lord2', 'brother2'].forEach((w, n) => { const x = wrapN(n * 118 + now * 24, 520) - 60; person(w, x, 240 + (n % 2) * 3, { face: 1, step: now * 5 + n, breath: 0 }); }); slab(258, 262, 1.05, 1); toolbag(150, 262, 1); mason(204, 261, now, { work: 1 }); });
    },
    feet: ({ now, p }) => {
      const v = cam(p, now); ground(v); const x = wrapN(now * 44, 760); lens(v, 1, () => { box(-60, 40, 110, 190, '#8a5f3c', 3); for (const u of [-46, 24]) box(u, 40, 12, 190, '#6b4730'); steps(620 - x, 244, now, 1, -1, { cloth: '#2f7f7a', shade: '#22605c' }); steps(990 - x, 246, now + 1, 1, -1, { cloth: '#b0483f', shade: '#87332c', strap: '#e5b04c' }); steps(250 - x, 246, now + 2, 1, -1, {}); masonHand(now); });
    },
    feetW: ({ now, p }) => { const v = cam(p, now); ground(v); const on = p.go < 0.97; lens(v, 1, () => { box(-60, 40, 110, 190, '#8a5f3c', 3); for (const u of [-46, 24]) box(u, 40, 12, 190, '#6b4730'); steps(lerp(400, 168, p.go), 246, now, on, -1, { cloth: '#8a8494', shade: '#6b6675', trim: '#6b6675', strap: '#8a6a4a', plain: 1, mend: 1, skin: '#a8714a' }); masonHand(now, 1); }); },
    past: ({ now, p }) => { const v = cam(p, now); ground(v); const u = p.go, x = lerp(20, 296, u); lens(v, 1, () => { steps(x, lerp(238, 214, Math.sin(Math.PI * cl(u))) , now, u < 0.97, 1, { cloth: '#8a8494', shade: '#6b6675', trim: '#6b6675', strap: '#8a6a4a', plain: 1, mend: 1, skin: '#a8714a' }); poly([[96, 296], [122, 248], [296, 248], [326, 296]], '#8d8171'); poly([[104, 292], [127, 251], [291, 251], [317, 292]], '#efdfb9'); limb([[170, 270], [206, 262]], 'rgba(120,90,60,.35)', 2); masonHand(now, 1); }); },
    leave: ({ now, p }) => {
      const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 10 }); lens(v, 1, () => { for (let n = 0; n < 4; n++) offering(-36 + n * 62, 238, 1.02); [['lord1', 40, 246], ['lord2', 98, 250], ['lord3', 158, 246]].forEach(([w, x, y], n) => { const u = wrapN(now * 0.9 + n * 0.4, 1); person(w, x, y, { face: -1, breath: br(now, n), h1: [26, -70], h2: [14, -50] }); oval(x - 27, y - 75, 9, 8, '#7a3f55'); poly([[x - 32, y - 71], [x - 22, y - 71], [x - 27, y - 62]], '#7a3f55'); for (let q = 0; q < 3; q++) oval(x - 27 + (q - 1) * 4, y - 66 + wrapN(u + q / 3, 1) * 10, 2.6, 2, q % 2 ? '#dfe4e8' : '#e3c069'); }); X.jesus(302, 246, now, { lean: -0.12 }); person('widowp', 226, 250, { face: 1, k: 0.94, nod: 0.22, breath: br(now, 4), h1: [9, -40], h2: [3, -40] }); });
    },
    wall: ({ now, p }) => {
      const v = cam(p, now); sky('day', v, now, { sun: [40, 16, 15], hills: null }); lens(v, 0.6, () => A.holy(20, 236, 1.05, 'day'));
      lens(v, 1, () => { ashlar(120, 1500, 238, 8, 44, 128, 3); poly([[112, 238], [120, 238], [120, -114], [112, -114]], '#b39a70'); for (let n = 0; n < 4; n++) { const x = 170 + n * 84; limb([[x - 34, 62], [x, 74], [x + 34, 62]], '#7f9a4c', 4); for (const u of [-22, 0, 22]) { limb([[x + u, 66 + (u ? 0 : 7)], [x + u, 78]], '#d9a546', 2); oval(x + u, 84, 7, 9, '#e5b04c'); oval(x + u - 2, 81, 2.4, 3.4, '#ffe9ae'); } } flat(238, '#dfcca4'); limb([[-1600, 238], [1900, 238]], '#a89068', 3);
        [['lord2', 72, 250, 1], ['woman2', 30, 246, 1], ['man2', 108, 254, 1]].forEach(([w, x, y, f], n) => person(w, x, y, { face: f, nod: -0.34, breath: br(now, n), h1: n === 1 ? undefined : [28, -96 + Math.sin(now * 1.4 + n) * 2] })); mason(262, 258, now, { look: 1 }); slab(306, 262, 0.9, 1); });
    },
    quarry: ({ now, p }) => {
      const v = cam(p, now); wash(['#8fc0cc', '#dfe0bd', '#e9d2a0']); lens(v, 0.6, () => { for (const [x, w, h] of [[-420, 300, 190], [-140, 210, 150], [60, 190, 110], [240, 260, 170], [490, 400, 210]]) { box(x, 226 - h, w, h + 30, '#dcc594'); box(x + w * 0.8, 226 - h, w * 0.2, h + 30, '#c4a874'); for (let n = 1; n < h / 34; n++) limb([[x, 226 - n * 34], [x + w, 226 - n * 34]], '#c0a472', 2); } });
      lens(v, 1, () => { flat(230, '#d9c08c'); const t = now * 1.7, a = Math.sin(t) * 20; box(96, 172, 214, 74, '#efdfb9', 2); box(96, 236, 214, 10, '#c4a874'); limb([[106, 180], [300, 180]], '#fdf3d8', 2.6); limb([[106, 180], [106, 230]], '#fdf3d8', 2); for (let n = 0; n < 16; n++) oval(100 + RN[n] * 210, 250 + RN[n + 20] * 14, 3 + RN[n + 40] * 3, 1.8, '#f3e6c4'); person('masonyoung', 72, 250, { face: 1, lean: 0.36 + 0.03 * Math.sin(t), nod: 0.2, breath: br(now), h1: [46 + a * 0.3, -72], h2: [38 + a * 0.3, -70] }); box(108 + a * 0.3, 166, 24, 8, '#9a8b76', 2); person('masonfather', 340, 250, { face: -1, lean: 0.34, nod: 0.24, breath: br(now, 1), h1: [44 + a * 0.3, -74], h2: [36 + a * 0.3, -72] }); box(280 - a * 0.3, 166, 24, 8, '#9a8b76', 2); for (let n = 0; n < 6; n++) { const u = wrapN(now * 0.5 + n / 6, 1); oval(130 + n * 28, 166 - u * 22, 3 + u * 4, 2 + u * 2, `rgba(255,248,226,${0.5 * (1 - u)})`); } });
    },
    mortar: ({ now, p }) => {
      const v = cam(p, now); wash(['#d9c59a', '#dfcca4']); lens(v, 1, () => { box(-1600, -400, 3600, 1400, '#cdb88c'); for (const [x, y, w, h, c] of [[-330, 40, 300, 170, '#e2d0a6'], [-10, 40, 330, 170, '#efdfb9'], [342, 40, 300, 170, '#e6d5ae'], [-180, -150, 320, 168, '#e6d5ae'], [162, -150, 320, 168, '#dcc99c'], [-180, 232, 320, 170, '#dcc99c'], [162, 232, 320, 170, '#e2d0a6']]) box(x, y, w, h, c, 3); for (const [a, b, c, d] of [[-18, 30, 330, 30], [331, 30, 331, 220], [331, 221, -18, 221], [-20, 221, -20, 30]]) { limb([[a, b], [c, d]], '#7f7466', 17); limb([[a + 2, b - 2], [c + 2, d - 2]], '#a2978a', 5); } for (let n = 0; n < 14; n++) oval(40 + RN[n] * 260, 56 + RN[n + 20] * 140, 5, 1.8, 'rgba(120,90,60,.2)');
        const w = Math.sin(now * 0.9) * 1; limb([[-120, 330], [36, 226]], '#824735', 72); limb([[-126, 318], [30, 216]], '#a8604a', 54); limb([[32, 220], [112, 164 + w]], '#a26a44', 36); oval(140, 146 + w, 36, 27, '#a26a44', -0.5); for (const [x, y] of [[176, 92], [196, 104], [206, 122], [204, 142]]) limb([[146, 140 + w], [x, y + w]], '#a26a44', 14); limb([[124, 136 + w], [130, 100 + w]], '#94603d', 14); for (const [x, y] of [[160, 118], [170, 124], [174, 134]]) limb([[x, y + w], [x + 5, y - 3 + w]], '#8a5636', 1.8); limb([[262, 250], [300, 226]], '#8a5a34', 9); poly([[294, 236], [306, 216], [352, 196], [346, 222]], '#a7adb3'); limb([[306, 218], [350, 198]], '#dfe4e8', 2); });
    },
    cross: ({ now, p }) => {
      const v = cam(p, now); X.road(v, now, { time: 'dusk' }); lens(v, 1, () => { box(226, 226, 74, 18, '#8d7a68', 3); person('crier', 262, 227, { face: -1, breath: br(now), h1: [30, -88 + Math.sin(now * 3) * 7], h2: [-24, -84 - Math.sin(now * 3) * 4], nod: -0.1 }); [['farmer', 182, 248, 0], ['woman2', 146, 252, 1], ['brother', 108, 248, 2], ['child', 124, 256, 3]].forEach(([w, x, y, n]) => { const q = Math.min(1, 0.5 + 0.5 * Math.sin(now * 0.4 + n)); person(w, x + q * 8, y, { k: w === 'child' ? 0.62 : 1, step: now * 3 + n, lean: 0.08, breath: 0 }); }); person('widowp', 40, 250, { face: -1, breath: br(now, 3) }); person('man2', 8, 246, { face: 1, breath: br(now, 4), h1: [26, -56] }); });
    },
    armies: ({ now, p }) => {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#6a6076', '#54495f'], y: 180 }); lens(v, 0.8, () => { flat(206, '#94805f'); for (let n = 0; n < 5; n++) { S.banner(-40 + n * 40, 214, 52, '#b8433a', now, 1); S.banner(300 + n * 40, 214, 52, '#2f7f8a', now, -1); } }); lens(v, 1, () => { flat(228, '#a58d66'); for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const b = Math.abs(Math.sin(now * 3 + n + r)) * 1.6; S.soldier(150 - n * 24 - r * 6, 236 + r * 13 - b, 1.7, '#a83f3a', '#b8a070'); S.soldier(262 + n * 24 + r * 6, 236 + r * 13 - b, 1.7, '#2f7f8a', '#d9d2c0'); } }); S.dust(250, now, 0.2);
    },
    quake: ({ now, p }) => {
      const d = p.d, q = d > 0.06 && d < 0.94 ? 1 : 0, v = cam(p, now), sh = { ...v, cx: v.cx + Math.sin(now * 41) * 3 * q, cy: v.cy + Math.sin(now * 37) * 2 * q }; sky('dusk', sh, now, { sun: [330, 146, 18], hills: ['#8a6a7a', '#6d5266'], y: 190 });
      lens(sh, 1, () => { flat(232, '#c4a274'); for (let r = 0; r < 5; r++) for (let n = 0; n < 5; n++) { const i = r * 5 + n, f = cl((d - 0.12 - (4 - r) * 0.09 - RN[i] * 0.12) / 0.34), e = f * f, x0 = 176 + n * 40 + (r % 2) * 8, y0 = 236 - r * 27, x1 = 130 + RN[i + 9] * 260, y1 = 256 - RN[i + 40] * 22; put(lerp(x0, x1, e), Math.min(lerp(y0, y1, e) - Math.sin(Math.PI * f) * 14, 258), 1, () => { box(-19, -25, 38, 25, i % 2 ? '#cdb088' : '#b89a72', 2); limb([[-16, -22], [16, -22]], '#e6d0aa', 1.6); }, (RN[i + 70] - 0.5) * 2.6 * e); } fade(ramp(d, 0.4, 0.7), () => { for (let n = 0; n < 8; n++) oval(140 + n * 34 + Math.sin(now + n) * 6, 232 - (n % 3) * 9, 32, 13, 'rgba(236,212,170,.4)'); }); person('masonboy', 92, 252, { face: 1, k: 0.68, lean: -0.12, breath: br(now), h1: [16, -84], h2: [10, -86] }); });
    },
    judge: ({ now, p }) => { const v = cam(p, now); A.audience(v, now, { chair: true }); lens(v, 1, () => { person('pilate', AUDIENCE.seat, AUDIENCE.dais, { face: -1, sit: 1, seat: 29, nod: 0, breath: br(now), h1: [32, -58 + Math.sin(now * 1.4) * 2] }); person('gsoldier', 60, 246, { face: 1, breath: br(now, 1), h1: [15, -58] }); limb([[75, 246], [75, 118]], '#8a5a34', 2.8); poly([[71, 120], [75, 104], [79, 120]], '#d7dee4'); person('peter', 122, 248, { face: 1, breath: br(now, 2), h1: [18, -48], h2: [13, -45] }); A.chainOf(128, 202, 142, 200, 7); person('gsoldier', 8, 250, { face: 1, breath: br(now, 3) }); }); },
    taken: ({ now, p }) => {
      const v = cam(p, now); A.street(v, now, { time: 'night', lit: 0.8, open: 1 }); const st = p.go < 0.985 ? now * 4.6 : null, x = lerp(196, 60, p.go);
      lens(v, 1, () => { glow(312, 180, 90, 0.5, '255,196,110'); person('fatherb', 300, 216, { face: -1, breath: br(now, 1), h1: [34, -66] }); person('motherw', 338, 216, { face: 1, nod: 0.5, breath: br(now, 2), h1: [9, -78], h2: [6, -74] }); person('gsoldier', x - 46, 250, { face: -1, step: st, breath: br(now, 3), h1: [18, -74] }); A.torch(x - 64, 184, 0.85, now, 1); person('son', x, 252, { face: st === null ? 1 : -1, step: st === null ? null : st + 1, nod: 0.12, breath: br(now), h1: [8, -40], h2: [3, -40] }); person('gsoldier', x + 46, 249, { face: -1, step: st === null ? null : st + 2, h1: [28, -58] }); });
    },
    chisel: ({ now, p }) => {
      const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 0 }); const c = wrapN(now * 0.75, 1), up = c < 0.6 ? Math.sin((c / 0.6) * Math.PI / 2) : Math.max(0, 1 - (c - 0.6) / 0.12), hit = c > 0.72 ? 1 - (c - 0.72) / 0.28 : 0;
      lens(v, 1, () => { box(196, 196, 124, 58, '#d9c59a', 2); box(196, 244, 124, 10, '#b39a70'); poly([[196, 196], [226, 196], [214, 206], [196, 212]], '#efdfb9'); limb([[228, 198], [316, 198]], '#f3e6c4', 2); for (let n = 0; n < 13; n++) oval(150 + RN[n] * 90, 256 + RN[n + 9] * 8, 3, 1.8, '#f3e6c4'); person('mason', 156, 254, { face: 1, sit: 0.6, seat: 34, lean: 0.28, nod: 0.2, breath: 0, h1: [lerp(39, 20, up), lerp(-80, -106, up)], h2: [42, -62] }); chisel(206, 192, -0.55, 1.05); hammer(156 + lerp(39, 20, up) + 1, 254 - lerp(80, 106, up) + 7, lerp(0.9, 0.05, up), 0.95); for (let n = 0; n < 6; n++) if (hit > 0) { const u = 1 - hit; oval(204 - u * (12 + n * 7), 196 - Math.sin(u * Math.PI) * (10 + n * 4) + u * u * 50, 2.4, 1.8, '#fff6dc'); } });
    },
    siege: ({ now, p }) => {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 128, 18], hills: ['#7a5f78', '#604a66'], y: 176 }); lens(v, 0.9, () => { poly([[-1500, 400], [-1500, 236], [-60, 224], [40, 180], [360, 180], [460, 224], [1900, 236], [1900, 400]], '#a08362'); A.holy(214, 158, 0.55, 'dusk'); for (let n = 0; n < 11; n++) A.block(52 + n * 28, 172, 26, 18 + RN[n] * 16, { time: 'dusk', seed: n }); cityFar(v, 'dusk', 0.86, 200, 178); });
      const u = p.on; lens(v, 1, () => { flat(238, '#8f7458'); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) { const a = cl(u * 2.2 - Math.abs(n - 12.5) * 0.02 - r * 0.2); if (a > 0.02) S.soldier(200 + (n - 12.5) * 25 + (r % 2) * 11, lerp(330, 226 + r * 17 - Math.cos((n - 12.5) / 13) * 8 + 8, a), 1.25 + r * 0.15, '#8f3230', '#c0a878'); } for (const [x, y] of [[-70, 226], [30, 236], [370, 236], [470, 226]]) { S.banner(x, y, 48 * Math.max(0.2, u), '#b8433a', now, 1); } for (const [x, y] of [[-20, 250], [118, 262], [282, 262], [420, 250]]) S.blaze(x, y, 10, 13 * u, now + x, u); });
    },
    runin: ({ now, p }) => {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#6a6076', '#54495f'], y: 180 }); lens(v, 1, () => { flat(230, '#a98f68'); ashlar(262, 1500, 236, 6, 40, 92, 8, 'dusk'); for (let n = 0; n < 9; n++) box(262 + n * 52, -22, 30, 20, '#b0927a'); g.beginPath(); g.moveTo(296, 238); g.lineTo(296, 142); g.arc(340, 142, 44, Math.PI, 0); g.lineTo(384, 238); g.closePath(); g.fillStyle = '#2f2430'; g.fill(); ['farmer', 'motherw', 'shepherd', 'man2', 'woman', 'hired'].forEach((w, n) => { const x = wrapN(now * 26 + n * 72, 420) - 90; person(w, x, 246 + (n % 3) * 5, { face: 1, step: now * 8 + n * 1.3, lean: 0.24, h1: n % 2 ? [14, -56] : undefined }); if (n % 2 === 0) { oval(x - 14, 246 + (n % 3) * 5 - 82, 13, 11, n ? '#8f7a5a' : '#a5563f'); } if (n === 1) baby(x + 15, 246 + 5 - 60); }); box(384, 60, 200, 178, '#b99a78'); });
    },
    runout: ({ now, p }) => {
      const v = cam(p, now); sky('dawn', v, now, { sun: [100, 140, 18], hills: ['#a08a9a', '#7f6f86'], y: 176 }); lens(v, 0.7, () => { poly([[-1500, 400], [-1500, 120], [-420, 60], [-250, 140], [-90, 44], [60, 150], [170, 214], [1900, 230], [1900, 400]], '#8a7a6f'); poly([[-90, 44], [-20, 96], [-60, 120], [-30, 200], [-160, 214], [-190, 104]], '#a08e7c'); }); lens(v, 0.86, () => { cityFar(v, 'dawn', 0.5, 420, 216); });
      lens(v, 1, () => { poly([[-1500, 1000], [-1500, 170], [-60, 196], [90, 236], [1900, 240], [1900, 1000]], '#b59a72'); limb([[430, 244], [250, 248], [120, 244], [20, 222], [-60, 206]], '#d9c294', 15); const gy = (x) => (x > 100 ? 248 : 248 - (100 - x) * 0.26); ['brother', 'woman2', 'farmer', 'fatherb', 'motherw'].forEach((w, n) => { const x = 370 - wrapN(now * 16 + n * 84, 420); person(w, x, gy(x) + (n % 2) * 4, { face: -1, k: 0.92, step: now * 6 + n * 1.7, lean: 0.12, h1: n % 2 ? [14, -54] : undefined }); if (n === 2) S.staff(x - 12, gy(x) - 34, 40); if (n === 1) oval(x + 12, gy(x) - 70, 10, 13, '#a5763f'); }); });
    },
    mothers: ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'dusk' }); const t = now * 3.2; lens(v, 1, () => { oval(226, 201, 11, 13, '#a86a7a'); person('woman', 216, 250, { face: 1, step: t, lean: -0.05, nod: 0.12, h1: [15, -44], h2: [-7, -48] }); oval(227, 203, 8, 10, '#a86a7a'); person('nurse', 156, 254, { face: 1, step: t + 1.6, lean: 0.05, nod: 0.3, h1: [15, -62], h2: [12, -56] }); baby(171, 189); person('child', 122, 256, { face: 1, k: 0.6, step: t * 1.5, h1: [20, -76] }); for (const [x, n] of [[322, 0], [356, 1], [394, 2]]) A.little(x, 236 - n * 3, 1.3, ['#8a7a9a', '#b98a4a', '#5a8a94'][n], { face: 1 }); }); },
    trample: ({ now, p }) => {
      const v = cam(p, now); wash(['#5a3f58', '#a8605a', '#dd9a62']); lens(v, 0.6, () => { cityFar(v, 'dusk', 1.2, 200, 214); for (let n = 0; n < 5; n++) { const x = 60 + n * 74; for (let q = 0; q < 3; q++) { const u = wrapN(now * 0.05 + q / 3 + n * 0.13, 1); glow(x + u * 46, 176 - u * 150, 34 + u * 62, 0.6 * Math.sin(Math.PI * u), '46,28,44'); } } });
      lens(v, 1, () => { flat(222, '#9a7658'); for (const [x, y, w, r] of [[60, 254, 30, 0.2], [124, 262, 24, -0.3], [306, 258, 28, 0.15], [352, 250, 34, -0.1]]) put(x, y, 1, () => box(-w / 2, -14, w, 14, '#c9a884', 2), r); limb([[190, 262], [226, 256]], '#6b4530', 4); for (let n = 0; n < 7; n++) { const x = 440 - wrapN(now * 13 + n * 66, 462); if (n % 3 === 0) { limb([[x - 13, 252], [x - 13, 130]], '#6b4530', 2.6); poly([[x - 17, 132], [x - 13, 117], [x - 9, 132]], '#d7dee4'); person('gsoldier', x, 252, { face: -1, k: 0.95, step: now * 3.6 + n, h1: [14, -58] }); } else person(['', 'brother', 'motherw', '', 'farmer', 'woman2'][n % 6], x, 248, { face: -1, k: 0.88, step: now * 3.6 + n, nod: 0.4, lean: 0.12, h1: [12, -42], h2: [9, -40] }); } });
    },
    ruin: ({ now, p }) => {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 26, 15], hills: ['#a89a8c', '#96826e'], y: 190 }); lens(v, 0.8, () => { flat(214, '#c4b083'); box(300, 126, 62, 90, '#b99a7a'); box(300, 118, 30, 10, '#b99a7a'); box(-80, 166, 90, 50, '#b0917a'); }); lens(v, 1, () => { flat(236, '#c9b27e'); for (let n = 0; n < 34; n++) { const x = -260 + RN[n] * 920, y = 238 + RN[n + 40] * 30, w = 34 + RN[n + 80] * 34, h = 18 + RN[n + 120] * 14; put(x, y, 1, () => { box(-w / 2, -h, w, h, n % 3 ? '#d3b78e' : '#bfa07a', 2); limb([[-w / 2 + 3, -h + 3], [w / 2 - 3, -h + 3]], '#ecd6ae', 1.6); }, (RN[n + 160] - 0.5) * 0.8); } for (let n = 0; n < 40; n++) { const x = -240 + RN[n + 200] * 880; limb([[x, 268 + (n % 4) * 5], [x + Math.sin(now * 1.2 + n) * 3, 252 + (n % 4) * 5]], '#8f9450', 2); } });
    },
    dove: ({ s, now, p }) => {
      const v = cam(p, now), u = s / 8; sky('day', v, now, { sun: [330, 20, 15], hills: null }); lens(v, 1, () => { ashlar(-900, 1500, 260, 4, 42, 124, 14); box(-900, 86, 2400, 10, '#f3e6c6'); box(-900, 96, 2400, 4, '#b39a70'); const f = cl((u - 0.62) / 0.38), x = f > 0 ? 226 + f * 150 : 180 + cl((u - 0.2) / 0.38) * 46, y = 84 - f * 74; put(x, y, 1, () => { if (f > 0) { const w = Math.sin(now * 13) * 13; poly([[-6, -9], [4, -9], [-8, -13 - w]], '#fffaf0'); poly([[-4, -8], [6, -8], [2, -11 - w]], '#e2dccd'); } else for (const q of [-2, 3]) limb([[q, -3], [q + (u > 0.2 && u < 0.58 ? Math.sin(now * 9 + q) * 2 : 0), 1]], '#c9705a', 1.5); poly([[-10, -9], [-21, -6], [-19, -2], [-7, -4]], '#d6cfbf'); oval(0, -8, 11, 6.4, '#f3eee2', -0.12); if (f <= 0) limb([[-9, -7], [3, -8]], '#d6cfbf', 4); oval(10, -14 + Math.sin(now * 5) * 0.8, 4.6, 4.6, '#f3eee2'); poly([[14, -15], [19, -13], [14, -12]], '#d99a4f'); oval(11.4, -15, 0.9, 0.9, '#2a2430'); }); });
    },
    signs: ({ now, p }) => {
      const v = cam(p, now); wash(['#10122c', '#3a2348', '#8a4a50']); lens(v, 0.12, () => { S.stars(0.7, now); oval(300, 44, 22, 22, '#241a34'); glow(300, 44, 70, 0.4, '230,120,90'); oval(300, 44, 20, 20, '#1c142a'); oval(104, 40, 14, 14, '#b0503f'); for (let n = 0; n < 5; n++) { const u = wrapN(now * 0.22 + n * 0.23, 1), x = 60 + n * 70 + u * 46, y = -40 + u * 170; limb([[x - 16, y - 40], [x, y]], `rgba(255,236,200,${0.8 * Math.sin(Math.PI * u)})`, 1.8); } }); for (let k = 0; k < 3; k++) S.sea(k, now * 1.2, { storm: 0.85, base: 178 });
      lens(v, 1, () => { flat(248, '#4a3a4a'); [['man', 96, 258, 1], ['woman', 134, 262, -1], ['farmer', 262, 260, 1], ['mourner', 302, 262, -1], ['brother2', 340, 258, -1]].forEach(([w, x, y, f], n) => n === 1 || n === 3 ? X.kneel(w, x, y, { face: f, nod: 0.6, lean: 0.4, breath: br(now, n), h1: [16, -50], h2: [12, -48] }) : person(w, x, y, { face: f, nod: 0.2, lean: 0.14, breath: br(now, n), h1: [20, -92], h2: [14, -94] })); });
    },
    cloud: ({ now, p }) => {
      const v = cam(p, now), u = p.on; wash(['#1a1c40', '#5a4468', '#c98a6a']); lens(v, 0.12, () => S.stars(0.5, now)); lens(v, 0.4, () => { const y = lerp(40, 92, u); glow(200, y, 210, 0.75 * u, '255,226,160'); fade(cl(u * 1.4), () => X.jesus(200, y + 34, now, { h: LIGHT.stand * 0.9, bright: 1.3 })); for (const [x, m, r, c] of [[-92, 14, 30, 0], [-52, 4, 38, 1], [98, 12, 32, 0], [54, 4, 40, 1], [0, 16, 46, 1], [-126, 24, 20, 0], [130, 24, 22, 0], [-30, 24, 34, 2], [36, 26, 34, 2]]) oval(200 + x + Math.sin(now * 0.4 + x) * 2, y + 30 + m, r * 1.35, r * 0.62, ['#e2c0a8', '#f3dcc0', '#fff1d8'][c]); });
      lens(v, 0.6, () => S.ridge(226, 24, '#4f3f5a', 0.012, 2)); lens(v, 1, () => { flat(246, '#3f3448'); A.crowd(-120, 560, 262, 24, now, { k: 1.7, seed: 9, spread: 18, arms: 0, time: 'dusk' }); });
    },
    fig: ({ now, p }) => figTree(v0(p, now), now, p), figB: ({ now, p }) => figTree(v0(p, now), now, p),
    load: ({ now, p }) => {
      const v = cam(p, now); wash(['#5a4a5a', '#8a6a62', '#b98f72']); lens(v, 0.8, () => { box(-1600, 60, 3600, 300, '#8f7060'); for (let r = 0; r < 7; r++) for (let n = -20; n < 30; n++) if ((n + r * 2) % 3 === 0) box(n * 52 + (r % 2) * 18, 74 + r * 24, 30, 3, 'rgba(50,30,40,.25)'); });
      lens(v, 1, () => { for (let n = 0; n < 24; n++) box(-280 + n * 36, 300 - n * 9, 1400, 60, n % 2 ? '#a98a70' : '#b8987c'); const n0 = Math.floor(now * 0.55), f = now * 0.55 - n0; g.save(); const x = 192, y = 180; g.restore(); const s = Math.abs(Math.sin(now * 1.7)); person('mason', x, y + 1.5 * s, { face: 1, step: now * 1.7, lean: 0.36, nod: 0.36, h1: [22, -84], h2: [2, -92] }); [[0, 0, 46, 17, '#d9c59a'], [2, -17, 40, 16, '#c4ad82'], [-1, -33, 44, 16, '#e2d0a6'], [3, -49, 34, 15, '#cdb88c']].forEach(([a, b, w, h, c], q) => put(x + 2 + a, y - 92 + b + 1.5 * s, 1, () => { box(-w / 2, -h, w, h, c, 2); limb([[-w / 2 + 3, -h + 3], [w / 2 - 3, -h + 3]], '#f3e6c4', 1.5); }, 0.12 + Math.sin(now * 1.7 + q) * 0.02)); });
    },
    snare: ({ now, p }) => {
      const v = cam(p, now), d = ramp(p.d, 0.55, 0.72); sky('dawn', v, now, { sun: [60, 120, 16], hills: ['#a08a9a', '#7f6f86'], y: 170 }); lens(v, 1, () => { flat(206, '#a9a565'); for (let n = 0; n < 60; n++) { const x = -260 + RN[n] * 920; limb([[x, 224 + (n % 6) * 12], [x + Math.sin(now + n) * 2, 210 + (n % 6) * 12]], '#8a8f4a', 2); } for (let n = 0; n < 9; n++) oval(188 + n * 6, 249 + (n % 3) * 2, 2, 1.4, '#e8d08a');
        const by = 246, hop = d < 0.02 ? Math.abs(Math.sin(now * 3)) * 3 : 0, bx = lerp(130, 206, ramp(p.d, 0, 0.5)); put(bx, by - hop, 1.5, () => { for (const q of [-2, 3]) limb([[q, -4], [q, 1]], '#a5563f', 1.4); if (d > 0.3) for (const s of [-1, 1]) poly([[s * 2, -9], [s * 17, -15 - Math.sin(now * 14) * 7], [s * 6, -5]], '#94714f'); poly([[-9, -8], [-19, -8], [-9, -4]], '#7a5a40'); oval(0, -8, 10, 6, '#a8825c'); oval(1, -6, 7, 3.4, '#e2cda6'); oval(8, -14 + (d < 0.02 && p.d > 0.5 ? 6 : 0), 4.4, 4.4, '#a8825c'); poly([[12, -15], [17, -13], [12, -12]], '#5a4636'); });
        const R = 52, hh = lerp(4, 40, d), rx = 206; if (d < 0.05) limb(Array.from({ length: 13 }, (_, n) => [rx - R + n * R / 6, 256 + Math.sin(n) * 2]), '#8a7454', 4); else { for (let n = 0; n <= 8; n++) { const u = (n / 8) * 2 - 1; limb([[rx + u * R, 256], [rx + u * R * 0.72, 256 - hh * 0.7 * Math.sqrt(1 - u * u * 0.6)], [rx, 256 - hh - 6]], '#6b5638', 1.2); } for (const q of [0.25, 0.5, 0.75]) limb(Array.from({ length: 11 }, (_, n) => { const u = n / 5 - 1; return [rx + u * R * (1 - q * 0.62), 256 - hh * q * 1.05 * Math.sqrt(Math.max(0, 1 - u * u * 0.55))]; }), '#6b5638', 1.2); limb([[rx - R, 256], [rx + R, 256]], '#6b5638', 3); } limb([[rx + R, 256], [330, 262], [470, 254]], '#6b5638', 2); });
    },
    leaveCity: ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 0 }); const st = p.go < 0.985 ? now * 5 : null, d = p.go * 60; lens(v, 0.8, () => { poly([[180, 240], [300, 164], [460, 120], [700, 150], [900, 240]], '#6d5a5e'); for (const [x, y, k] of [[300, 178, 0.42], [350, 160, 0.46], [404, 146, 0.5], [470, 140, 0.5], [540, 146, 0.46]]) X.olive(x, y, k, now, 'dusk'); cityFar(v, 'dusk', 0.62, -40, 214); A.holy(-40, 196, 0.42, 'dusk'); }); lens(v, 1, () => { X.jesus(246 + d, 250, now, { lean: st ? 0.16 : 0 }); [['peter', 206], ['john', 172], ['andrew', 138]].forEach(([w, x], n) => person(w, x + d, 249 + (n % 2) * 5, { step: st === null ? null : st + n * 1.4, breath: br(now, n) })); person('mason', 54, 256, { face: 1, breath: br(now, 5), h1: [10, -34], nod: 0 }); toolbag(66, 238, 0.95, 'dusk'); limb([[60, 224], [64, 218], [70, 224]], '#9a7448', 2.4); }); },
    roof: ({ now, p }) => {
      const v = cam(p, now); sky('night', v, now, { sun: [206, 10, 15], hills: null }); lens(v, 0.3, () => { poly([[-900, 300], [-300, 190], [120, 150], [250, 118], [430, 104], [620, 132], [1300, 300]], '#1c2350'); for (let n = 0; n < 14; n++) { const x = 170 + n * 32; oval(x, 142 - 26 * Math.sin((n / 13) * 2.6) - 8, 13, 8, '#26305c'); } glow(352, 112, 22, 0.75, '255,214,132'); oval(352, 114, 1.8, 3.2, '#fff0c0'); }); lens(v, 0.4, () => { box(-1500, 186, 3400, 400, '#3a4070'); glow(96, 96, 170, 0.4, '196,214,255'); A.holy(96, 192, 0.95, 'night'); }); lens(v, 0.7, () => { for (let n = -9; n < 16; n++) A.block(n * 64, 236, 60, 30 + RN[n + 40] * 22, { time: 'night', lit: n % 5 === 0 ? 0.8 : 0, seed: n + 30 }); });
      lens(v, 1, () => { box(-1600, 244, 3600, 300, '#4f4a74'); box(-1600, 240, 3600, 6, '#7a76a4'); box(330, 214, 1300, 30, '#5b5688'); box(326, 208, 1300, 8, '#7f7ba8'); poly([[216, 250], [226, 241], [322, 241], [312, 250]], '#7a5f6a'); person('mason', 256, 247, { face: -1, sit: 1, seat: 12, breath: br(now), nod: 0, h1: [22, -20], h2: [16, -18] }); S.oil(200, 249, 0.8, now, 1); });
    },
    street: ({ now, p }) => {
      const v = cam(p, now); A.street(v, now, { time: 'dawn', lit: 0.5 }); const st = p.go < 0.985 ? now * 5 : null, d = lerp(110, 0, p.go); lens(v, 0.86, () => A.crowd(-160, 260, 228, 10, now, { k: 1.45, seed: 41, spread: 8, face: -1, time: 'dawn' }));
      lens(v, 1, () => { const lamp = (x, y) => { limb([[x, y - 8], [x, y]], '#8a6a3c', 1.6); S.oil(x, y + 8, 0.7, now, 1); }; [['nurse', 92, 250, 1], ['brother', 134, 247, 0], ['mason', 196, 254, 2], ['woman2', 244, 248, 0], ['fatherb', 286, 252, 1]].forEach(([w, x, y, o], n) => { person(w, x + d, y, { face: -1, step: st === null ? null : st + n * 1.4, breath: br(now, n), h1: o === 1 ? [15, -62] : o === 0 ? [24, -58] : undefined, h2: o === 1 ? [11, -56] : undefined }); if (o === 1) baby(x + d - 14, y - 64); if (o === 0) lamp(x + d - 25, y - 58); }); });
    },
    gate: ({ now, p }) => {
      const v = cam(p, now); A.gate(v, now, { time: 'dawn', open: 1 }); const st = now * 4.4; lens(v, 1, () => { glow(GATE.x, 150, 120, 0.55, '255,226,150'); [['farmer', 0], ['woman', 1], ['man2', 2], ['bearer3', 3]].forEach(([w, n]) => { const u = wrapN(now * 0.07 + n / 4, 1); person(w, lerp(-60, 210, u), lerp(256, GATE.step + 2, ramp(u, 0.62, 0.9)), { face: 1, k: lerp(1, 0.94, u), step: st + n }); }); for (const [w, n] of [['widowp', 0], ['deaf', 1], ['cyrene', 2]]) { const u = wrapN(now * 0.07 + n / 3 + 0.1, 1); person(w, lerp(480, 236, u), lerp(258, GATE.step + 3, ramp(u, 0.62, 0.9)), { face: -1, k: lerp(1, 0.94, u), step: st + n + 2 }); } g.save(); g.translate(GATE.x + 2, 156); g.scale(0.5, 1); glow(0, 0, 92, 1, '255,240,204'); glow(0, 0, 80, 1, '255,240,204'); g.restore(); });
    },
    touch: ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.6, () => { box(-1500, 206, 3400, 300, tone('#dcc9a0', 'dawn')); A.holy(20, 214, 1.05, 'dawn'); }); lens(v, 1, () => { ashlar(236, 1500, 240, 8, 46, 132, 3, 'dawn'); box(228, -128, 8, 368, tone('#b39a70', 'dawn')); flat(240, tone('#dfcca4', 'dawn')); const u = p.go, a = u < 0.97 ? now * 4.6 : null, h = ramp(u, 0.85, 1); [['woman2', 60], ['farmer', 18]].forEach(([w, x], n) => person(w, x, 246, { face: 1, breath: br(now, n) })); person('mason', lerp(90, 206, u), 254, { face: 1, step: a, nod: 0.12 * h, breath: br(now), h1: [lerp(8, 35, h), lerp(-40, -56, h)] }); glow(244, 198, 34, 0.35 * h, '255,240,200'); }); },
    door: ({ now, p }) => {
      const v = cam(p, now); X.court(v, now, { time: 'dawn', crowd: 16 }); lens(v, 1, () => {
        ashlar(296, 1500, 238, 8, 44, 120, 21, 'dawn'); box(318, 104, 88, 136, '#4a3438', 2); box(326, 112, 72, 128, '#6b4632'); for (const x of [344, 362, 380]) limb([[x, 114], [x, 238]], '#4f3326', 2.2); for (const y of [136, 206]) box(326, y, 72, 6, '#3d2a24'); oval(336, 176, 4, 4, '#e5b04c'); limb([[325, 114], [325, 239]], '#ffd894', 2.6); limb([[326, 239], [398, 239]], '#ffd894', 2.6); glow(326, 190, 70, 0.4, '255,196,110'); g.save(); g.translate(362, 242); g.scale(1, 0.16); glow(0, 0, 90, 0.8, '255,196,110'); g.restore();
        X.jesus(64, 240, now, { bright: 1.1 }); A.crowd(-240, 290, 252, 26, now, { k: 1.75, seed: 18, spread: 18, sit: 1, time: 'dawn' }); mason(172, 262, now, { st: 0, face: -1, look: 0.5, h1: [18, -26] }); X.kneel('nurse', 226, 264, { face: -1, breath: br(now, 2), h1: [15, -38], h2: [11, -32], nod: 0.04 }); baby(212, 224); });
    },
  };
  function v0(p, now) { return cam(p, now); }
  function figTree(v, now, p) {
    sky('day', v, now, { sun: [70, 18, 15], hills: null }); lens(v, 0.5, () => A.holy(20, 246, 0.95, 'day')); const k = p.k;
    lens(v, 1, () => {
      const B1 = [[258, 236], [252, 176], [262, 130]], br0 = [[[262, 130], [230, 96], [186, 82]], [[262, 130], [276, 84], [262, 46]], [[262, 132], [312, 104], [352, 92]], [[256, 160], [214, 134], [174, 130]], [[276, 90], [312, 62], [330, 40]], [[230, 98], [216, 66], [222, 44]], [[260, 150], [306, 140], [338, 138]]]; for (const [b, w] of [[B1, 17], ...br0.map((b, i) => [b, i < 3 ? 8 : 5.4])]) limb(b, '#8f8272', w); limb([[255, 234], [249, 178], [258, 134]], '#b3a696', 4);
      br0.forEach((b, i) => { for (const [q, u] of [[1, 1], [2, 0.5], [2, 1]]) { const x = lerp(b[q - 1][0], b[q][0], u), y = lerp(b[q - 1][1], b[q][1], u), s = 0.3 + 0.5 * cl(k * 1.3 - RN[i * 3 + q] * 0.25); for (const a of [-0.9, 0.05, 0.95]) put(x, y, s, () => { const w = Math.sin(now * 1.1 + i + a) * 0.06; g.rotate(a + w); limb([[0, 0], [0, -7]], '#a9b85f', 1.8); g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(-13, -12, -8, -21); g.quadraticCurveTo(-4, -20, 0, -28); g.quadraticCurveTo(4, -20, 8, -21); g.quadraticCurveTo(13, -12, 0, -6); g.fillStyle = a > 0.5 ? '#7fa84a' : '#9cc25c'; g.fill(); limb([[0, -7], [0, -22]], '#cfe08f', 1); }); } });
      ashlar(-900, 1500, 262, 2, 34, 96, 40); box(-900, 188, 2400, 7, '#f3e6c6');
    });
  }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
