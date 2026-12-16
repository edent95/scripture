// 从 door-80-app src/film/ch2/index.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { FAR, inside } from '../ch1/street.js';
import { room } from '../ch1/kitchen.js';
import { SKIN } from '../kit.js';
import { chapter, go, part } from '../shots.js';
import { calendar, court, deathSit, drawer, ease, elephant, horse, lampRow, lerp, mix, plain, ramp, road, seeded, sheet, stove, van } from '../props.js';

// 第二章。每个镜头放在讲到那件事的段落上；怎么写见 ../shots.js
const stand = { wx: 196, wy: 92, sit: 0 }, D = { x: 418, y: 742, k: 1.22, bow: 0 };
const WIDE = [0, 250, 400, 490], PORCH = [70, 455, 320, 280], SEATS = [40, 440, 300, 220];
/** 台阶上坐着三个人 */
const three = (k, c, now, o = {}, d = {}) => court(k, c, now, { wx: 100, px: 0, zoom: 1, ...o }, () => deathSit(k, c, 182, 612, d));
/** 亮着的那扇窗，里面是厨房的颜色 */
const litWindow = (k, a) => { if (a <= 0) return; k.glow(66, 452, 120, 0.7 * a, '255,214,140'); k.fade(a, () => { k.arch(40, 411, 46, 63, '#3f7f7c'); k.box(40, 456, 46, 18, '#b56f4c'); k.glow(58, 440, 34, 0.8, '255,226,150'); k.line([[63, 414], [63, 474]], '#2c2350', 3); }); };
const inner = (k) => k.box(-400, -300, 1200, 1400, '#0a0818');
const sparks = (k, x, y, t, n = 26) => { const r = seeded(6); for (let i = 0; i < n; i++) { const a = r() * 6.28, v = 40 + r() * 130; k.fade(1 - t, () => k.dot(x + Math.cos(a) * v * ease(t), y + Math.sin(a) * v * ease(t), 1.5 + r() * 2.5, '#ffe9b8')); } };
const shop = (k, c, now, o) => inside(k, c, { cam: 0, wx: 284, walk: 0, look: -1, dust: 0, klook: 0, sew: 0, point: 0, ...o }, now);
const rainy = (k, now, rain = 0.7) => road(k, now, { rain });
const dadOut = (c, x, o = {}) => c.dad(x, 730, { turn: 1, cup: 0, bare: 1, ...o });
const table = (k) => { k.box(60, 600, 270, 16, '#a8785a', 4); k.box(84, 616, 12, 110, '#8f6348'); k.box(294, 616, 12, 110, '#8f6348'); };
const plates = (k, left) => { k.shape(() => k.g.ellipse(195, 596, 46, 8, 0, 0, 7), '#fbf5ea'); if (left) k.shape(() => k.g.ellipse(195, 592, 34 * left, 6, 0, 0, 7), '#f3c75a'); for (const x of [118, 272]) { k.shape(() => { k.g.moveTo(x - 17, 580); k.g.lineTo(x + 17, 580); k.g.quadraticCurveTo(x + 13, 600, x, 600); k.g.quadraticCurveTo(x - 13, 600, x - 17, 580); }, '#e9e4f5'); k.shape(() => k.g.ellipse(x, 580, 17, 4, 0, 0, 7), '#ffffff'); } };
const dinner = (k, c, s, o = {}) => { room(k, s, { off: true, night: 0.12 }); c.dad(292, 704, { turn: 1, cup: 0, look: o.look ?? -0.4, stop: o.stop ?? 0 }); c.wei(98, 700, { look: 1, arm: o.arm ?? 0 }); table(k); plates(k, o.left ?? 1); k.line([[270, 576], [284, 546]], '#8a5a3c', 3); };

export const { film: CH2, beats: BEATS2 } = chapter([
  [
    { at: { zh: '死神看着林未，看了很久', en: 'Death looked at Wei for a long time' }, dur: 2, view: [60, 420, 330, 310], draw: (k, c, s, now) => court(k, c, now, { ...stand, white: 0.65, lamps: 0, lit: 0, warm: 0, look: 1, death: { ...D, nod: 0.3 * ramp(s, 0.4, 1.4) } }) },
    { at: { zh: '他一开口，台阶上的颜色就回来了', en: 'As he spoke, the colour came back' }, flow: 1, dur: 4, view: WIDE, wide: 1100, draw: (k, c, s, now) => court(k, c, now, { ...stand, white: 0.65 * (1 - ramp(s, 0.2, 2.6)), lamps: 3 * ramp(s, 1, 3), lit: 10 * ramp(s, 1.4, 3.8), warm: ramp(s, 1.8, 3.2), look: 1, death: { ...D, nod: 0.3 * (1 - s / 4) } }) },
    { at: { zh: '死神的肩膀垂下来一点', en: 'Death’s shoulders dropped a little' }, flow: 1, dur: 2.2, view: [150, 455, 250, 270], draw: (k, c, s, now) => court(k, c, now, { ...stand, look: 1, boy: { look: 0.5 }, death: { ...D, bow: 0.42 * ramp(s, 0.2, 1.8) } }) },
  ],
  [
    { at: { zh: '「选许多牲畜、大象、黄金和马吧。」', en: '“Many cattle, elephants, gold and horses,”' }, dur: 2, view: PORCH, draw: (k, c, s, now) => court(k, c, now, { look: 1, boy: { look: 0.4 }, death: { ...D, nod: Math.sin(Math.PI * part(s, 0.3, 1.5)) } }) },
    { at: { zh: '平地上起了雾', en: 'A mist came up on the plain' }, dur: 7, view: [0, 430, 390, 300], draw(k, c, s, now) {
      plain(k, now, { fog: 1, warm: 0.7 * ramp(s, 0, 3) }); const t = Math.min(s, 7);
      for (const i of [0, 1, 2]) k.fade(ramp(s, 0.3 + i, 2 + i), () => horse(k, 560 + i * 92 - t * 44, 668, 0.95, t < 7 ? t : 0, ['#8a5a44', '#c9b8a4', '#5c4038'][i]));
      for (const i of [0, 1]) k.fade(ramp(s, 0.2 + i * 1.4, 2 + i * 1.4), () => elephant(k, 430 + i * 220 - t * 34, 716, 1.08, t < 7 ? t : 0));
      k.glow(60, 640, 160, 0.4); k.box(-60, 640, 130, 20, '#4b3f70'); k.box(-60, 660, 160, 80, '#3f3561'); c.boy(40, 648, { look: 0.5 });
    } },
    { at: { zh: '可是林未旁边的一扇窗亮了', en: 'But the window next to Wei lit up' }, dur: 2.4, view: [0, 380, 300, 260], draw: (k, c, s, now) => court(k, c, now, { zoom: 1, px: 0, wx: 128, lit: 0, look: -1.2 * ramp(s, 0.9, 1.6), hug: 0 }, () => litWindow(k, ramp(s, 0.3, 1.2))) },
    { at: { zh: '窗里是她家的厨房', en: 'It was her own kitchen' }, dur: 3, view: [80, 370, 320, 290], draw: (k, c, s, now) => { stove(k, now); c.ahma(206, 704, { look: 1, nod: 0.5 + 0.3 * Math.sin(now * 2.2) }); } },
    { at: { zh: '林未不记得自己是怎么走过去的', en: 'Wei didn’t remember crossing to it' }, flow: 1, dur: 3, view: [-20, 380, 390, 350], draw: (k, c, s, now) => { stove(k, now); c.ahma(206, 704, { look: 1, nod: 0.5 + 0.3 * Math.sin(now * 2.2) }); k.box(-120, 200, 80, 700, '#17122c'); k.glow(-40, 600, 90, 0.5, '214,204,236'); c.wei(lerp(-70, 60, ease(s / 2.4)), 730, { walk: go(s, 0, 2.3), look: 1 }); } },
    { at: { zh: '一样的声音，一样的快慢', en: 'It was the same voice at the same speed' }, flow: 1, dur: 4.5, view: [-10, 340, 400, 400], draw: (k, c, s, now) => {
      stove(k, now, { blank: ramp(s, 1.2, 4.2) }); for (const i of [2, 1]) k.fade(0.28 * ramp(s, 0.2 + i * 0.5, 0.9 + i * 0.5), () => c.ahma(206 - i * 20, 704, { look: 1, nod: 0.5 + 0.3 * Math.sin(now * 2.2) })); c.ahma(206, 704, { look: 1, nod: 0.5 + 0.3 * Math.sin(now * 2.2) }); c.wei(76, 730, { look: 1 });
    } },
    { at: { zh: '林未把脚收回来', en: 'Wei took her foot back' }, dur: 4.5, view: [0, 400, 300, 290], draw: (k, c, s, now) => court(k, c, now, { zoom: 1, px: 0, wx: 124, lit: 0, look: -1 * (1 - ramp(s, 1.4, 2)), hug: ramp(s, 1.6, 2.4), boy: { look: -0.8 * ramp(s, 2.2, 3) } }, () => { litWindow(k, 1 - ramp(s, 0.3, 1.5)); for (let i = 0; i < 4; i++) { const q = part(s, 0.4 + i * 0.2, 2.6 + i * 0.2); k.fade(Math.sin(q * Math.PI) * 0.5, () => k.shape(() => { const x = 60 + i * 9, y = 440 - q * 70; k.g.moveTo(x, y); k.g.quadraticCurveTo(x + 12, y - 12, x, y - 24); }, null, '#ffffff', 4)); } if (s > 2.2) for (const i of [0, 1]) { const q = (now * 0.6 + i * 0.5) % 1; k.fade(1 - q, () => k.dot(118 + i * 12, 550 + q * 44, 3, '#a9d8f5')); } }) },
    { at: { zh: '等她抬起头，大象和金子都不见了', en: 'When she lifted her head the elephants were gone' }, dur: 3, view: [0, 430, 390, 300], draw(k, c, s, now) { plain(k, now, { fog: 0.8, warm: 0.5 * (1 - ramp(s, 0.2, 2)) }); const r = seeded(17); for (let i = 0; i < 26; i++) { const x = 150 + r() * 260, y = 560 + r() * 130, t = part(s, r() * 1.2, 1.6 + r() * 1.4); k.fade(1 - t, () => k.dot(x + t * 30, y - t * 60, 2 + r() * 3, '#ffd792')); } k.box(-60, 640, 130, 20, '#4b3f70'); k.box(-60, 660, 160, 80, '#3f3561'); c.boy(40, 648, { look: 0.5 }); } },
  ],
  [
    { at: { zh: '死神在台阶上坐下来', en: 'Death sat down on the steps' }, dur: 2.5, view: SEATS, draw: (k, c, s, now) => three(k, c, now, { look: 0.8, boy: { look: -0.7 } }, { nod: 0.6 * Math.sin(Math.PI * part(s, 0.8, 2)) }) },
    { at: { zh: '「自我是坐车的人，身体就是车。」', en: '“Know the self as the lord of the chariot' }, dur: 4, view: [20, 430, 350, 290], draw(k, c, s, now) {
      plain(k, now, { warm: 0.8 }); const x = lerp(330, 200, s / 4), roll = -s * 3; horse(k, x - 86, 694, 1.15, s < 4 ? s : 0, '#5c4038'); horse(k, x - 70, 700, 1.15, s < 4 ? s + 0.5 : 0, '#c9b8a4'); k.line([[x - 60, 646], [x + 20, 662]], '#e8b04a', 5);
      k.shape(() => { const { g } = k; g.moveTo(x + 6, 672); g.lineTo(x, 610); g.quadraticCurveTo(x + 30, 630, x + 86, 628); g.lineTo(x + 92, 672); g.closePath(); }, '#8c4a2e'); k.line([[x, 610], [x + 86, 628]], '#e8b04a', 4);
      k.glow(x + 46, 590, 90, 0.7, '255,232,170'); k.fade(0.95, () => { k.shape(() => { const { g } = k; g.moveTo(x + 30, 624); g.lineTo(x + 34, 586); g.quadraticCurveTo(x + 46, 578, x + 58, 586); g.lineTo(x + 62, 626); g.closePath(); }, '#fff1c8'); k.dot(x + 46, 566, 13, '#fff1c8'); });
      k.dot(x + 50, 678, 28, '#3a2026'); k.shape(() => k.g.arc(x + 50, 678, 25, 0, 7), null, '#e8b04a', 4); for (let i = 0; i < 6; i++) k.line([[x + 50, 678], [x + 50 + Math.cos(roll + i * 1.05) * 24, 678 + Math.sin(roll + i * 1.05) * 24]], '#e8b04a', 3);
    } },
    { at: { zh: '林未想到的是爸爸的校车', en: 'What came into Wei’s head was her father’s school van' }, dur: 5, view: [30, 480, 340, 250], draw: (k, c, s, now) => { road(k, now, { day: 0.85, cam: s * 120 }); van(k, c, 120, 726, { z: 1.05, roll: -s * 6, blink: s > 2 && s < 4.4 ? Math.sin(s * 9) : 0 }); } },
    { at: { zh: '车会旧，会坏', en: 'A van gets old' }, flow: 1, dur: 4, view: [50, 500, 310, 230], draw: (k, c, s, now) => { road(k, now, { day: lerp(0.85, 0.3, ramp(s, 0.5, 3)), cam: 600 + 60 * ease(s / 1.4) }); van(k, c, 120, 726, { z: 1.05, roll: -30 - 3 * ease(s / 1.4), old: ramp(s, 0.8, 3), driver: 0, rider: 1 - ramp(s, 2.2, 3.6) }); k.glow(162, 622, 70, 0.5 * ramp(s, 2.4, 3.8), '255,240,190'); } },
    { at: { zh: '「有些有身者进入子宫', en: '“Some embodied ones enter a womb' }, dur: 5, view: [20, 410, 350, 300], draw(k, c, s, now) {
      inner(k); k.glow(105, 590, 130, 0.5 + 0.1 * Math.sin(now * 2), '255,140,120'); k.dot(105, 590, 62, '#a8475a'); k.dot(105, 590, 50, '#c9656c'); k.box(270, 600, 16, 90, '#5a4130'); for (const [a, b, r] of [[278, 570, 44], [248, 592, 30], [308, 592, 30]]) k.dot(a, b, r, '#4b7d4e'); k.box(-60, 690, 560, 100, '#1b1730');
      for (let i = 0; i < 8; i++) { const t = ramp(s, i * 0.35, 2.4 + i * 0.35), left = i % 2, x = lerp(150 + i * 12, left ? 105 + (i - 4) * 6 : 278 + (i - 4) * 9, t), y = lerp(440 + (i % 3) * 16, left ? 590 : 574, t) - Math.sin(t * Math.PI) * 30; k.glow(x, y, 22, 0.8, '255,236,180'); k.dot(x, y, 4, '#fff3d0'); }
    } },
    { at: { zh: '林未想起后巷那丛香茅', en: 'Wei thought of the lemongrass in the back lane' }, dur: 3.5, view: [60, 480, 290, 240], draw(k, c, s, now) {
      k.box(-100, -60, 640, 800, '#6f5a52'); for (let y = 400; y < 690; y += 24) for (let x = -80 + (y % 48 ? 0 : 26); x < 480; x += 54) k.box(x, y, 50, 20, '#7c665c', 2); k.box(-100, 690, 640, 200, '#4c4144'); k.glow(260, 470, 200, 0.35); k.box(150, 660, 90, 44, '#b8643f', 5); k.box(144, 652, 102, 14, '#c97a50', 4);
      const r = seeded(5); for (let i = 0; i < 24; i++) { const a = -1 + (i / 23) * 2, h = (70 + r() * 70) * lerp(0.45, 1, ramp(s, 0.1 + r(), 2 + r())), x = 195 + a * 30, sw = Math.sin(now * 1.3 + i) * 5; k.shape(() => { k.g.moveTo(x, 656); k.g.quadraticCurveTo(x + a * 18, 656 - h * 0.7, x + a * 52 + sw, 656 - h); }, null, i % 3 ? '#8fbf5a' : '#a9d070', 5); }
    } },
    { at: { zh: '死神站起来，从门边取下一盏灯', en: 'Death got up. He took a lamp' }, dur: 7.5, view: [26, 500, 340, 230], hand: { hint: { zh: '一盏一盏点过去', en: 'Light them, one from another' }, from: [60, 600], to: [330, 600] }, draw: (k, c, s, now) => lampRow(k, now, 1 + s * 0.85) },
    { at: { zh: '「所以阿嬷里面的那个，」', en: '“So what’s inside Ah Ma,”' }, dur: 3.5, view: [40, 480, 310, 250], draw(k, c, s, now) {
      inner(k); k.box(-60, 720, 560, 200, '#17122c'); c.ahma(96, 716); c.wei(196, 716); c.dad(298, 716, { turn: 1, cup: 0 }); k.box(-200, 300, 800, 420, `rgba(10,8,24,${(0.62 * ramp(s, 0, 1)).toFixed(3)})`);
      [[98, 652], [196, 672], [298, 596]].forEach(([x, y], i) => { const a = ramp(s, 0.4 + i * 0.7, 1.3 + i * 0.7); k.glow(x, y, 70, 0.8 * a); k.flame(x, y + 12, 28 * a, now, '#ff9f43'); k.flame(x, y + 11, 16 * a, now, '#ffe9b8'); });
    } },
    { at: { zh: '「可是我不要一个很大的，」', en: '“But I don’t want an enormous one,”' }, dur: 2.5, view: [20, 430, 320, 230], draw: (k, c, s, now) => three(k, c, now, { look: 0.3, hug: 1, boy: { look: -0.6 } }, {}) || k.bubble(96, 478, 34, ramp(s, 0.4, 1.1), () => { k.shape(() => k.g.ellipse(-6, 8, 28, 9, 0, 0, 7), '#23242c'); k.shape(() => k.g.ellipse(-6, 5, 22, 6, 0, 0, 7), '#f3c75a'); k.line([[20, 6], [40, -4]], '#23242c', 6); }) },
  ],
  [
    { at: { zh: '「要怎样才能真的懂？」', en: '“How do you really understand it?”' }, dur: 2, view: SEATS, draw: (k, c, s, now) => three(k, c, now, { look: 0.8, boy: { look: -0.4 * (1 - ramp(s, 0.8, 1.6)), down: 0.3 * ramp(s, 0.8, 1.6) } }, {}) },
    { at: { zh: '起先里面很吵', en: 'At first it was all noise in there' }, dur: 8, view: [40, 440, 310, 260], draw(k, c, s, now) {
      inner(k); const loud = 1 - ramp(s, 3, 6.6), r = seeded(29), t = now * 1.3;
      k.fade(loud, () => { for (let i = 0; i < 5; i++) k.shape(() => { for (let x = 30; x <= 360; x += 11) { const y = 470 + i * 50 + Math.sin(x * 0.09 + t * (3 + i) + i) * 20 * loud * Math.sin(x * 0.031 + i); if (x === 30) k.g.moveTo(x, y); else k.g.lineTo(x, y); } }, null, ['#6b5aa8', '#4f6fa8', '#a85a7a', '#5a8fa8', '#8f6bb0'][i], 3); });
      for (let i = 0; i < 9; i++) { const a = r() * 6.28 + t * 0.5, d = 60 + r() * 90; k.fade(loud, () => k.question(195 + Math.cos(a) * d, 568 + Math.sin(a) * d * 0.7, 12)); }
      k.fade(loud, () => { k.line([[250, 500], [250, 470], [226, 470], [226, 484]], '#c7d2d6', 6); k.dot(226, 496 + ((t * 70) % 60), 4, '#a9d8f5'); k.shape(() => { k.g.moveTo(110, 600); k.g.lineTo(160, 600); k.g.quadraticCurveTo(154, 626, 135, 626); k.g.quadraticCurveTo(116, 626, 110, 600); }, '#fbf5ea'); });
      const q = ramp(s, 5.6, 8); k.glow(195, 570, 120 * q, 0.6 * q, '255,238,196'); k.dot(195, 570, 7 * q, '#fff6dc');
    } },
    { at: { zh: '可是有什么还在', en: 'Something was still there' }, flow: 1, dur: 2, view: [75, 470, 240, 200], draw: (k, c, s, now) => { inner(k); const q = 1 + 0.06 * Math.sin(now * 1.6); k.glow(195, 570, (120 + 50 * ramp(s, 0, 2)) * q, 0.6 + 0.2 * ramp(s, 0, 2), '255,238,196'); k.dot(195, 570, 7 * q, '#fff6dc'); } },
    { at: { zh: '她一高兴，它就没了', en: 'She was so pleased that it went' }, flow: 1, dur: 2, view: [40, 440, 310, 260], draw: (k, c, s) => { inner(k); const q = ramp(s, 0.1, 0.5), out = 1 - ramp(s, 0.5, 1); k.glow(195, 570, 170 + 80 * q, 0.8 * out, '255,238,196'); k.dot(195, 570, (7 + 8 * q) * out, '#fff6dc'); if (s > 0.5) sparks(k, 195, 570, part(s, 0.5, 2)); } },
    { at: { zh: '「这条路很难走', en: '“A sharpened razor’s edge' }, dur: 5, view: [20, 400, 350, 330], draw(k, c, s, now) {
      plain(k, now); k.glow(195, 480, 120, 0.5 + 0.08 * Math.sin(now * 1.5), '255,238,196'); k.shape(() => { k.g.moveTo(193, 480); k.g.lineTo(197, 480); k.g.lineTo(214, 800); k.g.lineTo(176, 800); k.g.closePath(); }, '#cfd6ea'); k.line([[195, 480], [195, 800]], '#ffffff', 2); const q = part(s, 1.4, 2.4); k.fade(Math.sin(q * Math.PI), () => { k.glow(195, lerp(760, 490, q), 40, 1, '255,255,255'); });
      c.wei(195 + Math.sin(now * 2.4) * 2, lerp(728, 716, ramp(s, 2.6, 3.8)), { look: 0, walk: go(s, 2.6, 3.8), arm: 0.35 }); 
    } },
    { at: { zh: '「愿我们能有更多像你这样的提问者。」', en: '“May we always find a questioner like you.”' }, dur: 2.4, view: PORCH, draw: (k, c, s, now) => court(k, c, now, { ...stand, look: 1, boy: { down: 0.3 }, death: { ...D, nod: Math.sin(Math.PI * part(s, 0.5, 1.8)) } }) },
    { at: { zh: '她又掏出那半包苏打饼', en: 'She got out the half packet of crackers again' }, flow: 1, dur: 2.6, view: [110, 470, 240, 220], hand: { hint: { zh: '把饼干放在台阶上', en: 'Put the crackers on the step' }, dur: 4.2, from: [160, 600], to: [250, 640] }, draw: (k, c, s, now) => court(k, c, now, { ...stand, look: 1, arm: ramp(s, 0.2, 0.9) * (1 - ramp(s, 1.6, 2.2)), boy: { look: -0.6 * ramp(s, 0.8, 1.4), down: 0.5 * ramp(s, 2.8, 3.4), rise: 0 }, death: D }, () => { const t = ramp(s, 0.5, 1.6), u = ramp(s, 2.9, 4); if (s > 0.4) c.cracker(lerp(lerp(240, 222, t), 250, u), lerp(lerp(572, 606, t), 584, u)); }) },
    { at: { zh: '那支凯多拿了一块', en: 'Nachiketas took one' }, flow: 1, dur: 2.6, view: [130, 470, 220, 200], draw: (k, c, s, now) => court(k, c, now, { ...stand, look: 1, boy: { look: -0.6, down: 0.5 * ramp(s, 0.2, 0.8) * (1 - ramp(s, 1.5, 2.2)) }, death: D }, () => { const u = ramp(s, 0.4, 1.6); c.cracker(222, 606); c.cracker(lerp(226, 250, u), lerp(600, 582, u)); }) },
  ],
  [
    { at: { zh: '店里的钟只走了二十分钟', en: 'By the clock in the shop' }, dur: 2.5, view: [30, 440, 350, 290], draw: (k, c, s, now) => shop(k, c, now, { sew: 1, over: () => { const { dot, line } = k, a = -1.57 + 2.09 * ramp(s, 0.4, 2); k.dot(196, 480, 30, '#5c4030'); dot(196, 480, 25, '#fbf5ea'); line([[196, 480], [196 + Math.cos(a) * 19, 480 + Math.sin(a) * 19]], '#2d2230', 3); line([[196, 480], [186, 471]], '#2d2230', 4); dot(196, 480, 3, '#c23b2e'); } }) },
    { at: { zh: '柜台上压着一张白纸', en: 'A white sheet of paper lay on the counter' }, dur: 3.5, view: [36, 270, 330, 260], draw: (k) => sheet(k), ink: (s) => ({ t: { zh: '爸爸不要我了。', en: 'My father doesn’t want me.' }, n: 1, a: 0.85 * ramp(s, 0.6, 3), sink: 0, y: 400 }) },
    { at: { zh: '女人拉开一个抽屉', en: 'The woman opened a drawer' }, dur: 3.5, view: [30, 310, 330, 260], draw: (k, c, s) => drawer(k, ramp(s, 0.2, 1.3), 24, { paper: part(s, 1.6, 2.8) }) },
    { at: { zh: '「一点点就够它写字了。」', en: '“A little bit is enough for it to write with.”' }, dur: 3.5, view: [60, 380, 270, 220], draw(k, c, s, now) {
      const { box, line, dot } = k; box(-60, -60, 560, 660, '#3a271f'); box(-60, 600, 560, 300, '#6a4836'); box(116, 480, 158, 260, '#0b0912', 3); dot(254, 610, 5, '#e8b04a'); box(108, 400, 174, 62, '#c2936a', 4); const a = ramp(s, 0.4, 3); k.glow(195, 430, 130, 0.35 * a);
      for (const [i, [x, y, w]] of [[126, 418, 60], [196, 418, 68], [126, 442, 92]].entries()) line(Array.from({ length: 9 }, (_, j) => [x + (j / 8) * w, y + Math.sin(j * 2.1 + i) * 4]), mix('#a67c56', '#1f130c', a), 4 + 2.5 * a);
      for (let j = 0; j < 4; j++) { const q = (now * 0.5 + j / 4) % 1; k.fade(Math.sin(q * Math.PI) * 0.6, () => k.shape(() => { k.g.moveTo(130 + j * 34, 600); k.g.quadraticCurveTo(126 + j * 36, 620 + q * 16, 112 + j * 42, 630 + q * 30); }, null, '#c9c2e6', 3)); }
    } },
    { at: { zh: '最后那一块，还是空的', en: 'The last plate was still blank' }, dur: 1.5, view: [75, 210, 260, 240], draw: (k, c, s, now) => shop(k, c, now, { cam: FAR, dust: 1, alone: 1 }) },
  ],
  [
    { at: { zh: '雨小了。林未走到街口', en: 'The rain had thinned' }, dur: 3, view: [40, 480, 320, 250], draw: (k, c, s, now) => { rainy(k, now); c.wei(lerp(40, 180, ease(s / 2.4)), 730, { walk: go(s, 0, 2.2), look: s > 2.3 ? 1 : 0.6 }); } },
    { at: { zh: '校车斜停在路边', en: 'The van was slewed against the kerb' }, dur: 3.5, view: [10, 480, 370, 250], draw: (k, c, s, now) => { rainy(k, now); van(k, c, 210, 716, { lights: 1, door: 1, wipe: now * 4, rider: 0, driver: 0 }); c.wei(46, 734, { look: 1 }); dadOut(c, 152, { look: -0.8, stop: ramp(s, 1.2, 1.9) }); } },
    { at: { zh: '要是现在有人去问爸爸', en: 'If somebody came and stood beside him' }, flow: 1, dur: 2, view: [10, 545, 250, 190], draw: (k, c, s, now) => { rainy(k, now); van(k, c, 210, 716, { lights: 1, door: 1, wipe: now * 4, rider: 0, driver: 0 }); c.wei(46, 734, { look: 1 }); dadOut(c, 152, { look: -0.8, stop: 1 }); k.question(88, 606 - 8 * ramp(s, 0.3, 1.2) + Math.sin(now * 2) * 2, 14 * ramp(s, 0.3, 1)); } },
    { at: { zh: '「阿弟。」他说', en: '“Ah Boy,” he said. “I’m forty-six.' }, dur: 5, view: [20, 470, 350, 260], draw(k, c, s, now) {
      road(k, now, { day: 1 }); for (const [x, col, a] of [[-10, '#e0564a', '#f0a93a'], [262, '#3f8fa8', '#8fbf5a']]) { k.box(x, 640, 150, 70, '#a8785a', 3); k.shape(() => { k.g.moveTo(x - 12, 590); k.g.lineTo(x + 162, 590); k.g.lineTo(x + 148, 560); k.g.lineTo(x + 2, 560); k.g.closePath(); }, col); for (const q of [4, 144]) k.line([[x + q, 590], [x + q, 640]], '#7c5440', 5); for (let i = 0; i < 8; i++) k.dot(x + 16 + i * 17, 636 - (i % 2) * 6, 9, i % 3 ? a : '#d7483c'); }
      const call = Math.sin(Math.PI * part(s, 0.4, 2)); c.ahma(130, 728, { nod: -0.5 * call }); for (const i of [0, 1, 2]) { const q = part(s, 0.5 + i * 0.25, 1.9 + i * 0.25); k.fade(Math.sin(q * Math.PI), () => k.shape(() => k.g.arc(144, 622, 22 + q * 70, -0.7, 0.5), null, '#fbf5ea', 4)); } c.dad(246, 728, { turn: s > 1.6 ? ramp(s, 1.6, 2.2) : 0, cup: 0, stop: 0.6 * ramp(s, 2.4, 3), look: -0.6 }); for (const [x, t] of [[318, 1.2], [366, 1.4]]) { const b = ramp(s, t, t + 0.4); k.box(x - 13, 656, 26, 50, x > 340 ? '#7a6bb0' : '#c97a50', 8); k.dot(x - 5 * b, 640, 13, b > 0.5 ? SKIN : '#2d2230'); if (b > 0.5) k.shape(() => k.g.arc(x - 5, 637, 14, Math.PI, 6.28), '#2d2230'); }
    } },
    { at: { zh: '林未从来没有看过爸爸哭', en: 'Wei had never seen her father cry' }, dur: 3, view: [40, 510, 230, 220], draw: (k, c, s, now) => { rainy(k, now, 0.5); van(k, c, 230, 716, { lights: 1, door: 1, wipe: now * 4, rider: 0, driver: 0 }); dadOut(c, 168, { look: -0.4, stop: 1, tear: now }); c.wei(lerp(52, 98, ease(s / 1.2)), 734, { look: 1, walk: go(s, 0, 1.1), arm: 0.75 * ramp(s, 1, 1.7) }); } },
    { at: { zh: '她爬上前座', en: 'She climbed into the front' }, dur: 3.2, view: [40, 480, 310, 240], draw: (k, c, s, now) => { rainy(k, now, 0.4); van(k, c, 110, 720, { z: 1.25, lights: 1, rider: 0, girl: 1, belt: ramp(s, 1, 2.4), wipe: now * 4 }); } },
  ],
  [
    { at: { zh: '水龙头关着。碗都洗好了', en: 'The tap was off' }, dur: 2, view: [150, 400, 240, 190], draw: (k, c, s) => { room(k, s, { off: true }); k.box(214, 490, 92, 8, '#8f6348', 3); for (const i of [0, 1, 2]) k.shape(() => { const x = 230 + i * 30; k.g.moveTo(x - 14, 490); k.g.quadraticCurveTo(x - 12, 468, x, 468); k.g.quadraticCurveTo(x + 12, 468, x + 14, 490); k.g.closePath(); }, ['#fbf5ea', '#c9d8e8', '#fbf5ea'][i]); const q = part(s, 0.3, 1.1); if (q > 0 && q < 1) k.dot(318, 460 + q * q * 36, 3, '#a9d8f5'); } },
    { at: { zh: '爸爸开火煎菜脯蛋', en: 'Her father made an omelette' }, dur: 5, view: [30, 450, 340, 250], draw: (k, c, s) => dinner(k, c, s, { left: 1 - 0.8 * part(s, 0.6, 4.4), arm: 0.5 * Math.abs(Math.sin(Math.PI * part(s, 0.6, 2))), stop: ramp(s, 3, 3.8) }) },
    { at: { zh: '「所以车坏了，人没有坏。」', en: '“So the van breaks down,”' }, dur: 3, view: [0, 170, 220, 190], draw: (k, c, s, now) => { room(k, now, { off: true, noCal: true }); k.box(17, 161, 140, 178, '#e9dccb', 4); k.box(26, 170, 122, 160, '#16233f'); k.g.save(); k.shape(() => k.g.rect(26, 170, 122, 160)); k.g.clip(); k.box(26, 292, 122, 40, '#24324e'); van(k, c, 64, 312, { z: 0.42, rider: 0, driver: 0, lights: 0 }); k.glow(82, 264, 34, 0.7 * ramp(s, 0.6, 2.2), '255,240,190'); k.g.restore(); k.line([[87, 170], [87, 330]], '#e9dccb', 4); k.box(16, 328, 142, 10, '#e9dccb', 3); } },
    { at: { zh: '墙上挂着阿嬷的日历', en: 'Ah Ma’s calendar hung on the wall' }, dur: 5, view: [40, 365, 310, 330], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#2f6670'); calendar(k, () => 1); const i = Math.min(28, Math.floor(s * 5.8)); k.shape(() => k.g.roundRect(70 + (i % 6) * 43, 434 + Math.floor(i / 6) * 48, 39, 44, 3), null, '#f0a93a', 3); } },
    { at: { zh: '月底那一格是空的', en: 'The square for the thirtieth was empty' }, dur: 2, view: [170, 560, 190, 150], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#2f6670'); calendar(k, (i) => (i === 29 ? 0 : 1)); k.glow(304, 648, 70, 0.5 * ramp(s, 0.3, 1.5), '255,255,255'); } },
    { at: { zh: '「三十号啊，」', en: '“The thirtieth?”' }, dur: 3, view: [110, 480, 280, 240], draw: (k, c, s) => { room(k, s, { off: true, night: 0.12 }); c.dad(250, 704, { turn: ramp(s, 0.1, 0.8), cup: 0, stop: 0.5 * ramp(s, 1.6, 2.4), look: -0.6 }); if (s > 0.5) { k.line([[286, 622], [300, 570]], '#8a5a3c', 5); k.box(289, 540, 24, 32, '#c7d2d6', 4); } c.wei(140, 706, { look: 1 }); } },
    { at: { zh: '先走一个字。', en: 'It takes a word first.' }, dur: 4.5, view: [130, 520, 230, 185], draw: (k, c, s) => { k.box(-60, -60, 560, 960, '#2f6670'); calendar(k, (i) => (i === 29 ? 0 : i === 28 ? 1 - ramp(s, 0.6, 2.8) : 1), { flake: 28, f: part(s, 0.6, 4.4) }); } },
  ],
]);
