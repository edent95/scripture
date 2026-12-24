// 《哥林多前书》第 4 章的画面：管家、一台戏、又饿又渴的使徒、父亲和儿女。保罗自己举的例子照着画。
// 保罗 = 橙光（提摩太 = 小一点的橙光），亚波罗 = 青，众人 = 蓝白光；主、上帝给的 = 金光；辱骂 = 红。布景的画法从第 1 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { APOL, BRONZE, CLAY, FAIR, PAUL, RED, WOOD, scatter, tools } from './1corinthians-1.js';

export const BEATS = [
  { at: '是基督（上帝选立的那位救主）的仆役', set: 'store', dur: 6.5, p: {} },
  { at: '他被看出是忠心的', set: 'store', dur: 7, p: { kept: 1 } },
  { at: '被人间的法庭审查', set: 'court', dur: 6.5, p: {} },
  { at: '审查我的是主', set: 'court', dur: 6, p: { lord: 1 } },
  { at: '什么都不要评断', set: 'dark', dur: 6, p: {} },
  { at: '要照亮暗中隐藏的事', set: 'dark', dur: 7, p: { come: 1 } },
  { at: '捧这一个，压那一个', set: 'plank', dur: 7, p: {} },
  { at: '你有什么不是领受来的呢', set: 'given', dur: 7.5, p: {} },
  { at: '你们已经饱足了', set: 'feast', dur: 6.5, p: {} },
  { at: '我们成了一台戏', set: 'arena', dur: 7, p: {} },
  { at: '我们软弱，你们倒强壮', set: 'gap', dur: 6.5, p: {} },
  { at: '又饿又渴', set: 'poor', dur: 6.5, p: {} },
  { at: '还要亲手做工', set: 'tent', dur: 7, p: {} },
  { at: '被人辱骂，我们就祝福', set: 'bless', dur: 7, p: {} },
  { at: '成了世界的垃圾', set: 'heap', dur: 6.5, p: {} },
  { at: '当作我亲爱的儿女来劝戒', set: 'home', dur: 6.5, p: {} },
  { at: '有一万个管教的人', set: 'many', dur: 7, p: {} },
  { at: '要效法我', set: 'steps', dur: 6.5, p: {} },
  { at: '我派了提摩太', set: 'sail', dur: 7, p: {} },
  { at: '以为我不会到你们那里去了', set: 'puff', dur: 6.5, p: {} },
  { at: '我很快就要到你们那里去', set: 'coming', dur: 6.5, p: {} },
  { at: '而在于能力', set: 'puff', dur: 7, p: { burst: 1 } },
  { at: '你们要哪一样呢', set: 'choice', dur: 7, p: {} },
];
const START = { store: { kept: 0 }, court: { lord: 0 }, dark: { come: 0 }, plank: {}, given: {}, feast: {}, arena: {}, gap: {}, poor: {}, tent: {}, bless: {}, heap: {}, home: {}, many: {}, steps: {}, sail: {}, puff: { burst: 0 }, coming: {}, choice: {} };


// 看管孩子的仆人：到处都是，只空出中间一小块
const GUARDS = scatter(33, 74, L, R, 208, 254, 25, (x, y) => Math.hypot((x - 200) / 1.5, y - 224) > 32).sort((a, b) => a[1] - b[1]);

const sets = (K) => {
  const { g, at, bale, coil, ell, fill, hills, ink, jar, light, moon, palm, path, rage, seg, ship, sky, water } = K;
  const T = tools(K), { haze, ground, fade, poly, rays, lamp, roll, house, column, stoa, city, feet, openJar } = T;
  const loaf = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); ell(0, -5, 12, 7); fill('#6d4a2c'); ink(CLAY, 0.95, 1.2); for (const d of [-5, 0, 5]) seg(d - 1.5, -9.5, d + 1.5, -4, CLAY, 0.85, 0.9); });
  const crown = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); path([[-11, 0], [-13, -14], [-6, -7], [0, -18], [6, -7], [13, -14], [11, 0]]); g.closePath(); fill('#5a4a30'); ink(GOLD, 1, 1.5); });
  const shelf = (x0, x1, y) => { poly([[x0, y], [x0, y - 6], [x1, y - 6], [x1, y]], WOOD, CLAY, 1, 1.3); for (const x of [x0 + 7, x1 - 7]) seg(x, y, x, y + 9, CLAY, 0.9, 1.8); };
  /** 剪羊毛布搭的帐篷，底中 (x, y) */
  const tent = (x, y, w, h, k = 1) => { poly([[x - w, y], [x - w * 0.42, y - h * 0.86 * k], [x, y - h * k], [x + w * 0.42, y - h * 0.86 * k], [x + w, y]], '#4a3a44', CLAY, 1, 1.6); for (const e of [-0.72, -0.42, 0.42, 0.72]) seg(x + e * w, y - (1 - Math.abs(e)) * h * 1.3 * k, x + e * w * 1.05, y, CLAY, 0.4, 0.9); poly([[x - w * 0.18, y], [x, y - h * 0.7 * k], [x + w * 0.18, y]], '#0a1022', CLAY, 1, 1.3); };
  return {
    store({ s, now, p, B }) {
      const k = p.kept, late = !!B.p.kept; sky(0.55); const H = 224; ground(H); g.beginPath(); g.rect(L, -400, R - L, H + 400); g.fillStyle = 'rgba(16,24,48,0.85)'; g.fill(); for (let y = 0; y < 15; y++) { seg(L, y * 16, R, y * 16, PALE, 0.12, 0.7); }
      // 主人的库房：一格格封好口的罐子，都交给他管；他一盏灯一夜一夜地守，一只也没少
      const see = (x) => late ? 1 : cl(ramp(s, 0.4, 5) * 1.5 - Math.abs(x - 90) / 420);
      for (const [y, h] of [[92, 38], [156, 42]]) { shelf(-396, -70, y); shelf(20, 380, y); shelf(470, 790, y); for (let n = -9; n < 18; n++) { const x = 46 + n * 44; if ((x > -78 && x < 30) || (x > 372 && x < 480)) continue; const v = 0.3 + 0.7 * see(x); fade(v, () => { jar(x, y - 6, h, 1); ell(x, y - 6 - h, h * 0.18, 3); fill('#7a5638'); ink(CLAY, 1, 1.2); }); haze(x, y - 6 - h * 0.45, 24, 0.75 * k * cl(s * 1.4 - Math.abs(n - 4) * 0.35)); } }
      // 装着奥秘的箱子，缝里有金光
      haze(290, 206, 70, 0.8); g.beginPath(); g.rect(252, 188, 76, 42); fill(WOOD); ink(CLAY, 1, 1.7); g.beginPath(); g.rect(248, 176, 84, 13); fill('#5a4034'); ink(CLAY, 1, 1.6); seg(250, 189, 330, 189, GOLD, 0.7 + 0.3 * Math.sin(now * 2), 2.4); for (const x of [266, 314]) seg(x, 176, x, 230, BRONZE, 1, 3); 
      const x = late ? lerp(150, 182, ramp(s, 0, 3)) : lerp(40, 150, ramp(s, 0.2, 5)); lamp(x + 42, 240, 0.8, now); light(x, 222, 9.5, PAUL, 1);
      // 腰间的一把大钥匙（当时的样子：弯柄，几个齿）
      ell(x - 14, 209, 4.5, 4.5); ink(BRONZE, 1, 2); path([[x - 14, 214], [x - 14, 236], [x - 26, 236]]); ink(BRONZE, 1, 2.6); for (const q of [-18, -22, -26]) seg(x + q, 236, x + q, 242, BRONZE, 1, 1.8);
    },
    court({ s, now, p, B }) {
      const k = p.lord, late = !!B.p.lord; sky(0.8); const H = 216; hills(H - 6, L, R, 0.5); ground(H - 4);
      // 人间的法庭：高高的石台、一排坐着的人；它越来越小，头上的金光越来越大
      const sm = late ? 1 : ramp(s, 2.4, 6), z = lerp(1, 0.42, sm), bx = lerp(268, 330, sm);
      haze(170, 20, 150 + 130 * k, 0.25 + 0.7 * k); if (k > 0.05) { fade(k, () => rays(170, 34, 32, 78, now, 0.9, GOLD, 34)); light(170, 34, 20, GOLD, k); }
      at(bx, H + 8, 0, () => { g.scale(z, z); for (const x of [-92, 92]) column(x, 0, 20, 140, 0.9); poly([[-78, 0], [-78, -62], [78, -62], [78, 0]], '#25345e', LAMP, 1, 1.6); poly([[-86, -62], [-86, -70], [86, -70], [86, -62]], '#2b3b68', LAMP, 1, 1.4); for (let y = 1; y < 4; y++) seg(-78, -y * 15.5, 78, -y * 15.5, LAMP, 0.3, 0.8); for (let n = 0; n < 9; n++) seg(-64 + n * 16, 0, -64 + n * 16, -62, LAMP, 0.16, 0.7); for (const x of [-48, 0, 48]) { poly([[x - 15, -70], [x - 15, -112 - (x ? 0 : 10)], [x + 15, -112 - (x ? 0 : 10)], [x + 15, -70]], '#1f2c52', LAMP, 0.9, 1.3); light(x, -84 - (x ? 0 : 4), 9, LAMP, 1); } });
      if (!late) for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; seg(lerp(bx - 60 * z, 128, t), lerp(H - 70 * z, H + 2, t), lerp(bx - 60 * z, 128, t + 0.07), lerp(H - 70 * z, H + 2, t + 0.07), LAMP, 0.8 * (1 - sm) * Math.sin(Math.PI * t), 1.5); }
      haze(110, H + 8, 60, 0.7 * k); light(110, H + 8, 10, PAUL, 1); [[40, 240], [62, 250], [16, 250], [-50, 240]].forEach(([x, y]) => light(x, y, 5, LAMP, 0.85));
    },
    dark({ s, now, p }) {
      const k = p.come; sky(0.3 + 0.7 * k); const H = 214; hills(H - 6, L, R, 0.4 + 0.4 * k); ground(H - 4, 0.4 + 0.4 * k);
      // 天还黑着，屋里有什么、做了什么，外面看不见。主来了，一间间照亮
      haze(200, 0, 330, 0.95 * k); fade(k, () => rays(200, 8, 34, 80, now, 0.9, GOLD, 38)); light(200, 8, 22, GOLD, k);
      const X = [-250, -140, 20, 200, 380, 540, 650];
      X.forEach((x, n) => {
        const q = k * cl(s * 0.5 - (Math.abs(x - 200) / 180) * 0.35), y = H + 14, w = 78, h = 84; g.beginPath(); g.rect(x - w, y - h, w * 2, h); if (n === 0 || n === 6) return;
        g.beginPath(); g.rect(x - 72, y - h, 144, h); fill('#0b1124'); ink(PALE, 0.75 + 0.25 * q, 1.4); g.beginPath(); g.rect(x - 77, y - h - 8, 154, 8); fill('#1a2748'); ink(PALE, 0.75 + 0.25 * q, 1.2); haze(x, y - 40, 90, 0.7 * q);
        fade(0.05 + 0.95 * q, () => {
          const m = n % 3;
          if (m === 0) { shelf(x - 62, x + 4, y - 44); jar(x - 46, y - 50, 22); jar(x - 24, y - 50, 18); bale(x + 36, y - 2, 34, 24, 1); }
          if (m === 1) { loaf(x - 40, y - 2, 1.1); loaf(x - 18, y - 2, 1.1); at(x + 36, y - 4, 0, () => openJar(0, 0, 34, 0, now, 0)); }
          if (m === 2) { roll(x - 36, y - 8, 36, 5.5); roll(x - 32, y - 19, 36, 5.5); lamp(x + 36, y - 3, 0.7, now, q); }
        });
        light(x, y - 16, 7, LAMP, 0.12 + 0.88 * q); light(x, y - 16, 4, GOLD, q);
      });
      // 门外的人走来走去，想看又看不见
      [[70, 116], [150, 246], [286, 330], [-90, -40], [440, 480]].forEach(([a, b], n) => { const w = p.come > 0 ? 1 : ramp(s, 0.3 + n * 0.3, 3.8 + n * 0.3), x = lerp(a, b, w); if (p.come === 0 || k < 0.5) feet(a, b, 254, w, 0.5 * (1 - 2 * k)); light(x, 246, 5.4, LAMP, 0.9); });
    },
    plank({ s, now }) {
      sky(0.8); const H = 226; hills(H - 6, L, R, 0.6); ground(H - 4);
      // 一根木头上架着长板：这边一群人把保罗抬高，那边就把亚波罗压下去；换一群人，又反过来
      const t = cl(s / 6.4), a = Math.sin(t * Math.PI * 3.5) * 0.27, c = Math.cos(a), sn = Math.sin(a), Y = H - 30; ell(200, H - 13, 17, 17); fill(WOOD); ink(CLAY, 1, 1.7); ell(200, H - 13, 10, 10); ink(CLAY, 0.6, 1); ell(200, H - 13, 4, 4); ink(CLAY, 0.6, 1);
      at(200, Y - 2, a, () => { g.beginPath(); g.rect(-142, -5, 284, 9); fill('#5a4034'); ink(CLAY, 1, 1.7); for (let n = 0; n < 6; n++) seg(-130 + n * 46, -1, -98 + n * 46, 0, CLAY, 0.5, 0.8); });
      const E = (d, up) => [200 + d * c + up * sn, Y - 2 + d * sn - up * c], P = E(-122, 17), Q = E(122, 17); haze(...P, 60, 0.6, PAUL); haze(...Q, 60, 0.6, APOL); light(...P, 11, PAUL, 1); light(...Q, 11, APOL, 1);
      // 两边的人：谁的那头高，谁就在底下捧
      for (const [d, hgh] of [[-1, a > 0], [1, a < 0]]) for (let n = 0; n < 4; n++) { const [ex, ey] = E(d * (70 + n * 20), hgh ? -6 : 10), y = hgh ? H + 10 + (n % 2) * 5 : ey; if (n === 3) { light(200 + d * 178, H + 14, 5.4, LAMP, 1); continue; } if (hgh) seg(ex, y - 5, ex, ey, CLAY, 0.95, 1.8); light(ex, y, 5.4, LAMP, 1); }
      [[-60, 236], [-110, 242], [470, 238], [520, 246]].forEach(([x, y]) => light(x, y, 5, LAMP, 0.85));
    },
    given({ s, now }) {
      sky(1); const H = 206; haze(26, 170, 150, 0.95); hills(H - 6, L, R, 0.8); ground(H - 4);
      // 他家门口样样都有；每一样都是沿着同一条路，从金光那里送来的
      const V = (t) => [lerp(20, 262, t), H + 2 + Math.sin(t * 5) * 8 + t * 30], pts = Array.from({ length: 41 }, (_, m) => V(m / 40)); path(pts); ink('84,70,66', 0.95, 17); path(pts.map(([x, y]) => [x, y - 8.5])); ink(CLAY, 0.5, 1); path(pts.map(([x, y]) => [x, y + 8.5])); ink(CLAY, 0.5, 1);
      light(20, H - 12, 15, GOLD, 1); rays(20, H - 12, 24, 44, now, 0.9);
      house(338, H + 22, 96, 78, 1); light(286, H + 16, 9, LAMP, 1);
      const D = [[268, 252], [296, 254], [324, 252], [352, 255], [380, 252]];
      D.forEach(([dx, dy], n) => { const k = ramp(s, 0.1 + n * 0.95, 2.6 + n * 0.95), [vx, vy] = V(Math.min(1, k * 1.15)), q = cl((k - 0.87) / 0.13), x = lerp(vx, dx, q), y = lerp(vy + 4, dy, q); if (k <= 0) return; haze(x, y - 10, 30, 0.7); if (n === 0) { loaf(x - 6, y, 0.9); loaf(x + 6, y, 0.9); } if (n === 1) jar(x, y, 28); if (n === 2) bale(x, y, 24, 18, 1); if (n === 3) { roll(x, y - 5, 24, 4.5); roll(x, y - 14, 24, 4.5); } if (n === 4) lamp(x, y, 0.6, now, 1); });
    },
    feast({ s, now }) {
      sky(0.7); const H = 210; for (const x of [-330, -220, -110, 10, 390, 510, 620, 730]) column(x, H, 22, 150, 0.8); hills(H - 6, L, R, 0.3); ground(H - 4); haze(200, 190, 210, 0.45, '244,176,96');
      // 长桌堆满了，自己给自己戴上冠；桌子那头，保罗他们不在里面
      const k = ramp(s, 0.3, 3); [[78, 0], [140, 1], [204, 2], [268, 3], [326, 4]].forEach(([x, n]) => { const q = ramp(s, 1.4 + n * 0.5, 2.8 + n * 0.5); light(x, 176, 9.5, LAMP, 1); fade(q, () => crown(x, lerp(118, 164, q), 1.05)); });
      poly([[42, 206], [42, 197], [358, 197], [358, 206]], '#5a4034', CLAY, 1, 1.7); for (const x of [58, 132, 268, 342]) seg(x, 206, x + (x < 200 ? -3 : 3), 244, CLAY, 1, 3.4);
      [[66, 0], [96, 1], [126, 2], [158, 0], [190, 3], [222, 1], [252, 0], [284, 2], [314, 3], [342, 1]].forEach(([x, m], n) => fade(cl(k * 10 - n), () => { if (m === 0) { loaf(x - 8, 197); loaf(x + 8, 197); loaf(x, 188); } if (m === 1) jar(x, 197, 26); if (m === 2) { for (const [a, b] of [[-7, -5], [0, -5], [7, -5], [-3.5, -11], [3.5, -11], [0, -17]]) { ell(x + a, 197 + b, 4.4, 4.4); fill('#5a4584'); ink('206,184,244', 1, 1); } } if (m === 3) { g.beginPath(); g.moveTo(x - 9, 178); g.quadraticCurveTo(x - 7, 190, x, 190); g.quadraticCurveTo(x + 7, 190, x + 9, 178); g.closePath(); fill('#7a5638'); ink(GOLD, 1, 1.3); seg(x, 190, x, 196, GOLD, 1, 1.6); seg(x - 6, 196, x + 6, 196, GOLD, 1, 1.6); } }));
    },
    arena({ s, now }) {
      sky(0.8); hills(120, L, R, 0.4); g.fillStyle = '#111a33'; g.fillRect(L, 118, R - L, 500);
      // 圆形的看台，一层层坐满了人；高处还有天使的光。最后被放进沙地里的，是他们几个
      const k = ramp(s, 0.3, 2.6), q = seeded(13);
      for (let r = 6; r >= 1; r--) { ell(200, 206, 104 + r * 27, 26 + r * 19, 0, Math.PI, TAU); g.closePath(); fill(['', '#2a3862', '#26345c', '#223056', '#1e2b4f', '#1a2647', '#16213f'][r]); ink(LAMP, 0.65, 1.1); }
      for (let r = 1; r < 7; r++) { const cnt = 9 + r * 3; for (let n = 0; n < cnt; n++) { const t = Math.PI + ((n + 0.2 + q() * 0.6) / cnt) * Math.PI, z = q(); light(200 + Math.cos(t) * (93 + r * 27), 206 + Math.sin(t) * (18 + r * 19), 2.6 + z, LAMP, 0.5 + 0.5 * z); } }
      g.fillStyle = '#111a33'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, LAMP, 0.6, 1.1); ell(200, 210, 116, 34); fill('#4a4038'); ink(CLAY, 1, 1.5);
      // 押犯人出来的矮门
      poly([[22, 208], [22, 162], [78, 162], [78, 208]], '#25345e', LAMP, 1, 1.4); for (const y of [174, 186, 198]) for (const e of [22, 66]) seg(e, y, e + 12, y, LAMP, 0.4, 0.8); poly([[34, 206], [34, 172], [66, 172], [66, 206]], '#070b18', CLAY, 1, 1.6); for (const x of [42, 50, 58]) seg(x, 172, x, lerp(206, 180, k), CLAY, 1, 1.7);
      [[214, 214, 10, PAUL], [186, 222, 6, LAMP], [240, 224, 6, LAMP], [158, 214, 6, LAMP], [132, 224, 6, LAMP]].forEach(([x, y, r, c], n) => { const w = ramp(s, 1.2 + n * 0.35, 4 + n * 0.35); light(lerp(50, x, w), lerp(198, y, w), r, c, cl(w * 6)); });
      const up = ramp(s, 3.6, 6); [[52, 34], [118, 52], [156, 12], [262, 36], [318, 8], [350, 58], [-60, 20], [470, 40]].forEach(([x, y], n) => { haze(x, y, 26, 0.6 * up, FAIR); light(x, y + Math.sin(now + n) * 2, 3.6, FAIR, up); });
    },
    gap({ s, now }) {
      sky(0.8); const H = 230; hills(H - 6, L, R, 0.6); ground(H - 4);
      // 右边高处：亮堂的厅，人人称赞；左边路边底下：灰暗的几点，没人看
      const k = ramp(s, 0.3, 3.4), top = lerp(H - 40, 128, k); poly([[196, H + 2], [196, top], [R, top], [R, H + 2]], '#1c2748', LAMP, 0.95, 1.6); for (let y = top + 15; y < H; y += 15) seg(196, y, R, y, LAMP, 0.22, 0.7); for (let n = 0; n < 20; n++) seg(214 + n * 32, top, 214 + n * 32, H, LAMP, 0.1, 0.7);
      haze(306, top - 30, 130, 0.7, '244,196,130'); stoa(306, top, 164, 96, 6); stoa(540, top, 170, 90, 6, 0.8); [[248, 0], [276, 1], [306, 2], [336, 1], [364, 0]].forEach(([x, m]) => { light(x, top - 19, 8.5, LAMP, 1); for (let j = 0; j < 5; j++) for (const e of [-1, 1]) { const t = Math.PI / 2 + e * (0.4 + j * 0.45); ell(x + Math.cos(t) * 12, top - 21 + Math.sin(t) * 12, 3.4, 1.6, t + e * 1.2); fill('rgba(150,206,130,0.95)'); } });
      // 走过的人都仰头往高处看，绕开他们
      light(66, H + 4, 9, PAUL, lerp(1, 0.75, k)); light(42, H + 13, 6, LAMP, 0.5); light(90, H + 13, 6, LAMP, 0.5); seg(40, H + 22, 96, H + 22, CLAY, 0.7, 2);
      const w = ramp(s, 1.6, 6); [[-30, 246], [-64, 238], [-100, 248]].forEach(([x, y], n) => { const X = lerp(x, 150 + n * 15, w); light(X, y + Math.sin(w * Math.PI) * 8, 5.4, LAMP, 1); });
    },
    poor({ s, now }) {
      sky(0.8); const H = 214; moon(326, 48, 0.9); hills(H - 6, L, R, 0.9); ground(H - 4); const k = ramp(s, 0.3, 3);
      // 夜里的荒路边：空碗、倒了的空水罐、一件撕破的袍子；没有屋顶
      path([[L, 238], [120, 250], [260, 236], [R, 246]]); ink('70,60,64', 0.8, 15);
      at(104, 236, 0, () => { g.beginPath(); g.moveTo(-26, -15); g.quadraticCurveTo(-20, 3, 0, 3); g.quadraticCurveTo(20, 3, 26, -15); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.6); ell(0, -15, 26, 7.5); fill('#0a0e1c'); ink(CLAY, 1, 1.5); });
      at(160, 240, lerp(0, 1.5, k), () => jar(0, 0, 40)); if (k > 0.9) { ell(204, 240, 6, 2); ink('120,176,240', 0.8, 1); }
      // 袍子搭在枯枝上，风吹着破口
      const w = Math.sin(now * 2.2) * 4; path([[262, 236], [266, 180], [258, 142]]); ink(CLAY, 1, 3); path([[266, 182], [312, 160], [336, 164]]); ink(CLAY, 1, 2.4); seg(290, 171, 298, 148, CLAY, 1, 1.7); g.beginPath(); g.moveTo(276, 176); g.quadraticCurveTo(300, 162, 326, 162); g.quadraticCurveTo(334, 172, 332 + w, 226); g.lineTo(324 + w, 222); g.lineTo(319 + w, 230); g.lineTo(312 + w, 224); g.lineTo(304 + w, 231); g.lineTo(297 + w, 224); g.lineTo(286 + w, 230); g.lineTo(278 + w, 224); g.quadraticCurveTo(272, 200, 276, 176); g.closePath(); fill('#55506a'); ink(LAMP, 0.95, 1.5); for (const x of [287, 318]) { path([[x, 174], [x - 2 + w * 0.5, 200], [x + w, 220]]); ink(LAMP, 0.35, 0.9); } path([[303, 172], [297 + w * 0.3, 190], [304 + w * 0.6, 206], [299 + w, 224], [309 + w, 224], [311 + w * 0.6, 204]]); g.closePath(); fill('#0c1328'); ink(LAMP, 0.8, 1);
      for (let n = 0; n < 7; n++) { const t = (now * 0.25 + n / 7) % 1, x = lerp(-60, 460, t); seg(x, 130 + n * 13 + Math.sin(t * 9) * 5, x + 34, 128 + n * 13 + Math.sin(t * 9 + 1) * 5, PALE, 0.4 * Math.sin(Math.PI * t), 1); }
      const f = 0.8 + 0.2 * Math.sin(now * 6) * Math.sin(now * 2.3); light(222, 222, 8.5, PAUL, f); feet(-60, 208, 250, 1, 0.5, PAUL);
    },
    tent({ s, now }) {
      sky(0.8); const H = 220; hills(H - 6, L, R, 0.6); ground(H - 4); lamp(56, H + 16, 0.9, now); tent(-120, H + 6, 84, 80); tent(520, H + 6, 90, 84);
      // 做帐篷：厚布搭在木架上，粗线一针一针缝过去
      for (const x of [104, 358]) seg(x, H + 8, x, 92, CLAY, 1, 3.4); seg(96, 94, 366, 94, CLAY, 1, 3.4); poly([[108, 95], [354, 95], [360, H - 6], [102, H - 6]], '#4a3a44', CLAY, 1, 1.6); for (let n = 1; n < 12; n++) seg(108 + n * 20.5, 97, 104 + n * 21.2, H - 8, CLAY, 0.2, 0.8); for (let n = 1; n < 10; n++) seg(107, 95 + n * 12, 356, 95 + n * 12, CLAY, 0.12, 0.7); poly([[226, 95], [234, 95], [236, H - 6], [225, H - 6]], '#33283a', CLAY, 0.6, 1);
      const k = cl((s - 0.3) / 6) * 13, i = Math.floor(k), f = k - i, y0 = 104; for (let n = 0; n < Math.min(13, i + 1); n++) { const y = y0 + n * 8.2, q = n < i ? 1 : f; path([[221, y], [lerp(221, 241, q), y + 5 * q]]); ink(FAIR, 1, 2.2); }
      const ny = y0 + Math.min(12.6, k) * 8.2, sw = Math.sin(f * Math.PI) * 13, nx = 243 + sw; if (k < 13) { seg(nx - 3, ny + 3, nx + 19, ny - 5, LAMP, 1, 2.4); path([[nx + 19, ny - 5], [nx + 32, ny + 10], [nx + 18, ny + 26], [270, H - 2]]); ink(FAIR, 0.8, 1.2); } light(nx + 14, ny + 14, 9, PAUL, 1);
      coil(304, H + 14, 17, 0.9); bale(150, H + 20, 44, 24, 1); { at(336, H + 12, 0.5, () => { seg(-14, 0, 14, 0, LAMP, 1, 2); ell(-17, 0, 4, 3); ink(LAMP, 1, 1.6); }); }
    },
    bless({ s, now }) {
      sky(0.6); const H = 224; hills(H - 6, L, R, 0.6); ground(H - 4); const k = ramp(s, 0.2, 1.4), b = ramp(s, 2.2, 4.4); 
      // 石子和刺一样的话飞过来；从他那里回去的，是一粒粒金光，落在骂他的人身上
      const F = [[318, 214], [346, 200], [372, 218], [336, 236], [366, 242], [440, 220], [480, 236]], C = [104, 206]; haze(...C, 90, 0.8 * b); light(...C, 11, PAUL, 1); light(C[0] - 30, 226, 6, LAMP, 0.8); light(C[0] - 48, 214, 6, LAMP, 0.8);
      F.forEach(([x, y], n) => { const c = ramp(s, 4.4 + (n % 5) * 0.25, 6.4 + (n % 5) * 0.12); light(x, y, 7, RED, 1 - 0.55 * c); if (c < 0.95) at(x, y, 0, () => rage(0, 0, k * (1 - c))); light(x, y, 4.5, GOLD, c); });
      for (let n = 0; n < 9; n++) { const t = (now * 0.5 + n * 0.381) % 1, [x, y] = F[n % 5], X = lerp(x, C[0] + 14, t), Y = lerp(y, C[1], t) - Math.sin(Math.PI * t) * (24 + (n % 3) * 12), a = k * cl((1 - t) * 6) * (1 - 0.6 * b); at(X, Y, t * 9 + n, () => poly([[-5, -2], [-1, -5], [5, -2], [4, 4], [-3, 4]], '#6a3a34', RED, a, 1.4)); }
      if (b > 0) for (let n = 0; n < 26; n++) { const t = (now * 0.3 + n / 26) % 1, [x, y] = F[n % 5]; ell(lerp(C[0], x, t), lerp(C[1], y, t) - Math.sin(Math.PI * t) * (92 + (n % 4) * 12), 2.3, 2.3); fill(`rgba(255,226,158,${b * Math.sin(Math.PI * t) * 0.95 + 0.02})`); }
    },
    heap({ s, now }) {
      sky(0.6); const H = 226; hills(H - 6, L, R, 0.5); ground(H - 4); city(470, H - 4, 0.6); poly([[-10, H - 2], [-10, H - 70], [38, H - 70], [38, H - 2]], '#17233f', PALE, 0.8, 1.2); poly([[L, H - 2], [L, H - 62], [-10, H - 62], [-10, H - 2]], '#17233f', PALE, 0.7, 1.2);
      // 城墙外的垃圾堆：碎陶片、鱼骨头、灰；东西一件件扔上来，他的光还在上头亮着
      g.beginPath(); g.moveTo(70, H + 14); g.quadraticCurveTo(120, H - 34, 172, H - 50); g.quadraticCurveTo(214, H - 66, 254, H - 44); g.quadraticCurveTo(306, H - 26, 342, H + 14); g.closePath(); fill('#262a3e'); ink(PALE, 0.8, 1.3);
      const q = seeded(21); for (let n = 0; n < 34; n++) { const u = q() * 2 - 1, v = q(), x = 206 + u * 116, y = H + 8 - v * (1 - u * u) * 54, r = q() * 6, z = 5 + q() * 7, k = ramp(s, n * 0.13, 0.9 + n * 0.13), m = n % 5; if (k <= 0) continue; at(lerp(20, x, k), lerp(H - 80, y, k) - Math.sin(Math.PI * k) * 46, r + (1 - k) * 5, () => { if (m === 4) { seg(-z, 0, z, 0, LAMP, 0.95, 1.4); for (let j = -2; j < 3; j++) seg(j * z * 0.32, -3.6, j * z * 0.32 - 1.5, 3.6, LAMP, 0.95, 1.1); poly([[z, 0], [z + 5, -4], [z + 5, 4]], '#3a4770', LAMP, 0.95, 1); } else { poly([[-z, -z * 0.5], [-z * 0.2, -z * 0.8], [z, -z * 0.4], [z * 0.6, z * 0.5], [z * 0.1, z * 0.3], [-z * 0.5, z * 0.8]], m % 2 ? '#7a5240' : '#5e4640', CLAY, 0.95, 1.2); seg(-z * 0.7, -z * 0.25, z * 0.8, -z * 0.12, CLAY, 0.6, 0.9); } }); }
      const y = H - 62; haze(212, y, 74, 0.7, PAUL); light(212, y, 9.5, PAUL, 0.92 + 0.08 * Math.sin(now * 2)); light(186, y + 12, 5.4, LAMP, 0.8); light(240, y + 13, 5.4, LAMP, 0.8); for (let n = 0; n < 6; n++) { const t = (now * 0.12 + n / 6) % 1; ell(290 + Math.sin(t * 6 + n) * 9 + t * 20, H - 30 - t * 90, 3 + t * 8, 3 + t * 6); fill(`rgba(${PALE},${0.14 * Math.sin(Math.PI * t)})`); }
    },
    home({ s, now }) {
      sky(0.8); const H = 224; hills(H - 6, L, R, 0.5); ground(H - 4); g.beginPath(); g.rect(64, 70, 272, H - 66); fill('#141d3a'); ink(LAMP, 0.9, 1.6); g.beginPath(); g.rect(56, 59, 288, 12); fill('#25345e'); ink(LAMP, 0.95, 1.4); house(-90, H + 6, 80, 60, 0.6); house(500, H + 6, 84, 62, 0.6);
      // 晚上屋里一盏灯，孩子们一个个靠到父亲身边来
      haze(200, 176, 150, 0.75, '244,176,96'); lamp(262, 180, 1, now); poly([[228, 188], [228, 181], [298, 181], [298, 188]], WOOD, CLAY, 1, 1.4); for (const x of [236, 290]) seg(x, 188, x, H, CLAY, 1, 2.4); shelf(80, 146, 116); jar(96, 110, 24); jar(118, 110, 19); loaf(136, 110, 0.75);
      g.beginPath(); g.ellipse(186, H + 4, 104, 16, 0, 0, TAU); fill('#3a2f48'); ink(CLAY, 0.85, 1.3); g.beginPath(); g.ellipse(186, H + 4, 90, 12, 0, 0, TAU); ink(CLAY, 0.5, 0.9);
      const k = ramp(s, 0.4, 4.4); light(186, 196, 12, PAUL, 1); [[160, 212, 60], [178, 220, 90], [198, 219, 300], [214, 210, 320], [152, 226, 40], [220, 226, 340], [186, 231, 200]].forEach(([x, y, x0], n) => { const q = ease(cl(k * 1.5 - n * 0.07)), hop = Math.abs(Math.sin(q * 12)) * 5 * (1 - q); light(lerp(x0 < 186 ? 84 : 316, x, q), lerp(226, y, q) - hop, 5.4, LAMP, 1); });
      const h = ramp(s, 4, 6); haze(186, 212, 80, 0.6 * h);
    },
    many({ s, now }) {
      sky(0.9); const H = 210; hills(H - 6, L, R, 0.7); ground(H - 4);
      // 满地都是提着小棍、领孩子的仆人；父亲只有一个
      const q = ramp(s, 0, 3); GUARDS.forEach(([x, y, t]) => { const a = cl(q * 3 - t * 2), w = Math.sin(now * 1.4 + t * 9) * 1.5; fade(a, () => { light(x + w, y, 5.2, '150,164,196', 1); seg(x + w + 8, y + 9, x + w + 11, y - 15, CLAY, 1, 1.8); light(x + w - 10, y + 5, 3, LAMP, 1); }); });
      const k = ramp(s, 3, 5); haze(200, 218, 120 * k + 20, 0.9 * k); light(200, 210, 12.5, PAUL, 1); [[178, 224], [192, 232], [209, 232], [223, 224]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 1));
    },
    steps({ s, now }) {
      sky(1); const H = 176; hills(H, L, R, 1); ground(H - 2, 0.6); haze(330, H - 10, 120, 0.7);
      // 他走在前面，脚印留在地上；后面的人一步一步踩着他的脚印走
      const V = (t) => [lerp(-30, 320, t), 244 - t * 52 + Math.sin(t * 6) * 13], k = ramp(s, 0.2, 6), a = lerp(0.42, 0.94, k);
      for (let n = -14; n < 40; n++) { const t = n / 40; if (t > a - 0.02) break; const [x, y] = V(t); ell(x, y + 8 + (n % 2 ? 4 : -4), 5, 2.6, -0.15); fill('#0a1022'); ink(PAUL, 0.95, 1.2); }
      const m = (t, r, c, p0) => { const [x, y] = V(t); light(x, y - Math.abs(Math.sin(now * 5 + p0)) * 2.4 * (k < 1 ? 1 : 0), r, c, 1); }; m(a, 11, PAUL, 0); [0.13, 0.22, 0.31, 0.4, 0.5].forEach((d, n) => m(a - d, 6.4, LAMP, n)); 
      palm(26, 196, 58, 0.8); palm(392, 200, 66, 0.8); palm(-90, 200, 70, 0.7); palm(500, 206, 72, 0.7);
    },
    sail({ s, now }) {
      sky(1); moon(60, 46, 0.95, 0); hills(178, L, R, 0.6); at(330, 190, 0, () => { g.scale(0.72, 0.72); city(0, 0, 0.9); }); water(1, 7, 0.06, 182);
      // 一条船带着提摩太渡海，往哥林多去；保罗留在这边岸上
      poly([[L, 300], [L, 206], [10, 204], [34, 214], [48, 232], [44, 300]], '#17223f', PALE, 0.8, 1.3); light(16, 196, 9.5, PAUL, 1);
      const x = lerp(86, 206, ramp(s, 0.2, 6)), y = 226 + Math.sin(now * 1.1) * 1.6; at(x, y, Math.sin(now * 0.9) * 0.025, () => { g.scale(0.86, 0.86); ship({ sail: 1 }); }); light(x + 26, y - 19, 7, PAUL, 1); roll(x + 10, y - 13, 15, 3.4);
      for (let n = 0; n < 7; n++) seg(x - 60 - n * 13, y + 13 + (n % 2) * 3, x - 52 - n * 13, y + 13 + (n % 2) * 3, LAMP, 0.6 - n * 0.07, 1);
      [[290, 200], [308, 204], [350, 203], [368, 200]].forEach(([a, b]) => light(a, b, 4.4, LAMP, 0.95));
    },
    puff({ s, now, p, B }) {
      const late = !!B.p.burst; sky(0.8); const H = 222; hills(H - 6, L, R, 0.6); house(-10, H + 2, 60, 44, 0.6); house(396, H + 2, 60, 46, 0.6); house(-150, H + 2, 70, 50, 0.6); house(560, H + 2, 76, 52, 0.6); ground(H - 4);
      // 吹胀了的人：越吹越大，薄薄一层皮，里面是空的。金光一到，一个个瘪了
      const G = ramp(s, 0.5, 2.8), X = [[70, 40], [196, 52], [322, 42], [-70, 40], [470, 44]]; if (late) haze(lerp(-60, 200, G), 160, 190, 0.9 * G);
      X.forEach(([x, r], n) => {
        const hit = late ? cl((s - 2 - (n % 3) * 0.7) / 0.45) : 0, big = late ? 1 : ramp(s, 0.2 + n * 0.3, 3.6 + n * 0.3), q = lerp(7, r + Math.sin(now * 1.8 + n) * 2, big), cy = H + 8 - q;
        if (hit < 1) { ell(x, cy, q * (1 + hit * 0.18), q * (1 + hit * 0.18)); g.save(); g.globalAlpha = 1 - hit; fill('rgba(30,44,82,0.8)'); ink(LAMP, 0.95, 1.5); g.restore(); for (const [ra, a0, a1, w] of [[0.8, 3.5, 4.4, 2.6], [0.8, 0.5, 1, 1.4]]) { g.beginPath(); g.arc(x, cy, q * ra, a0, a1); ink(FAIR, 0.9 * big * (1 - hit), w); }
          // 从泡里喷出来的大话：一道道弯弯曲曲的线
          for (let m = -1; m < 2; m++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.08) pts.push([x + q + 4 + u * 17, cy + m * 9 + m * u * 7 + Math.sin(u * 10 - now * 4 + m) * 2.6]); path(pts); ink(LAMP, 0.85 * big * (1 - hit), 1.3); } }
        if (hit > 0) { const o = cl((s - 2 - (n % 3) * 0.7) / 1.6); if (o < 1) for (let m = 0; m < 12; m++) { const t = (m / 12) * TAU; at(x + Math.cos(t) * r * (1 + o * 0.6), cy + Math.sin(t) * r * (1 + o * 0.3) + o * o * 34, t + o * 3, () => { g.beginPath(); g.arc(0, 0, 8, 0, 1.3); ink(LAMP, 1 - o, 1.4); }); } }
        light(x, H + 2 + 6 * hit, 6, LAMP, 1);
      });
      // 真有能力的：一粒金光落进地里，石头被一棵长起来的苗顶开
      if (late) { const v = ramp(s, 4, 6.6), x = 134; haze(x, H - 10, 70, v); fade(cl(v * 3), () => { for (const e of [-1, 1]) at(x + e * (13 + 9 * v), H + 12, e * 0.5 * v, () => poly([[-13, 0], [-11, -15], [2, -20], [12, -10], [13, 0]], '#2b3b68', LAMP, 1, 1.5)); const h = 62 * v; seg(x, H + 12, x, H + 12 - h, GOLD, 1, 2.8); for (const [t, e] of [[0.45, 1], [0.65, -1], [0.85, 1], [1, -1]]) { const y = H + 12 - h * t; seg(x, y, x + e * 11 * v, y - 6 * v, GOLD, 1, 1.5); ell(x + e * 16 * v, y - 8 * v, 8 * v, 4 * v, -e * 0.5); fill('#6b5630'); ink(GOLD, 1, 1.4); } }); }
    },
    coming({ s, now }) {
      sky(1); const H = 176; moon(66, 48, 0.8); hills(H - 4, L, R, 0.9); at(322, H + 8, 0, () => { g.scale(0.84, 0.84); city(0, 0, 0.9); }); ground(H + 4, 0.4);
      const V = (t) => [lerp(-40, 300, t), 246 - 54 * t + Math.sin(t * 6.5) * 14], pts = Array.from({ length: 51 }, (_, m) => V(m / 40 - 0.15)); path([[L, 256], ...pts]); ink('84,70,66', 0.95, 17); path([[L, 247], ...pts.map(([x, y]) => [x, y - 8.5])]); ink(CLAY, 0.5, 1); path([[L, 265], ...pts.map(([x, y]) => [x, y + 8.5])]); ink(CLAY, 0.5, 1);
      // 保罗自己上路了，一步步走近城门
      const k = ramp(s, 0.2, 6), t = lerp(0.12, 0.76, k), [x, y] = V(t); for (let n = -6; n < 40; n++) { const u = n / 40; if (u > t - 0.03) break; const [a, b] = V(u); ell(a, b + (n % 2 ? 3 : -3), 3, 1.6); fill(`rgba(${PAUL},0.75)`); } haze(x, y - 6, 60, 0.7, PAUL); light(x, y - 7 - Math.abs(Math.sin(now * 5)) * 2 * (k < 1 ? 1 : 0), 10.5, PAUL, 1); seg(x + 13, y + 5, x + 17, y - 30, CLAY, 1, 2.2);
      [[292, 204], [312, 208], [332, 203], [352, 209], [374, 204]].forEach(([a, b]) => light(a, b, 4.8, LAMP, 1)); palm(20, 214, 50, 0.7); palm(-110, 220, 64, 0.7);
    },
    choice({ s, now }) {
      sky(0.8); const H = 226; hills(H - 6, L, R, 0.6); ground(H - 4); const a = ramp(s, 0.6, 2.4), b = ramp(s, 2.8, 5);
      // 两样摆在他们面前：左边一根棍子，右边一团温和的金光。挑哪一样，还没有答
      haze(96, 150, 90, 0.45 * a, RED); fade(a, () => at(96, H + 6, 0.14, () => { path([[0, 0], [-3, -50], [3, -96], [-1, -140]]); ink('30,20,24', 1, 11); path([[0, 0], [-3, -50], [3, -96], [-1, -140]]); ink(CLAY, 1, 8.4); path([[0, 0], [-3, -50], [3, -96], [-1, -140]]); ink('110,74,54', 1, 5.6); for (const [x, y] of [[-3, -34], [2, -78], [1, -116]]) { ell(x, y, 3.4, 2.4); ink(CLAY, 1, 1.2); } }));
      haze(304, 160, 60 + 100 * b, 0.95 * b); light(304, 166, 15 + Math.sin(now * 1.6), GOLD, b); if (b > 0) for (let n = 0; n < 16; n++) { const t = (now * 0.18 + n / 16) % 1; ell(304 + Math.sin(n * 2.4 + t * 2) * (16 + t * 44), 166 + t * 66, 2, 2); fill(`rgba(255,226,158,${b * Math.sin(Math.PI * t)})`); }
      light(200, H - 26, 11, PAUL, 1); [[150, 246], [172, 252], [194, 246], [216, 253], [238, 246], [258, 252], [132, 253], [-40, 244], [440, 244], [500, 240]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 1));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
