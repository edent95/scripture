// 路加福音第 24 章「讲成故事」：去以马忤斯的两个人，旁边走着一团光，他们没有认出来；饼掰开的时候才认出来
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, HILL, LIGHT, gospelStage } from './gospel-stage.js';

const EXTRA = {
  ...GOSPEL_FOLK,
  joanna: { ...FOLK.woman, top: '#c98a3c', cloth: '#c98a3c', shade: '#a06c2a', sash: '#f4e6c4', wrap: '#f0d9a0', band: '#a06c2a' }, maryj: { ...FOLK.woman, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0', wrap: '#c9dfd2', band: '#46705e', skin: '#a26a44' },
  cleopas: { ...FOLK.man, top: '#b5663c', cloth: '#b5663c', shade: '#8f4c2a', sash: '#f0d9a0', beard: '#5a4a40', hair: '#5a4a40', wrap: '#ead9b4', band: '#8f4c2a' }, mate: { ...FOLK.john, top: '#5f86a0', cloth: '#5f86a0', shade: '#46677d', sash: '#e9dcc0', hair: '#2a1c1a' },
};
const ROAD = { cx: 0, cy: 150, z: 1, near: 0, face: 0, low: 0, arm: 0, heart: 0, dusk: 0, stop: 0 };
const ROOM = { cx: 200, cy: 150, z: 0.88, wx: 700, talk: 0, py: 0, pr: 0, la: 0, lb: 1, back: 0, fish: 0, open: 0, two: 700, up: 0, gather: 0 };
const START = {
  dawn: { cx: 200, cy: 150, z: 0.95, x: -20 }, tomb: { cx: 200, cy: 150, z: 0.9, x: -40, in: 0 }, vault: { cx: 200, cy: 150, z: 1, ang: 0, bow: 0, look: 0 }, vaultP: { cx: 200, cy: 150, z: 1.1, ang: 0, bow: 0, look: 1 },
  room: ROOM, run: { cx: 200, cy: 150, z: 1 }, tombP: { cx: 230, cy: 150, z: 1, x: 40 }, tombGo: { cx: 170, cy: 150, z: 0.95, x: 216 }, road: ROAD, road2: { ...ROAD, cx: -4, near: 1, face: 1, arm: 0.6, stop: 1 }, road3: { ...ROAD, cx: 10, cy: 160, z: 1.7, near: 1, face: 1 }, road4: { ...ROAD, near: 1, dusk: 1 }, scrolls: { cx: 200, cy: 150, z: 0.95, n: 0 },
  village: { cx: 200, cy: 150, z: 0.95, x: 30, lx: 74, pull: 0 }, meal: { cx: 200, cy: 150, z: 0.95, a: 1, grip: 0, half: 0, give: 0, stand: 0, warm: 0, blink: 0, night: 0, go: 0 },
  back: { cx: 200, cy: 150, z: 1 }, night: { ...ROOM, two: -110, lit: 1 }, night2: { ...ROOM, two: 6, la: 1, back: 1 }, plate: { cx: 200, cy: 150, z: 1, bones: 0, near: 0 }, far: { cx: 200, cy: 150, z: 1 }, night3: { ...ROOM, two: 6, la: 1, gather: 1, open: 1 },
  hill: { cx: 200, cy: 146, z: 0.95, lift: 0, bless: 0, look: 0 }, hill2: { cx: 200, cy: 146, z: 0.95, lift: 1, bless: 0, look: 1 }, home: { cx: 200, cy: 150, z: 1, turn: 0 }, court: { cx: 200, cy: 150, z: 0.9, old: 0 },
};
export const BEATS = chain(START, [
  ['天刚蒙蒙亮，几个妇女', 'dawn', 7, { cx: 200, cy: 146, z: 1.1, x: 150 }],
  ['星期五太匆忙', 'dawn', 6, { cx: 196, cy: 176, z: 2.1, x: 176 }],
  ['到了墓前，她们站住了', 'tomb', 7, { cx: 220, cy: 150, z: 1.05, x: 110 }],
  ['她们进去，「却找不到身体」', 'vault', 6, { cx: 200, cy: 158, z: 1.25 }],
  ['香料还提在手里', 'vault', 7, { cx: 220, cy: 150, z: 1.15, ang: 1 }],
  ['她们吓得把脸伏在地上', 'vault', 6, { cx: 150, cy: 184, z: 1.6, bow: 1 }],
  ['「他不在这里」，那两个人说', 'vault', 6, { cx: 216, cy: 176, z: 2.3, bow: 0.8 }],
  ['耶稣早就告诉过她们', 'vault', 7, { cx: 176, cy: 160, z: 1.4, bow: 0 }],
  ['她们跑回城里', 'room', 6, { cx: 250, cy: 150, z: 1.05, wx: 300 }],
  ['抹大拉的马利亚抢着说', 'room', 6, { cx: 320, cy: 152, z: 1.6, wx: 300, talk: 1 }],
  ['男人们你看我，我看你', 'room', 6, { cx: 130, cy: 158, z: 1.5, wx: 300, talk: 0.3, py: 1 }],
  ['他跑到墓前，弯腰', 'tombP', 7, { cx: 236, cy: 164, z: 1.6, x: 216 }],
  ['他慢慢走回去', 'tombGo', 7, { cx: 90, cy: 146, z: 1, x: 40 }],
  ['同一天，有两个人离开了', 'road', 7, { cx: 0, cy: 146, z: 0.95 }],
  ['一个叫革流巴', 'road', 6, { cx: 0, cy: 158, z: 1.6 }],
  ['这几天的事，他们说了一遍', 'road', 6, { cx: -10, cy: 146, z: 2.1, arm: 1 }],
  ['后面有人赶上来', 'road', 7, { cx: -60, cy: 150, z: 1.05, near: 0.75, arm: 0 }],
  ['「耶稣自己走近了，和他们一同走。」', 'road', 7, { cx: -16, cy: 152, z: 1.35, near: 1 }],
  ['你们一边走一边互相谈的', 'road', 6, { cx: -14, cy: 158, z: 1.9, near: 1 }],
  ['两个人站住了', 'road', 6, { cx: 0, cy: 146, z: 1.15, stop: 1, low: 1 }],
  ['革流巴说：「在耶路撒冷作客', 'road', 6, { cx: 10, cy: 146, z: 2.1, stop: 1, low: 0, face: 1, arm: 1 }],
  ['就是拿撒勒人耶稣的事', 'road', 8, { cx: -4, cy: 144, z: 0.85, face: 1, arm: 0.6 }],
  ['他说，那是一位先知', 'far', 7, { cx: 230, cy: 126, z: 1.5 }],
  ['「我们本来盼望」', 'road2', 6, { cx: -10, cy: 152, z: 1.5, face: 1, arm: 0.4, stop: 0 }],
  ['本来。革流巴低头', 'road2', 6, { cx: 10, cy: 160, z: 1.7, face: 0, arm: 0, low: 1 }],
  ['今天已经是第三天了', 'vaultP', 6, { cx: 200, cy: 172, z: 1.6 }],
  ['说这句话的时候，革流巴正看着他', 'road3', 7, { cx: -28, cy: 154, z: 2, face: 1, low: 0 }],
  ['那个人开口了', 'road3', 6, { cx: -14, cy: 150, z: 1.4, low: 0.3 }],
  ['他从摩西的书讲起', 'scrolls', 8, { cx: 200, cy: 146, z: 1.1, n: 3 }],
  ['这些书，革流巴从小', 'road4', 8, { cx: -4, cy: 154, z: 1.5, heart: 1, face: 1 }],
  ['太阳落到了前面的山边上', 'village', 7, { cx: 230, cy: 146, z: 1.05, x: 150, lx: 260 }],
  ['两个人急了，拉住他不放', 'village', 7, { cx: 240, cy: 160, z: 1.7, x: 204, lx: 270, pull: 1 }],
  ['屋子不大，一张桌子', 'meal', 6, { cx: 200, cy: 150, z: 1.05 }],
  ['客人「拿起饼来」', 'meal', 6, { cx: 200, cy: 180, z: 1.9, grip: 1 }],
  ['他把饼掰开，递给他们', 'meal', 7, { cx: 200, cy: 194, z: 2.8, grip: 1, half: 1 }],
  ['他们的眼睛开了，认出他来', 'meal', 6, { cx: 200, cy: 164, z: 1.45, grip: 1, half: 1, give: 1, warm: 1 }],
  ['他却从他们眼前不见了', 'meal', 6, { cx: 200, cy: 158, z: 1.25, a: 0, grip: 0, give: 1, blink: 1 }],
  ['灯火晃了一下', 'meal', 6, { cx: 200, cy: 194, z: 2.4, a: 0, blink: 0, warm: 0.5 }],
  ['革流巴先说出话来', 'meal', 7, { cx: 130, cy: 196, z: 1.9, warm: 1 }],
  ['外面已经黑了', 'meal', 6, { cx: 150, cy: 166, z: 1.5, night: 1, warm: 1 }],
  ['饭没有吃完', 'meal', 6, { cx: 110, cy: 150, z: 1.05, night: 1, stand: 1, go: 1 }],
  ['还是那条路，十一公里', 'back', 8, { cx: 190, cy: 150, z: 1.15 }],
  ['他们推开门，还没有开口', 'night', 7, { cx: 60, cy: 150, z: 1.05, two: 6, talk: 0 }],
  ['西门就是彼得', 'night', 6, { cx: 190, cy: 180, z: 2, pr: 1 }],
  ['两个人也把路上的事说了', 'night', 6, { cx: 40, cy: 154, z: 1.6, talk: 1 }],
  ['话还没说完', 'night', 7, { cx: 200, cy: 146, z: 1, la: 1, talk: 0 }],
  ['屋里的人吓得往墙边退', 'night', 6, { cx: 200, cy: 146, z: 0.88, la: 1, back: 1 }],
  ['「你们为什么惊慌？」', 'night2', 7, { cx: 190, cy: 158, z: 1.7, open: 0.6 }],
  ['他们「高兴得还不敢相信」', 'night2', 6, { cx: 296, cy: 156, z: 1.6, up: 1, open: 0 }],
  ['有人转身去翻炉子边上', 'night2', 7, { cx: 260, cy: 166, z: 1.8, fish: 1 }],
  ['他接过来，「在他们面前吃了」', 'night2', 6, { cx: 200, cy: 166, z: 1.6, fish: 2 }],
  ['盘子里剩下几根鱼刺', 'plate', 7, { cx: 200, cy: 158, z: 1.3, bones: 1, near: 1 }],
  ['他说，从前和他们在一起', 'night3', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['「于是他开了他们的心窍」', 'night3', 7, { cx: 90, cy: 160, z: 1.7 }],
  ['「你们就是这些事的见证人。」', 'night3', 6, { cx: 200, cy: 156, z: 1.35, up: 1 }],
  ['彼得看了看屋里的人', 'far', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['耶稣领他们出了城', 'hill', 7, { cx: 190, cy: 146, z: 1.05 }],
  ['他「举起手来祝福他们」', 'hill', 6, { cx: 250, cy: 132, z: 1.5, bless: 1 }],
  ['他正祝福他们的时候', 'hill', 8, { cx: 220, cy: 104, z: 0.9, bless: 1, lift: 1, look: 1 }],
  ['他们抬着头，站在山坡上', 'hill2', 7, { cx: 130, cy: 150, z: 1.7 }],
  ['上一次失去他', 'home', 7, { cx: 215, cy: 150, z: 1.05 }],
  ['革流巴走在中间', 'home', 7, { cx: 150, cy: 148, z: 1.8, turn: 1 }],
  ['他们常常在圣殿', 'court', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['路加这本书，是从', 'court', 8, { cx: 200, cy: 120, z: 0.75 }],
]);
/** 路上走过的距离：一刻接一刻往前，不会退回去；站住的那几刻不动 */
const PACE = 5.5; { let d = 0; for (const b of BEATS) if (b.set.startsWith('road')) { b.base = d; b.go = b.p.stop > 0.5 ? 0 : PACE; d += b.go * b.dur; } }

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), X = gospelStage(S, K), A = X.A, { tone } = X, { poly, limb, box, oval, glow, put, wash, lens, person, sky, flat, cam, jar } = S;
  const going = (p, B, key, now, w = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * w : null), br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55;
  const WOMEN = [['magdalene', 0, 0, '#d9a35c'], ['joanna', -40, 1, '#e6dcc4'], ['maryj', -80, 2, '#b8683c']];
  const women = (x, y, now, step, o = {}, pots = 1) => WOMEN.forEach(([w, u, n, c]) => { person(w, x + u, y + (n % 2) * 5, { step: step === null ? null : step + n * 1.4, breath: br(now, n), h1: [16, -50], h2: [10, -48], ...o }); if (pots) jar(x + u + 19 * (o.face ?? 1), y + (n % 2) * 5 - 40, 0.5, c); });
  const heart = (x, y, a, now) => { if (a < 0.02) return; const q = 1 + 0.12 * Math.sin(now * 3); glow(x, y, 40 * q, 0.75 * a, '255,190,96'); glow(x, y, 15 * q, 0.95 * a, '255,240,190'); };
  const vault = ({ now, p, B }) => {
    const v = cam(p, now); X.vault(v, now, { glow: lerp(0.5, 1, p.ang), linen: 1 });
    lens(v, 1, () => { if (p.look > 0.5) return; X.angel(250, 236, now, { a: p.ang }); X.angel(312, 240, now, { a: p.ang }); [...WOMEN].reverse().forEach(([w, , n, c]) => { const x = 40 + (2 - n) * 52, y = 250 + (n % 2) * 6; A.bowing(w, x, y, p.bow, { breath: br(now, n), h1: p.bow > 0.05 ? undefined : [16, -50], h2: [10, -48], nod: 0.08 }); if (p.bow < 0.05) jar(x + 19, y - 40, 0.5, c); else jar(x - 20, y + 4, 0.55, c); }); });
  };
  const MEN = [['thomas', -6, 252, 1, 1], ['levi', 34, 247, 1, 0], ['james', 74, 252, 1, 0], ['john', 112, 247, 1, 0], ['andrew', 284, 247, -1, 0], ['philipg', 322, 252, -1, 0], ['bartholomew', 360, 247, -1, 1]];
  /** 楼上的屋子。白天妇女来报信；夜里两个人赶回来，光站在中间 */
  const room = ({ s, now, p, B }) => {
    const v = cam(p, now), day = B.set === 'room', t = p.talk, G = p.gather; A.upper(v, now, { time: day ? 'day' : 'night', lit: day ? 0 : 1 });
    lens(v, 1, () => {
      if (!day) { box(384, 214, 60, 6, '#8a6040', 2); for (const u of [390, 432]) box(u, 220, 5, 30, '#5a3f30'); if (p.fish < 0.5) { oval(414, 212, 17, 4, '#b8743f'); X.fish(414, 209, 0.95); } }
      if (p.la > 0.02) { const f = cl(p.fish), k = cl(p.fish - 1); X.jesus(200, 250, now, { a: p.la, to: [lerp(232, 240, f), 198], grip: Math.max(f, 0), to2: p.open > 0.02 ? [172, 190] : null, grip2: p.open }); }
      MEN.forEach(([w, x, y, f, sit], n) => {
        if (day && n > 3) return; const bk = p.back * (1 - G) * (x < 200 ? -14 : 14), gx = x + bk + G * (x < 200 ? 10 : -10), si = (sit || n === 2) && p.back < 0.5 && !G ? 1 : 0, face = day ? (n === 3 ? -1 : 1) : p.la > 0.4 || G ? f : x < 100 && p.two > -60 ? -1 : f, scared = p.back * (1 - p.up) * (1 - G) * (p.fish < 0.3 ? 1 : 0.3);
        const giver = w === 'andrew' && p.fish > 0.02, u = p.up && !G ? 1 : 0;
        person(w, giver ? lerp(gx, 270, cl(p.fish)) : gx, y, { face, sit: si, seat: 16, breath: br(now, n) * (1 + scared), lean: -0.16 * scared + 0.08 * G, nod: day ? 0.1 * Math.sin(now * 1.4 + n * 2) : 0, h1: giver ? [30, -56] : scared > 0.5 ? [24, -78] : u ? [18, n % 2 ? -98 : -70] : si ? [22, -34] : [12, -46], h2: giver ? [22, -52] : scared > 0.5 ? [17, -70] : u && n % 2 === 0 ? [14, -66] : null }); if (giver && p.fish < 1.3) { oval(238, y - 55, 16, 4, '#b8743f'); X.fish(238, y - 58, 0.9); }
        if (G && p.open > 0.5) heart(gx + 3 * f, y - 74, 0.5, now + n);
      });
      const px = 150, up = day ? p.py : G || p.back > 0.5 ? 1 : 0; if (day) { const go = ramp(s, 1.6, 5) * p.py; const x = px + go * 380; person('peter', x, 254, { face: 1, sit: 1 - ramp(p.py, 0, 0.6), seat: 16, step: go > 0.01 && go < 0.99 ? now * 9 : null, lean: 0.2 * (go > 0.01 ? 1 : 0), nod: 0.35 * (1 - p.py), breath: br(now), h1: p.py > 0.5 ? null : [20, -30] }); } else person('peter', px - 14 * p.back * (1 - G), 255, { face: p.la > 0.4 || G ? 1 : -1, sit: 1 - up, seat: 16, nod: 0.42 * (1 - p.pr) * (p.la > 0.4 ? 0 : 1), breath: br(now), h1: up ? [18, -62] : [20, -32], h2: up ? [12, -56] : null });
      if (day) { const q = going(p, B, 'wx', now, 9); WOMEN.forEach(([w, u, n]) => person(w, p.wx - u * 0.95, 250 + (n % 2) * 5, { face: -1, step: q === null ? null : q + n, breath: br(now, n) * (1 + t), lean: 0.1 * t, h1: [lerp(14, 34, t), lerp(-48, -72 + Math.sin(now * 4 + n * 2) * 7, t)], h2: n === 0 ? [lerp(8, 28, t), lerp(-46, -56 + Math.sin(now * 4 + 1) * 6, t)] : null })); }
      if (p.two > -100 && p.two < 600) { const q = going(p, B, 'two', now, 9); [['cleopas', 0, 0], ['mate', -42, 1]].forEach(([w, u, n]) => { const x = p.two - 46 + u; person(w, x, 256 + n * 3, { step: q === null ? null : q + n, breath: br(now, n) * 1.8, h1: [lerp(14, 32, t), lerp(-48, -70 + Math.sin(now * 3.4 + n) * 6, t)], h2: [lerp(8, 26, t), lerp(-46, -56, t)] }); if (!p.la) heart(x + 2, 184 + n * 3, 0.6, now + n); }); }
    });
  };
  /** 日落时的路：太阳在前面（右边），一行人正往那里走 */
  const sunset = (v, now) => { sky('dusk', v, now, { sun: [318, 140, 21], hills: [tone('#a5a08c', 'dusk'), tone('#94936a', 'dusk')], y: 180 }); lens(v, 0.5, () => flat(196, tone('#b9b374', 'dusk'))); lens(v, 1, () => { flat(230, tone('#b3ae6a', 'dusk')); box(-1600, 234, 3600, 34, tone('#dcc294', 'dusk')); limb([[-1600, 234], [1900, 234]], tone('#a89660', 'dusk'), 2.4); for (let n = 0; n < 60; n++) oval(-760 + RN[n] * 1900, 239 + RN[n + 60] * 26, 4 + RN[n + 90] * 9, 1.5 + RN[n + 90], tone(n % 2 ? '#c4a878' : '#ecd9b2', 'dusk')); }); };
  const DUSK = (v, now, p) => (p.dusk > 0.5 ? sunset(v, now) : X.road(v, now, { time: 'day' }));
  const road = ({ s, now, p, B }) => {
    const d = B.base + s * B.go, off = d - 150, v = cam({ ...p, cx: p.cx + off }, now), st = B.go && s < B.dur - 0.05 ? now * 5.6 : null; DUSK(v, now, p);
    lens(v, 0.6, () => { for (let n = -5; n < 9; n++) { const x = n * 170 + RN[n + 40] * 60; if (n % 3 === 0) S.palm(x, 216, 0.55, now); else X.olive(x, 216, 0.62 + RN[n + 20] * 0.2, now, p.dusk > 0.5 ? 'dusk' : 'day'); } });
    lens(v, 1, () => {
      const lx = off + lerp(-250, -62, p.near); X.jesus(lx, 252, now, { lean: st === null ? 0 : 0.12, bright: 1 }); const f = p.face > 0.5 ? -1 : 1, a = p.arm;
      person('mate', off + 58, 250, { face: p.stop > 0.5 ? -1 : 1, step: st === null ? null : st + 1.6, breath: br(now, 1), nod: 0.1 + 0.34 * p.low, h1: [lerp(9, 22, a), lerp(-42, -56 + Math.sin(now * 3) * 3, a)], h2: null });
      person('cleopas', off + 6, 256, { face: f, step: st, breath: br(now), nod: 0.06 + 0.42 * p.low, h1: a > 0.05 ? [lerp(10, 32, a), lerp(-42, -66 + Math.sin(now * 2.6) * 6, a)] : [10, -44], h2: a > 0.7 ? [24, -52] : null });
      heart(off + 8, 184, p.heart, now); heart(off + 60, 178, p.heart, now + 1);
    });
  };
  const far = ({ now, p, B }) => { const v = cam(p, now), w = B.p.z < 1.3; X.skull(v, now, { dark: w ? 0.6 : 0.75, crowd: w ? 0 : 8 }); if (w) { lens(v, 1, () => { for (const [q, x, n] of [['magdalene', 146, 0], ['joanna', 186, 1], ['maryj', 226, 2], ['andrew', 268, 3], ['john', 306, 4]]) person(q, x, 254 + (n % 2) * 5, { face: 1, breath: br(now, n), nod: 0.16, h1: [12, -58] }); }); X.dim(0.18, '14,12,34'); } };
  const hill = ({ now, p }) => {
    const v = cam(p, now); X.hillside(v, now, { time: 'day', crowd: 0, lake: 0 }); const u = p.lift, x = 288, y = HILL.y(x) + 4;
    lens(v, 0.6, () => { for (let n = 0; n < 4; n++) A.block(-60 + n * 44, 204, 38, 20 + RN[n + 9] * 14, { seed: n }); X.olive(-110, 210, 0.8, now); X.olive(160, 206, 0.7, now); });
    lens(v, 1, () => {
      if (u > 0.05) S.above(x, 170, 0.9 * Math.sin(Math.PI * cl(u * 0.62 + 0.1)) + 0.25 * u, now); X.jesus(x, y - u * 250, now, { a: 1 - cl((u - 0.72) / 0.26), bright: 1 + 0.3 * u, to: [x - 34, y - 122 - u * 250], grip: p.bless * (1 - u), to2: [x + 34, y - 122 - u * 250], grip2: p.bless * (1 - u) });
      [['cleopas', 214, 0], ['peter', 176, 1], ['john', 138, 2], ['magdalene', 100, 3], ['james', 62, 4], ['mate', 24, 5], ['andrew', -14, 6], ['maryj', -52, 7]].forEach(([w, q, n]) => person(w, q, HILL.y(q) + 6 + (n % 2) * 7, { face: 1, breath: br(now, n), nod: 0.1 - 0.5 * p.look, lean: -0.08 * p.look, h1: n % 3 === 0 ? [16, lerp(-50, -92, p.look)] : [11, -48], h2: n % 3 === 1 ? [9, -46] : null }));
    });
  };
  return {
    vault, vaultP: vault, room, night: room, night2: room, night3: room, road, road2: road, road3: road, road4: road, far, hill, hill2: hill,
    dawn: ({ now, p, B }) => { const v = cam(p, now); X.road(v, now, { time: 'dawn' }); lens(v, 0.5, () => { box(-1500, 140, 1560, 62, tone('#d2b88c', 'dawn')); for (let n = -36; n < 2; n++) box(n * 42, 130, 25, 11, tone('#d2b88c', 'dawn')); }); lens(v, 1, () => women(p.x + 40, 252, now, going(p, B, 'x', now))); },
    tomb: ({ now, p, B }) => { const v = cam(p, now); X.tomb(v, now, { time: 'dawn', open: 1, glow: 0.12 }); lens(v, 1, () => women(p.x, 254, now, going(p, B, 'x', now))); },
    tombP: ({ now, p, B }) => { const v = cam(p, now), q = going(p, B, 'x', now, 10), k = q === null ? 1 : 0, e = ramp(p.x, 190, 216); X.tomb(v, now, { time: 'day', open: 1, glow: 0.3 }); lens(v, 1, () => person('peter', p.x, 254, { step: q, lean: lerp(0.24, 0.72, e), nod: 0.1, breath: br(now) * 2, h1: k ? [30, -40] : [22, -58], h2: k ? [18, -34] : null })); },
    tombGo: ({ now, p, B }) => { const v = cam(p, now); X.tomb(v, now, { time: 'day', open: 1, glow: 0.2 }); lens(v, 1, () => person('peter', p.x, 254, { face: -1, step: going(p, B, 'x', now, 4), nod: 0.24, h1: [12, -72], breath: br(now) })); },
    scrolls: ({ now, p }) => {
      const v = cam(p, now); wash(['#2f2352', '#7d4672', '#df7f58', '#f6c27a']); lens(v, 0.4, () => { S.ridge(214, 20, '#7a4a68', 0.012, 1); S.ridge(232, 16, '#5c3658', 0.016, 3); });
      lens(v, 1, () => { [[90, 196, -0.05], [204, 128, 0.03], [318, 196, 0.05]].forEach(([x, y, r], n) => { const o = cl(p.n - n), bob = Math.sin(now * 0.9 + n * 2) * 3; glow(x, y + bob, 40 + 60 * o, 0.7 * o, '255,226,150'); put(x, y + bob, 1, () => { const w = 9 + 40 * o; box(-w, -30, w * 2, 60, '#f3e6c2'); if (o > 0.3) for (let q = 0; q < 6; q++) for (let m = 0; m < 3; m++) limb([[-w + 9 + m * (w * 0.6), -21 + q * 8.4], [-w + 9 + m * (w * 0.6) + w * (0.3 + RN[q * 3 + m + n] * 0.16), -21 + q * 8.4]], `rgba(120,84,56,${0.5 * o})`, 1.7); for (const u of [-w, w]) { box(u - 6, -34, 12, 68, '#dcc694', 4); limb([[u, -42], [u, 42]], '#8a5a34', 4); oval(u, -43, 4, 4, '#c9a24a'); oval(u, 43, 4, 4, '#c9a24a'); } }, r); }); for (let n = 0; n < 16; n++) { const u = (((now * 0.09 + n / 16) % 1) + 1) % 1; oval(40 + RN[n] * 320, 250 - u * 190, 1.6, 1.6, `rgba(255,240,196,${Math.sin(u * Math.PI)})`); } });
    },
    village: ({ now, p, B }) => {
      const v = cam(p, now); sunset(v, now);
      lens(v, 0.8, () => { for (const [x, w, h, n] of [[-60, 70, 62, 1], [10, 58, 50, 2], [430, 66, 56, 3], [500, 80, 70, 4]]) A.block(x, 222, w, h, { time: 'dusk', lit: 0.8, door: 1, seed: n * 9, dome: n % 2 }); S.palm(98, 224, 0.75, now); });
      lens(v, 1, () => { const q = going(p, B, 'x', now, 6), l = going(p, B, 'lx', now), k = p.pull; X.jesus(p.lx, 252, now, { lean: 0.12 * (1 - k) - 0.1 * k }); person('mate', p.x - 44, 250, { step: q === null ? null : q + 1.5, breath: br(now, 1), lean: 0.08 * k, h1: k > 0.05 ? [lerp(10, 38, k), lerp(-42, -72, k)] : null }); person('cleopas', p.x, 256, { step: q, breath: br(now), lean: 0.16 * k, h1: k > 0.05 ? [lerp(10, 37, k), lerp(-42, -60, k)] : null, h2: k > 0.05 ? [lerp(-4, 34, k), lerp(-40, -48, k)] : null }); });
    },
    meal: ({ s, now, p, B }) => {
      const v = cam(p, now), nt = p.night > 0.5, bl = p.blink > 0.02 ? 1 - 0.7 * Math.abs(Math.sin(s * 5)) * Math.exp(-s * 0.7) * p.blink : 1; X.bethany(v, now, { time: nt ? 'night' : 'dusk', lit: 0.85 * bl, open: p.go });
      lens(v, 1, () => {
        if (p.a > 0.01) X.jesus(200, 246, now, { h: LIGHT.sit + 12, a: p.a, bright: 1 + 0.35 * p.warm, to: [lerp(188, 176, p.half), 206], grip: p.grip, to2: [lerp(212, 224, p.half), 206], grip2: p.grip });
        const go = p.go * ramp(s, 1.4, 5.4), u = p.stand, st = go > 0.01 && go < 0.99 ? now * 8 : null, h = p.give; 
        person('cleopas', 124 - go * 190, 256, { face: u > 0.5 ? -1 : 1, sit: 1 - u, seat: 16, step: st, breath: br(now) * (1 + p.warm), nod: 0.12 - 0.2 * p.warm, h1: u > 0.5 ? null : h > 0.05 ? [lerp(24, 38, h), lerp(-36, -46, h)] : [24, -36], h2: u > 0.5 ? null : [16, -34] });
        person('mate', 276 - go * 250, 258, { face: -1, sit: 1 - u, seat: 16, step: st === null ? null : st + 1.6, breath: br(now, 1) * (1 + p.warm), nod: 0.12 - 0.2 * p.warm, h1: u > 0.5 ? null : h > 0.05 ? [lerp(24, 38, h), lerp(-36, -46, h)] : [24, -36], h2: u > 0.5 ? null : [16, -34] });
        if (go < 0.02) { heart(128, 198, p.warm * 0.8, now); heart(272, 200, p.warm * 0.8, now + 1); }
        A.table(200, 262, 116); S.oil(236, 239, 0.85, now, 0.95 * bl); X.cup(158, 240, 0.7); X.cup(252, 240, 0.7); oval(200, 239, 17, 3.6, '#b8743f'); if (p.half < 0.5) { if (p.grip < 0.3) A.loaf(200, 238, 0.85); else A.loaf(200, 208, 0.95); }
        const piece = (x, y, f) => put(x, y, 0.95, () => { g.beginPath(); g.ellipse(0, -4, 10, 6, 0, f > 0 ? -1.57 : 1.57, f > 0 ? 1.57 : 4.71); g.closePath(); g.fillStyle = '#cf9550'; g.fill(); limb([[0, -9], [f, -5], [-f, 1]], '#f3dcae', 2.4); });
        if (p.half > 0.5 && go < 0.02) { piece(lerp(188, 165, h), lerp(210, 212, h), -1); piece(lerp(212, 235, h), lerp(210, 214, h), 1); } if (go > 0.02) { piece(184, 239, -1); piece(214, 239, 1); }
      });
    },
    back: ({ s, now, p }) => { const v = cam({ ...p, cx: p.cx - s * 26 }, now), st = s < 7.95 ? now * 10 : null, x = 200 - s * 26; X.road(v, now, { time: 'night' }); lens(v, 0.6, () => { for (let n = -4; n < 6; n++) X.olive(n * 150 + 30, 216, 0.7, now, 'night'); }); lens(v, 1, () => { [['cleopas', 26, 0], ['mate', -26, 1]].forEach(([w, u, n]) => { person(w, x + u, 254 + n * 4, { face: -1, step: st === null ? null : st + n * 1.7, lean: 0.24, h1: [20, -56 + Math.sin(now * 10 + n) * 6], h2: [-14, -52 - Math.sin(now * 10 + n) * 6] }); heart(x + u - 6, 184 + n * 4, 0.8, now + n); }); }); },
    plate: ({ now, p }) => {
      const v = cam(p, now); wash(['#4a2834', '#5a3440']); lens(v, 1, () => { box(-1600, 70, 3600, 190, '#a5764a'); for (let n = 0; n < 6; n++) limb([[-1600, 92 + n * 30], [1900, 92 + n * 30]], 'rgba(90,50,30,.25)', 1.6); box(-1600, 260, 3600, 14, '#7d5436'); glow(200, 70, 190, 0.95, '255,232,170'); glow(200, 62, 90, 0.9, '255,250,226');
        oval(203, 176, 74, 34, 'rgba(60,30,30,.3)'); oval(200, 170, 74, 34, '#b8743f'); oval(200, 167, 60, 26, '#d0905a'); limb([[156, 168], [240, 166]], '#fbf3e0', 3); for (let n = 0; n < 7; n++) for (const f of [-1, 1]) limb([[170 + n * 9, 167], [164 + n * 9, 167 + f * (13 - n * 1.2)]], '#fbf3e0', 1.8); poly([[240, 166], [252, 158], [266, 166], [252, 175]], '#efe2c6'); oval(254, 165, 2, 2, '#8a6a4a'); poly([[156, 168], [142, 158], [146, 168], [142, 178]], '#efe2c6');
        const q = p.near, hand = (x0, y0, x1, y1, c, sk) => { const a = Math.atan2(y1 - y0, x1 - x0), mx = lerp(x0, x1, 0.6), my = lerp(y0, y1, 0.6); limb([[x0, y0], [mx, my]], c, 30); limb([[mx, my], [x1, y1]], sk, 17); oval(x1, y1, 13, 11, sk, a); for (let n = 0; n < 4; n++) { const t = a - 0.5 + n * 0.32; limb([[x1 + Math.cos(t) * 8, y1 + Math.sin(t) * 8], [x1 + Math.cos(t) * 20, y1 + Math.sin(t) * 20]], sk, 5.6); } }; const m = Math.sin(now * 1.2) * 1.5; hand(-90, 230, lerp(-20, 92, q), lerp(222, 206, q) + m, '#4f7fa0', '#a56b45'); hand(490, 220, lerp(420, 306, q), lerp(214, 200, q) - m, '#54402a', '#a26a44'); hand(120, 360, lerp(130, 158, q), lerp(320, 240, q) + m, '#b5663c', '#a26a44'); hand(300, 360, lerp(290, 262, q), lerp(330, 244, q) - m, '#7fa06a', '#b57c55'); });
    },
    home: ({ s, now, p }) => { const v = cam(p, now), st = s < 6.95 ? now * 6 : null, d = s * 6; X.road(v, now, { time: 'day', city: 1 }); lens(v, 1, () => { [['peter', 262, 252], ['john', 222, 258], ['cleopas', 170, 254], ['mate', 130, 258], ['magdalene', 88, 252], ['farmer', 24, 256]].forEach(([w, x, y], n) => { const c = w === 'cleopas' && p.turn > 0.5; person(w, x + d + (w === 'farmer' ? s * 3 : 0), y, { face: c ? -1 : 1, step: st === null ? null : st + n * 1.3, nod: c ? 0 : -0.06, h1: n % 2 && !p.turn ? [20, -84 + Math.sin(now * 3 + n) * 5] : [11, -46], breath: br(now, n) }); }); }); },
    court: ({ now, p }) => { const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 18 }); lens(v, 1, () => { [['peter', 214, 252, 1], ['john', 252, 256, -1], ['cleopas', 172, 256, 1], ['mate', 134, 252, 1], ['magdalene', 292, 252, -1], ['joanna', 330, 256, -1], ['andrew', 96, 256, 1], ['maryj', 370, 252, -1], ['james', 58, 252, 1]].forEach(([w, x, y, f], n) => person(w, x, y, { face: f, breath: br(now, n), nod: -0.12, h1: n % 2 ? [16, -104 + Math.sin(now * 2 + n) * 4] : [30, -76 + Math.sin(now * 2.4 + n) * 5], h2: n % 2 ? [6, -100 + Math.sin(now * 2 + n + 1) * 4] : null })); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
