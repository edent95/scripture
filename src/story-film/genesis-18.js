// 《创世记》第 18 章，「讲成故事」的写法：中午来了三个走路的人，老主人满营地跑；撒拉在门帘后面笑了一声；傍晚他站在山上，为一座城从五十数到十。
// 三位客人画成普通旅人；耶和华说话时只用从上面来的光。所多玛的窗：n 是亮着几扇，跟着他问的数目少下去。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  sarahyoung: { ...FOLK.sarah, skin: '#b57c55', hair: '#2a1a18', wrap: undefined }, sarahmid: { ...FOLK.sarah, hair: '#8d857c', wrap: undefined },
  guest1: { ...FOLK.man, top: '#d8cdb8', cloth: '#d8cdb8', shade: '#b5a88f', sash: '#7a6a52', wrap: '#efe6d2', band: '#7a6a52' }, guest2: { ...FOLK.man, top: '#9c8a74', cloth: '#9c8a74', shade: '#7c6c58', sash: '#d8c79a', wrap: '#cbb896', band: '#5f5040' }, guest3: { ...FOLK.man, top: '#7f8f94', cloth: '#7f8f94', shade: '#637277', sash: '#d8c79a', wrap: '#c9d0cc', band: '#56666b' },
};
const NOON = { cx: 150, cy: 160, z: 1.2, down: 0, g: 0, look: 0, at: 0, nodg: 0 };
const TREE = { cx: 230, cy: 150, z: 1, food: 0, peek: 0, lit: 0, speak: 0, ask: 0 };
const IN = { cx: 200, cy: 160, z: 1.1, sx: 130, ax: 420, pour: 0, knead: 0, laugh: 0, fear: 0, lit: 0 };
const RIDGE = { cx: 200, cy: 140, z: 1, eve: 0.2, men: 0, lit: 1, hand: 0, bow: 0, dust: 0, ax: 120, back: 0 };
const CITY = { cx: 200, cy: 130, z: 1, n: 0, eve: 0.6 };
const START = {
  noon: NOON, noonSee: { ...NOON, cx: 230, z: 1, g: 1, look: 1 }, dash: { ...NOON, g: 1, at: 1 }, noonBow: { ...NOON, g: 1, down: 1, at: 1, cx: 240 },
  tree: TREE, treeAsk: { ...TREE, food: 1 }, treeLit: { ...TREE, food: 1, peek: 1, lit: 0.6 },
  tentin: IN, tentPeek: { ...IN, sx: 268 }, tentLit: { ...IN, sx: 268, lit: 0.6 },
  herd: { cx: 130, cy: 160, z: 1.2, ax: 40, give: 0 }, bustle: { cx: 200, cy: 150, z: 1 },
  hands: { cx: 200, cy: 150, z: 1, dry: 0 }, years: { cx: 200, cy: 160, z: 1.3 },
  road: { cx: 160, cy: 150, z: 1, x: 60, lit: 0 }, part: { cx: 200, cy: 140, z: 1, go: 0 },
  ridge: RIDGE, ridgeEve: { ...RIDGE, eve: 0.6, men: 1, ax: 150 }, ridgeLate: { ...RIDGE, eve: 1, men: 1, ax: 150 }, ridgeNight: { ...RIDGE, eve: 1.35, men: 1, ax: 150 },
  city: CITY, city45: { ...CITY, n: 50, eve: 0.75 }, city30: { ...CITY, n: 40, eve: 1 }, city20: { ...CITY, n: 30, eve: 1.1 }, city10: { ...CITY, n: 20, eve: 1.3 }, cityLamps: { ...CITY, n: 0, eve: 1.6 },
  gate: { cx: 200, cy: 150, z: 0.95, x: 460 },
};
export const BEATS = chain(START, [
  ['正午，热得连羊都不出声', 'noon', 7, { cx: 130, cy: 158, z: 1.05 }],
  ['帐篷搭在幔利的橡树旁边', 'noon', 6, { cx: 250, cy: 130, z: 0.8 }],
  ['他抬眼一看，三个人站在他跟前', 'noonSee', 6, { cx: 210, cy: 164, z: 1.3 }],
  ['看起来就是三个走路的人', 'noonSee', 7, { cx: 274, cy: 176, z: 1.75 }],
  ['亚伯拉罕站起来就跑', 'dash', 7, { cx: 236, cy: 168, z: 1.2 }],
  ['请不要从你仆人这里走过去', 'noonBow', 6, { cx: 268, cy: 186, z: 1.85 }],
  ['他说，先洗洗脚', 'noonBow', 7, { cx: 254, cy: 168, z: 1.5, down: 0, at: 2 }],
  ['好，就照你说的做吧', 'noonBow', 5, { cx: 286, cy: 150, z: 2, down: 0, at: 2, nodg: 1 }],
  ['一转身，他就赶紧进了帐篷', 'tentin', 5, { cx: 230, cy: 160, z: 1.15, ax: 232 }],
  ['拿三细亚细面粉', 'tentin', 6, { cx: 186, cy: 166, z: 1.6, ax: 226 }],
  ['撒拉把面粉倒下去', 'tentin', 6, { cx: 158, cy: 194, z: 2.3, pour: 1, ax: 420 }],
  ['亚伯拉罕已经跑到牛群那里去了', 'herd', 8, { cx: 236, cy: 162, z: 1.2, ax: 196, give: 1 }],
  ['整个营地都在跑', 'bustle', 7, { cx: 206, cy: 162, z: 1.2 }],
  ['一样一样摆到树下', 'tree', 7, { cx: 268, cy: 192, z: 1.7, food: 1 }],
  ['客人坐着吃', 'tree', 7, { cx: 262, cy: 146, z: 1.05 }],
  ['你的妻子撒拉在哪里', 'treeAsk', 5, { cx: 256, cy: 172, z: 1.8, speak: 1 }],
  ['亚伯拉罕不记得自己提过她的名字', 'treeAsk', 6, { cx: 336, cy: 158, z: 2, ask: 1, speak: 0 }],
  ['撒拉放下面盆，走到门帘后面听', 'tentin', 7, { cx: 250, cy: 160, z: 1.4, sx: 268 }],
  ['我一定回到你这里来，那时', 'treeAsk', 7, { cx: 158, cy: 172, z: 1.55, speak: 1, peek: 1 }],
  ['撒拉低头看自己的手', 'hands', 6, { z: 1.25, cy: 160 }],
  ['她等过。年轻的时候等', 'years', 9, { cx: 200, cy: 168, z: 1.45 }],
  ['她笑了，没有出声', 'tentPeek', 6, { cx: 264, cy: 152, z: 2.3, laugh: 1 }],
  ['我已经衰老了', 'tentPeek', 6, { cx: 250, cy: 172, z: 1.7, laugh: 0.5 }],
  ['耶和华问亚伯拉罕', 'treeLit', 6, { cx: 236, cy: 124, z: 0.85, lit: 1 }],
  ['那位客人一直背对着帐篷', 'tentLit', 7, { cx: 282, cy: 166, z: 1.75, fear: 1 }],
  ['耶和华有做不成的事吗', 'treeLit', 6, { cx: 196, cy: 150, z: 1.15, lit: 1 }],
  ['撒拉怕了', 'tentLit', 6, { cx: 256, cy: 154, z: 2.5, fear: 1, sx: 258 }],
  ['不，你确实笑了', 'treeLit', 5, { cx: 126, cy: 178, z: 2, lit: 1 }],
  ['手上的面粉已经干了', 'hands', 6, { z: 1.7, cx: 210, cy: 168, dry: 1 }],
  ['三个人从树下起身', 'road', 7, { cx: 180, cy: 140, z: 0.9, x: 120 }],
  ['亚伯拉罕陪他们走', 'road', 6, { cx: 190, cy: 170, z: 1.5, x: 190 }],
  ['罗得挑了那片水多草好的平原', 'part', 9, { cx: 214, cy: 146, z: 1.15, go: 1 }],
  ['我要做的事，难道要瞒着', 'ridge', 7, { cx: 190, cy: 112, z: 0.8 }],
  ['控告所多玛和蛾摩拉的呼声', 'city', 7, { cx: 200, cy: 142, z: 1.15, eve: 0.45 }],
  ['往所多玛去了。他们的影子', 'ridge', 8, { cx: 240, cy: 172, z: 1.25, men: 1, eve: 0.5 }],
  ['他还站在耶和华面前', 'ridgeEve', 6, { cx: 180, cy: 150, z: 1.3 }],
  ['有人在做晚饭', 'city', 6, { cx: 200, cy: 158, z: 1.7, eve: 0.65, n: 0 }],
  ['亚伯拉罕往前走了一步', 'ridgeEve', 6, { cx: 188, cy: 158, z: 1.8, ax: 172, hand: 1, eve: 0.7 }],
  ['也许城里有五十个义人', 'city', 7, { cx: 200, cy: 140, z: 1.05, n: 50, eve: 0.75 }],
  ['他的手在抖，话没有停', 'ridgeEve', 7, { cx: 196, cy: 172, z: 2.7, ax: 172, hand: 1, eve: 0.8 }],
  ['审判全地的那一位', 'ridgeEve', 6, { cx: 200, cy: 106, z: 0.72, ax: 172, hand: 1, eve: 0.85 }],
  ['风从平原上吹上来', 'ridgeEve', 6, { cx: 176, cy: 188, z: 2, ax: 172, hand: 0, eve: 0.9 }],
  ['真的有五十个吗', 'city45', 6, { cx: 176, cy: 160, z: 1.8, n: 50, eve: 0.9 }],
  ['我不过是尘土和炉灰', 'ridgeLate', 7, { cx: 190, cy: 186, z: 2.3, dust: 1, bow: 0.4 }],
  ['也许五十个义人少了五个', 'city45', 6, { cx: 214, cy: 146, z: 1.25, n: 45, eve: 1 }],
  ['也许在那里找得到四十个', 'city45', 6, { cx: 200, cy: 138, z: 1, n: 40, eve: 1.05 }],
  ['太阳碰到了山头', 'ridgeLate', 7, { cx: 226, cy: 150, z: 1.15, bow: 0.5, hand: 0.6, eve: 1.1 }],
  ['我要是在那里找到三十个', 'city30', 6, { cx: 200, cy: 150, z: 1.4, n: 30, eve: 1.2 }],
  ['为了这二十个', 'city20', 6, { cx: 200, cy: 134, z: 0.92, n: 20, eve: 1.3 }],
  ['他还敢再开口吗', 'ridgeNight', 6, { cx: 158, cy: 160, z: 2.4, bow: 0.5 }],
  ['我只再说这一次', 'ridgeNight', 6, { cx: 186, cy: 168, z: 1.6, hand: 1, bow: 0.25, eve: 1.4 }],
  ['为了这十个', 'city10', 7, { cx: 200, cy: 146, z: 1.2, n: 10, eve: 1.45 }],
  ['亚伯拉罕没有再往下问', 'ridgeNight', 6, { cx: 200, cy: 120, z: 0.85, eve: 1.45, bow: 0.3 }],
  ['亚伯拉罕一个人往回走', 'ridgeNight', 6, { cx: 90, cy: 160, z: 1.2, eve: 1.55, bow: 0.1, lit: 0, ax: 60, back: 1 }],
  ['一盏，两盏。他数了起来', 'cityLamps', 9, { cx: 200, cy: 140, z: 1.05, n: 16, eve: 1.7 }],
  ['所多玛的城门口坐着一个人', 'gate', 9, { cx: 214, cy: 164, z: 1.25, x: 296 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, flat, sky, above, tent, bush, rock, sheep, jar, ridge } = S;
  const sand = (y, c = '#e6cd98', d = '#d6b880') => { flat(y, c); for (let n = 0; n < 60; n++) { const x = -700 + RN[n] * 1900, yy = y + 8 + RN[n + 60] * 80; limb([[x, yy], [x + 10 + RN[n + 9] * 16, yy]], d, 2); } };
  const oak = (x, y, k, now) => put(x, y, k, () => {
    poly([[-22, 4], [-11, -30], [-13, -84], [13, -84], [11, -30], [24, 4]], '#6b4a38'); limb([[-6, -78], [-40, -112]], '#6b4a38', 10); limb([[6, -78], [44, -112]], '#6b4a38', 10); limb([[-3, -20], [-4, -70]], '#583a2c', 3);
    for (const [u, v, r, c] of [[-62, -122, 34, '#587a49'], [62, -124, 36, '#587a49'], [-24, -112, 32, '#4d6d41'], [28, -112, 32, '#4d6d41'], [-34, -148, 38, '#6f9058'], [34, -150, 38, '#6a8a54'], [0, -168, 38, '#7b9c61']]) oval(u + Math.sin(now * 0.8 + u) * 1.2, v, r * 1.18, r * 0.86, c);
  });
  const bowed = (who, x, y, d, o = {}) => person(who, x, y, { sit: 1, seat: lerp(9, 17, d), legs: 'cross', lean: lerp(0.1, 1.5, d), nod: lerp(0.02, 0.75, d), h1: [lerp(18, 53, d), lerp(-22, -3, d)], h2: [lerp(12, 48, d), lerp(-18, -2, d)], ...o });
  const bowl = (x, y, k, c, f) => put(x, y, k, () => { g.beginPath(); g.moveTo(-13, -9); g.quadraticCurveTo(-10, 1, 0, 1); g.quadraticCurveTo(10, 1, 13, -9); g.closePath(); g.fillStyle = c; g.fill(); oval(0, -9, 13, 3.6, f); });
  const bread = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 14, 4.6, '#c98f4a'); oval(0, -1.4, 13, 4, '#e6b872'); for (const u of [-6, 0, 6]) oval(u, -1.6, 2, 0.9, '#b87c3a'); });
  const noonSky = (v, now) => { sky('noon', v, now, { sun: [214, 6, 17], hills: ['#cbb995', '#bda77f'], y: 202 }); lens(v, 0.6, () => { flat(206, '#d9bf8c'); tent(-70, 214, 0.45); tent(470, 214, 0.5); tent(560, 216, 0.45); bush(420, 212, 0.6, '#8f9a62'); }); };
  const heat = (now) => { for (let n = 0; n < 7; n++) limb([[-80 + n * 90, 217 + Math.sin(now * 2 + n) * 1.5], [-44 + n * 90, 217 + Math.sin(now * 2 + n + 1) * 1.5]], 'rgba(255,250,226,.5)', 2); };
  const trio = (now, nod = 0) => [['guest2', 290, 242], ['guest1', 320, 248], ['guest3', 356, 243]].forEach(([w, x, y], i) => { oval(x, y + 2, 17, 3, 'rgba(120,90,60,.3)'); person(w, x, y, { face: -1, breath: Math.sin(now + i) * 0.5, nod: 0.05 + nod * (0.18 + 0.1 * Math.sin(now * 2 + i)), h1: i === 1 ? [16, -52] : null }); if (i === 1) S.staff(304, 249, 84); });

  /** 中午的帐篷门口。at 0 坐在门口；1 跑过去俯伏；2 站起来说话 */
  const noonSet = ({ s, now, p, B }) => {
    const v = cam(p, now), set = B.set; noonSky(v, now);
    lens(v, 1, () => {
      sand(222); heat(now); oak(420, 238, 1.05, now); oval(410, 248, 110, 9, 'rgba(90,70,50,.22)'); tent(40, 234, 1.6); rock(196, 236, 0.5); oval(110, 246, 60, 7, 'rgba(90,70,50,.22)');
      if (B.p.g > 0.5) trio(now, p.nodg); else for (const [x, y, f] of [[226, 236, 1], [268, 240, -1], [300, 234, 1]]) { sheep(x, y + 3, 0.9, now * 0.3, '#f2ead9', f, 1); }
      const br = Math.sin(now * 1.1) * 0.6;
      if (set === 'dash') { const x = lerp(130, 206, ramp(s, 0.9, 2.9)), up = ramp(s, 0.2, 0.9), u = ramp(s, 3, 4.4); if (u > 0.02) bowed('abraham', x, 246, u); else person('abraham', x, 246, { sit: 1 - up, seat: 12, lean: 0.1 + 0.3 * up, step: up > 0.95 ? now * 11 : null, h1: up > 0.9 ? [24, -58] : null, h2: up > 0.9 ? [-18, -50] : null }); if (up > 0.9 && u < 0.1) S.dust(250, now, 0.16); }
      else if (B.p.at > 1.5) { const u = p.down; if (u > 0.3) bowed('abraham', 206, 246, u, { breath: br }); else person('abraham', 212, 246, { sit: cl(u * 3), seat: 12, lean: 0.24, nod: 0.12, h1: [lerp(34, 38, Math.sin(now * 1.6) * 0.5 + 0.5), -52], h2: [30, -44], breath: br }); if (u < 0.3) { fade(1 - u * 3, () => { jar(228, 252, 0.7); bowl(254, 256, 1.25, '#a8693c', '#a9d3d8'); limb([[246, 244.6], [260, 244.6]], '#e6f3f0', 1.2); }); } }
      else if (p.at > 0.5) bowed('abraham', 206, 246, 1, { breath: br });
      else person('abraham', 130, 246, { face: 1, sit: 1, seat: 12, legs: 'cross', lean: 0.12, nod: lerp(0.34, -0.14, p.look), breath: br });
    });
  };
  /** 树下：说话的那位背对帐篷门坐着，亚伯拉罕站着 */
  const treeSet = ({ now, p }) => {
    const v = cam(p, now); noonSky(v, now);
    lens(v, 1, () => {
      sand(222); tent(20, 234, 1.6); // 门在 x 14–81
      if (p.peek > 0.02) { g.save(); g.beginPath(); g.moveTo(14, 234); g.lineTo(26, 173); g.lineTo(68, 170); g.lineTo(81, 234); g.closePath(); g.clip(); box(0, 150, 100, 100, '#3a2a30'); person('sarah', lerp(20, 54, p.peek), 238, { face: 1, k: 0.62, lean: 0.12, h1: [16, -56] }); g.restore(); poly([[14, 234], [26, 173], [52, 171], [47, 234]], '#8f5a4a'); limb([[52, 171], [47, 234]], '#e0b060', 1.6); }
      oak(330, 238, 1.12, now); oval(280, 250, 170, 12, 'rgba(90,70,50,.24)'); if (p.lit > 0.02) above(250, 240, p.lit * 0.8, now);
      const e = (i) => Math.max(0, Math.sin(now * 0.9 + i * 2)), br = Math.sin(now * 1.1) * 0.5;
      person('guest2', 234, 238, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: 0.12, h1: [lerp(24, 13, e(2) * p.food), lerp(-20, -52, e(2) * p.food)], breath: br });
      person('guest3', 292, 240, { face: -1, sit: 1, seat: 12, legs: 'cross', h1: [lerp(26, 14, e(1) * p.food), lerp(-20, -50, e(1) * p.food)], breath: br, nod: 0.1 });
      person('abraham', 354, 246, { face: -1, lean: 0.14, nod: 0.2, h1: p.ask > 0.02 ? [lerp(16, 40, p.ask), lerp(-46, -62, p.ask)] : [16, -46], h2: [14, -44], breath: br });
      person('guest1', 178, 248, { face: 1, sit: 1, seat: 12, legs: 'cross', h1: p.speak > 0.02 ? [lerp(20, 32, p.speak), lerp(-22, -50 - Math.sin(now * 1.7) * 2, p.speak)] : [lerp(26, 14, e(0) * p.food), lerp(-20, -50, e(0) * p.food)], breath: br, nod: 0.05 });
      box(206, 248, 82, 9, '#a8483f', 3); limb([[208, 256], [286, 256]], '#e0b060', 2);
      const f = p.food, a = (n) => ramp(f, n * 0.22, n * 0.22 + 0.25), dr = (n) => (1 - a(n)) * -16;
      fade(a(0), () => { bread(224, 249 + dr(0)); bread(226, 245 + dr(0)); bread(223, 241 + dr(0)); }); fade(a(1), () => bowl(249, 251 + dr(1), 0.9, '#c2713f', '#fbf6e8')); fade(a(2), () => { oval(273, 249 + dr(2), 17, 4.4, '#8a5a38'); for (const [x, y, r] of [[266, 245, 5], [274, 243, 6], [281, 246, 5]]) oval(x, y + dr(2), r * 1.2, r * 0.8, '#9a4f30'); }); fade(a(3), () => { jar(303, 254 + dr(3), 0.55, '#d9c9a4'); });
    });
  };
  /** 帐篷里面，门帘在右边；门外坐着那位客人的背影 */
  const inSet = ({ s, now, p, B }) => {
    const v = cam(p, now); wash(['#33222c', '#523638', '#74493f']);
    lens(v, 1, () => {
      for (let n = -8; n < 14; n++) limb([[200, -60], [n * 70 - 40, 240]], n % 2 ? 'rgba(50,30,36,.4)' : 'rgba(230,180,120,.1)', 7);
      flat(232, '#8a5a44'); box(20, 240, 260, 50, '#a8483f', 4); for (let n = 0; n < 9; n++) poly([[32 + n * 27, 252], [42 + n * 27, 245], [52 + n * 27, 252], [42 + n * 27, 259]], '#e0b060');
      // 门外
      g.save(); g.beginPath(); g.moveTo(304, 236); g.lineTo(310, 128); g.lineTo(372, 122); g.lineTo(386, 236); g.closePath(); g.clip(); { const q = g.createLinearGradient(0, 120, 0, 215); q.addColorStop(0, '#9cc9d2'); q.addColorStop(1, '#f6ecc8'); g.fillStyle = q; g.fillRect(290, 110, 110, 130); } box(290, 206, 110, 40, '#ecd6a4'); if (p.lit > 0.02) glow(350, 150, 90, 0.8 * p.lit, '255,246,214'); limb([[380, 206], [380, 150]], '#6b4a38', 8); oval(384, 136, 30, 16, '#587a49'); if (B.set !== 'tentin' || B.p.sx > 200) person('guest1', 338, 226, { k: 0.62, face: 1, sit: 1, seat: 12, legs: 'cross', breath: Math.sin(now) * 0.4 }); g.restore();
      poly([[304, 236], [386, 236], [330, 270], [230, 270]], 'rgba(255,240,200,.22)');
      jar(30, 238, 1.1); jar(62, 236, 0.8, '#b0653a'); limb([[20, 100], [20, 236]], '#6b4530', 7);
      // 面盆和面粉
      const kn = Math.sin(now * 3.4), at = p.sx < 200; g.beginPath(); g.moveTo(140, 226); g.lineTo(206, 226); g.quadraticCurveTo(202, 246, 190, 246); g.lineTo(156, 246); g.quadraticCurveTo(144, 246, 140, 226); g.fillStyle = '#9a6a40'; g.fill(); limb([[140, 226], [206, 226]], '#c08f58', 3.4); oval(173, 224, 28, 4 + 5 * Math.max(p.pour, at ? 0.25 : 1), '#f6efdc');
      const br = Math.sin(now * 1.2) * 0.6, L = p.laugh, w = 'sarah';
      if (p.pour > 0.02) { // 倒面粉：袋子一歪，扬起一片白
        person(w, p.sx, 248, { face: 1, lean: 0.24, nod: 0.2, h1: [44, -62], h2: [36, -56], breath: br }); put(p.sx + 48, 184, 1, () => { poly([[-14, -20], [10, -16], [14, 8], [-12, 10]], '#d9c49a'); limb([[-12, 10], [14, 8]], '#b99f70', 3); }, 0.9 * p.pour); limb([[p.sx + 42, 194], [173, 222]], '#fbf6e6', 7 * p.pour); for (let n = 0; n < 16; n++) { const u = (((now * 0.35 + RN[n]) % 1) + 1) % 1; oval(173 + (RN[n + 20] - 0.5) * (40 + 100 * u), 222 - u * 70 * (0.4 + RN[n + 40]), 8 + 14 * u, 6 + 10 * u, `rgba(255,252,240,${0.34 * (1 - u) * p.pour})`); }
      } else if (at) { const mv = Math.abs(p.sx - B.p.sx) > 3; person(w, p.sx, 248, { face: 1, lean: mv ? 0.1 : 0.42 + 0.05 * kn, nod: 0.1, step: mv ? now * 5 : null, h1: mv ? null : [44 + kn * 5, -26], h2: mv ? null : [36 + kn * 5, -26], breath: br }); }
      else { const mv = Math.abs(p.sx - B.p.sx) > 3; person(w, p.sx, 248, { face: 1, step: mv ? now * 5 : null, lean: 0.1 - 0.16 * p.fear + 0.05 * L, nod: 0.02 + 0.3 * L - 0.05 * p.fear, breath: br + Math.sin(now * 13) * 0.9 * L, h1: mv ? null : L > 0.02 ? [lerp(26, 13, L), lerp(-60, -76, L)] : p.fear > 0.02 ? [lerp(26, 13, p.fear), lerp(-60, -58, p.fear)] : [26, -60], h2: p.fear > 0.02 ? [10, -54] : null }); }
      // 门帘挂在门的左半边
      const sw = Math.sin(now * 0.9) * 2; poly([[300, 124], [334, 122], [326 + sw, 180], [318 + sw, 238], [298, 238]], '#8f5a4a'); limb([[334, 122], [326 + sw, 180], [318 + sw, 238]], '#e0b060', 2.4); limb([[312, 126], [308, 236]], '#7a4a3e', 2.4); limb([[298, 124], [390, 119]], '#6b4530', 6);
      if (p.ax < 400) { const mv = Math.abs(p.ax - B.p.ax) > 3; person('abraham', p.ax, 250, { face: -1, step: mv ? now * 11 : null, lean: 0.2, h1: mv ? [22, -58] : [32 + Math.sin(now * 4) * 2, -62], breath: Math.sin(now * 5) * 0.9 }); } void s;
    });
  };
  // 所多玛：一层一层的平顶房子，每间两扇窗
  const HOMES = (() => { const q = []; [7, 7, 6, 5, 4].forEach((c, r) => { for (let i = 0; i < c; i++) q.push([(i - (c - 1) / 2) * 50 + (r % 2 ? 8 : -4) + RN[r * 9 + i] * 8, -r * 30, 46 + RN[r * 7 + i + 90] * 8, 36 + RN[r * 5 + i + 140] * 12, r]); }); return q; })();
  const ORDER = (() => { const q = HOMES.flatMap((h, i) => [[i, 0], [i, 1]]); return q.map((w, i) => [RN[(i * 7 + 13) % 500], w]).sort((a, b) => a[0] - b[0]).map((w) => w[1]); })();
  const RANK = new Map(ORDER.map(([i, j], n) => [i * 2 + j, n]));
  const town = (x, y, k, n, eve, now, smoke = 0) => put(x, y, k, () => {
    const e = cl(eve - 0.3, 0, 1), W = ['#d8bd92', '#cdb088', '#c2a57e', '#b99b74', '#ae906a'], mix = (c, d) => `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(c.slice(i, i + 2), 16), parseInt(d.slice(i, i + 2), 16), e * 0.82))).join(',')})`;
    for (let i = HOMES.length - 1; i >= 0; i--) { const [hx, hy, w, h, r] = HOMES[i], y0 = hy - 14; box(hx - w / 2, y0 - h, w, h + 30, mix(W[r], '#4a3f66')); box(hx + w * 0.22, y0 - h, w * 0.28, h + 30, mix('#a98a63', '#3d3458')); box(hx - w / 2 - 2, y0 - h - 5, w + 4, 6, mix('#b99b70', '#584c74'), 1);
      for (let j = 0; j < 2; j++) { const on = cl(n - RANK.get(i * 2 + j)), wx = hx - w * 0.3 + j * w * 0.36, wy = y0 - h + 11; box(wx, wy, 8, 11, mix('#5a4538', '#2a2444'), 1); if (on > 0.02) fade(on, () => { oval(wx + 4, wy + 5.5, 12, 12, 'rgba(255,200,110,.28)'); box(wx, wy, 8, 11, '#ffdc92', 1); }); } }
    box(-215, -14, 430, 34, mix('#c9a679', '#443a60')); for (let i = -7; i < 8; i++) box(i * 30 - 8, -22, 17, 10, mix('#c9a679', '#443a60')); box(-18, -18, 36, 38, mix('#5a4030', '#231d3c'), 3); limb([[-215, -13], [215, -13]], mix('#a88559', '#554a72'), 2);
    if (smoke > 0) for (const [sx, sy] of [[-110, -92], [12, -150], [96, -104]]) for (let q = 0; q < 6; q++) { const u = (((now * 0.12 + q / 6) % 1) + 1) % 1; oval(sx + Math.sin(u * 5 + sx) * 9 + u * 18, sy - u * 80, 5 + u * 11, 4 + u * 7, `rgba(240,232,224,${0.4 * smoke * (1 - u)})`); }
  });
  /** 傍晚的天：eve 0 下午 → 1 日落 → 2 夜 */
  const eveSky = (v, now, e, hy = 190) => { sky('day', v, now, { hills: ['#a8a08a', '#94886a'], y: hy }); if (e > 0.2) fade(ramp(e, 0.2, 0.75), () => sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: hy })); if (e < 1.4) lens(v, 0.14, () => { const y = lerp(40, 178, cl(e / 1.15)) + Math.max(0, e - 1.15) * 90, a = 1 - ramp(e, 1.15, 1.35); glow(330, y, 110, 0.6 * a, '255,214,140'); fade(a, () => oval(330, y, 16, 16, '#ffe9b0')); }); if (e > 0.2 && e < 1.45) { fade(ramp(e, 0.2, 0.75), () => { lens(v, 0.28, () => ridge(hy - 10, 30, '#7a4a68', 0.011, 1)); lens(v, 0.45, () => ridge(hy, 17, '#5f3d5c', 0.017, 4)); }); } if (e > 1.05) fade(ramp(e, 1.05, 1.9) * 0.9, () => sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: hy })); };
  const mixc = (c, d, k) => `rgb(${[1, 3, 5].map((i) => Math.round(lerp(parseInt(c.slice(i, i + 2), 16), parseInt(d.slice(i, i + 2), 16), cl(k)))).join(',')})`;
  /** 山顶：亚伯拉罕站在光前面，城在下面的平原上 */
  const ridgeSet = ({ now, p, B }) => {
    const v = cam(p, now), e = p.eve, k = cl(e - 0.3); eveSky(v, now, e, 186);
    lens(v, 0.55, () => { flat(188, mixc('#a5ad72', '#4a4068', k)); poly([[-1500, 200], [1900, 196], [1900, 203], [-1500, 208]], mixc('#7fb4c4', '#6a5f8f', k)); town(352, 208, 0.3, 0, e, now, 0.8); town(520, 206, 0.2, 0, e, now, 0); });
    lens(v, 1, () => {
      const G = mixc('#b59a62', '#4c4060', k), G2 = mixc('#c9ae78', '#625474', k);
      poly([[-1500, 236], [40, 236], [230, 240], [330, 262], [460, 330], [1900, 900], [-1500, 1200]], G); poly([[-1500, 250], [150, 248], [236, 254], [336, 284], [396, 330], [340, 330], [240, 278], [130, 264], [-1500, 272]], G2); rock(20, 240, 0.9, mixc('#9a8068', '#574b66', k), mixc('#7d6652', '#463c58', k)); bush(-60, 240, 1, mixc('#6f8a5a', '#3f4460', k));
      above(232, 246, p.lit, now);
      if (B.set === 'ridge') { // 三位先站在一起；后来两个往山下走远，一位隐进光里
        const gone = ramp(p.men, 0.05, 0.6); if (gone < 1) fade(1 - gone, () => { oval(280, 255, 17, 3, 'rgba(50,30,60,.25)'); person('guest1', 280, 254, { face: 1, h1: [16, -52], breath: Math.sin(now) * 0.5 }); S.staff(298, 255, 82); });
        const m = p.men; for (const [w, o] of [['guest2', 0], ['guest3', 22]]) { const u = cl(m * 0.9 + (o ? 0.1 : 0)), x = lerp(206, 318, u) + o * (1 - u * 0.4), y = lerp(252, 276, u * u), q = lerp(1, 0.62, u); { poly([[x - 3, y], [x + 3, y], [x - 40 * q, y + 5], [x - 48 * q, y + 3]], 'rgba(50,30,60,.3)'); person(w, x, y, { k: q, face: 1, step: B.p.men > 0.5 ? now * 4.4 + o : null }); } }
      }
      const mv = Math.abs(p.ax - B.p.ax) > 2, tr = B.at.startsWith('他的手在抖') ? Math.sin(now * 17) * 1.3 : 0, hand = p.hand, wind = Math.sin(now * 3.2) * 4, X = p.ax;
      poly([[X - 8, 198], [X - 12, 236], [X - 30 + wind, 232 + wind * 0.4], [X - 24 + wind, 214]], FOLK.abraham.shade);
      person('abraham', X, 248, { face: p.back > 0.5 ? -1 : 1, step: mv ? now * 5 : null, lean: 0.06 + 0.3 * p.bow, nod: 0.02 + 0.35 * p.bow - 0.1 * hand, breath: Math.sin(now * 1.3) * 0.7, h1: mv ? null : p.dust > 0.02 ? [32, -46] : hand > 0.02 ? [lerp(10, 30, hand), lerp(-42, -62, hand) + tr] : null, h2: mv ? null : hand > 0.02 && p.dust < 0.02 ? [lerp(4, 25, hand), lerp(-42, -52, hand) - tr] : null });
      if (p.dust > 0.02) for (let n = 0; n < 26; n++) { const u = (((now * 0.5 + n / 26) % 1) + 1) % 1; oval(X + 33 + u * (10 + 26 * RN[n]), 204 + u * 44, 1.7, 1.4, `rgba(240,220,186,${p.dust * (1 - u * 0.7)})`); }
    });
  };
  const citySet = ({ now, p }) => {
    const v = cam(p, now), e = p.eve, k = cl(e - 0.3); eveSky(v, now, e, 190);
    lens(v, 0.6, () => { flat(192, mixc('#a5ad72', '#453b62', k)); poly([[-1500, 206], [1900, 200], [1900, 208], [-1500, 215]], mixc('#7fb4c4', '#6a5f8f', k)); });
    lens(v, 1, () => { flat(236, mixc('#b9b06c', '#3d3458', k)); poly([[182, 246], [218, 246], [300, 400], [100, 400]], mixc('#d9c08c', '#564a70', k)); for (const [x, q] of [[-80, 1], [-130, 0.8], [470, 0.9], [520, 1.1]]) S.palm(x, 246, q, now); town(200, 232, 0.92, p.n, e, now, p.n < 1 && e < 1 ? 1 : 0); });
  };
  const cow = (x, y, k, now, c = '#a8683f', d = '#7f4c2c', f = 1, go = 0, calf = 0) => put(x, y, k, () => { const L = (u, q, o) => { const w = go ? Math.sin(now * 8 + o) * 6 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -2]], q, 6); }; L(-18, d, 0); L(16, d, 2); L(-12, c, 3); L(22, c, 5); oval(0, -36, 29, 14, c); limb([[-28, -42], [-35, -22 + Math.sin(now * 2) * 2]], d, 3); limb([[24, -42], [38, -50]], c, 14); limb([[38, -51], [50, -44]], c, 11); oval(53, -43, 4, 5, d); if (!calf) { limb([[36, -57], [34, -67], [40, -70]], '#efe4c8', 3); } oval(31, -56, 6, 3, d, 0.5); }, 0, f);

  return {
    noon: noonSet, noonSee: noonSet, dash: noonSet, noonBow: noonSet, tree: treeSet, treeAsk: treeSet, treeLit: treeSet, tentin: inSet, tentPeek: inSet, tentLit: inSet,
    ridge: ridgeSet, ridgeEve: ridgeSet, ridgeLate: ridgeSet, ridgeNight: ridgeSet, city: citySet, city45: citySet, city30: citySet, city20: citySet, city10: citySet, cityLamps: citySet,
    /** 牛群 */
    herd({ s, now, p, B }) {
      const v = cam(p, now); noonSky(v, now);
      lens(v, 1, () => { sand(222); limb([[250, 222], [520, 218]], '#8a6442', 4); for (const x of [250, 300, 350, 400, 450, 510]) limb([[x, 236], [x, 206]], '#8a6442', 5); cow(330, 236, 1.05, now, '#8f5a3a', '#6b4028', -1); cow(420, 238, 1.1, now, '#d9c4a0', '#b39a72'); cow(500, 236, 1, now);
        const mv = Math.abs(p.ax - B.p.ax) > 3, x = p.ax; if (mv) S.dust(250, now, 0.18); person('abraham', x, 248, { face: 1, step: mv ? now * 11 : null, lean: mv ? 0.34 : 0.1, h1: mv ? [24, -60] : [32, -44], h2: mv ? [-20, -50] : null, breath: Math.sin(now * 5) });
        cow(246, 252, 0.66, now, '#c98a56', '#a56c3e', -1, 0, 1); if (!mv) limb([[x + 32, 204], [218, 222]], '#e8d3a0', 2.4); person('servant', lerp(420, 300, ramp(s, 3, 5)), 250, { face: -1, step: s > 3 && s < 4.9 ? now * 9 : null, h1: s > 5 ? [30, -46] : null }); });
    },
    /** 火边忙成一团 */
    bustle({ now, p }) {
      const v = cam(p, now); noonSky(v, now);
      lens(v, 1, () => { sand(222); tent(20, 234, 1.4); tent(400, 234, 1.2);
        blaze(200, 250, 40, 26, now); for (const x of [172, 228]) rock(x, 252, 0.7); box(160, 222, 80, 6, '#5f5249', 3); bread(180, 220); bread(212, 220);
        person('woman', 146, 252, { face: 1, lean: 0.4, nod: 0.1, h1: [36, -36 + Math.sin(now * 4) * 3], h2: [28, -34] });
        const run = (w, dir, o, y, sp, f) => { const u = (((now * sp + o) % 1) + 1) % 1, x = dir > 0 ? -60 + u * 540 : 480 - u * 540; person(w, x, y, { face: dir, step: now * 11 + o * 9, lean: 0.22, h1: [28, -58], h2: [25, -52] }); f(x + dir * 30, y - 58); };
        run('servant', 1, 0.62, 240, 0.12, (x, y) => jar(x, y + 8, 0.7)); run('woman2', -1, 0.35, 262, 0.11, (x, y) => { bread(x, y); bread(x, y - 4); }); run('man2', 1, 0.1, 264, 0.13, (x, y) => bowl(x, y + 2, 1, '#c2713f', '#fbf6e8')); });
    },
    /** 她的两只手 */
    hands({ now, p }) {
      const v = cam(p, now); wash(['#33222c', '#523638', '#74493f']);
      lens(v, 1, () => {
        poly([[60, -200], [340, -200], [380, 500], [20, 500]], '#7f9fb8'); poly([[200, -200], [340, -200], [380, 500], [230, 500]], '#6f8fa8'); box(-20, 236, 440, 200, '#5f7f98', 60);
        const hand = (x, y, f) => put(x, y, 1, () => {
          const SK = '#ad7449', DK = '#8f5c39'; limb([[-74, 76], [-30, 32]], '#5f7f98', 56); limb([[-46, 48], [-14, 16]], SK, 33); limb([[-39, 60], [-56, 26]], '#c9d8e2', 5);
          for (const [a, l] of [[-1.05, 46], [-0.8, 53], [-0.55, 52], [-0.28, 42]]) { const bx = 6 + Math.cos(a + 0.9) * 10, by = -4 + Math.sin(a + 0.9) * 18, q = a + Math.sin(now * 1.1) * 0.02; limb([[bx, by], [bx + Math.cos(q) * l, by + Math.sin(q) * l]], SK, 13); const m = 0.52; for (const t of [m, m + 0.08]) { const cx = bx + Math.cos(q) * l * t, cy = by + Math.sin(q) * l * t; limb([[cx - Math.sin(q) * 5, cy + Math.cos(q) * 5], [cx + Math.sin(q) * 5, cy - Math.cos(q) * 5]], DK, 1.4); } }
          limb([[2, 12], [24, 25], [45, 22]], SK, 13); oval(2, 2, 27, 23, SK, 0.6); limb([[41, 19], [47, 21]], '#d6a47c', 4); for (const a of [-1.05, -0.8, -0.55, -0.28]) { const kx = 6 + Math.cos(a + 0.9) * 13, ky = -4 + Math.sin(a + 0.9) * 19; for (const q of [0, 4]) limb([[kx - Math.sin(a) * 5 + Math.cos(a) * q, ky + Math.cos(a) * 5 + Math.sin(a) * q], [kx + Math.sin(a) * 5 + Math.cos(a) * q, ky - Math.cos(a) * 5 + Math.sin(a) * q]], DK, 1.3); } for (const [a, b, c, d] of [[-10, -4, 8, -12], [-8, 4, 14, -4], [-4, 11, 16, 5], [-20, 20, -6, 26]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, (b + d) / 2 - 5, c, d); g.strokeStyle = DK; g.lineWidth = 1.7; g.stroke(); }
          for (let n = 0; n < 26; n += 2) { const q = n < 14 ? [2 + Math.cos(n * 2.4) * 21 * Math.sqrt(RN[n + 50]), 2 + Math.sin(n * 2.4) * 17 * Math.sqrt(RN[n + 50])] : (() => { const a = [-1.05, -0.8, -0.55, -0.28][n % 4], l = 18 + RN[n + 80] * 26; return [6 + Math.cos(a + 0.9) * 10 + Math.cos(a) * l, -4 + Math.sin(a + 0.9) * 18 + Math.sin(a) * l]; })(); oval(q[0], q[1], 1.4 + RN[n] * 2, 1.1 + RN[n] * 1.5, `rgba(255,250,236,${0.85 - 0.25 * p.dry})`); }
        }, 0, f);
        hand(136, 172, 1); hand(270, 176, -1);
        if (p.dry > 0.02) for (let n = 0; n < 10; n++) { const u = (((now * 0.3 + n / 10) % 1) + 1) % 1; oval(150 + RN[n] * 110, 170 + u * 80, 1.6, 1.4, `rgba(255,250,236,${0.8 * (1 - u) * p.dry})`); }
      });
    },
    /** 一年一年：别人家的孩子从门前走过，她站在门口 */
    years({ s, now, p }) {
      const v = cam(p, now), e = ramp(s, 5, 8.6); sky('day', v, now, { hills: ['#a8a08a', '#94886a'], y: 202 }); if (e > 0) fade(e, () => sky('dusk', v, now, { hills: ['#7a4a68', '#5f3d5c'], y: 202 }));
      lens(v, 1, () => { sand(222, '#cfa870', '#bd9560'); tent(178, 236, 1.7);
        const a = (s - 0.6) / 3.2, b = (s - 4) / 3.4, xa = 90 + a * 230, xb = 90 + b * 230, who = xa < 206 ? 'sarahyoung' : xb < 206 ? 'sarahmid' : 'sarah';
        person(who, 206, 240, { face: s < 0.2 || (b < 0.5 && a > 1) ? -1 : 1, lean: who === 'sarah' ? 0.16 : 0.02, nod: who === 'sarah' ? 0.2 : 0, h1: [8, -42], breath: Math.sin(now * 1.1) * 0.5 });
        if (s > 0.1 && xa < 700) { person('woman', xa, 262, { face: 1, k: 1.08, step: now * 4.6 }); person('child', xa + 34, 262, { face: 1, k: 0.52, step: now * 8 }); }
        if (s > 3.4) { person('woman2', xb, 262, { face: 1, k: 1.08, step: now * 4.6 }); person('child', xb + 36, 262, { face: 1, k: 0.62, step: now * 7 }); person('jacob', xb - 36, 262, { face: 1, k: 1.02, step: now * 4.8 }); } });
    },
    /** 送客的山路 */
    road({ now, p, B }) {
      const v = cam(p, now); eveSky(v, now, 0.1, 190);
      lens(v, 0.55, () => { flat(192, '#a5ad72'); poly([[-1500, 200], [1900, 196], [1900, 203], [-1500, 208]], '#7fb4c4'); town(420, 210, 0.3, 0, 0, now, 0); town(560, 208, 0.2, 0, 0, now, 0); });
      lens(v, 1, () => { poly([[-1500, 200], [-60, 226], [240, 240], [420, 268], [1900, 520], [1900, 1200], [-1500, 1200]], '#b59a62'); poly([[-1500, 226], [-60, 246], [240, 258], [420, 288], [1900, 560], [1900, 620], [400, 318], [220, 280], [-60, 268], [-1500, 252]], '#cfb47e'); oak(-90, 228, 0.9, now); tent(-190, 224, 0.9); bush(330, 254, 0.8); rock(120, 236, 0.7);
        const y = (x) => 256 + Math.max(0, x + 60) * 0.045 + Math.max(0, x - 240) * 0.1, mv = Math.abs(p.x - B.p.x) > 1; [['guest2', 104], ['guest3', 70], ['guest1', 32], ['abraham', -6]].forEach(([w, o], i) => { const x = p.x + o; person(w, x, y(x) + (i % 2) * 5, { face: 1, step: mv || true ? now * 4 + i * 1.4 : null, h1: i > 1 ? [i === 3 ? 26 : 20, i === 3 ? -56 : -52] : null }); if (i === 2) S.staff(x + 19, y(x), 80); }); });
    },
    /** 早年分地：罗得带着牛羊往平原去，亚伯拉罕留在山上 */
    part({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [320, 90, 16], hills: ['#a8869a', '#8a6f80'], y: 176 });
      lens(v, 0.8, () => { flat(180, '#8fae62'); poly([[60, 180], [90, 180], [250, 206], [560, 214], [900, 260], [500, 236], [220, 218]], '#7fc0cc'); for (let n = 0; n < 9; n++) S.palm(150 + n * 48, 194 + (n % 3) * 9, 0.42 + RN[n] * 0.2, now); town(430, 200, 0.26, 0, 0.1, now, 0); });
      lens(v, 1, () => { poly([[-1500, 200], [60, 212], [150, 226], [260, 262], [420, 290], [1900, 340], [1900, 1200], [-1500, 1200]], '#b59a62'); person('abraham', 92, 224, { face: 1, h1: [24, -56], breath: Math.sin(now) * 0.5 }); S.staff(115, 226, 80); const X = lerp(150, 270, ramp(s, 0, 9)), y = (x) => 230 + cl((x - 130) / 260, 0, 1.4) * 52; for (let n = 0; n < 6; n++) sheep(X + 46 + n * 25, y(X + 46 + n * 25) + (n % 2) * 8, 0.85, now, n % 3 === 1 ? '#8a6a50' : '#f2ead9'); person('lot', X, y(X), { face: 1, step: now * 4.4, h1: [22, -56] }); S.staff(X + 21, y(X), 78, 1); });
    },
    /** 所多玛城门口，傍晚 */
    gate({ now, p, B }) {
      const v = cam(p, now); eveSky(v, now, 1.5, 206);
      lens(v, 1, () => { flat(228, '#5d4456'); poly([[60, 240], [1900, 232], [1900, 268], [60, 262]], '#7a5a64');
        box(-1500, 84, 1660, 150, '#66495a'); for (let x = -420; x < 150; x += 34) { box(x, 70, 20, 17, '#66495a'); for (let r = 0; r < 4; r++) box(x + (r % 2) * 15, 98 + r * 31, 24, 11, 'rgba(60,34,50,.2)', 2); }
        box(24, 40, 40, 196, '#574052'); box(130, 40, 42, 196, '#574052'); box(18, 32, 160, 14, '#4a3548'); box(64, 62, 66, 176, '#33233a', 6); S.house(97, 236, 0.8, 1, '#6b5060', '#553e50');
        box(146, 226, 66, 16, '#a88d6e', 4); box(146, 224, 66, 6, '#c9b08c', 3); person('lot', 178, 246, { face: 1, sit: 1, seat: 22, nod: -0.04, h1: [22, -34], breath: Math.sin(now * 1.1) * 0.5 });
        const mv = Math.abs(p.x - B.p.x) > 1; [['guest2', 0], ['guest3', 38]].forEach(([w, o], i) => { const x = p.x + o; poly([[x - 3, 250], [x + 3, 250], [x - 44, 256], [x - 52, 254]], 'rgba(50,30,60,.3)'); person(w, x, 250 + i * 3, { face: -1, step: mv ? now * 4 + i * 1.3 : null, breath: Math.sin(now + i) * 0.5 }); }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
