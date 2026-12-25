// 《薄伽梵歌》第 10 章，「讲成故事」的写法：阿周那信了，却不知道该在哪里看见他；他闭上眼跟着黑天的声音走，太阳、大海、雪山、恒河，一处一处飞过去，最后找到自己手心里。
// 人和车在 people.js、gita-stage.js；这一章自己的布景都在这个文件里。land 和 wild 是两条长长的地，镜头沿着飞。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD,
  back: { cx: 60, cy: 176, z: 1.5, flow: 0 },
  night: { cx: 155, cy: 170, z: 1.5, walk: 250, dark: 0, lamp: 0 },
  sky: { up: 0 },
  forest: { cx: 170, cy: 180, z: 1.5 },
  land: { cx: 120, cy: 150, z: 0.95 },
  churn: { cx: 170, cy: 190, z: 1.6, rise: 0 },
  wild: { cx: 150, cy: 180, z: 1.3, up: 0, bird: 420, wind: 0.15 },
  ages: { cx: 200, cy: 150, z: 1.05, t: 0, bloom: 0 },
  dice: { cx: 200, cy: 160, z: 1, lose: 0 },
  whole: { cx: 200, cy: 140, z: 1.25 },
};
export const BEATS = chain(START, [
  ['阿周那的手还是空的', 'field', 6, { cx: 186, cy: 180, z: 2.7, palm: 1, nod: 0.42, lean: 0.16 }],
  ['他是这一边最好的弓箭手', 'field', 7, { cx: 200, cy: 148, z: 0.76, palm: 0.4, nod: 0.2 }],
  ['我为了你好', 'field', 5, { cx: 236, cy: 156, z: 1.8, tell: 1, palm: 0, nod: -0.04 }],
  ['无论是成群的天神还是大仙人', 'back', 6, { cx: 130, cy: 150, z: 1.25 }],
  ['一个一个往回问', 'back', 8, { cx: 640, cy: -40, z: 1.05 }],
  ['因为连他们也是从他来的', 'back', 7, { cx: 960, cy: -168, z: 1.2 }],
  ['恐惧。阿周那的手指动了一下', 'field', 6, { cx: 188, cy: 184, z: 3, palm: 1, nod: 0.4, lean: 0.2, tangle: 0.35 }],
  ['世上的这些众生都是他们的后代', 'back', 8, { cx: 330, cy: 92, z: 0.46, flow: 1 }],
  ['我是一切的起源', 'field', 6, { cx: 250, cy: 146, z: 2, aura: 0.6, tell: 1 }],
  ['几个人围着火坐下', 'night', 8, { cx: 158, cy: 160, z: 1.2 }],
  ['有一个人独自走回家', 'night', 7, { cx: 420, cy: 168, z: 1.35, walk: 420, dark: 1 }],
  ['那盏灯不在手上', 'night', 8, { cx: 600, cy: 166, z: 1.7, walk: 600, dark: 1, lamp: 1 }],
  ['阿周那按了按自己的胸口', 'field', 6, { cx: 172, cy: 168, z: 2.5, chest: 1, nod: 0.38, lean: 0.14 }],
  ['他只有一句话可以给', 'field', 6, { cx: 200, cy: 160, z: 1.6, chest: 0, join: 1, nod: 0.05, lean: 0.1 }],
  ['可是，信了以后', 'field', 6, { cx: 170, cy: 150, z: 2.6, join: 0, nod: 0.24, dusk: 0.8 }],
  ['他看见的是一个替他牵马的朋友', 'field', 7, { cx: 268, cy: 152, z: 2.1, turn: 0, dusk: 0.8, nod: 0.24 }],
  ['才能认识你', 'field', 6, { cx: 208, cy: 156, z: 1.7, turn: 1, dusk: 0, palm: 1, nod: -0.06 }],
  ['请再详细讲讲', 'field', 6, { cx: 190, cy: 160, z: 2.1, palm: 1, lean: 0.34, nod: -0.24 }],
  ['这一次，他跟着黑天的声音走', 'field', 6, { cx: 168, cy: 146, z: 2.9, palm: 0, nod: 0.12, lean: 0.06, dusk: 0.6 }],
  ['第一个地方，近得他没有想到', 'field', 8, { cx: 215, cy: 150, z: 0.85, dusk: 0.3, spark: 1, souls: 1 }],
  ['然后，声音往上去了', 'sky', 8, { up: 1 }],
  ['天暗下来', 'forest', 6, { cx: 262, cy: 70, z: 1.55 }],
  ['月亮，阿周那看过很多个晚上', 'forest', 8, { cx: 190, cy: 142, z: 1.02 }],
  ['声音落到了水边', 'land', 7, { cx: 60, cy: 142, z: 0.8 }],
  ['浪涌上来，退回去', 'land', 7, { cx: 214, cy: 178, z: 1.65 }],
  ['再往北，地越来越高', 'land', 9, { cx: 1090, cy: 44, z: 0.72 }],
  ['这座山，阿周那爬过', 'land', 8, { cx: 948, cy: 78, z: 1.9 }],
  ['山下有一棵大树', 'land', 8, { cx: 1760, cy: 120, z: 0.95 }],
  ['我是毕钵罗树', 'land', 7, { cx: 1836, cy: 122, z: 2.5 }],
  ['一匹白马从浪里冲出来', 'churn', 8, { cx: 176, cy: 176, z: 1.45, rise: 1 }],
  ['他们搅海用的绳子', 'churn', 8, { cx: 352, cy: 134, z: 0.78, rise: 1 }],
  ['草里站起来一头狮子', 'wild', 7, { cx: 172, cy: 168, z: 1.5, up: 1 }],
  ['一个大影子从地上滑过去', 'wild', 8, { cx: 640, cy: 122, z: 0.95, up: 1, bird: 640 }],
  ['这一样看不见', 'wild', 7, { cx: 1080, cy: 168, z: 1.15, bird: 1420, wind: 1 }],
  ['风吹到一条大河上', 'wild', 8, { cx: 1700, cy: 146, z: 0.95, bird: 2300, wind: 0.5 }],
  ['恒河女神有一个儿子', 'wild', 6, { cx: 1748, cy: 192, z: 1.75 }],
  ['他又回到了两军中间', 'field', 7, { cx: 420, cy: 168, z: 1.75, nod: -0.02 }],
  ['太阳升起来，落下去', 'ages', 9, { t: 1 }],
  ['我是夺走一切的死亡', 'ages', 7, { cx: 158, cy: 184, z: 2.1, t: 1 }],
  ['阿周那低下头。太阳', 'field', 6, { cx: 172, cy: 162, z: 2.3, nod: 0.6, lean: 0.3, dusk: 0.6 }],
  ['先是一点绿，后来到处都是花', 'ages', 9, { cx: 222, cy: 152, z: 0.94, t: 1, bloom: 1 }],
  ['阿周那猛地抬起头', 'field', 5, { cx: 178, cy: 152, z: 2.4, nod: -0.16, lean: -0.08 }],
  ['十三年前，他的大哥', 'dice', 9, { cx: 200, cy: 180, z: 1.22, lose: 1 }],
  ['那一晚也算在里面', 'field', 6, { cx: 216, cy: 154, z: 1.6, nod: 0.02, lean: 0.02, dusk: 0.5 }],
  ['胜财，是他自己的另一个名字', 'field', 6, { cx: 172, cy: 152, z: 2.5, nod: -0.05, lean: -0.1, dusk: 0, spark: 0.6 }],
  ['正坐在车板上，两手空空', 'field', 7, { cx: 196, cy: 166, z: 1.3, palm: 1, nod: 0.36, lean: 0.12, spark: 0.3 }],
  ['两个人都没有说话', 'field', 7, { cx: 204, cy: 142, z: 0.7, wind: 0, palm: 0.6, nod: 0.1, spark: 0 }],
  ['一颗草籽飘过来', 'field', 8, { cx: 194, cy: 182, z: 3.3, wind: 0.25, palm: 1, nod: 0.4, lean: 0.14 }],
  ['数着数着就乱了', 'field', 6, { cx: 182, cy: 158, z: 1.9, palm: 1, nod: -0.2, wind: 0.5 }],
  ['我只用我的一小部分', 'whole', 7, { cx: 200, cy: 142, z: 0.92 }],
  ['全在这一小部分里', 'whole', 9, { cx: 200, cy: -130, z: 0.16 }],
  ['阿周那合上手', 'field', 6, { cx: 226, cy: 150, z: 1.75, nod: -0.1, lean: 0.08, palm: 0.35, aura: 0.25 }],
  ['那么，全部是什么样子', 'field', 8, { cx: 226, cy: 138, z: 1.15, nod: -0.16, lean: 0.24, palm: 0.35, aura: 1, near: 1 }],
]);

const TWIN = { skin: '#b0744c', hair: '#1d1722', top: '#56803f', edge: '#f4cf7d', cloth: '#efe2c8', shade: '#cfbf9c', sash: '#c98a3c', crown: 1, armour: 1 };

const sets = (K) => {
  const { g } = K, S = gitaStage(K, { nakula: TWIN, sahadeva: { ...TWIN, top: '#6d5a9a' }, asura: { skin: '#8a78ad', hair: '#231a33', top: '#3c2a52', edge: '#d8a045', cloth: '#54386e', shade: '#412b57', sash: '#a83a4a', turban: '#6b2a4a' } }), { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, blaze, tree, hut, banner, cam, stars, ridge, flat } = S;
  const mod = (x, m) => ((x % m) + m) % m;
  const cloud = (x, y, k, c) => { for (const [u, v, r] of [[-44, 4, 26], [-14, -8, 34], [24, -4, 30], [56, 6, 22]]) oval(x + u * k, y + v * k, r * k * 1.35, r * k * 0.8, c); };
  /** 毕钵罗叶：一颗心，拖一条细长的尖；叶柄在原点，尖朝下 */
  const leaf = (x, y, k, c, rot, v = 'rgba(255,255,220,.45)') => put(x, y, k, () => { g.beginPath(); g.moveTo(0, 3); g.bezierCurveTo(-9, -5, -17, 5, -10, 14); g.bezierCurveTo(-6, 20, -1.6, 21, 0, 35); g.bezierCurveTo(1.6, 21, 6, 20, 10, 14); g.bezierCurveTo(17, 5, 9, -5, 0, 3); g.fillStyle = c; g.fill(); limb([[0, -7], [0, 26]], v, 1); limb([[0, 9], [-7, 6]], v, 0.7); limb([[0, 9], [7, 6]], v, 0.7); limb([[0, 14], [-6, 12]], v, 0.7); limb([[0, 14], [6, 12]], v, 0.7); }, rot);
  /** 雪峰：底在 y，顶在 (x, y - h) */
  const peak = (x, y, w, h, c, d, snow = '#f3f6fb') => {
    poly([[x - w, y], [x - w * 0.5, y - h * 0.46], [x - w * 0.36, y - h * 0.5], [x, y - h], [x + w * 0.3, y - h * 0.62], [x + w * 0.46, y - h * 0.56], [x + w, y]], c);
    poly([[x, y - h], [x + w * 0.3, y - h * 0.62], [x + w * 0.46, y - h * 0.56], [x + w, y], [x + w * 0.14, y], [x - w * 0.08, y - h * 0.42], [x + w * 0.06, y - h * 0.62]], d);
    poly([[x, y - h], [x - w * 0.26, y - h * 0.64], [x - w * 0.17, y - h * 0.58], [x - w * 0.11, y - h * 0.66], [x - w * 0.02, y - h * 0.52], [x + w * 0.06, y - h * 0.62]], snow);
    poly([[x, y - h], [x + w * 0.06, y - h * 0.62], [x + w * 0.13, y - h * 0.55], [x + w * 0.19, y - h * 0.64], [x + w * 0.28, y - h * 0.645]], '#c6d3e6');
  };
  const wave = (y, a, f, sp, now, c, x0 = -1600, x1 = 2000) => { const q = [[x0, 900]]; for (let x = x0; x <= x1; x += 14) q.push([x, y + Math.sin(x * f + now * sp) * a + Math.sin(x * f * 2.3 - now * sp * 0.7) * a * 0.4]); q.push([x1, 900]); poly(q, c); };
  /** 一颗带绒毛的草籽 */
  const seed = (x, y, k, now) => put(x, y, k, () => { for (let n = -3; n <= 3; n++) limb([[0, -3], [n * 2.6, -14 + Math.abs(n) * 1.3]], '#fffaf0', 0.8); oval(0, 0, 2.2, 4, '#7a4a26'); oval(-0.6, -1, 0.8, 1.8, '#d8a46c'); }, Math.sin(now * 1.6) * 0.16);

  return {
    field: (o) => {
      const seeded = ['一颗草籽飘过来', '数着数着就乱了'].includes(o.B.at), bh = o.B.at === '他又回到了两军中间';
      return S.field(o, {
        // 对面最前头的毗湿摩：白胡子，银色的甲
        far: () => { if (!bh) return; put(56, 0, 1, () => { banner(352, 212, 84, '#e6edf6', o.now, o.p.wind); box(316, 206, 52, 8, '#b9c2cf', 2); for (const x of [326, 358]) { oval(x, 215, 8, 8, '#8fa3bd'); oval(x, 215, 5, 5, '#4d3a4a'); oval(x, 215, 1.8, 1.8, '#e6edf6'); } person('bhishma', 338, 207, { k: 0.62, face: -1, h1: [18, -52], breath: Math.sin(o.now * 1.3) * 0.5 }); }); },
        on: () => { if (!seeded) return; const u = o.B.at === '一颗草籽飘过来' ? ramp(o.s, 0.6, 4.6) : 1, d = 1 - u; const x = 194 + d * 74 + Math.sin(u * 9) * 9 * d, y = 181 - d * 78; if (u > 0.9) glow(194, 182, 16, 0.7 * (u - 0.9) * 10, '255,244,205'); seed(x, y, 0.62, o.now); },
      });
    },
    /** 一级一级往回问，越往上人越老；最上面只有光。flow 1：光从上面流下来，流到每一个人 */
    back({ now, p }) {
      const v = cam(p, now), WHO = ['child', 'man', 'king', 'elder', 'monk', 'elder', 'sun', 'sun'];
      wash(['#0e0b28', '#241c52', '#4d3a78'], -500, 260); lens(v, 0.14, () => { stars(1, now); for (let n = 0; n < 60; n++) oval(-300 + RN[n + 11] * 900, -330 + RN[n + 90] * 260, 0.8, 0.8, 'rgba(236,232,255,.7)'); }); lens(v, 0.35, () => ridge(232, 40, '#241a48', 0.011, 2));
      lens(v, 1, () => {
        const X = (i) => 30 + i * 98, Y = (i) => 232 - i * 44;
        for (let i = -16; i < 11; i++) { const u = cl(i / 10), y = Y(Math.max(i, 0)); fade(1 - 0.94 * ramp(u, 0.75, 1), () => { box(X(i) - 49, y, 99, 1400, `rgb(${lerp(58, 104, u)},${lerp(42, 96, u)},${lerp(88, 160, u)})`); box(X(i) - 49, y, 99, 5, `rgb(${lerp(110, 220, u)},${lerp(84, 210, u)},${lerp(132, 245, u)})`); }); }
        glow(960, -190, 330, 1, '255,232,176'); glow(960, -190, 120, 0.9, '255,250,230');
        WHO.forEach((w, i) => { const x = X(i), y = Y(i), up = 0.5 + 0.5 * Math.sin(now * 1.1 - i * 0.8), turn = p.flow > 0.5; person(w, x - 8, y, { k: w === 'child' ? 0.7 : 0.94, face: turn ? -1 : 1, nod: turn ? 0.12 : -0.22, h1: turn ? [18, -44] : [24, -58 - up * 9], breath: Math.sin(now + i) * 0.5, rim: i > 5 ? 0.6 : 0, rimC: '255,226,160', a: i === 7 ? 0.75 : 1 }); });
        for (let n = 0; n < 26; n++) { const u = mod(RN[n] + now * 0.035, 1), a = Math.sin(Math.PI * u); oval(960 + (RN[n + 40] - 0.5) * 300, -70 - u * 220, 1.7, 1.7, `rgba(255,244,210,${0.8 * a})`); }
        if (p.flow > 0.02) {
          for (const [x, y] of [[60, -120], [118, -142], [166, -126], [218, -112], [232, -70], [300, -62], [312, -112]]) { glow(x, y, 26, 0.8 * p.flow, '220,232,255'); oval(x, y, 5.4 * p.flow, 5.4 * p.flow, '#f4f7ff'); }
          for (let i = 0; i < 9; i++) for (let n = 0; n < 9; n++) { const u = mod(now * 0.22 + n / 9 + i * 0.13, 1), x = lerp(X(i + 1), X(i), u) - 6, y = lerp(Y(i + 1), Y(i), u) - 62 - Math.sin(Math.PI * u) * 20; oval(x, y, 3, 3, `rgba(255,232,170,${p.flow * 0.9 * Math.sin(Math.PI * u)})`); }
          // 流到地上的人群
          for (let n = 0; n < 34; n++) S.soldier(-40 - n * 22 - RN[n] * 9, 232, 1.5 + RN[n + 7] * 0.3, ['#8a5a6a', '#4a6da0', '#b0632a', '#5f8f7a'][n % 4], '#c69a74', ramp(p.flow, 0.4, 1) * 0.9);
        }
      });
    },
    /** 围着火说话的人；散了以后，一个人走夜路，灯在他胸口里 */
    night({ now, p, B }) {
      const v = cam(p, now), gone = ramp(p.walk, 250, 300), x = p.walk, moving = B.p.walk > 250;
      wash(['#0c0a22', '#1c1840', '#3a2a55']); lens(v, 0.15, () => stars(0.9 - 0.5 * p.dark, now)); lens(v, 0.4, () => ridge(206, 34, '#1d1838', 0.012, 3)); lens(v, 0.7, () => { for (let n = -4; n < 14; n++) tree(n * 118 + RN[n + 9] * 50, 226, 0.9 + RN[n + 20] * 0.4, '#1f2f44', '#1a2739'); });
      lens(v, 1, () => {
        flat(230, '#2b2338'); poly([[-1500, 244], [2000, 240], [2000, 262], [-1500, 268]], '#4a3a4e'); for (let n = 0; n < 40; n++) limb([[-300 + n * 41, 250 + RN[n] * 12], [-290 + n * 41, 250 + RN[n] * 12]], '#5d4a5e', 2);
        hut(860, 232, 1.5, 1);
        const talk = (o) => 4 * Math.max(0, Math.sin(now * 1.2 + o));
        glow(158, 206, 130, 0.5 * (1 - gone * 0.6), '255,170,90');
        person('woman', 72, 236, { sit: 1, seat: 11, legs: 'cross', h1: [24, -34 - talk(0) * 2] }); person('farmer', 116, 238, { sit: 1, seat: 11, legs: 'cross', nod: 0.1, h1: [26, -30 - talk(2)] });
        for (const d of [-1, 1]) limb([[158 - 15 * d, 238], [158 + 13 * d, 230]], '#6f4630', 6); blaze(158, 234, 34, lerp(46, 20, gone) + Math.sin(now * 2) * 3, now);
        person('elder', 204, 238, { face: -1, sit: 1, seat: 11, legs: 'cross', h1: [26, -36 - talk(4) * 2] }); if (gone < 1) person('man', 250, 236, { a: 1 - gone, face: -1, sit: 1, seat: 11, legs: 'cross', nod: 0.08, h1: [22, -30] });
        if (moving) { const L0 = p.lamp; if (L0 > 0.02) { poly([[x + 6, 190], [x + 150, 246], [x + 150, 262], [x - 12, 262]], `rgba(255,220,140,${0.2 * L0})`); oval(x + 46, 253, 92 * L0, 12, `rgba(255,214,130,${0.45 * L0})`); } const go = p.walk < B.p.walk - 1; person('man', x, 254, { a: gone, k: 1.02, step: go ? now * 5.4 : null, nod: lerp(0.3, 0.02, L0), lean: lerp(0.16, 0.04, L0), h1: L0 > 0.5 || !go ? null : [22, -50] }); }
      });
      if (p.dark > 0.01) { const k = 1 + (v.z - 1), sx = 200 + (x - v.cx) * k, sy = 138 + (190 - v.cy) * k, q = g.createRadialGradient(sx, sy, 20 + 60 * p.lamp, sx, sy, 130 + 170 * p.lamp); q.addColorStop(0, 'rgba(6,4,18,0)'); q.addColorStop(1, `rgba(6,4,18,${0.86 * p.dark})`); g.fillStyle = q; g.fillRect(-900, -700, 2300, 1800); }
      if (p.lamp > 0.02) lens(v, 1, () => { const f = Math.sin(now * 7) * 0.6, y = 184; glow(x + 1, y, 70, 0.85 * p.lamp, '255,214,130'); g.beginPath(); g.moveTo(x + 1 + f, y - 10 * p.lamp); g.quadraticCurveTo(x + 8, y + 2, x + 1, y + 5); g.quadraticCurveTo(x - 6, y + 2, x + 1 + f, y - 10 * p.lamp); g.fillStyle = '#fff0bd'; g.fill(); });
    },
    /** 从战场往上，穿过云，到太阳跟前 */
    sky({ now, p }) {
      const u = p.up, y = lerp(560, 0, u);
      wash([`rgb(${lerp(110, 60, u)},${lerp(90, 120, u)},${lerp(140, 190, u)})`, `rgb(${lerp(200, 150, u)},${lerp(130, 190, u)},${lerp(120, 220, u)})`, '#ffe2a6'], -160, 280);
      const sy = 104 + y * 0.34; glow(200, sy, 330, 1, '255,226,150'); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU + now * 0.05, a = n % 2 ? 128 : 104; poly([[200 + Math.cos(t - 0.1) * 58, sy + Math.sin(t - 0.1) * 58], [200 + Math.cos(t) * a, sy + Math.sin(t) * a], [200 + Math.cos(t + 0.1) * 58, sy + Math.sin(t + 0.1) * 58]], '#ffd163'); } oval(200, sy, 62, 62, '#fff0bd');
      for (let n = 0; n < 9; n++) cloud(-560 + n * 190 + Math.sin(now * 0.1 + n) * 14, 236 + y * 0.6 + (n % 2) * 16, 1.5, '#f6cfae');
      for (let n = 0; n < 5; n++) { const bx = 70 + n * 26 + Math.sin(now * 0.3) * 20, by = 60 + Math.abs(n - 2) * 12 + y * 0.5, f = Math.sin(now * 5 + n) * 5; limb([[bx - 9, by - 3 - f], [bx, by], [bx + 9, by - 3 - f]], '#7a4a52', 2); }
      for (let n = 0; n < 10; n++) cloud(-620 + n * 170 + Math.sin(now * 0.14 + n * 2) * 18, 272 + y + (n % 2) * 14, 1.7, '#fff3dd'); box(-1600, 296 + y, 3600, 900, '#fff3dd');
      for (let n = 0; n < 4; n++) cloud(-200 + n * 260, lerp(-20, 760, u) + n * 40, 2, 'rgba(255,240,220,.75)');
    },
    /** 流亡的森林：兄弟都睡了，阿周那守着火，抬头看月亮 */
    forest({ now, p }) {
      const v = cam(p, now); wash(['#0b1230', '#1b2c56', '#34506f']); lens(v, 0.14, () => stars(0.9, now));
      lens(v, 0.5, () => { glow(288, 44, 170, 0.8, '206,222,255'); oval(288, 44, 32, 32, '#f4f1df'); oval(278, 36, 6, 5, '#e2dfcd'); oval(296, 52, 8, 6, '#e2dfcd'); oval(296, 32, 4, 3.4, '#e2dfcd'); for (let n = 0; n < 3; n++) oval(250 + n * 60 + Math.sin(now * 0.08) * 24, 74 + n * 7, 46, 3.4, 'rgba(190,208,240,.3)'); });
      lens(v, 0.6, () => { for (let n = -8; n < 16; n++) { const x = n * 74 + RN[n + 30] * 34, h = Math.abs(x - 275) < 90 ? 62 + RN[n + 60] * 18 : 96 + RN[n + 60] * 60; box(x - 5, 230 - h, 10, h + 20, '#16243f'); const y = 230 - h; for (const [a, b, q] of [[-22, 8, 22], [22, 6, 23], [0, -10, 28], [-4, 14, 24]]) oval(x + a, y + b, q * 1.15, q, '#1b2d4b'); } });
      lens(v, 1, () => {
        flat(230, '#1f3140'); for (let n = 0; n < 60; n++) { const x = -700 + n * 31; limb([[x, 240 + RN[n] * 40], [x + 3, 230 + RN[n] * 40]], '#2f4a50', 2); }
        for (const [x, k] of [[-96, 2.4], [540, 2.4], [-460, 2.3], [900, 2.4]]) tree(x, 236, k, '#1d3b42', '#17303a');
        const br = Math.sin(now * 0.9) * 0.8; person('yudhishthira', 40, 238, { sit: 1, seat: 11, nod: 0.6, lean: 0.1, breath: br }); person('nakula', 84, 244, { sit: 1, seat: 11, nod: 0.66, lean: 0.16, breath: -br }); person('sahadeva', 300, 244, { face: -1, sit: 1, seat: 11, nod: 0.62, lean: 0.12, breath: br }); person('bhima', 346, 238, { face: -1, k: 1.1, sit: 1, seat: 11, nod: 0.56, lean: 0.2, breath: -br });
        for (const d of [-1, 1]) limb([[222 - 13 * d, 246], [222 + 12 * d, 239]], '#6f4630', 6); blaze(222, 243, 26, 28 + Math.sin(now * 2) * 2, now); person('arjuna', 160, 246, { sit: 1, seat: 12, nod: -0.55, lean: -0.1, h1: [22, -26], h2: [18, -24], breath: Math.sin(now * 1.2) * 0.5, rim: 0.35, rimC: '206,222,255' });
      });
    },
    /** 一条长地：海（左）→ 雪山 → 大树。镜头沿着它飞 */
    land({ now, p }) {
      const v = cam(p, now), hi = ramp(p.cx, 500, 1000) * (1 - ramp(p.cx, 1250, 1700));
      wash([`rgb(${lerp(74, 60, hi)},${lerp(126, 104, hi)},${lerp(176, 168, hi)})`, `rgb(${lerp(150, 146, hi)},${lerp(192, 186, hi)},${lerp(206, 222, hi)})`, '#f6dcae'], -220, 220);
      lens(v, 0.2, () => { glow(420, 60, 150, 0.6, '255,240,200'); for (let n = 0; n < 7; n++) cloud(-260 + n * 170 + Math.sin(now * 0.07 + n) * 16, 50 + (n % 3) * 22, 0.7, 'rgba(255,248,236,.75)'); });
      lens(v, 0.55, () => { for (let n = 0; n < 8; n++) peak(420 + n * 120, 236, 130, 120 + RN[n + 3] * 90, '#8fa6c4', '#7c94b5', '#e8eef7'); });
      lens(v, 1, () => {
        // 海：一直到天边
        box(-1800, 138, 2460, 900, '#3b86a6'); box(-1800, 138, 2460, 3, '#a9d6dc'); for (let n = 0; n < 4; n++) wave(156 + n * 17, 2.4 + n * 1.3, 0.026 - n * 0.003, 0.9 + n * 0.2, now + n * 3, ['#34799b', '#2d6d90', '#276385', '#205778'][n], -1800, 660);
        for (let n = 0; n < 46; n++) { const y = 146 + RN[n] * 84, x = -620 + mod(RN[n + 50] * 860 + now * 6, 860); limb([[x, y], [x + 10 + (y - 146) * 0.22, y]], 'rgba(226,246,246,.55)', 1.6); }
        // 沙滩，浪涌上来又退回去
        const t = 0.5 + 0.5 * Math.sin(now * 0.95), sh = (y, o) => 262 + o - (y - 206) * 1.05 - Math.max(0, y - 230) * 0.5 + Math.sin(y * 0.07 + o * 0.02) * 6;
        const edge = (o) => { const q = []; for (let y = 206; y <= 620; y += 8) q.push([sh(y, o), y]); return q; }, land0 = [[700, 620], [700, 200], [620, 190], [430, 198], [320, 203]];
        poly([...edge(-46), ...land0], '#c9a56f'); poly([...edge(34), ...land0], '#e3c48f'); { const o = lerp(-34, 4, t), q = edge(o); poly([...q, ...edge(-70).reverse()], 'rgba(118,190,204,.6)'); poly([...q, ...edge(o - 22).reverse()], 'rgba(168,222,226,.6)'); limb(q, '#f4fbfa', 4.4); }
        for (let n = 0; n < 9; n++) oval(330 + n * 31, 226 + RN[n + 5] * 40, 4, 2, '#c9a873');
        // 草坡和大山
        poly([[300, 900], [336, 222], [380, 196], [440, 160], [520, 130], [620, 112], [760, 122], [900, 170], [1500, 196], [1700, 210], [2900, 214], [2900, 900]], '#6f9a63'); for (const [x, y, k] of [[452, 172, 0.42], [500, 152, 0.5], [566, 138, 0.46], [640, 132, 0.52]]) tree(x, y, k, '#4a7f58', '#3d6b4b'); 
        peak(820, 250, 240, 250, '#7d93b4', '#6781a6'); peak(1390, 250, 250, 280, '#7d93b4', '#6781a6'); peak(1100, 260, 370, 420, '#8ea4c4', '#6f88ad');
        // 山腰上的雪台，阿周那站在上面
        poly([[848, 260], [880, 150], [934, 131], [1010, 135], [1060, 160], [1100, 260]], '#e9eff8'); poly([[1010, 135], [1060, 160], [1100, 260], [1030, 260], [990, 170]], '#c6d3e6');
        for (let n = 0; n < 26; n++) { const x = 760 + n * 27 + RN[n] * 14, y = 238 + RN[n + 40] * 16, h = 26 + RN[n + 80] * 16; poly([[x - h * 0.32, y], [x, y - h], [x + h * 0.32, y]], n % 2 ? '#3d6b5a' : '#4a7a64'); poly([[x - h * 0.14, y - h * 0.58], [x, y - h], [x + h * 0.14, y - h * 0.58]], '#eef3fa'); }
        poly([[560, 900], [700, 246], [1500, 246], [2900, 222], [2900, 900]], '#5f8d57'); 
        // 人
        if (p.cx < 700) person('arjuna', 268, 256, { face: -1, k: 0.86, breath: Math.sin(now) * 0.5, nod: -0.05 }); 
        if (p.cx > 500 && p.cx < 1500) { person('arjuna', 962, 134, { k: 0.56, face: 1, nod: -0.4, h1: [16, -62], h2: [15, -60], breath: Math.sin(now * 1.6) * 0.6 }); limb([[940, 136], [938, 92]], '#8a5a34', 2.4); }
        // 毕钵罗树
        if (p.cx > 1100) {
          const x = 1750, y = 246; poly([[x - 58, y + 6], [x - 26, y - 12], [x - 19, y - 86], [x - 60, y - 132], [x - 50, y - 142], [x - 6, y - 104], [x + 2, y - 150], [x + 12, y - 150], [x + 14, y - 102], [x + 62, y - 140], [x + 70, y - 130], [x + 28, y - 84], [x + 32, y - 12], [x + 66, y + 6]], '#6d4c3c'); for (const u of [-9, 3, 15]) limb([[x + u, y - 4], [x + u * 0.7, y - 84]], '#573a30', 2.4);
          for (const [u, w, r, c] of [[-104, -150, 50, '#33694a'], [106, -152, 50, '#33694a'], [-58, -196, 56, '#3d7b53'], [62, -198, 56, '#3d7b53'], [0, -224, 60, '#468a5b'], [0, -166, 56, '#3d7b53']]) oval(x + u, y + w, r * 1.2, r * 0.92, c);
          for (let n = 0; n < 96; n++) { const a = RN[n] * TAU, r = Math.sqrt(RN[n + 100]), u = Math.cos(a) * 158 * r, w = Math.sin(a) * 82 * r - 178; leaf(x + u, y + w, 0.42 + RN[n + 200] * 0.16, ['#5da568', '#78bb70', '#4b935c'][n % 3], Math.sin(now * 5 + n * 1.7) * 0.2 + (RN[n + 300] - 0.5) * 0.5, 'rgba(255,255,220,.25)'); }
          // 近处垂下来的几片
          limb([[x + 40, y - 172], [x + 96, y - 152], [x + 142, y - 156]], '#5d4034', 3); for (const [u, w, k, c] of [[58, -164, 0.8, '#5da568'], [78, -157, 1, '#84c878'], [98, -152, 0.9, '#6cb46c'], [118, -153, 1.05, '#90d082'], [138, -156, 0.8, '#5da568']]) leaf(x + u, y + w + 7 * k, k, c, Math.sin(now * 5.5 + u) * 0.13);
          person('farmer', x + 84, y + 2, { sit: 1, seat: 12, k: 0.8, face: -1, lean: -0.12, h1: [18, -20] }); person('woman2', x - 88, y + 2, { sit: 1, seat: 12, k: 0.8, nod: 0.16 });
        }
      });
      if (hi > 0.05) for (let n = 0; n < 44; n++) { const u = mod(RN[n] + now * 0.11, 1); oval(-120 + mod(RN[n + 60] * 640 + now * 26, 640), -20 + u * 300, 1.5 + RN[n + 9], 1.5 + RN[n + 9], `rgba(255,255,255,${0.8 * hi})`); }
    },
    /** 搅动大海：山做搅棍，大蛇做绳，两边的人来回拉；白马从浪里出来 */
    churn({ now, p }) {
      const v = cam(p, now), pull = Math.sin(now * 1.25), D = pull * 13;
      wash(['#1d2a5c', '#5a5a94', '#e2a48c', '#ffe0ae'], -140, 200); lens(v, 0.2, () => { stars(0.4, now); glow(200, 150, 240, 0.7, '255,226,160'); });
      lens(v, 1, () => {
        wave(176, 5, 0.03, 1.4, now, '#8fb9cf');
        // 山
        const tw = pull * 7; poly([[128, 260], [150, 120], [140, 96], [172, 30], [186, 44], [204, -34], [226, 22], [240, 14], [262, 90], [252, 120], [276, 260]], '#6b5f86'); poly([[204, -34], [226, 22], [240, 14], [262, 90], [252, 120], [276, 260], [218 + tw, 260], [206 + tw, 120], [212 + tw, 40]], '#554a72'); for (const [x, y] of [[158, 84], [180, 58], [222 + tw, 60], [240, 96], [194, 14], [170, 112]]) { poly([[x - 6, y + 4], [x, y - 12], [x + 6, y + 4]], '#3f7d5a'); }
        // 蛇：绕山两圈
        const sn = '#4f9d6a', sd = '#357a50';
        const rope = (P, w) => { const q = []; for (let n = 0; n < P.length - 1; n++) for (let m = 0; m < 6; m++) { const t = m / 6; q.push([lerp(P[n][0], P[n + 1][0], t), lerp(P[n][1], P[n + 1][1], t) + Math.sin((n + t) * 2.4 + now * 3) * 2]); } q.push(P[P.length - 1]); limb(q, sd, w + 3); limb(q, sn, w); for (let n = 0; n < q.length; n += 2) oval(q[n][0], q[n][1], 2, 2, '#c9e08a'); };
        limb([[146, 152], [262, 136]], '#2b5f40', 11);
        for (const [who, x, i] of [['sun', -66, 0], ['king', -16, 1], ['king2', 34, 2], ['sun', 84, 3]]) person(who, x + D * 0.5, 236 + (i % 2) * 3, { k: 0.98, lean: -0.24 + pull * -0.1, h1: [36, -56], h2: [27, -54] });
        for (const [x, i] of [[326, 0], [376, 1], [426, 2], [476, 3]]) person('asura', x + D * 0.5, 236 + (i % 2) * 3, { k: 1.02, face: -1, lean: -0.24 + pull * 0.1, h1: [36, -56], h2: [27, -54] });
        rope([[-140 + D, 206], [-60 + D, 181], [10 + D, 180], [80 + D, 176], [138, 166], [200, 172], [270, 158]], 12); rope([[140, 142], [200, 148], [268, 160], [330 + D, 176], [400 + D, 180], [470 + D, 178], [520 + D, 164], [544 + D, 136]], 12);
        // 蛇头
        put(548 + D, 128, 1.25, () => { oval(0, 0, 17, 21, sd); oval(0, 1, 13, 17, sn); poly([[-6, -9], [18, -8], [24, 1], [16, 7], [-6, 9]], sn); oval(12, -2, 2, 2, '#ffe9a8'); limb([[23, 2], [33, 5], [37, 1]], '#d9483b', 1.6); }, 0, 1);
        // 奶白的浪
        wave(214, 7, 0.034, 1.8, now + 2, '#b9d6e2'); const hx = 188, hy = lerp(352, 250, p.rise);
        glow(hx, hy - 50, 120, 0.8 * p.rise, '255,250,225'); put(hx, hy, 1, () => steed(0, 0, 1.22, now, '#ffffff', '#dfe6ee'), -0.17); for (let n = 0; n < 22; n++) { const u = mod(now * 0.75 + RN[n], 1), a = RN[n + 30] * Math.PI; oval(hx + Math.cos(a) * (20 + u * 96), 246 - Math.sin(a) * u * 74 + u * u * 56, 3.4 * (1 - u) + 0.6, 3.4 * (1 - u) + 0.6, `rgba(255,255,255,${0.95 * (1 - u) * p.rise})`); }
        wave(244, 8, 0.03, 2.1, now + 5, '#d9e9ef'); wave(262, 7, 0.026, 1.6, now, '#c3dbe6');
      });
    },
    /** 第二条长地：草里的狮子 → 金翅鸟 → 被风压倒的草 → 恒河 */
    wild({ now, p }) {
      const v = cam(p, now); wash(['#4a7fae', '#a6c9cf', '#fbe3ae'], -160, 210); lens(v, 0.18, () => { glow(330, 96, 190, 0.7, '255,238,180'); for (let n = 0; n < 7; n++) cloud(-200 + n * 160 + now * 1.2, 40 + (n % 3) * 26, 0.62, 'rgba(255,250,238,.8)'); }); lens(v, 0.42, () => { ridge(188, 30, '#86a9a6', 0.012, 2); ridge(200, 16, '#8fae7c', 0.017, 4); });
      const blades = (x0, x1, y, h, m, c, o) => { g.beginPath(); for (let n = 0; n < m; n++) { const x = x0 + ((n + RN[(n + o) % 500]) / m) * (x1 - x0), w = p.wind * (0.75 + 0.35 * Math.sin(x * 0.03 - now * 4)) + 0.08 * Math.sin(now + x), q = h * (0.75 + RN[(n * 3 + o) % 500] * 0.5); g.moveTo(x - 3, y); g.quadraticCurveTo(x + q * w * 0.25, y - q * 0.6, x + q * w * 0.95, y - q * (1 - 0.42 * Math.abs(w))); g.quadraticCurveTo(x + q * w * 0.4 + 3, y - q * 0.45, x + 3, y); } g.closePath(); g.fillStyle = c; g.fill(); };
      lens(v, 1, () => {
        flat(216, '#c9ae62'); box(-1600, 236, 3600, 900, '#b59a52'); const X0 = v.cx - 420 / v.z - 200, X1 = v.cx + 420 / v.z + 200;
        blades(X0, Math.min(X1, 1500), 222, 26, 90, '#d8c078', 3);
        if (p.cx < 700) {
          tree(-10, 224, 1.5, '#7f9a4c', '#6b8640');
          // 狮子：趴着，站起来
          const u = p.up, y = lerp(16, 0, u); put(166, 236 + y, 1.25, () => { const sw = Math.sin(now * 1.6) * 5; limb([[-38, -38], [-56, -30 - sw], [-62, -44 - sw]], '#c98a3c', 4); oval(-63, -46 - sw, 4.6, 6, '#7a4422'); for (const [a, c] of [[-28, '#b87a32'], [16, '#b87a32'], [-20, '#d99a48'], [24, '#d99a48']]) { limb([[a, -26], [a + 1, -2]], c, 9); limb([[a, -2], [a + 6, -2]], c, 6); } oval(-2, -36, 38, 15, '#d99a48'); oval(-26, -34, 15, 14, '#d99a48'); 
            for (const [m, q, c] of [[13, 21, '#7d4320'], [11, 14, '#9c5a2a']]) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + (m === 11 ? 0.2 : 0); oval(30 + Math.cos(t) * q, -48 + Math.sin(t) * (q + 1) + Math.sin(now * 2 + n) * 0.6, 9, 9, c); } oval(31, -50, 21, 22, '#9c5a2a'); oval(37, -51, 13, 14, '#e2a653'); oval(30, -64, 4.6, 5, '#c98a3c'); poly([[42, -54], [54, -48], [52, -41], [40, -40]], '#ecc07c'); oval(53, -48, 2.8, 2.2, '#4a2a22'); oval(42, -55, 1.6, 1.9, '#3a2220'); });
        }
        // 金翅鸟和它在地上的影子
        const bx = p.bird; if (Math.abs(bx - p.cx) < 520) { const f = 0.36 + 0.6 * Math.sin(now * 2.6), by = 84 + Math.sin(now * 1.3) * 5;
          oval(bx - 20, 244, 120, 9, 'rgba(70,50,30,.38)'); oval(bx + 44, 244, 40, 6, 'rgba(70,50,30,.3)'); glow(bx, by, 150, 0.6, '255,226,140');
          put(bx, by, 1.1, () => { const wing = (d, c, c2) => { for (let n = 0; n < 8; n++) { const k = n / 7, tx = -14 - k * 26 - 20, L1 = lerp(66, 118, Math.sin(k * 2.2)); limb([[d + 10 - n * 5.4, -4], [d + tx + 4, (-L1 * 0.62) * f], [d + tx - 24, -L1 * f * 0.96]], n % 2 ? c : c2, 10 - k * 3); } };
            wing(6, '#b9732a', '#a35f22'); for (let n = -2; n <= 2; n++) limb([[-34, 2], [-86, 6 + n * 9]], n % 2 ? '#e0a040' : '#c98230', 7); oval(-4, 0, 40, 14, '#e9b04a'); oval(6, 4, 26, 9, '#f7d58a'); limb([[28, -3], [44, -12]], '#e9b04a', 15); oval(47, -14, 11, 10, '#f6ead0'); g.beginPath(); g.moveTo(55, -20); g.quadraticCurveTo(68, -20, 68, -5); g.quadraticCurveTo(62, -11, 55, -9); g.closePath(); g.fillStyle = '#e08a2e'; g.fill(); oval(50, -17, 1.8, 1.8, '#3a2220'); poly([[40, -22], [44, -34], [48, -24], [54, -33], [54, -21]], '#f4cf7d'); for (const d of [0, 10]) limb([[d, 12], [d - 14, 20]], '#d9813b', 3.4); wing(-2, '#f0b451', '#dc9636'); });
        }
        // 风里的人
        if (p.cx > 760 && p.cx < 1560) { const w = p.wind; person('farmer', 1130, 236, { face: -1, lean: 0.36 * w, nod: 0.1, h1: [20, -86], h2: [16, -42], step: now * 2.2 }); for (let n = 0; n < 9; n++) { const u = mod(now * 0.6 + RN[n], 1); limb([[880 + u * 460, 90 + n * 15 + Math.sin(u * 7 + n) * 8], [880 + u * 460 + 46, 90 + n * 15 + Math.sin(u * 7 + n + 0.6) * 8]], `rgba(255,255,255,${0.55 * w * Math.sin(Math.PI * u)})`, 1.8); put(880 + mod(u + 0.3, 1) * 480, 110 + n * 13 + Math.sin(u * 9) * 14, 1, () => oval(0, 0, 4.4, 2, '#8f9a3f'), now * 4 + n); } }
        // 恒河：从远山流到眼前
        if (p.cx > 1150) {
          poly([[1300, 900], [1420, 216], [3000, 216], [3000, 900]], '#86a45c');
          peak(1560, 218, 130, 124, '#8fa6c4', '#7c94b5'); peak(1840, 218, 150, 146, '#8fa6c4', '#7c94b5'); peak(1700, 220, 170, 190, '#9db1cd', '#7c94b5');
          poly([[1716, 216], [1722, 217], [1700, 222], [1700, 230], [1722, 240], [1712, 262], [1740, 290], [2000, 340], [2300, 900], [1000, 900], [1300, 340], [1480, 270], [1560, 240], [1660, 224]], '#4f9dc0'); poly([[1716, 216], [1690, 221], [1640, 230], [1590, 252], [1600, 290], [1640, 900], [1300, 900], [1420, 330], [1520, 268], [1590, 238], [1660, 223]], '#6db4cf');
          for (let n = 0; n < 16; n++) { const u = mod(now * 0.12 + n / 16, 1), y = lerp(222, 330, u * u), x = lerp(1660, 1500, u) + (RN[n + 4] - 0.5) * 260 * u; limb([[x, y], [x + 8 + 26 * u, y]], `rgba(236,250,252,${0.75 * Math.sin(Math.PI * u)})`, 1.6 + u); }
          poly([[1726, 900], [1690, 262], [1716, 240], [1780, 232], [3000, 226], [3000, 900]], '#9a8a56'); poly([[1690, 262], [1716, 240], [1780, 232], [3000, 226], [3000, 234], [1784, 240], [1722, 248], [1700, 268]], '#c9b274');
          // 蹲在岸边舀水
          const d = 0.5 + 0.5 * Math.sin(now * 0.9); person('woman', 1762, 258, { face: -1, sit: 0.92, seat: 15, lean: 0.62, nod: 0.12, h1: [50, -10 + d * 6], h2: [44, -12 + d * 6] }); put(1708, 252 + d * 6, 1, () => { oval(0, 0, 11, 9.6, '#c2713f'); box(-5, -13, 10, 6, '#a85a30', 1); limb([[-7, -13], [7, -13]], '#f0b451', 2.4); }, -0.5 + d * 0.3); for (let n = 0; n < 2; n++) { const u = mod(now * 0.4 + n / 2, 1); g.beginPath(); g.ellipse(1700, 264, 12 + u * 30, 3 + u * 6, 0, 0, Math.PI); g.strokeStyle = `rgba(240,252,252,${0.7 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); }
          person('child', 1828, 250, { k: 0.66, face: -1, h1: [16, -52] }); put(1856, 248, 1.1, () => { oval(0, -9, 11, 9.6, '#c2713f'); limb([[-6, -19], [6, -19]], '#f0b451', 2.6); });
        }
        if (p.cx < 1500) { blades(X0, Math.min(X1, 1470), 262, 44, 80, '#a98f45', 40); blades(X0, Math.min(X1, 1470), 300, 62, 70, '#8f7a3a', 120); }
      });
    },
    /** 时间：太阳一趟一趟过去，小孩长大、变老，坐过的石头空了；bloom 1：荒地开满花 */
    ages({ now, s, p, B }) {
      const bloom = p.bloom, t = B.p.bloom ? 1 : p.t, v = cam(p, now), laps = t * 3.5, day = B.p.bloom ? lerp(0.35, 1, bloom) : 0.5 + 0.5 * Math.sin(laps * TAU - 0.4) * (1 - ramp(t, 0.9, 1)) - 0.3 * ramp(t, 0.85, 1), q = cl(day);
      wash([`rgb(${lerp(20, 104, q)},${lerp(18, 156, q)},${lerp(50, 196, q)})`, `rgb(${lerp(60, 184, q)},${lerp(44, 210, q)},${lerp(90, 206, q)})`, `rgb(${lerp(120, 252, q)},${lerp(76, 226, q)},${lerp(96, 184, q)})`]); lens(v, 0.15, () => stars(1 - q, now));
      lens(v, 0.3, () => { const a = B.p.bloom ? 0.62 * Math.PI : mod(laps, 1) * Math.PI * 1.25 - 0.4, x = 200 - Math.cos(a) * 230, y = 214 - Math.sin(a) * 176; if (t < 0.99 || B.p.bloom) { glow(x, y, 120, 0.8, '255,222,150'); oval(x, y, 20, 20, '#ffe9b4'); } ridge(196, 30, `rgb(${lerp(46, 120, q)},${lerp(40, 158, q)},${lerp(80, 152, q)})`, 0.012, 3); });
      lens(v, 1, () => {
        const old = ramp(t, 0.55, 1), gc = (a, b) => `rgb(${a.map((k, i) => Math.round(lerp(k, b[i], bloom))).join()})`; flat(228, gc([104, 82, 66], [104, 152, 88])); box(-1600, 250, 3600, 900, gc([88, 68, 58], [84, 134, 76]));
        const tr = (x, h, dead) => { const top = 230 - h; poly([[x - h * 0.08, 232], [x - h * 0.03, top + h * 0.3], [x + h * 0.03, top + h * 0.3], [x + h * 0.09, 232]], '#5d3d33'); for (const [a, b] of [[-0.42, 0.02], [0.4, -0.04], [-0.18, -0.18], [0.2, -0.2], [-0.5, 0.24], [0.5, 0.22]]) limb([[x, top + h * 0.42], [x + a * h * 0.6, top + (b + 0.24) * h], [x + a * h, top + b * h]], '#5d3d33', Math.max(1.4, h * 0.028)); for (const [a, b, r] of [[-0.36, 0.06, 0.26], [0.36, 0.04, 0.26], [0, -0.1, 0.3], [-0.16, 0.12, 0.24], [0.18, 0.12, 0.24]]) { fade(1 - dead, () => oval(x + a * h, top + b * h, r * h * 1.1, r * h * 0.9, '#5f8f55')); fade(bloom, () => oval(x + a * h, top + b * h, r * h * 1.1 * bloom, r * h * 0.9 * bloom, a > 0.1 ? '#f2a9bb' : '#ee93ab')); } };
        tr(318, lerp(20, 150, ramp(t, 0, 0.6)), old);
        // 坐在石头上的人：小孩 → 大人 → 老人 → 空
        poly([[96, 236], [104, 212], [150, 209], [166, 236]], '#7c7280'); poly([[104, 212], [150, 209], [146, 216], [108, 218]], '#948a98');
        const P = (a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d)), base = { sit: 1, seat: 24, breath: Math.sin(now * 1.2) * 0.5 };
        person('child', 132, 226, { ...base, seat: 20, k: 0.7, a: 1 - ramp(t, 0.24, 0.32), h1: [24, -52] }); person('man', 130, 234, { ...base, a: P(0.24, 0.32, 0.54, 0.62) }); person('elder', 130, 234, { ...base, a: P(0.54, 0.62, 0.84, 0.94), nod: 0.24, lean: 0.24, h1: [26, -44] });
        const st = ramp(t, 0.54, 0.62); if (st > 0) fade(st, () => limb([[lerp(158, 168, ramp(t, 0.84, 0.94)), 238], [lerp(156, 146, ramp(t, 0.84, 0.94)), lerp(176, 184, ramp(t, 0.84, 0.94))]], '#a0703f', 4));
        if (!B.p.bloom) for (let n = 0; n < 20; n++) { const u = mod(now * 0.17 + RN[n], 1); fade(old * Math.sin(Math.PI * u), () => put(310 - u * 260 + RN[n + 5] * 70, 110 + u * 128 + Math.sin(now * 2 + n) * 8, 1, () => oval(0, 0, 4.4, 2.2, '#c08a45'), now * 2 + n)); }
        if (bloom > 0.01) {
          const near = ramp(bloom, 0, 0.18); limb([[182, 246], [182, 246 - 18 * near]], '#5da84f', 3); limb([[182, 240], [182 - 9 * near, 240 - 10 * near]], '#7cc465', 3.4); limb([[182, 238], [182 + 9 * near, 238 - 10 * near]], '#7cc465', 3.4);
          for (let n = 0; n < 130; n++) { const x = -420 + RN[n] * 1240, y = 236 + RN[n + 150] * 70, d = cl(Math.abs(x - 182) / 520), o = ramp(bloom, 0.15 + d * 0.5, 0.45 + d * 0.5), r = (2.6 + (y - 236) * 0.045) * o; if (o < 0.03) continue; limb([[x, y], [x + Math.sin(now + n), y - r * 3.4]], '#4b8a48', 1.5); const c = ['#f2a9bb', '#ffd36a', '#fdf3e2', '#e8736a', '#b79be0'][n % 5], fx = x + Math.sin(now + n), fy = y - r * 3.4; for (let m = 0; m < 5; m++) { const a = (m / 5) * TAU; oval(fx + Math.cos(a) * r * 0.8, fy + Math.sin(a) * r * 0.8, r * 0.62, r * 0.62, c); } oval(fx, fy, r * 0.5, r * 0.5, '#f0b451'); }
          person('child', 226, 246, { k: 0.7, a: ramp(bloom, 0.6, 0.9), face: 1, lean: 0.14, h1: [22, -56], step: now * 3 }); for (let n = 0; n < 5; n++) { const x = 180 + n * 34 + Math.sin(now * 0.8 + n * 2) * 26, y = 168 + Math.sin(now * 1.3 + n) * 20, w = 4 * Math.abs(Math.sin(now * 8 + n)) + 1; fade(ramp(bloom, 0.6, 0.9), () => { oval(x - w * 0.7, y, w, 4, '#ffe08a'); oval(x + w * 0.7, y, w, 4, '#ffd163'); }); }
        }
      });
    },
    /** 十三年前那张席子：骰子滚过去，王冠和金子从大哥这边滑到难敌那边 */
    dice({ now, p }) {
      const v = cam(p, now), k = p.lose; wash(['#140a1c', '#321a34', '#5a2c38']); lens(v, 0.45, () => { for (let n = -5; n < 9; n++) { const x = n * 92 - 20; box(x, -200, 26, 420, '#2b1830'); box(x - 6, -60, 38, 9, '#43283f'); } });
      lens(v, 1, () => {
        flat(222, '#3a2230'); glow(200, 190, 210, 0.45, '255,180,100');
        // 后面站着的四个兄弟，和对面的人
        fade(0.8, () => { person('bhima', 22, 226, { k: 0.94, nod: 0.1 + k * 0.2 }); person('arjuna', 58, 224, { k: 0.88, nod: 0.05 + k * 0.4 }); person('nakula', 90, 224, { k: 0.82, nod: k * 0.4 }); person('thug', 330, 224, { k: 0.88, face: -1, h1: [18, -62 - 4 * Math.sin(now * 3)] }); person('thug', 366, 224, { k: 0.92, face: -1 }); });
        poly([[70, 232], [330, 232], [372, 290], [28, 290]], '#8f3b38'); poly([[84, 236], [316, 236], [350, 283], [50, 283]], '#b8543f'); for (let n = 1; n < 6; n++) limb([[84 + n * 39, 236], [50 + n * 50, 283]], '#d98a5a', 1.4); limb([[72, 252], [328, 252]], '#d98a5a', 1.4); limb([[60, 268], [340, 268]], '#d98a5a', 1.4);
        person('yudhishthira', 84, 248, { sit: 1, seat: 12, legs: 'cross', nod: 0.08 + k * 0.5, lean: 0.1 + k * 0.16, h1: [lerp(32, 18, k), lerp(-36, -20, k)] }); person('duryodhana', 318, 248, { face: -1, sit: 1, seat: 12, legs: 'cross', lean: 0.2 - k * 0.24, nod: -k * 0.12, h1: [lerp(24, 42, k), -26] });
        // 一堆金子和王冠
        const gx = lerp(134, 262, ramp(k, 0.45, 1)); glow(gx, 246, 46, 0.6, '255,214,120'); for (let n = 0; n < 15; n++) oval(gx - 18 + (n % 6) * 7 + Math.floor(n / 6) * 3.4, 256 - Math.floor(n / 6) * 5, 5, 3.2, n % 2 ? '#f0b451' : '#ffd777'); put(gx, 243, 1.35, () => { poly([[-13, 0], [-15, -13], [-7, -6], [0, -17], [7, -6], [15, -13], [13, 0]], '#f4cf7d'); limb([[-13, 0], [13, 0]], '#c98a3c', 3); oval(0, -5, 2.2, 2.2, '#c2413c'); });
        // 骰子
        const r = ramp(k, 0, 0.5); for (let n = 0; n < 3; n++) { const x = lerp(286, 176 + n * 25, r), y = 266 - Math.abs(Math.sin(r * Math.PI * 2.5)) * 34 * (1 - r) + n * 3; put(x, y, 1, () => { box(-7, -7, 14, 14, '#f8f0dc', 3); box(-7, 3, 14, 4, '#d8cbb0', 2); for (const [a, b] of [[[0, 0]], [[-3, -3], [3, 3]], [[-3, -3], [0, 0], [3, 3]]][n]) oval(a, b - 0.6, 1.5, 1.5, '#7a2430'); }, (1 - r) * (7 + n * 2)); }
        for (const x of [2, 398]) { limb([[x, 236], [x, 172]], '#c98a3c', 3.4); S.oil(x - 1, 172, 1.2, now); }
      });
    },
    /** 雪山、大海、恒河、太阳、那棵树、那辆车，都在一滴光里；镜头退开，这一滴只搁在无数道光里的一道上 */
    whole({ now, p }) {
      const v = cam(p, now); wash(['#0a0f2e', '#1a2a60', '#3f5f9c'], -140, 290);
      lens(v, 1, () => {
        g.globalCompositeOperation = 'lighter'; const far = ramp(1 - p.z, 0.1, 0.8);
        for (let n = 0; n < 60; n++) { const u = (n - 29.5) / 29.5, x0 = 200 + u * 900 + Math.sin(n * 7) * 30, x1 = 200 + u * 7600 + Math.sin(n * 5) * 200 + Math.sin(now * 0.2 + n) * 50, w = 26 + RN[n] * 60; if (Math.abs(u) < 0.03) continue; const q = g.createLinearGradient(0, 2400, 0, -3600), c = n % 4 ? '96,140,214' : '206,190,150'; q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(0.4, `rgba(${c},${far * (0.1 + 0.22 * RN[n + 70])})`); q.addColorStop(1, `rgba(${c},${far * 0.42})`); poly([[x0 - w * 0.2, 2400], [x0 + w * 0.2, 2400], [x1 + w * 2.4, -3600], [x1 - w * 2.4, -3600]], q); }
        for (let n = 0; n < 90; n++) { const u = mod(RN[n] + now * 0.03, 1), x = 200 + (RN[n + 120] - 0.5) * lerp(2000, 9000, u); oval(x, lerp(1300, -2600, u), 9, 9, `rgba(236,244,255,${far * 0.8 * Math.sin(Math.PI * u)})`); }
        // 托着它的这一道
        for (const [w, a] of [[120, 0.1], [84, 0.13], [44, 0.18]]) { const q = g.createLinearGradient(0, 2000, 0, 140); q.addColorStop(0, 'rgba(150,196,255,0)'); q.addColorStop(1, `rgba(190,220,255,${a + far * 0.12})`); poly([[200 - w * 0.3, 2000], [200 + w * 0.3, 2000], [200 + w, 140], [200 - w, 140]], q); }
        g.globalCompositeOperation = 'source-over';
        glow(200, 140, 330, 0.75, '170,212,255');
        g.save(); g.beginPath(); g.arc(200, 140, 134, 0, TAU); g.clip();
        const q = g.createLinearGradient(0, 0, 0, 200); q.addColorStop(0, '#5f97c4'); q.addColorStop(1, '#fbe0ac'); g.fillStyle = q; g.fillRect(60, 0, 280, 290);
        glow(282, 62, 60, 0.9, '255,232,160'); oval(282, 62, 15, 15, '#fff0bd'); oval(118, 58, 8, 8, '#f4f1df'); oval(114.6, 56, 7.4, 7.4, '#7ba7c8'); cloud(230, 44, 0.3, '#fff8ea');
        peak(120, 178, 80, 82, '#8ea4c4', '#6f88ad'); peak(240, 178, 80, 70, '#8ea4c4', '#6f88ad'); peak(180, 180, 92, 122, '#9db1cd', '#7c94b5');
        box(60, 174, 280, 130, '#6f9a63'); wave(214, 2.4, 0.06, 1.2, now, '#3b86a6', 50, 350); wave(230, 2.4, 0.05, 1, now + 2, '#2d6d90', 50, 350);
        poly([[178, 172], [183, 172], [188, 184], [172, 194], [186, 204], [214, 222], [150, 222], [158, 204], [156, 192], [178, 182]], '#6db4cf');
        put(112, 202, 0.44, () => tree(0, 0, 1.2, '#468a5b', '#33694a')); for (const [x, y] of [[262, 190], [278, 196], [250, 198]]) put(x, y, 0.2, () => tree(0, 0, 1.2));
        put(228, 203, 0.2, () => { box(-60, -30, 120, 14, '#a5463c'); for (const x of [-36, 36]) { oval(x, -14, 18, 18, '#c9843f'); oval(x, -14, 10, 10, '#6a382e'); } limb([[-50, -30], [-50, -130]], '#d8a045', 6); poly([[-48, -130], [14, -120], [-48, -100]], '#d9583b'); steed(90, 0, 0.9, now); person('arjuna', -24, -30, { sit: 1 }); person('krishna', 30, -30, { sit: 1, face: -1 }); });
        g.restore();
        { const e = g.createRadialGradient(200, 140, 92, 200, 140, 150); e.addColorStop(0, 'rgba(206,230,255,0)'); e.addColorStop(0.72, 'rgba(220,238,255,.92)'); e.addColorStop(1, 'rgba(150,196,255,0)'); g.fillStyle = e; g.fillRect(50, -10, 300, 300); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
