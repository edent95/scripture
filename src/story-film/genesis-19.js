// 《创世记》第 19 章，「讲成故事」的写法：罗得把两个过路人请进家，一扇门挡住整座城；天亮了他还舍不得走，被人拉着手带出来；妻子回头，他最后住进山洞。
// 城在左边，山和琐珥在右边，逃命一律往右跑。门外的要求、山洞里的事只在文字里一句带过，画面只有门板、火把、暗下去的灯。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const ROOM = { cx: 200, cy: 170, z: 1.1, torch: 0, dawn: 0 };
const ZOAR = { cx: 230, cy: 150, z: 1.1, fire: 0, still: 0, turn: 0, salt: 0 };
const CAVE = { cx: 240, cy: 160, z: 1.1, night: 0, lamp: 1, folk: 1, baby: 0 };
const START = {
  gate: { cx: 200, cy: 150, z: 1.1, come: 0, bow: 0 },
  green: { cx: 170, cy: 150, z: 1.15, ash: 0 }, greenAsh: { cx: 170, cy: 150, z: 1.2, ash: 1 },
  square: { cx: 200, cy: 150, z: 1.25 },
  room: ROOM, roomLate: ROOM, roomDawn: { ...ROOM, dawn: 1 },
  door: { cx: 240, cy: 160, z: 1.1, near: 0, press: 0, blind: 0, plead: 0 },
  inlaw: { cx: 200, cy: 160, z: 1.2, call: 0, walk: 0 },
  lead: { cx: 190, cy: 165, z: 1.2 },
  plain: { cx: 200, cy: 150, z: 1.05, point: 0, ask: 0 },
  run: { cx: 200, cy: 165, z: 1.1, sun: 0 },
  rain: { cx: 200, cy: 150, z: 1.05, down: 0 },
  zoar: ZOAR, zoarFire: { ...ZOAR, fire: 1, still: 1 },
  smoke: { cx: 200, cy: 150, z: 1.1 },
  climb: { cx: 200, cy: 160, z: 1.1 },
  cave: CAVE, caveNight: { ...CAVE, night: 1, folk: 0 }, caveDay: { ...CAVE, folk: 0, lamp: 0, baby: 1 },
  south: { cx: 200, cy: 160, z: 1.1 },
};
export const BEATS = chain(START, [
  ['所多玛的城门口坐着一个人', 'gate', 7, { cx: 214, cy: 150, z: 1.5 }],
  ['他自己挑了这片平原', 'green', 7, { cx: 185, cy: 146, z: 1 }],
  ['路上走来两个人', 'gate', 7, { cx: 150, cy: 150, z: 0.9, come: 1 }],
  ['罗得站起来迎上去', 'gate', 6, { bow: 1, cx: 172, cy: 188, z: 1.8 }],
  ['罗得望了望广场', 'square', 7, { cx: 205, cy: 150, z: 0.9 }],
  ['罗得烤了没有发过的饼', 'room', 7, { cx: 205, cy: 176, z: 1.35 }],
  ['外面响起了脚步声', 'room', 5, { torch: 1, cx: 156, cy: 120, z: 2.1 }],
  ['城里的男人来了', 'door', 7, { cx: 240, cy: 140, z: 0.74, near: 1 }],
  ['今晚到你这里来的那些人在哪里', 'door', 6, { cx: 120, cy: 160, z: 1.7 }],
  ['罗得走出去，随手把门关上', 'door', 7, { cx: 256, cy: 172, z: 1.7 }],
  ['我的弟兄们', 'door', 6, { cx: 226, cy: 158, z: 1.25, plead: 1 }],
  ['两个女儿就在门的另一边', 'roomLate', 7, { cx: 330, cy: 178, z: 1.9 }],
  ['外面的人不听', 'door', 6, { cx: 200, cy: 150, z: 1.45, plead: 0 }],
  ['人群挤上来，把他压在门板上', 'door', 6, { press: 1, cx: 250, cy: 162, z: 1.75 }],
  ['里面伸出手来，把他拉了进去', 'door', 7, { cx: 258, cy: 172, z: 1.6 }],
  ['叫外面的人眼睛都看不见了', 'door', 7, { press: 0.4, blind: 1, cx: 250, cy: 156, z: 1.05 }],
  ['罗得靠着门喘气', 'roomLate', 6, { cx: 296, cy: 166, z: 1.6 }],
  ['你在这里还有什么人吗', 'roomLate', 6, { cx: 236, cy: 154, z: 2.3 }],
  ['罗得跑出去，去找他的女婿们', 'inlaw', 6, { cx: 190, cy: 160, z: 1.2 }],
  ['起来，离开这地方，因为耶和华要毁灭这城', 'inlaw', 5, { call: 1, cx: 232, cy: 158, z: 1.8 }],
  ['罗得一个人走回家', 'inlaw', 7, { walk: 1, cx: 130, cy: 140, z: 0.85 }],
  ['天刚亮，两个使者就来催他', 'roomDawn', 6, { cx: 250, cy: 166, z: 1.3 }],
  ['水罐，架子上的碗', 'roomDawn', 7, { cx: 96, cy: 152, z: 2.1 }],
  ['他还在拖延', 'roomDawn', 5, { cx: 186, cy: 156, z: 1.9 }],
  ['那两个人抓住了他的手', 'lead', 8, { cx: 226, cy: 176, z: 1.75 }],
  ['不要回头看，也不要在平原上', 'plain', 7, { cx: 190, cy: 160, z: 1.45, point: 1 }],
  ['罗得抬头看那片山', 'plain', 7, { cx: 300, cy: 118, z: 0.85 }],
  ['他指着平原边上几间小房子', 'plain', 6, { point: 0, ask: 1, cx: 262, cy: 176, z: 1.6 }],
  ['好，这件事我也答应你', 'plain', 6, { cx: 226, cy: 158, z: 2.1, ask: 0.5 }],
  ['快逃到那里去', 'plain', 5, { point: 1, ask: 0, cx: 230, cy: 150, z: 1.15 }],
  ['他们跑了起来', 'run', 6, { cx: 196, cy: 160, z: 1 }],
  ['只有脚踩在土上的声音', 'run', 6, { cx: 214, cy: 232, z: 2.4, sun: 0.4 }],
  ['太阳出来的时候', 'zoar', 6, { cx: 296, cy: 152, z: 1.25 }],
  ['这时候，耶和华使硫磺和火', 'rain', 8, { cx: 200, cy: 130, z: 0.85 }],
  ['那些城，整片平原', 'rain', 7, { down: 1, cx: 190, cy: 176, z: 1.4 }],
  ['把罗得的影子拉得很长', 'zoarFire', 7, { cx: 306, cy: 178, z: 1.6 }],
  ['他听见两个女儿的脚步声', 'zoarFire', 6, { cx: 262, cy: 232, z: 2.6 }],
  ['他的妻子在后面停住了', 'zoarFire', 6, { cx: 72, cy: 160, z: 1.7, turn: 1 }],
  ['就成了一根盐柱', 'zoarFire', 7, { salt: 1, cx: 82, cy: 168, z: 2.1 }],
  ['路上站着一根白色的柱子', 'zoarFire', 8, { cx: 20, cy: 140, z: 0.85 }],
  ['同一个清早，亚伯拉罕也起来了', 'smoke', 6, { cx: 130, cy: 156, z: 1.6 }],
  ['他往下看', 'smoke', 8, { cx: 270, cy: 130, z: 0.9 }],
  ['他站在那里。罗得呢', 'smoke', 6, { cx: 120, cy: 138, z: 2.2 }],
  ['罗得没有在琐珥住下来', 'climb', 8, { cx: 210, cy: 150, z: 1 }],
  ['他们住进一个山洞', 'cave', 6, { cx: 236, cy: 176, z: 1.4 }],
  ['从前，他站在高处', 'greenAsh', 7, { cx: 190, cy: 146, z: 1 }],
  ['我们的父亲老了', 'cave', 6, { cx: 130, cy: 160, z: 1.5 }],
  ['她们让父亲喝了酒', 'caveNight', 8, { lamp: 0, cx: 220, cy: 130, z: 0.75 }],
  ['两个女儿各生了一个儿子', 'caveDay', 7, { cx: 150, cy: 166, z: 1.35 }],
  ['山的另一边，亚伯拉罕拆了帐篷', 'south', 8, { cx: 210, cy: 156, z: 1 }],
]);

const F = FOLK;
/** 两个使者：普通赶路人的样子，和第 18 章的 guest2、guest3 是同两位 */
const MORE = {
  angel: { ...F.man, top: '#9c8a74', cloth: '#9c8a74', shade: '#7c6c58', sash: '#d8c79a', wrap: '#cbb896', band: '#5f5040' },
  angel2: { ...F.man, top: '#7f8f94', cloth: '#7f8f94', shade: '#637277', sash: '#d8c79a', wrap: '#c9d0cc', band: '#56666b' },
  wife: { ...F.woman2, cloth: '#8a6a9a', top: '#8a6a9a', shade: '#6d507c', sash: '#e9d3a0', wrap: '#cdb8d8', band: '#6d507c' },
  girl1: { ...F.woman, cloth: '#c98a5a', top: '#c98a5a', shade: '#a56c40', sash: '#f0e0b8', wrap: '#ecc9a0', band: '#a56c40' },
  girl2: { ...F.woman, cloth: '#6f9f8a', top: '#6f9f8a', shade: '#547f6c', sash: '#f0e0b8', wrap: '#bfdccc', band: '#547f6c' },
  lotold: { ...F.lot, hair: '#cfc8ba', beard: 1 },
  mob1: { ...F.man, cloth: '#7a5a48', top: '#7a5a48', shade: '#5f4436', sash: '#3f2f28' }, mob2: { ...F.man2, cloth: '#6a6a58', top: '#6a6a58', shade: '#525244', sash: '#3f352c' }, mob3: { ...F.brother2, cloth: '#6a4a58', top: '#6a4a58', shade: '#523845', sash: '#a8843f' },
};
const MOB = ['mob1', 'mob2', 'mob3', 'elder'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, camel, sheep, blaze, oil, tent, palm, dust, ridge, stars, staff, wash } = S;
  const veil = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  const loaf = (x, y, k = 1) => { oval(x, y, 11 * k, 4.6 * k, '#c98f4a'); oval(x, y - 1.4 * k, 9 * k, 3.2 * k, '#e2b06a'); };
  const bowl = (x, y, k = 1, c = '#b06a40') => { poly([[x - 11 * k, y], [x + 11 * k, y], [x + 6 * k, y + 8 * k], [x - 6 * k, y + 8 * k]], c); limb([[x - 11 * k, y], [x + 11 * k, y]], '#e2b478', 2 * k); };
  const shadow = (x, y, w = 16) => oval(x, y + 1, w, 3.2, 'rgba(40,24,34,.22)');
  const wallMarks = (x0, y0, w, h, n, c = 'rgba(70,44,34,.2)') => { for (let i = 0; i < n; i++) box(x0 + RN[i + 7] * w, y0 + RN[i + 77] * h, 22, 3, c, 1); };
  /** 从天上斜着掉下来的火：x0–x1 之间，落到 y1 */
  const fireRain = (x0, x1, y1, now, a = 1, n = 40, k = 1) => { for (let i = 0; i < n; i++) { const u = (((RN[i] + now * (0.35 + RN[i + 60] * 0.3)) % 1) + 1) % 1, x = x0 + RN[i + 120] * (x1 - x0) - u * 26, y = lerp(-170, y1, u); limb([[x + 9 * k, y - 34 * k], [x, y]], `rgba(255,170,80,${0.45 * a})`, 3.4 * k); limb([[x + 3 * k, y - 12 * k], [x, y]], `rgba(255,236,170,${0.95 * a})`, 3 * k); } };
  /** 往上冒的烟 */
  const plume = (x, y, w, h, now, a, c = '92,82,92') => { const q = g.createLinearGradient(0, y, 0, y - h); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.55, `rgba(${c},${a * 0.8})`); q.addColorStop(1, `rgba(${c},0)`); g.beginPath(); for (let i = 0; i < 22; i++) { const u = (((i / 22 + now * 0.03) % 1) + 1) % 1, m = w * (0.45 + u * 1.3) * (0.82 + RN[i + 200] * 0.4), px = x + Math.sin(u * 6 + now * 0.25 + x) * 9 * u + u * 30 + (RN[i + 230] - 0.5) * w * 0.7, py = y - u * h; g.moveTo(px + m, py); g.ellipse(px, py, m, m * 0.86, 0, 0, Math.PI * 2); } g.fillStyle = q; g.fill(); };
  const torch = (x, y, now) => { limb([[x, y + 14], [x, y - 12]], '#5a3a28', 3.6); blaze(x, y - 11, 11, 18, now); };
  const armIn = (x, y, u, c, skin) => { if (u < 0.12) return; limb([[x + 30, y + 4], [x + 30 - 22 * u, y]], c, 8); limb([[x + 30 - 22 * u, y], [x + 30 - 32 * u, y - 1]], skin, 6.4); };

  return {
    /** 所多玛的城门，傍晚。罗得坐在门边的石凳上。整幕左右翻过来画，和第 18 章最后一刻同一个方向：城在左，人从右边来 */
    gate({ s, now, p, B }) {
      const v = cam({ ...p, cx: 400 - p.cx }, now), c = p.come, bw = p.bow; sky('dusk', v, now, { sun: [340, 138, 20], hills: ['#8a5f80', '#74506e'] });
      lens(v, 0.8, () => { g.translate(400, 0); g.scale(-1, 1); for (const [x, y, k] of [[330, 130, 1], [400, 124, 1.2], [480, 130, 1], [560, 126, 1.2]]) house(x, y, k, 1, '#6b5060', '#553e50'); });
      lens(v, 1, () => { g.translate(400, 0); g.scale(-1, 1);
        flat(222, '#8a6152'); poly([[-1600, 238], [260, 232], [260, 262], [-1600, 286]], '#a87a62');
        box(232, 84, 1700, 144, '#8f6a5a'); box(232, 78, 1700, 10, '#75534a'); for (let n = 0; n < 40; n++) box(238 + n * 38, 68, 20, 12, '#8f6a5a'); wallMarks(420, 100, 700, 110, 40);
        box(226, 40, 48, 190, '#86625a'); box(360, 40, 48, 190, '#7d5a50'); box(220, 32, 194, 22, '#6b4a46', 2); box(274, 54, 86, 176, '#3f2c3a'); poly([[274, 230], [360, 230], [360, 170], [274, 190]], '#5a4048'); glow(318, 170, 60, 0.35); wallMarks(230, 60, 26, 150, 7);
        box(186, 218, 44, 16, '#a88d6e', 2); box(182, 214, 52, 6, '#c9b08c', 2);
        const x1 = lerp(-90, 118, c), x2 = lerp(-134, 78, c), st = c > 0.02 && c < 0.97 ? now * 6 : null; shadow(x1, 248); shadow(x2, 251);
        person('angel2', x2, 251, { step: st === null ? null : st + 1.4 }); person('angel', x1, 248, { step: st, h1: st === null ? undefined : [18, -48], nod: 0.1 * bw });
        const up = ramp(c, 0.7, 0.95);
        if (bw < 0.04) { shadow(212, 236); person('lot', lerp(210, 196, up), lerp(234, 246, up), { face: -1, sit: 1 - up, seat: 18, nod: c > 0.3 ? 0 : 0.12, h1: up > 0.5 ? [16, -56] : undefined }); }
        else { shadow(182, 248, 26); person('lot', 188, 250, { face: -1, sit: bw, seat: 13, lean: 1.18 * bw, nod: 0.35 * bw, h1: [lerp(16, 46, bw), lerp(-56, -4, bw)], h2: [lerp(8, 40, bw), lerp(-48, -5, bw)] }); }
        dust(262, now, 0.12, '240,190,150');
      });
    },
    /** 从前：两个人站在高处，罗得指着下面的绿地。后来那片地成了灰 */
    green({ now, p }) {
      const v = cam(p, now), a = p.ash; sky(a > 0.5 ? 'dusk' : 'day', v, now, { sun: a > 0.5 ? null : [120, 30, 18], hills: a > 0.5 ? ['#75606e', '#665260'] : ['#8fa0a8', '#7f9488'], y: 170 });
      lens(v, 0.7, () => {
        box(-1600, 164, 3600, 900, a > 0.5 ? '#6b6066' : '#8fb068'); for (let n = 0; n < 26; n++) box(-260 + RN[n] * 900, 168 + RN[n + 40] * 50, 50 + RN[n + 20] * 50, 5, a > 0.5 ? '#7a6e72' : n % 2 ? '#a5c078' : '#7a9f58', 2);
        g.beginPath(); g.moveTo(300, 164); g.bezierCurveTo(230, 180, 390, 190, 300, 206); g.bezierCurveTo(240, 218, 400, 230, 380, 260); g.lineTo(430, 260); g.bezierCurveTo(440, 226, 290, 220, 340, 206); g.bezierCurveTo(420, 190, 262, 180, 308, 164); g.closePath(); g.fillStyle = a > 0.5 ? '#574c56' : '#6fb0c0'; g.fill();
        for (const [x, y, k] of [[250, 188, 0.34], [272, 192, 0.3], [410, 196, 0.36], [434, 200, 0.4], [226, 200, 0.36], [372, 182, 0.28]]) a > 0.5 ? limb([[x, y], [x + 2, y - 60 * k]], '#4a3f46', 3) : palm(x, y, k, now);
        for (const [x, y, k] of [[336, 178, 0.26], [350, 180, 0.32], [366, 177, 0.28], [380, 180, 0.24]]) a > 0.5 ? box(x - 7, y - 5, 14, 5, '#4a3f46', 1) : house(x, y, k);
        if (a > 0.5) { plume(352, 176, 15, 150, now, 0.4, '70,60,70'); plume(270, 190, 11, 120, now + 4, 0.35, '70,60,70'); }
      });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 210], [-80, 214], [90, 224], [190, 238], [226, 262], [250, 330], [300, 900]], a > 0.5 ? '#7a5c54' : '#b98f62'); poly([[190, 238], [226, 262], [250, 330], [300, 900], [230, 900], [204, 300]], a > 0.5 ? '#5f4744' : '#96704a'); rock(30, 232, 0.7);
        if (a > 0.5) { person('lotold', 148, 236, { nod: 0.2, lean: 0.08 }); } else { person('abraham', 92, 232, { h1: [16, -48] }); staff(108, 184, 30, 1); limb([[108, 184], [108, 232]], '#8a5a34', 3); person('lot', 150, 236, { h1: [36, -84], lean: 0.08 }); } });
    },
    /** 城里空空的广场 */
    square({ now, p }) {
      const v = cam(p, now); wash(['#241c48', '#573a66', '#a8605e']); lens(v, 0.2, () => stars(0.5, now));
      lens(v, 0.8, () => { for (const [x, y, k, l] of [[-190, 214, 1.7, 0], [-80, 212, 1.5, 0], [30, 212, 1.7, 0], [128, 210, 1.3, 1], [280, 210, 1.3, 0], [376, 212, 1.7, 0], [492, 212, 1.6, 0], [600, 214, 1.8, 0]]) house(x, y, k, l, '#8a6a70', '#6d5059'); });
      lens(v, 1, () => { flat(212, '#6d505a'); for (let r = 0; r < 5; r++) for (let n = -12; n < 26; n++) box(n * 34 + (r % 2) * 17, 218 + r * 15, 29, 11, 'rgba(30,18,40,.12)', 2); S.well(214, 246, 0.9); jar(262, 252, 0.7, '#8a5040'); poly([[-60, 330], [30, 330], [24, 262], [0, 256]], 'rgba(24,14,36,.35)'); for (let n = 0; n < 5; n++) { const u = (((RN[n] + now * 0.05) % 1) + 1) % 1; oval(-60 + u * 520, 252 + n * 6, 3, 1.6, 'rgba(230,190,150,.5)'); } });
    },
    /** 罗得家里：左边架子，中间席子，右边一扇门。B.p 里 feast / late / dawn 三种样子 */
    room({ s, now, p, B }) {
      const v = cam(p, now), day = B.set === 'roomDawn', late = B.set === 'roomLate', t = p.torch;
      wash(day ? ['#a88070', '#d3a888'] : ['#6a4650', '#a5704f']);
      lens(v, 1, () => {
        const win = day ? '#ffd9a0' : t > 0.05 || late ? `rgb(${Math.round(lerp(40, 232, Math.max(t, late ? 0.7 : 0)))},${Math.round(lerp(36, 116, Math.max(t, late ? 0.7 : 0)))},${Math.round(lerp(78, 56, Math.max(t, late ? 0.7 : 0)))})` : '#28244e';
        wallMarks(-300, 40, 900, 170, 34, 'rgba(60,34,30,.13)'); box(132, 66, 50, 52, '#5d3f38', 3); box(137, 71, 40, 42, win, 2);
        if (t > 0.05 || late) { g.save(); g.beginPath(); g.rect(137, 71, 40, 42); g.clip(); for (let n = 0; n < 4; n++) { const x = 130 + ((((n * 17 + now * 16) % 60) + 60) % 60); oval(x, 104, 6, 7, '#33202c'); box(x - 8, 109, 16, 12, '#33202c', 3); limb([[x + 7, 112], [x + 7, 86]], '#33202c', 2); oval(x + 7, 83, 3, 5, '#ffe2a0'); } g.restore(); glow(157, 92, 70, 0.4 * Math.max(t, 0.6), '255,130,60'); }
        if (day) { glow(157, 92, 100, 0.6, '255,220,160'); poly([[137, 113], [177, 113], [250, 236], [190, 236]], 'rgba(255,226,170,.22)'); } limb([[157, 71], [157, 113]], '#5d3f38', 2.6);
        for (const y of [104, 144]) limb([[30, y], [112, y]], '#6b4636', 5); for (const [x, y] of [[44, 93], [70, 93], [97, 93]]) bowl(x, y, 0.95, '#c08050'); jar(48, 142, 0.72); jar(74, 142, 0.6, '#a8623a'); bowl(100, 133, 0.95);
        flat(222, day ? '#a5785c' : '#7a5244');
        // 门
        const open = day ? 1 : 0; box(322, 112, 66, 114, '#4a2f2a', 2); box(328, 118, 54, 108, open ? '#ffe0ac' : '#634237'); if (!open) { for (const x of [341, 355, 369]) limb([[x, 120], [x, 224]], '#4a3029', 1.8); limb([[326, 166], [384, 166]], '#c39a62', 5); } else { glow(355, 170, 110, 0.55, '255,224,160'); poly([[328, 226], [382, 226], [360, 268], [270, 268]], 'rgba(255,232,180,.3)'); poly([[382, 118], [402, 108], [402, 238], [382, 226]], '#7d5238'); }
        if (!day) { glow(206, 206, 190, 0.45, '255,190,110'); }
        const br = (i) => Math.sin(now * 1.3 + i) * 0.03;
        if (!day && !late) {
          poly([[60, 232], [330, 232], [366, 274], [24, 274]], '#a8503f'); for (let n = 0; n < 9; n++) limb([[72 + n * 31, 234], [40 + n * 39, 272]], '#d99a6a', 1.8);
          person('wife', 48, 238, { h1: [26, -50], h2: [22, -48], nod: 0.12 }); loaf(76, 184, 1); person('girl2', 14, 238, { k: 0.93, nod: 0.12 });
          const alert = t > 0.4; const q = Math.sin(now * 1.2) * 3; person('lot', 132, 246, { sit: 1, seat: 11, legs: 'cross', face: alert ? 1 : 1, nod: alert ? -0.12 : br(1), h1: alert ? [14, -26] : [34, -34 + q] }); if (!alert) loaf(168, 209 + q, 0.9);
          person('angel', 270, 246, { sit: 1, seat: 11, legs: 'cross', face: -1, nod: 0.08 + br(2), h1: [26, -36 - q] }); loaf(242, 207 - q, 0.75); person('angel2', 318, 248, { sit: 1, seat: 11, legs: 'cross', face: -1, nod: br(3) });
          oil(206, 240, 1.1, now); for (const x of [160, 184, 232, 256]) bowl(x, 254, 0.9); for (const [x, y] of [[196, 258], [214, 260], [205, 253]]) loaf(x, y, 0.95);
        } else if (late) {
          oil(206, 246, 1.1, now); bowl(180, 252, 0.9); loaf(232, 254); loaf(224, 250);
          const inn = B.at.startsWith('两个女儿'); person('wife', 92, 240, { nod: 0.15, h1: [16, -64] });
          if (inn) { const sh = Math.sin(now * 9) * 0.8; person('girl2', 318, 244, { k: 0.94, face: 1, lean: 0.12, nod: 0.3, h1: [30, -58 + sh], h2: [26, -52] }); person('girl1', 352, 246, { face: -1, lean: 0.1, nod: 0.28, h1: [28, -60 + sh], h2: [24, -54] }); person('angel', 246, 242, { face: 1 }); }
          else { person('girl2', 30, 242, { k: 0.94, h1: [24, -56] }); person('girl1', 60, 243, { nod: 0.1 }); const pant = Math.sin(now * 5) * 1.4; person('angel', 220, 242, { face: 1, nod: 0.06 }); person('angel2', 256, 244, { face: 1, h1: B.at.startsWith('你在') ? [34, -66 + Math.sin(now * 2) * 2] : undefined }); person('lot', 330, 246, { face: -1, lean: -0.16, nod: B.at.startsWith('你在') ? 0 : 0.2, breath: pant, h1: [12, -58] }); }
        } else {
          person('wife', 60, 242, { face: 1, nod: 0.18, h1: [24, -76] }); person('girl1', 14, 244, { nod: 0.1 }); person('girl2', -16, 244, { k: 0.94, nod: 0.1 });
          const lg = B.at.startsWith('天刚亮'); bowl(140, 250, 0.9); loaf(236, 252); loaf(226, 248); oil(112, 250, 1, now, 0);
          person('lot', 186, 246, { face: lg ? 1 : -1, nod: lg ? 0.04 : 0.24, h1: lg ? undefined : [12, -46] }); person('angel', 268, 244, { face: -1, h1: [34, -66 + Math.sin(now * 2) * 2], lean: 0.08 }); person('angel2', 304, 246, { face: -1, h2: [-30, -62] });
        }
      });
    },
    get roomLate() { return this.room; }, get roomDawn() { return this.room; },
    /** 门外，夜里。整座城的男人拿着火把 */
    door({ s, now, p, B }) {
      const v = cam(p, now), at = (q) => B.at.startsWith(q), goOut = at('罗得走出去'), pull = at('里面伸出手来'), lot = goOut || at('我的弟兄们') || at('外面的人不听') || at('人群挤上来') || pull, bl = p.blind, pr = p.press;
      wash(['#0c0e28', '#1f1b40', '#4a2a3e']); lens(v, 0.12, () => stars(0.9, now));
      lens(v, 0.7, () => { for (const [x, y, k] of [[-190, 206, 1.4], [-90, 204, 1.6], [20, 202, 1.2], [470, 204, 1.5], [580, 206, 1.7]]) house(x, y, k, 0, '#4a3a54', '#382b44'); });
      lens(v, 1, () => {
        flat(220, '#4a3240'); box(104, 34, 312, 196, '#9a6e5a'); box(364, 34, 52, 196, '#7d5548'); box(96, 26, 328, 14, '#6d483e', 2); wallMarks(112, 56, 230, 150, 20); box(140, 84, 34, 34, '#5d3f38', 2); box(144, 88, 26, 26, '#ffc878', 1); limb([[157, 88], [157, 114]], '#5d3f38', 2.4); glow(157, 100, 54, 0.4);
        const op = goOut ? 1 - ramp(s, 1.2, 2.6) : pull ? ramp(s, 0.4, 1.3) * (1 - ramp(s, 4, 5)) : 0, inside = pull && s > 2.4;
        box(224, 116, 68, 114, '#4a2f2a', 2); box(231, 123, 54, 108, '#ffc67a');
        const L = (o) => person('lot', 258, 243, { face: -1, ...o });
        if (op > 0.02) { glow(258, 180, 90, 0.5 * op); g.save(); g.beginPath(); g.rect(231, 123, 54, 112); g.clip(); person('angel', 276, 236, { face: -1, h1: pull ? [26, -66] : undefined }); if (inside) person('lot', 260, 238, { face: -1, lean: -0.15 }); g.restore(); }
        const w = 54 * (1 - op); box(231, 123, w, 108, '#634237'); for (let n = 1; n < 4; n++) if (w > n * 13.5) limb([[231 + n * 13.5, 125], [231 + n * 13.5, 229]], '#4a3029', 1.8); if (w > 20) { box(231, 146, w, 5, '#452c26'); box(231, 200, w, 5, '#452c26'); }
        if (op > 0.02) limb([[231 + w, 124], [231 + w, 230]], '#c39a62', 3);
        if (lot && !inside) { shadow(258, 244); L(goOut ? { h2: [-24, -52] } : pull ? { lean: -0.14, h1: [14, -60], h2: [6, -56] } : at('人群挤上来') ? { lean: -0.12, h1: [20, -76], h2: [14, -72] } : p.plead > 0.3 ? { h1: [30, -64 + Math.sin(now * 2) * 2], h2: [24, -58], lean: 0.06 } : { h1: [18, -62], nod: 0.05 }); if (pull) { const u = ramp(s, 0.7, 1.6); armIn(250, 178, u, '#9c8a74', '#a26a44'); armIn(254, 196, u, '#7f8f94', '#a26a44'); } }
        // 人群：两边围上来
        const side = lerp(-46, 0, p.near), T = [];
        const mob = (i, x, y, f, k, o = {}) => { const jig = Math.sin(now * 3 + i * 1.7) * 2 * (1 - bl), px = lerp(x, f > 0 ? 226 : 296, pr * 0.62) + f * side, who = MOB[i % 4]; shadow(px, y); if (bl > 0.5) { const wob = Math.sin(now * 1.4 + i * 2) * 8; person(who, px + wob, y, { k, face: i % 3 === 1 ? -f : f, nod: 0.2, lean: 0.14, h1: [34, -62 + Math.sin(now * 2 + i) * 6], h2: [30, -50 - Math.sin(now * 2.2 + i) * 6] }); } else { const tq = i % 2 === 0; person(who, px, y + jig * 0.3, { k, face: f, lean: 0.06 + 0.1 * pr, h1: tq ? [18, -92 + jig] : [32, -72 + jig * 2], h2: pr > 0.5 ? [30, -64] : undefined }); if (tq) T.push([px + f * 18 * k, y - 94 * k + jig]); } };
        mob(0, 34, 236, 1, 0.94); mob(1, 82, 240, 1, 0.97); mob(3, 128, 240, 1, 0.95); mob(2, 176, 246, 1, 1); mob(5, 336, 244, -1, 0.98); mob(4, 386, 240, -1, 0.96); mob(7, 436, 238, -1, 0.95); mob(6, 484, 240, -1, 0.95);
        if (v.z < 1.4) { mob(8, -20, 240, 1, 0.95); mob(9, -66, 244, 1, 0.98); mob(10, 530, 242, -1, 0.97); }
        for (const [x, y] of T) torch(x, y, now);
        if (bl > 0.5) for (const x of [70, 208, 316, 420]) { limb([[x - 12, 262], [x + 12, 259]], '#5a3a28', 3.6); blaze(x + 14, 261, 12, 10, now); }
      });
    },
    /** 女婿家门口；后来他一个人走回去 */
    inlaw({ s, now, p, B }) {
      const v = cam(p, now), w = B.p.walk; wash(['#0b0f2c', '#1a2350', '#34305e']); lens(v, 0.12, () => { stars(1, now); glow(90, 40, 80, 0.5, '200,215,255'); oval(90, 40, 12, 12, '#f1ecd8'); });
      lens(v, 0.75, () => { for (const [x, y, k] of [[-240, 210, 1.5], [-140, 208, 1.3], [-50, 210, 1.6], [56, 208, 1.4], [420, 210, 1.5], [520, 208, 1.4]]) house(x, y, k, 0, '#4b4468', '#3a3454'); });
      lens(v, 1, () => {
        flat(222, '#3c3556'); box(236, 60, 190, 172, '#6b5a78'); box(228, 52, 206, 13, '#514263', 2); wallMarks(330, 80, 80, 130, 8, 'rgba(20,14,40,.2)'); const open = w ? 1 - ramp(s, 0.2, 1.2) : p.call > 0.05 ? 1 : ramp(s, 2.4, 3.4);
        box(262, 122, 60, 110, '#3a2b44', 2); box(267, 127, 50, 105, '#ffc67a'); if (open > 0.05) { glow(290, 180, 96, 0.5 * open); g.save(); g.beginPath(); g.rect(267, 127, 50, 108); g.clip(); const lf = Math.sin(now * 7) * 0.03; person('brother', 284, 236, { face: -1, k: 0.98, nod: -0.1 + lf, lean: -0.08, h1: [10, -46] }); person('brother2', 312, 236, { face: -1, k: 0.98, nod: lf, h1: [22, -80] }); g.restore(); poly([[267, 232], [317, 232], [270, 268], [180, 268]], `rgba(255,206,130,${0.25 * open})`); }
        box(267, 127, 50 * (1 - open), 105, '#5f4350');
        const run = !w && p.call < 0.05, x = w ? lerp(212, 40, cl(s / 6.6)) : run ? lerp(60, 226, ramp(s, 0, 1.8)) : 222, mv = w || (run && s < 1.7); shadow(x, 246);
        person('lot', x, 246, { face: w ? -1 : 1, step: mv ? now * (w ? 4.4 : 8) : null, nod: w ? 0.3 : 0, lean: run && s < 1.7 ? 0.2 : 0.06, h1: w ? undefined : p.call > 0.3 ? [34, -78 + Math.sin(now * 5) * 4] : s > 1.8 ? [36, -72 + Math.sin(now * 14) * 3] : undefined, h2: p.call > 0.3 && !w ? [24, -80 - Math.sin(now * 5) * 4] : undefined });
      });
    },
    /** 被拉着手带出城 */
    lead({ s, now, p }) {
      const m = lerp(-40, 60, cl(s / 8)), v = cam({ ...p, cx: p.cx + m * 0.7 }, now); sky('dawn', v, now, { sun: [330, 150, 16], hills: ['#8f7090', '#785c7c'] });
      lens(v, 0.85, () => { for (const [x, y, k] of [[-120, 130, 1.1], [-40, 126, 1.3], [40, 132, 1]]) house(x, y, k, 0, '#c39a80', '#a07a66'); });
      lens(v, 1, () => {
        flat(222, '#b08468'); poly([[90, 232], [1900, 236], [1900, 270], [90, 262]], '#cfa47e'); box(-1600, 84, 1650, 146, '#c79a80'); box(-1600, 78, 1650, 10, '#a87b66'); box(126, 40, 46, 192, '#bb8d72'); box(-2, 40, 46, 192, '#d3a688'); box(-10, 32, 190, 22, '#b98a6d', 2); box(44, 54, 82, 178, '#ecc59a'); bush(420, 232, 0.8, '#8a8a5c'); rock(520, 236, 0.8);
        const st = now * 5.4, y = 246, X = (d) => 200 + d + m, hy = -52, P = [['angel', 96], ['lot', 56], ['wife', 16], ['angel2', -24], ['girl1', -64], ['girl2', -104]];
        P.forEach(([w, d], i) => { shadow(X(d), y); person(w, X(d), y, { step: st + i * 1.3, lean: w === 'lot' ? -0.12 : w[0] === 'a' ? 0.12 : 0.03, nod: w === 'lot' ? 0.16 : 0.05, h1: i ? [20, hy] : [16, -42], h2: i < 5 ? [-20, hy] : undefined }); }); dust(256, now, 0.18, '250,220,180');
      });
    },
    /** 城外：左边远处是城，右边是高山，山脚前面一座小城 */
    plain({ now, p, B }) {
      const v = cam(p, now); wash(['#3a3f6c', '#94688a', '#f0a878', '#f9d9a0']); lens(v, 0.12, () => stars(0.25, now));
      lens(v, 0.6, () => { poly([[230, 900], [230, 214], [290, 176], [330, 120], [372, 136], [420, 48], [452, 70], [500, 6], [560, 60], [640, 20], [1900, -30], [1900, 900]], '#7a5a78'); poly([[330, 120], [352, 128], [340, 214], [300, 214]], '#8f6c86'); poly([[500, 6], [530, 34], [500, 150], [470, 214], [440, 214]], '#8f6c86'); poly([[-1500, 900], [-1500, 200], [1900, 200], [1900, 900]], '#a87c6a'); for (const [x, k] of [[-70, 0.5], [-44, 0.62], [-14, 0.54], [14, 0.66], [42, 0.5], [-98, 0.44]]) house(x, 206, k, 0, '#a07a7a', '#836066'); });
      lens(v, 1, () => {
        flat(218, '#b98a6a'); poly([[120, 262], [200, 264], [360, 226], [410, 214], [400, 213], [330, 222]], '#d9b086'); for (const [x, y, k] of [[352, 214, 0.3], [366, 212, 0.38], [384, 213, 0.32], [398, 214, 0.36], [414, 213, 0.28]]) house(x, y, k); bush(40, 232, 0.6, '#8f8a5c'); bush(330, 252, 0.6, '#8f8a5c');
        const pt = B.p.point, ak = p.ask, look = B.at.startsWith('罗得抬头'); for (const x of [66, 94, 134, 178, 242, 282]) shadow(x, 247);
        person('girl2', 66, 246, { k: 0.94, h1: [22, -56] }); person('girl1', 94, 247, { nod: 0.06 }); person('wife', 134, 246, { face: look ? -1 : 1, nod: 0.08 }); person('angel2', 282, 246, { face: -1 });
        person('angel', 242, 247, { face: -1, h2: pt > 0.5 ? [-36, -90] : undefined, h1: pt > 0.5 ? [16, -56] : [12, -44] }); person('lot', 178, 248, { nod: look ? -0.28 : 0.02, h1: ak > 0.7 ? [38, -72] : ak > 0.2 ? [28, -58] : [14, -50], lean: ak * 0.08 });
      });
    },
    /** 跑：人在画面中间，地往后退 */
    run({ now, p }) {
      const v = cam(p, now), W = 980, X = (x, d) => ((((x - now * 120 * d) % W) + W) % W) - 330; sky('dawn', v, now, { sun: [330, lerp(172, 140, p.sun), 18], hills: ['#a07890', '#84607a'] });
      lens(v, 0.7, () => { for (const [x, k] of [[60, 0.8], [420, 1], [760, 0.7]]) bush(X(x, 0.4), 218, k, '#8a7f5a'); });
      lens(v, 1, () => { flat(220, '#b08460'); poly([[-1600, 234], [2000, 234], [2000, 264], [-1600, 264]], '#d3aa7c'); for (let n = 0; n < 14; n++) { const x = X(n * 70, 1); n % 3 ? oval(x, 270 + (n % 4) * 9, 14, 2.6, '#9a704a') : rock(x, 230, 0.5); }
        const q = now * 11; [['wife', 74, 0], ['girl2', 142, 1.4], ['girl1', 196, 2.7], ['lot', 262, 4]].forEach(([w, x, o]) => { shadow(x, 248); person(w, x + Math.sin(now * 1.3 + o) * 4, 248, { step: q + o, lean: 0.24, h1: [20 + Math.sin(q + o) * 10, -56], h2: [8 - Math.sin(q + o) * 10, -52] }); for (let n = 0; n < 3; n++) { const u = (((now * 1.6 + n / 3 + o) % 1) + 1) % 1; oval(x - 16 - u * 26, 248 - u * 9, 4 + u * 8, 3 + u * 4, `rgba(244,214,170,${0.45 * (1 - u)})`); } }); });
    },
    /** 火从天上落在平原上的城里 */
    rain({ now, p }) {
      const v = cam(p, now), d = p.down; wash(['#1a0c1a', '#5a1f24', '#b84a2c', '#f0924a']); lens(v, 0.4, () => ridge(196, 20, '#4a2230', 0.012, 2));
      lens(v, 0.9, () => {
        box(-1600, 200, 3600, 900, '#3f1f28'); glow(190, 200, 260, 0.6, '255,150,70'); glow(440, 196, 130, 0.5, '255,150,70'); fireRain(-240, 700, 206, now, 1, 60, 1);
        const H = [[60, 0.8], [96, 1], [134, 1.2], [176, 1.35], [220, 1.2], [260, 1.05], [298, 0.8], [400, 0.55], [426, 0.7], [454, 0.6], [482, 0.5]]; g.save(); g.beginPath(); g.rect(-900, -400, 2600, 614); g.clip(); H.forEach(([x, k], i) => { const u = ramp(d, i * 0.05, 0.45 + i * 0.05); put(x, 212 + u * 78 * k, k, () => { box(-34, -52, 68, 52, '#5a2c30'); box(12, -52, 22, 52, '#48222a'); box(-38, -58, 76, 8, '#7a3a34', 1); box(-10, -30, 18, 30, '#ff9a4a', 2); }, (i % 2 ? 0.12 : -0.12) * u); }); g.restore();
        H.forEach(([x, k], i) => { if (i % 2 === 0 || d > 0.5) blaze(x, 214, 34 * k, (30 + 26 * d) * k, now + i); }); plume(180, 190, 30, 260, now, 0.5, '42,20,30'); plume(440, 196, 20, 220, now + 5, 0.45, '42,20,30');
      });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 262], [-60, 256], [160, 268], [420, 258], [1900, 264], [1900, 900]], '#26131f'); fireRain(-300, 760, 262, now * 1.2, 0.8, 14, 1.8); });
    },
    /** 琐珥边上的路：右边是小城，左边远处是所多玛 */
    zoar({ s, now, p, B }) {
      const v = cam(p, now), f = B.set === 'zoarFire' ? 1 : 0, sl = p.salt; if (f) { wash(['#2a1226', '#7a2b2c', '#d9683a', '#f4a850']); } else sky('dawn', v, now, { sun: [196, 96, 20], hills: null });
      lens(v, 0.6, () => { poly([[250, 900], [250, 210], [320, 160], [372, 100], [430, 120], [500, 40], [600, 76], [1900, 0], [1900, 900]], f ? '#6a3440' : '#a07890'); box(-1600, 200, 3600, 900, f ? '#6d3634' : '#b08468'); for (const [x, k] of [[-150, 0.6], [-116, 0.76], [-78, 0.86], [-40, 0.7], [-6, 0.56]]) house(x, 206, k, 0, f ? '#4a2228' : '#c39a80', f ? '#3a1a22' : '#a07a66'); if (f) { glow(-80, 190, 230, 0.75, '255,170,80'); fireRain(-330, 110, 204, now, 1, 44, 0.9); for (const x of [-140, -96, -52, -10]) blaze(x, 208, 30, 34, now + x); plume(-80, 170, 22, 230, now, 0.45, '50,24,34'); } });
      lens(v, 1, () => {
        flat(220, f ? '#8a4a3c' : '#c39a70'); poly([[-1600, 234], [2000, 234], [2000, 264], [-1600, 264]], f ? '#b56a4a' : '#dcb88a'); for (let n = 0; n < 16; n++) oval(-260 + RN[n] * 960, 272 + RN[n + 9] * 40, 12, 2.4, 'rgba(60,24,30,.2)');
        const hc = f ? ['#c98a64', '#8f5748'] : ['#d8bd92', '#b99b70']; for (const [x, y, k] of [[372, 230, 1.35], [462, 228, 1.2], [548, 230, 1.4], [640, 228, 1.2]]) house(x, y, k, 0, ...hc);
        const go = f ? 0 : 1 - ramp(s, 1.6, 4), x = (a, b) => (f ? a : lerp(b, a, ramp(s, 0, 4))), st = f || go < 0.05 ? null : now * 9, Sh = (q) => { g.moveTo(q - 7, 249); g.lineTo(q + 112, 260); g.lineTo(q + 112, 269); g.lineTo(q + 9, 254); g.closePath(); g.moveTo(q + 126, 265); g.ellipse(q + 115, 265, 11, 5.4, 0, 0, Math.PI * 2); };
        const lx = x(302, 200), a1 = x(256, 152), a2 = x(222, 112), wx = x(84, 20); const sh = [lx, a1, a2, wx].filter((q, i) => i < 3 || sl < 0.5); if (f) { g.beginPath(); sh.forEach(Sh); g.fillStyle = 'rgba(50,14,28,.45)'; g.fill(); } else sh.forEach((q) => shadow(q, 249));
        const mv = f && B.at.startsWith('他听见') ? now * 7 : st, tr = f ? Math.sin(now * 17) * 0.6 : 0;
        if (sl > 0.01) {
          // 盐从脚下往上长，盖住她
          const top = 250 - 122 * ramp(sl, 0, 0.9), pill = () => { poly([[wx - 24, 250], [wx - 17, 214], [wx - 19, 178], [wx - 13, 160], [wx - 12, 138], [wx - 3, 128], [wx + 7, 131], [wx + 12, 148], [wx + 17, 166], [wx + 16, 200], [wx + 23, 250]], '#f3ede2'); poly([[wx + 3, 250], [wx + 5, 190], [wx + 2, 160], [wx + 7, 131], [wx + 12, 148], [wx + 17, 166], [wx + 16, 200], [wx + 23, 250]], '#cfc4bf'); for (let n = 0; n < 12; n++) { const y = 240 - n * 8.6; poly([[wx - 12 + RN[n] * 18, y], [wx - 8 + RN[n] * 18, y - 6], [wx - 3 + RN[n] * 18, y - 1]], n % 2 ? '#ffffff' : '#ddd2cb'); } limb([[wx - 23, 249], [wx - 17, 214], [wx - 19, 178], [wx - 13, 160], [wx - 12, 138], [wx - 3, 129]], '#ffc98a', 2.4); };
          if (sl < 0.95) person('wife', wx, 249, { face: -1 }); g.save(); g.beginPath(); g.rect(wx - 60, top, 120, 300); g.clip(); pill(); g.restore(); oval(wx, 251, 30, 5, '#efe6da'); for (let n = 0; n < 18; n++) { const u = (((RN[n] + now * 0.2) % 1) + 1) % 1; oval(wx - 26 + RN[n + 30] * 52, 250 - u * 120, 1.5, 1.5, `rgba(255,250,240,${0.8 * Math.sin(Math.PI * u) * (1 - ramp(sl, 0.8, 1) * 0.6)})`); }
        } else person('wife', wx, 249, { face: f && p.turn > 0.5 ? -1 : 1, step: st, lean: st ? 0.2 : 0, h1: p.turn > 0.5 ? [14, -62] : undefined });
        person('girl2', a2, 249, { k: 0.95, step: mv === null ? null : mv + 1, lean: 0.12, nod: 0.12, h1: [22, -56] }); person('girl1', a1, 249, { step: mv === null ? null : mv + 2.6, lean: 0.12, nod: 0.12, h1: [24, -54] });
        person('lot', lx, 249, { step: st, lean: f ? 0.04 : 0.1, nod: f ? 0.42 : 0, h1: f ? [12, -46 + tr] : [22, -56], h2: f ? [8, -44 - tr] : undefined });
      });
    },
    get zoarFire() { return this.zoar; },
    /** 亚伯拉罕站在高处，平原上只有烟 */
    smoke({ now, p }) {
      const v = cam(p, now); wash(['#3f4468', '#8f6a80', '#d99a80', '#e9c39a']); lens(v, 0.2, () => { glow(330, 90, 130, 0.45, '255,190,140'); oval(330, 90, 15, 15, '#ffd9b0'); });
      lens(v, 0.4, () => ridge(168, 18, '#7f6078', 0.012, 2));
      lens(v, 0.75, () => { box(-1600, 172, 3600, 900, '#6d5560'); for (let n = 0; n < 20; n++) box(-200 + RN[n] * 900, 178 + RN[n + 30] * 60, 60, 4, '#5f4854', 2); for (const [x, y, w, h] of [[246, 196, 17, 210], [312, 190, 24, 250], [372, 200, 18, 220], [452, 192, 15, 200], [180, 188, 12, 180]]) { oval(x, y, w * 1.4, 4, '#3f2e3c'); glow(x, y, w * 2, 0.4, '255,130,70'); plume(x, y, w, h, now + x, 0.6, '74,62,76'); } });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 200], [-60, 214], [110, 236], [170, 246], [206, 280], [230, 900]], '#a5745a'); poly([[170, 246], [206, 280], [230, 900], [180, 900], [172, 300]], '#80564a'); tent(-40, 226, 0.7); S.bush(24, 236, 0.7, '#8a8558'); shadow(120, 240); person('abraham', 120, 240, { lean: 0.07, nod: 0.08, h1: [20, -52] }); limb([[140, 176], [140, 243]], '#7a4f34', 3.2); });
    },
    /** 往山上走 */
    climb({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a5a70', '#6a4c62'] }); lens(v, 0.45, () => { plume(-20, 200, 16, 200, now, 0.45, '64,46,62'); plume(50, 204, 11, 160, now + 4, 0.4, '64,46,62'); });
      const Y = (x) => 250 - (x + 40) * 0.34; lens(v, 0.7, () => poly([[120, 900], [180, 190], [260, 90], [310, 110], [380, 10], [470, 60], [1900, -80], [1900, 900]], '#5f465e'));
      lens(v, 1, () => { poly([[-1500, 900], [-1500, Y(-60) + 6], [-60, Y(-60)], [700, Y(700)], [1900, Y(700) - 40], [1900, 900]], '#8a6058'); poly([[-60, Y(-60) + 14], [700, Y(700) + 14], [700, Y(700) + 30], [-60, Y(-60) + 34]], '#a87a68'); for (const [x, k] of [[24, 0.7], [330, 1.1], [410, 0.8], [-40, 0.5]]) rock(x, Y(x) + 4, k, '#8f7474', '#6d5660'); const q = lerp(110, 250, cl(s / 8)); [['girl2', -86, 1], ['girl1', -46, 2.3], ['lot', 0, 0]].forEach(([w, d, o]) => person(w, q + d, Y(q + d) + 14, { step: now * 4.6 + o, lean: 0.2, nod: 0.12, h1: w === 'lot' ? [22, -52] : undefined })); limb([[q + 22, Y(q) - 48], [q + 24, Y(q + 24) + 14]], '#7a4f34', 3); });
    },
    /** 山洞 */
    cave({ now, p, B }) {
      const v = cam(p, now), n = B.set === 'caveNight', day = B.set === 'caveDay'; if (n) sky('night', v, now, { sun: [70, 30, 13], hills: ['#2c3160', '#222650'] }); else sky(day ? 'day' : 'dusk', v, now, { sun: day ? [60, 40, 16] : null, hills: day ? ['#9a93a0', '#8a8088'] : ['#7a5a70', '#6a4c62'] });
      const c = n ? ['#2f2c4c', '#26233f', '#1b1930', '#383456'] : day ? ['#a88a74', '#927462', '#4a3a40', '#b79a80'] : ['#7d5c5c', '#694a50', '#2f2230', '#8a6660'], lit = p.lamp;
      lens(v, 1, () => {
        flat(226, c[3]); poly([[60, 232], [110, 170], [140, 96], [190, 60], [240, 10], [320, -10], [420, -60], [600, -90], [1900, -120], [1900, 232]], c[0]); poly([[140, 96], [190, 60], [186, 120], [150, 180], [110, 170]], c[1]); poly([[330, 40], [420, -60], [440, 40], [400, 110]], c[1]); for (let k = 0; k < 9; k++) limb([[380 + RN[k] * 300, 60 + RN[k + 9] * 120], [410 + RN[k] * 300, 54 + RN[k + 9] * 120]], c[1], 4);
        const mouth = (q) => { g.beginPath(); g.moveTo(218 + q, 234); g.bezierCurveTo(212 + q, 150, 236 + q, 112, 284, 108); g.bezierCurveTo(330 - q, 106, 352 - q, 160, 348 - q, 234); g.closePath(); }; mouth(-7); g.fillStyle = c[1]; g.fill(); mouth(0); g.fillStyle = c[2]; g.fill();
        if (lit > 0.02) { g.save(); mouth(0); g.clip(); glow(284, 214, 120, 0.8 * lit, '255,180,100'); g.restore(); glow(284, 220, 90, 0.35 * lit); }
        if (!n && !day) person('lotold', 306, 238, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.32, lean: 0.18 });
        if (day) person('lotold', 296, 238, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.34, lean: 0.2 });
        if (!day) oil(266, 236, 1.1, now, lit); rock(200, 240, 0.8, c[0], c[1]); rock(372, 242, 1.1, c[0], c[1]); bush(30, 238, 0.8, n ? '#2f3c4c' : '#7a7a56');
        if (!n && !day) { const far = B.at.startsWith('我们的父亲'); person('girl1', far ? 118 : 172, 244, { face: far ? 1 : 1, h1: far ? [22, -60 + Math.sin(now * 2) * 2] : undefined, lean: 0.05 }); person('girl2', far ? 160 : 140, 245, { k: 0.95, face: far ? -1 : 1, nod: 0.12 }); }
        if (day) { const babe = (x, y, f, col) => { put(x, y, 1, () => { oval(0, 0, 13, 7.4, col, -0.2 * f); oval(9 * f, -4, 5, 5, '#b57c55'); }); }; const r = Math.sin(now * 1.4) * 1.4; person('girl1', 112, 244, { h1: [20, -56 + r], h2: [14, -52 + r], nod: 0.32 }); babe(126, 184 + r, 1, '#efe4c8'); person('girl2', 172, 245, { k: 0.96, face: -1, h1: [20, -56 - r], h2: [14, -52 - r], nod: 0.32 }); babe(158, 188 - r, -1, '#e3d0b0'); }
      });
    },
    get caveNight() { return this.cave; }, get caveDay() { return this.cave; }, get greenAsh() { return this.green; },
    /** 亚伯拉罕往南走 */
    south({ now, p }) {
      const v = cam(p, now), W = 980, X = (x, d) => ((((x - now * 26 * d) % W) + W) % W) - 330; sky('dawn', v, now, { sun: [310, 70, 17], hills: ['#a98a8a', '#94757a'] });
      lens(v, 0.7, () => { for (const [x, k] of [[80, 0.8], [430, 1], [760, 0.7]]) bush(X(x, 0.4), 218, k, '#8f8a5c'); });
      lens(v, 1, () => { flat(220, '#c79a70'); poly([[-1600, 236], [2000, 236], [2000, 262], [-1600, 262]], '#dcb88c'); for (let n = 0; n < 14; n++) { const x = X(n * 70, 1); n % 3 ? oval(x, 270 + (n % 4) * 9, 12, 2.8, '#ad8258') : rock(x, 232, 0.5); }
        const st = now * 5; camel(66, 246, 1, now, { load: 1, go: 1 }); person('sarah', 176, 246, { step: st + 1.4, k: 0.97 }); person('abraham', 240, 247, { step: st, lean: 0.08, h1: [22, -52] }); limb([[262, 190], [262, 249]], '#7a4f34', 3.2); for (const [x, k] of [[-20, 0.9], [-60, 1], [-104, 0.9]]) sheep(x, 252, k, now); dust(256, now, 0.18, '250,224,180'); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
