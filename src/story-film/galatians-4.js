// 《加拉太书》第 4 章的画面：继承人还是孩子的时候；时候满了；你们当初怎样接待我；夏甲与撒拉，两个约；自由妇人的儿女。
// 光色照第 1 章：保罗 橙，众人 蓝白，基督与上帝给的 金，拉拢的人 红；亚伯拉罕 金加圈，撒拉 淡粉，以撒 蓝白加圈，夏甲与以实玛利 橙加圈（照创世记第 16、17 章）；家里的管家、仆人 陶土色。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, FAIR, PAUL, RED, SAND, WARM, galProps, scatter } from './legacy/galatians-1.js';
import { TUTOR } from './galatians-3.js';
import { HAGAR, SARAH, abraham } from './legacy/genesis-17.js';
import { sinaiProps } from './legacy/exodus-19.js';

export const BEATS = [
  { at: '继承人还是孩童的时候', set: 'heir', dur: 8, p: {} },
  { at: '父亲预先定好的日子', set: 'store', dur: 8, p: {} },
  { at: '世界上那些基本的东西奴役', set: 'drag', dur: 7.5, p: {} },
  { at: '等到时候满了', set: 'full', dur: 8, p: {} },
  { at: '律法之下的人赎出来', set: 'redeem', dur: 8, p: {} },
  { at: '阿爸，父', set: 'abba', dur: 7.5, p: {} },
  { at: '借着上帝成了继承人', set: 'inherit', dur: 7.5, p: {} },
  { at: '本来不是神的作奴隶', set: 'stones', dur: 7.5, p: {} },
  { at: '怎么又转回那些', set: 'back', dur: 8, p: {} },
  { at: '你们守着日子', set: 'pegs', dur: 8, p: {} },
  { at: '是因为身体有病', set: 'ill', dur: 8, p: {} },
  { at: '像接待上帝的使者', set: 'welcome', dur: 7.5, p: {} },
  { at: '当初的那份福气', set: 'gift', dur: 8, p: {} },
  { at: '倒成了你们的仇敌', set: 'closed', dur: 7.5, p: {} },
  { at: '把你们隔在外面', set: 'court', dur: 8, p: {} },
  { at: '再受生产的阵痛', set: 'labor', dur: 8, p: {} },
  { at: '换一种口气说话', set: 'wish', dur: 7.5, p: {} },
  { at: '有两个儿子', set: 'two', dur: 7.5, p: {} },
  { at: '凭着应许生的', set: 'two', dur: 8, p: { born: 1 } },
  { at: '一个约出于西奈山', set: 'hagar', dur: 8, p: {} },
  { at: '那在上面的耶路撒冷', set: 'above', dur: 8, p: {} },
  { at: '不能生育、没有生养的女人', set: 'barren', dur: 8, p: {} },
  { at: '迫害那照着灵', set: 'mock', dur: 7.5, p: {} },
  { at: '把婢女和她的儿子赶出去', set: 'sent', dur: 8, p: {} },
  { at: '而是自由的妇人的儿女', set: 'free', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), two: { born: 0 } };
const HOST = scatter(60, L, R, 214, 268, 27, 22).filter(([x, y]) => Math.hypot(x - 200, (y - 214) * 2) > 60);

const sets = (K0) => {
  const K = galProps(K0), { J, me, one, both, far, step, trail, smog, hamlet, dunes, desk, g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, table, people, glory, rays, road, flow, tileHouse, house, door, chain, rock, torch, sack, wheat, basket, palm } = K;
  const A = abraham(K0), { longTent, tent } = A, { sinai } = sinaiProps(K0);
  const abe = (x, y, now, r = 8) => { haze(x, y, r * 6, 0.6); A.abe(x, y, now, 1, r); };
  const soil = (y) => { g.fillStyle = '#2b2636'; g.fillRect(L, y, R - L, 400); for (let n = 0; n < 6; n++) seg(L, y + n * n * 3.2, R, y + n * n * 3.2, SAND, n ? 0.24 - n * 0.03 : 0.7, n ? 0.8 : 1.3); };
  const estate = (x, y, lit = 1) => { box(x - 74, y - 92, 148, 92, '#26335a', LAMP, 1, 1.7); box(x - 84, y - 102, 168, 11, '#5e382c', CLAY, 1, 1.5); for (let r = 1; r < 6; r++) seg(x - 74, y - r * 15, x + 74, y - r * 15, LAMP, 0.18, 0.8); for (const [e, v] of [[46, 74]]) { box(x + e - 6, y - v, 12, 14, `rgba(255,206,122,${0.15 + 0.75 * lit})`, CLAY, 1, 1.2); } if (lit) haze(x, y - 40, 120, 0.4 * lit, '244,176,96'); };
  const stele = (x, y, w, h, n = 0) => { const e = n % 2 ? 1 : -1; poly([[x - w * 0.56, y], [x - w * 0.62, y - h * 0.34], [x - w * 0.36 + e * 4, y - h * 0.62], [x - w * 0.42 + e * 6, y - h * 0.9], [x + e * 9, y - h], [x + w * 0.3 + e * 5, y - h * 0.8], [x + w * 0.5, y - h * 0.5], [x + w * 0.4, y - h * 0.24], [x + w * 0.64, y]], '#2d3352', PALE, 1, 1.6); path([[x + e * 9, y - h], [x - w * 0.06, y - h * 0.62], [x + w * 0.1, y - h * 0.3], [x - w * 0.1, y]]); ink(PALE, 0.45, 1.1); path([[x - w * 0.62, y - h * 0.34], [x - w * 0.1, y - h * 0.42]]); ink(PALE, 0.35, 1); };
  /** 从瓦里起头的村口：几间屋子一条路 */
  const village = (lit) => { [[-150, 84, 60], [-50, 80, 56], [262, 84, 64], [350, 80, 58], [450, 84, 60], [550, 80, 56]].forEach(([x, w, h], n) => tileHouse(x, 208, w, h, typeof lit === 'number' ? lit : lit(n))); };
  return {
    heir({ s, now }) {
      const H = 222; scene(H, 1, 0.7); estate(296, H, 0.8); door(296, H, 36, 62, { open: 0.6, glow: 0.7 }); for (let n = 0; n < 14; n++) for (let r = 0; r < 2; r++) wheat(-40 + n * 15, H - 4 + r * 9 - 6, 20, now, 0.7, '222,190,110'); jar(376, H + 4, 34, 0.9); jar(396, H + 6, 28, 0.9); // 一队人搬着陶罐往屋里去，走在当中的小光是将来的主人，手里也捧着一只，和别人没有两样
      const k = cl(s / 7.4); [[0, TUTOR, 7], [0.13, TUTOR, 7], [0.26, LAMP, 4.6], [0.39, TUTOR, 7], [0.52, TUTOR, 7]].forEach(([d, c, r], n) => { const t = k * 0.86 + 0.42 - d, x = lerp(-40, 284, t), y = 244 - step(now + n * 0.7, k < 1); jar(x + 12, y + 8, r > 5 ? 23 : 15, 1); if (r < 5) { haze(x, y, 40, 0.5 * ramp(s, 1, 3)); flow((u) => [lerp(x, 296, u), lerp(y - 8, H - 98, u) - Math.sin(Math.PI * u) * 24], now, { n: 6, k: ramp(s, 1.6, 4), sp: 0.16, r: 1.5 }); } one(x, y, r, c, 1, 0.35); });
    },
    store({ s, now }) {
      const H = 224, k = cl(s / 7), day = (k * 4) % 1, up = k >= 1 ? 0.85 : Math.sin(Math.PI * day), open = ramp(s, 6, 7.8); sky(1 - 0.45 * up); dawn(0.35 * up); { const t = k >= 1 ? 0.7 : day; const X = lerp(-20, 420, t), Y = 130 - Math.sin(Math.PI * t) * 100; haze(X, Y, 70, 0.6 * up); light(X, Y, 11, GOLD, cl(up * 3)); } hills(H, L, R, 0.7); ground(H); estate(232, H, 0.3); door(232, H, 48, 74, { open: open * 0.8, glow: open }); // 太阳升了又落，库房的门一直锁着，两个管家站在门口；父亲定的日子到了，门才开
      if (open < 0.5) { box(222, H - 42, 30, 7, '#6a4a30', CLAY, 1 - open, 1.4); for (const e of [226, 246]) seg(e, H - 47, e, H - 30, IRONC, 1 - open, 2); } one(178, 232, 9, TUTOR, 1, 0.5); one(288, 232, 9, TUTOR, 1, 0.5); poly([[320, H - 34], [366, H - 36], [369, H + 2], [320, H + 2]], '#33406a', LAMP, 1, 1.3); for (let n = 0; n < Math.floor(k * 4 + 0.01); n++) seg(330 + n * 9, H - 26, 331 + n * 9, H - 9, FAIR, 1, 2.4); const x = lerp(120, 156, open); light(x, 244 - step(now, k < 1) * 0.6, lerp(4.4, 7, k), LAMP, 1 - open); light(x, 244, 7, WARM, open); haze(x, 244, 44, 0.6 * open); jar(96, 254, 18, 0.9);
    },
    drag({ s, now }) {
      const H = 226, k = cl(s / 7); scene(H, 0.5, 0.4); smog(200, 90, 170, now, 0.35, '90,92,120'); // 一群小小的光，拖着比自己大得多的石头，锁链在地上拖出印子
      [[0, 1], [150, 0.8], [-190, 0.9], [330, 0.9]].forEach(([d, z], n) => { const x = lerp(-90, 150, k) + d, y = 236 + (n % 2) * 14; poly([[x - 44 * z, y + 8], [x - 40 * z, y - 38 * z], [x + 24 * z, y - 44 * z], [x + 38 * z, y - 22 * z], [x + 40 * z, y + 8]], '#30385c', PALE, 1, 1.6); path([[x - 20 * z, y - 40 * z], [x - 10 * z, y - 16 * z], [x - 18 * z, y + 6]]); ink(PALE, 0.4, 1); chain(x + 38 * z, y - 10, x + 92 * z, y - 2, 5, { w: 0.95 }); for (const [a, b] of [[98, -6], [112, 6], [118, -12]]) light(x + a * z, y + b - step(now * 0.6 + a), 5, LAMP, lerp(1, 0.5, k)); for (const e of [6, 11]) seg(x - 48, y + e, x - 48 - 120 * k, y + e, PALE, 0.55, 2); });
    },
    full({ s, now }) {
      const H = 228, k = cl(s / 3.6), d = ramp(s, 3.4, 6); scene(H, 1, 0.6); const lv = 0.45 + 0.55 * k; g.beginPath(); g.moveTo(66, 130); g.bezierCurveTo(26, 160, 40, 214, 72, H + 8); g.lineTo(122, H + 8); g.bezierCurveTo(154, 214, 168, 160, 128, 130); g.closePath(); fill('#5b4334'); g.save(); g.clip(); g.fillStyle = 'rgba(150,196,250,0.55)'; g.fillRect(20, lerp(H + 8, 130, lv), 160, 120); g.restore(); ink(CLAY, 1, 2); ell(97, 130, 31, 8); fill(k >= 1 ? 'rgba(180,214,255,1)' : '#0a1020'); ink(CLAY, 1, 1.8); for (let n = 0; n < 3; n++) { const t = (now * 0.8 + n / 3) % 1; ell(97, lerp(-20, 128, t * t), 2.4, 4); fill(`rgba(190,220,255,${k < 1 ? 0.95 : 0})`); } if (k >= 1) for (const e of [-1, 1]) flow((t) => [97 + e * (30 + t * 16), 132 + t * 92], now, { n: 5, sp: 0.5, c: '190,220,255', ph: e * 0.2 }); // 水一滴一滴，罐子满了；满的那一刻，金光降到一间小屋里，屋里墙上挂着律法的书卷
      box(214, 118, 156, H - 118, '#241f33', CLAY, 1, 2); box(206, 108, 172, 11, '#24325a', PALE, 1, 1.4); K.scroll(336, 154, 40, 32, 1, 1); lamp(250, 150, 0.7, now); box(230, 150, 38, 4, '#5a4030', CLAY, 1, 1); one(272, 208, 8, '176,206,255', 1, 0.4); haze(296, 20, 140, 0.8 * ramp(s, 2.8, 4.4)); if (d > 0) { const y = lerp(-30, 212, d); haze(300, y, 70, 0.9); light(300, y, lerp(11, 6, d), GOLD, 1); rays(300, y, 13, 24, now, 1 - 0.3 * d); flow((t) => [300, lerp(-40, y, t)], now, { n: 8, sp: 0.4 }); }
    },
    redeem({ s, now }) {
      const H = 222; scene(H, 1, 0.5); estate(318, H, 1); door(318, H, 44, 72, { open: 1, glow: 1 }); box(-20, 134, 124, H - 132, '#141a32', PALE, 0.9, 1.6); for (let r = 1; r < 6; r++) seg(-20, 134 + r * 15, 104, 134 + r * 15, PALE, 0.16, 0.8); box(74, 170, 30, 54, '#070b18', PALE, 1, 1.4); const a = ramp(s, 0, 1.6), b = ramp(s, 1.2, 2.6); // 金光走到被锁着的人那里，锁链松开掉在地上；他们跟着走出来，走进那座亮着的大屋
      const gx = lerp(270, 128, a) + 128 * ramp(s, 3, 6.6), gy = 206; road((t) => [lerp(98, 330, t), 242], () => 11, { n: 14 }); chain(6, 228, 56, lerp(212, 242, b), lerp(8, 0, b)); chain(56 + 14 * b, lerp(212, 246, b), 104 + 10 * b, 244, lerp(6, 0, b)); [[26, 212], [48, 226], [68, 208], [38, 240], [84, 230]].forEach(([x, y], n) => { const q = ramp(s, 2.4 + n * 0.5, 5.4 + n * 0.5); both(lerp(x, 318 + (n - 2) * 11 - 4, q), lerp(y, 226 + (n % 2) * 8, q) - step(now + n, q > 0 && q < 1), 6.4, ramp(s, 1.4, 3)); }); rays(gx, gy, 18, 34, now, 1); glory(gx, gy, 12, now);
    },
    abba({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 3.4), q = ramp(s, 3, 6); scene(H, 1, 0.5); haze(200, 0, 220, 0.9); glory(200, 16, 15, now); rays(200, 16, 22, 48, now, 1); [[66, 224], [112, 244], [156, 222], [200, 246], [244, 222], [288, 244], [334, 224]].forEach(([x, y], n) => { const u = ramp(s, 0.4 + n * 0.3, 2.4 + n * 0.3); flow((t) => [lerp(200 + (x - 200) * 0.2, x, t), lerp(34, y, t)], now, { n: 5, k: u * (1 - q), sp: 0.3, ph: n * 0.14 }); haze(x, y, 54, 0.7 * u); light(x, y, 9.5, LAMP, 1); light(x, y, 5.4 * u + 0.1, GOLD, u); // 金光一点点落进每个人心里；然后每个人心里的声音都往上叫
        for (let m = 0; m < 9; m++) { const t = (now * 0.24 + m / 9 + n * 0.1) % 1, e = 1.5 + 1.4 * Math.sin(Math.PI * t); ell(lerp(x, 200, t * t) + Math.sin(t * 9 + n) * 4 * (1 - t), lerp(y - 12, 36, t), e, e); fill(`rgba(255,226,158,${q * Math.sin(Math.PI * t)})`); } }); far(now, 0.4); k;
    },
    inherit({ s, now }) {
      const H = 222, k = ramp(s, 0.2, 2.6), q = ramp(s, 2.4, 6); sky(1 - 0.35 * q); dawn(0.5 * q); hills(H, L, R, 0.8); ground(H); estate(200, H, 1); box(148, 146, 104, 76, '#2a2030', CLAY, 1, 2); haze(200, 190, 130, 0.9 * k); for (const [x, h] of [[162, 40], [184, 32], [240, 42]]) { jar(x, H, h * lerp(0.6, 1, k), 1); } basket(214, H, 13); for (const e of [-1, 1]) poly([[200 + e * 52, 146], [200 + e * lerp(2, 74, k), 146 - 5 * k], [200 + e * lerp(2, 74, k), 222 + 8 * k], [200 + e * 52, 222]], '#5a3d26', CLAY, 1, 1.6); // 库房的门全开了，当年的孩子走进去；田里的麦子、罐里的粮，都是他的
      for (let n = 0; n < 34; n++) { const x = L + n * 37; if (x > 90 && x < 310) continue; wheat(x, H + 26, lerp(18, 36, q), now, 0.95, '244,206,120'); wheat(x + 16, H + 42, lerp(18, 34, q), now, 0.9, '244,206,120'); } const y = lerp(268, 232, k); both(200, y - step(now, k < 1), lerp(6, 11, k), k); rays(200, y, 17, 30, now, q); one(140, 246, 7, TUTOR); one(262, 246, 7, TUTOR);
    },
    stones({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 3.4); scene(H, 0.6, 0.6); [[70, 34, 92, 0], [138, 30, 74, 1], [200, 46, 124, 2], [266, 32, 84, 0], [330, 34, 98, 1], [-60, 32, 80, 2], [460, 34, 88, 0], [560, 30, 70, 1]].forEach(([x, w, h, n]) => stele(x, H, w, h, n)); smog(200, 106, 80, now, 0.4, '96,92,120'); // 一排立着的石头，不会听也不会动；人在底下低低地伏着，把吃的喝的堆在它们脚前
      box(172, H - 4, 56, 18, '#26335a', PALE, 1, 1.3); for (let n = 0; n < 5; n++) { const t = (now * 0.12 + n / 5) % 1; ell(200 + Math.sin(t * 7 + n) * 12, 210 - t * 120, 3 + t * 9, 3 + t * 6); fill(`rgba(150,156,186,${0.3 * (1 - t)})`); } loaf(188, 216, 1); loaf(210, 216, 1); [[66, 0], [104, 1], [142, 2], [258, 3], [298, 4], [338, 5], [20, 6], [382, 7]].forEach(([x, n]) => { const y = lerp(232, 254, k * (0.85 + 0.15 * Math.sin(now * 1.4 + n))); haze(x, 262, 22, 0.3 * k, LAMP); light(x, y, 6.2, LAMP, lerp(1, 0.6, k)); }); chain(-20, 272, 420, 270, 3, { a: 0.7 });
    },
    back({ s, now }) {
      const H = 206, k = ramp(s, 0.2, 1.8), b = ramp(s, 2.4, 7); sky(1); hills(H, L, R, 0.7); ground(H, 0.6); [[36, 30, 80, 0], [84, 34, 100, 1], [-40, 30, 70, 2], [-120, 32, 84, 0]].forEach(([x, w, h, n]) => stele(x, H + 4, w, h, n)); smog(60, 130, 80, now, 0.45, '96,92,120'); haze(336, 130, 150, 0.95); rays(336, 130, 24, 48, now, 1); glory(336, 130, 17, now); road((t) => [lerp(40, 350, t), 240 + Math.sin(t * 6) * 5], () => 14, { n: 20 }); // 明明已经站在光底下，又一个个掉头，往那排石头走回去
      [[312, 226], [336, 240], [360, 228], [324, 254], [288, 242]].forEach(([x, y], n) => { const q = ramp(b, n * 0.1, 0.55 + n * 0.1), X = lerp(lerp(x - 60, x, k), 62 + n * 24, q); trail((t) => [lerp(x, 62 + n * 24, t), y - 2], q, LAMP, 16, 0.4); both(X, y - step(now + n, q > 0 && q < 1), 6.6, k * (1 - q)); });
    },
    pegs({ s, now }) {
      const H = 236, k = cl(s / 7), N = Math.min(29, Math.floor(k * 30)); scene(H, 1, 0.4); poly([[94, H - 2], [97, 150], [92, 104], [99, 80], [150, 74], [214, 78], [262, 73], [296, 82], [308, 96], [304, 160], [309, H - 2]], '#2f3a62', LAMP, 1, 2); poly([[84, H + 6], [88, H - 6], [314, H - 6], [318, H + 6]], '#26335a', LAMP, 1, 1.4); // 石板历上一天一个孔，木钉一格一格往前挪；天上的月亮缺了又圆，他们一天也不敢错过
      for (let n = 0; n < 30; n++) { const x = 122 + (n % 6) * 31, y = 100 + Math.floor(n / 6) * 27; ell(x, y, 3.6, 3.6); fill('#080c18'); ink(LAMP, 0.7, 1); for (let m = 0; m < 3; m++) seg(x + 8 + m * 4, y - 3, x + 9 + m * 4, y + 3 - (n + m) % 3, LAMP, 0.4, 1); } { const x = 122 + (N % 6) * 31, y = 100 + Math.floor(N / 6) * 27; haze(x, y, 28, 0.8); seg(x, y, x + 5, y - 11, CLAY, 1, 5); ell(x + 6, y - 12, 4, 4); fill('#a9773f'); ink(FAIR, 1, 1.2); }
      { const u = k * 2 - 1, x = 200, y = 38; ell(x, y, 17, 17); fill('#1c2748'); ink(FAIR, 0.8, 1); g.beginPath(); g.arc(x, y, 17, -Math.PI / 2, Math.PI / 2, u > 0); g.ellipse(x, y, 17 * Math.abs(1 - Math.abs(u) * 2) + 0.01, 17, 0, Math.PI / 2, -Math.PI / 2, (Math.abs(u) < 0.5) === (u > 0)); g.closePath(); fill('#e9d7a6'); haze(x, y, 60, 0.5 * (1 - Math.abs(u))); }
      [[34, 244], [62, 254], [330, 252], [146, 256], [186, 262], [236, 256]].forEach(([x, y], n) => light(x, y + Math.sin(now + n), 6, LAMP, 1)); me(368, 238, 10, now);
    },
    ill({ s, now }) {
      const H = 212, k = cl(s / 6), x = lerp(-20, 214, k); scene(H, 1, 0.8); village(0.8); road((t) => [lerp(L, R, t), 242 + Math.sin(t * 20) * 3], () => 13, { n: 50 }); door(262, 208, 24, 40, { open: 1, glow: ramp(s, 4, 6.4) }); // 他走走停停，光一明一暗，好不容易撑到一户人家门口；门开了，席子铺好，水也端来
      const q = ramp(s, 4.4, 6.6); fade(q, () => { poly([[222, 262], [236, 250], [308, 250], [300, 262]], '#6b5637', CLAY, 1, 1.4); for (let n = 1; n < 7; n++) seg(222 + n * 11, 262, 236 + n * 10.4, 250, CLAY, 0.45, 0.8); jar(326, 260, 28, 1); }); one(lerp(262, 288, q), lerp(204, 236, q), 7, LAMP, ramp(s, 3.8, 4.6)); const f = 0.62 + 0.38 * Math.sin(now * 3.1) * Math.sin(now * 1.3), y = 236 + Math.sin(k * 26) * 5; for (let m = 0; m < 16 * k; m++) { ell(lerp(-20, 214, m / 16) + (m % 3) * 3, 246 + Math.sin((m / 16) * 26) * 5, 2.4, 1.3); fill(`rgba(${PAUL},0.6)`); } haze(x, y, 60, 0.5 * f, PAUL); light(x, y, 8.6, PAUL, 0.45 + 0.5 * f);
    },
    welcome({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 4), q = ramp(s, 3, 6); scene(H, 1, 0.8); village(1); haze(180, 224, lerp(60, 170, q), 0.9 * q); rays(180, 226, 20, 46, now, q); [[-20, 220, 100, 214], [-30, 262, 108, 250], [60, 206, 136, 200], [262, 206, 222, 200], [350, 206, 256, 214], [430, 250, 250, 248], [410, 262, 210, 264], [30, 280, 148, 266]].forEach(([a, b, X, Y], n) => { const u = ramp(s, 0.2 + n * 0.25, 2.6 + n * 0.3), x = lerp(a, X, u), y = lerp(b, Y, u) - step(now + n, u < 1); lamp(x + (X < 180 ? 16 : -4), y + 14, 0.5, now + n, 1); both(x, y, 6.6, q); }); me(180, 226, 10, now); if (q > 0) light(180, 226, 10.5, WARM, 0.65 * q); k; // 家家户户提着灯迎出来，把他围在中间，待他像待天上来的客人
    },
    gift({ s, now }) {
      const H = 212, k = cl(s / 6.4); scene(H, 1, 0.8); village((n) => 1 - ramp(s, 0.4 + n * 0.5, 1.6 + n * 0.5)); haze(200, 236, lerp(50, 190, k), 0.9 * k, '244,176,96'); me(200, 226, 10, now); // 他们把自己家里的灯一盏盏全捧来给他，自己的屋子都黑了
      [[-50, 116, 244], [262, 250, 226], [350, 286, 246], [60, 148, 222], [-150, 88, 262], [450, 316, 262], [24, 142, 266], [380, 254, 266], [130, 200, 272]].forEach(([a, X, Y], n) => { const u = ramp(s, 0.2 + n * 0.5, 2 + n * 0.5), x = lerp(a, X, u), y = lerp(204, Y, u); light(x + (X < 200 ? -18 : 18), y - 4 - step(now + n, u > 0 && u < 1), 5.8, LAMP, 1); if (u > 0) lamp(x, y + 4, 0.72, now + n, 1); });
    },
    closed({ s, now }) {
      const H = 212, k = ramp(s, 0.6, 3.6); scene(H, 0.7, 0.8); village(1 - 0.8 * k); [[262, 24, 40], [350, 24, 38], [-50, 24, 38], [450, 24, 40]].forEach(([x, w, h]) => { box(x - w * 0.3 - 8, 208 - h * 0.95, w * 0.9 * k, h * 0.95, '#4a3426', CLAY, k, 1.3); }); // 同一个村子，同一个人提着灯来说真话，人都退回屋里，把门关上了
      [[250, 228, 262], [286, 240, 262], [330, 232, 350], [364, 244, 350], [88, 236, -50], [116, 250, -50]].forEach(([x, y, X], n) => { const q = ramp(s, 0.4 + n * 0.25, 3 + n * 0.25); light(lerp(x, X, q), lerp(y, 204, q), 6, LAMP, 1 - ramp(q, 0.8, 1)); }); me(182, 236, 10.4, now); lamp(212, 252, 1.05, now); haze(182, 236, 80, 0.4, PAUL); trail((t) => [lerp(L, 172, t), 240], 1, PAUL, 44, 0.5); if (k > 0.6) for (let n = 0; n < 4; n++) flow((t) => [lerp(196, 240, t), 232 - n * 2 + Math.sin(t * 5 + n) * 6], now, { n: 2, k: 1, sp: 0.4, ph: n * 0.23, r: 1.5, c: '255,206,160', a: 1 - t0(now, n) });
    },
    court({ s, now }) {
      const H = 200, k = ramp(s, 0.2, 2.8); scene(H - 30, 0.9, 0.5); const P = (t, r = 1) => [200 + Math.cos(t) * 104 * r, 206 + Math.sin(t) * 44 * r]; const stake = (n) => { const t = ((n - 0.5) / 22) * TAU, u = ((n + 0.5) / 22) * TAU, [x, y] = P(t), [X, Y] = P(u), h = 30 * ramp(k * 22, n * 0.7, n * 0.7 + 4); if (h <= 0.5) return; poly([[x, y + 5], [x, y + 5 - h], [X, Y + 5 - h], [X, Y + 5]], '#4a3438'); seg(x, y + 5 - h, X, Y + 5 - h, CLAY, 1, 2); seg(x, y + 5, X, Y + 5, CLAY, 0.9, 1.4); for (let m = 1; m < 3; m++) { seg(x, y + 5 - h * m / 3, X, Y + 5 - h * m / 3, CLAY, 0.45, 0.9); } for (let m = 0; m < 3; m++) { const w = ((m + n) % 2) * 0.5 + 0.25, a = lerp(x, X, w), b = lerp(y, Y, w) + 5 - h * m / 3; seg(a, b, a, b - h / 3, CLAY, 0.45, 0.9); } }; const O = Array.from({ length: 22 }, (_, n) => n).sort((a, b) => Math.sin((a / 22) * TAU) - Math.sin((b / 22) * TAU)); // 红的人在里头砌起一圈矮墙；外面的人绕着它转，急着想进去
      haze(200, 200, 90, 0.8, RED); O.filter((n) => Math.sin((n / 22) * TAU) < 0).forEach(stake); [[168, 204], [198, 194], [230, 206], [204, 216]].forEach(([x, y], n) => one(x, y + Math.sin(now * 1.4 + n), 7.4, RED, 1, 0.5)); O.filter((n) => Math.sin((n / 22) * TAU) >= 0).forEach(stake); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + s * 0.3 * k + 0.2, [x, y] = P(t, 1.42 + 0.08 * Math.sin(now * 2 + n * 2)); light(x, y + 4, 6.2, LAMP, 1); } one(376, 160, 9, PAUL, 1, 0.5);
    },
    labor({ s, now }) {
      const H = 232, k = cl((s - 0.4) / 6.2), pulse = Math.max(0, Math.sin(now * 2.2)); scene(H, 0.9, 0.4); haze(200, 232, 60 + 40 * pulse, 0.6, PAUL); for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); g.ellipse(200, 236, 14 + t * 150, 4 + t * 26, 0, 0, TAU); ink(PAUL, 0.7 * (1 - t), 1.8); } me(200, 232, 10 + pulse * 1.6, now); // 他一阵一阵地疼；围着他的那些人，心里的光一点点成形，由淡变亮
      [[60, 214], [112, 188], [170, 176], [232, 176], [290, 188], [342, 214]].forEach(([x, y], n) => { const u = ramp(k, n * 0.08, 0.55 + n * 0.08); flow((t) => [lerp(200, x, t), lerp(222, y + 8, t) - Math.sin(Math.PI * t) * 20], now, { n: 6, k: 1, sp: 0.25, ph: n * 0.2, c: '255,206,160', r: 1.7 }); both(x, y, lerp(6, 10.5, u), u, lerp(0.6, 1, u)); });
    },
    wish({ s, now, half }) {
      const k = ramp(s, 0.8, 3.6), q = ramp(s, 3, 6.6); desk(now, half, { write: 0.55, pen: 0, win: null, at: [116, 160], w: 130, h: 70, cols: 2 }); box(230, 58, 142, 96, '#0a1228', CLAY, 1, 2.4); g.save(); g.beginPath(); g.rect(231, 59, 140, 94); g.clip(); { const u = g.createLinearGradient(0, 58, 0, 154); u.addColorStop(0, '#0a1228'); u.addColorStop(1, '#22335a'); g.fillStyle = u; g.fillRect(230, 58, 142, 96); } for (const [a, b] of [[250, 74], [282, 82], [318, 70], [350, 88], [300, 96]]) { ell(a, b, 1.2, 1.2); fill(`rgba(${LAMP},0.9)`); } poly([[230, 154], [230, 124], [262, 108], [296, 124], [336, 104], [372, 122], [372, 154]], '#1a2546', PALE, 0.8, 1.1); hamlet(312, 146, 0.52, 0.5 + 0.5 * q); g.restore(); box(222, 154, 158, 8, '#4a3426', CLAY, 1, 1.4); // 信写到一半停了笔，他走到窗边，望着远处他们的村子
      const x = lerp(176, 282, k); me(x, lerp(214, 196, k) - step(now, k > 0 && k < 1), 10.4, now); flow((t) => [lerp(x, 312, t), lerp(186, 142, t) - Math.sin(Math.PI * t) * 14], now, { n: 7, k: q, sp: 0.22, c: '255,206,160' }); seg(60, 200, 84, 196, CLAY, 1, 2.6);
    },
    two({ s, now, p, B }) {
      const b = p.born, H = 214, a = B.p.born ? 1 : ramp(s, 0.4, 3.6); sky(1); hills(H - 14, L, R, 0.9); soil(H - 14); longTent(290, H + 10, 184, { door: -0.1, lit: 0.6 + 0.4 * b, k: 1 }); tent(76, H + 8, 1.7, 1, 1); abe(200, lerp(196, 246, a), now, 9); // 两顶帐篷，两个母亲；小帐篷里的孩子像平常那样生下来，大帐篷里的孩子，是照着天上来的应许生的
      const hx = lerp(76, 88, a), sx = lerp(280, 268, a); one(hx, lerp(206, 236, a), 8, HAGAR, 1, 0.5); ring(hx, lerp(206, 236, a), 14, HAGAR, 0.7, 1.2); one(sx, lerp(206, 238, a), 8, SARAH, 1, 0.5); ring(sx, lerp(206, 238, a), 14, SARAH, 0.7, 1.2); if (B.p.born) { const u = ramp(s, 0.4, 2), v = ramp(s, 3.6, 5.4), w = ramp(s, 1.4, 4); if (u > 0) { one(112, 246, 5 * u, HAGAR, u, 0.4); ring(112, 246, 9, HAGAR, 0.7 * u, 1); } haze(290, 30, 150, 0.9 * w); light(290, 36, 8 * w + 0.1, GOLD, w); rays(290, 36, 13, 28, now, w); flow((t) => [lerp(290, 294, t) + Math.sin(t * 8) * 8, lerp(48, 240, t)], now, { n: 16, k: w, sp: 0.25 }); if (v > 0) { haze(296, 248, 50, 0.8 * v); one(296, 248, 5 * v, '176,206,255', v, 0.5); ring(296, 248, 9, GOLD, 0.9 * v, 1.2); } }
    },
    hagar({ s, now }) {
      const H = 206, k = cl((s - 0.6) / 4.6); sky(0.8); sinai(84, H - 6, 186, 134, now, { cloud: 0.7, fire: 0.4 }); hills(H - 6, 200, R, 0.7); soil(H - 6); tent(96, H + 20, 1.3, 1, 1); one(142, H + 20, 8, HAGAR, 1, 0.5); ring(142, H + 20, 14, HAGAR, 0.7, 1.2); J.jerusalem(320, H + 6, 0.42, now, { lit: 0.35, gate: 0.3 }); // 从西奈山脚下拉出一条锁链，一直拉到现在的耶路撒冷，绕在城外的人脚边
      const pts = [[156, 244], [220, 262], [288, 240]]; if (k > 0) chain(156, 244, lerp(156, 256, cl(k * 1.6)), lerp(244, 256, cl(k * 1.6)), 7); if (k > 0.6) chain(256, 256, lerp(256, 388, (k - 0.6) * 2.5), lerp(256, 242, (k - 0.6) * 2.5), 9); pts.length; [[270, 238], [296, 246], [322, 238], [350, 248], [374, 236], [308, 262], [342, 264]].forEach(([x, y], n) => light(x, y, 6, LAMP, lerp(1, 0.55, ramp(k, 0.5 + n * 0.05, 0.8 + n * 0.03))));
    },
    above({ s, now }) {
      const k = ramp(s, 0.2, 3.4), q = ramp(s, 2.6, 6.6); sky(1 - 0.3 * k); haze(200, 70, 240, 0.95 * k); fade(0.15 + 0.85 * k, () => { J.jerusalem(200, 138, 0.72, now, { lit: 1, gate: 1 }); }); for (const [x, y, w] of [[40, 148, 44], [96, 156, 40], [156, 152, 38], [214, 158, 44], [272, 152, 40], [330, 156, 42], [382, 148, 40], [-40, 152, 48], [-120, 158, 50], [470, 154, 48], [560, 158, 50]]) { ell(x + Math.sin(now * 0.2 + x) * 5, y, w, 13); fill('#5b5570'); ink(WARM, 0.8, 1.2); ell(x + Math.sin(now * 0.2 + x) * 5, y + 5, w * 0.7, 7); fill('#4a4662'); } // 云上面那座城，门一直开着；地上的人，一个个被她的光接上去
      ground(232, 0.4); [[56, 252], [104, 244], [150, 256], [244, 246], [292, 256], [344, 246]].forEach(([x, y], n) => { const u = ramp(s, 2.4 + n * 0.45, 5.4 + n * 0.4), X = lerp(x, 200 + (n - 2.5) * 13, u), Y = lerp(y, 142 + (n % 2) * 5, u); flow((t) => [lerp(200, x, t), lerp(150, y - 8, t)], now, { n: 5, k: q, sp: 0.26, ph: n * 0.15 }); both(X, Y, lerp(6.6, 4.8, u), ramp(u, 0.1, 0.5)); }); far(now, 0.5);
    },
    barren({ s, now }) {
      const H = 200, k = cl((s - 1) / 6); sky(1); hills(H, L, R, 0.8); soil(H); haze(200, 200, 230, 0.8 * k); longTent(200, H + 14, 130, { door: 0.1, lit: 0.25 + 0.75 * k }); one(214, 224, 8.4, SARAH, 1, 0.5); ring(214, 224, 14, SARAH, 0.8, 1.2); // 本来只有一顶孤零零的帐篷、一个人；孩子一个接一个亮起来，多得满地都是
      HOST.forEach(([x, y, t], n) => { const u = ramp(k, (Math.hypot(x - 200, y - 220) / 640) * 0.8, (Math.hypot(x - 200, y - 220) / 640) * 0.8 + 0.12); if (u > 0) { haze(x, y, 24, 0.5 * u); light(x, y - Math.abs(Math.sin(now * 2 + n)) * 3 * u, 5 * u, WARM, u); } }); tent(-60, H - 2, 0.9, 1, 1); tent(420, H - 2, 0.9, 1, 1); if (k > 0) rays(214, 224, 20, 38, now, k);
    },
    mock({ s, now }) {
      const H = 202, k = ramp(s, 0.4, 4); sky(0.9); hills(H, L, R, 0.8); soil(H); longTent(300, H + 12, 150, { door: -0.2, lit: 0.8 }); const j = Math.sin(now * 5) * 5, X = lerp(70, 188, k) + j * 1.6, x = lerp(150, 250, k) + Math.abs(j); haze(X, 240, 80, 0.8, RED); one(X, 240, 9, HAGAR, 1, 0.5); ring(X, 240, 15, HAGAR, 0.8, 1.4); one(x, 244, 5.4, '176,206,255', 1, 0.5); ring(x, 244, 10, GOLD, 0.8, 1.2); for (let n = 0; n < 7; n++) { const t = (now * 0.9 + n / 7) % 1; seg(lerp(X + 16, x - 14, t), 232 + n * 3, lerp(X + 16, x - 14, t) + 7, 232 + n * 3, '255,96,80', Math.sin(Math.PI * t), 3.4); } // 大的那个一步步逼着小的往后退；现在也一样，红的人在外头逼着众人
      const q = ramp(s, 3.6, 6); [[-6, 252], [24, 262], [6, 236]].forEach(([a, b], n) => one(a + 36 * q + Math.sin(now * 4 + n) * 3, b, 7, RED, q, 0.5)); [[92, 262], [118, 270], [104, 254]].forEach(([a, b]) => light(a + 18 * q, b, 6, LAMP, q)); one(286, 218, 8, SARAH, 1, 0.5);
    },
    sent({ s, now }) {
      const H = 196, k = cl(s / 7.4); sky(0.7); dawn(0.5); hills(H, L, R, 0.7); dunes(212, '#4a3a42', 3); longTent(326, 216, 132, { door: 0, lit: 0.7 }); abe(300, 232, now, 8); one(330, 236, 7.4, SARAH); ring(330, 236, 13, SARAH, 0.7, 1.2); // 天刚亮，母子两个带着饼和水，往旷野走去，越走越远
      const f = (t) => [lerp(262, 44, t), lerp(238, 214, t) + Math.sin(t * 7) * 5], [x, y] = f(k), z = lerp(1, 0.74, k); trail(f, k, HAGAR, 26, 0.8); one(x, y - step(now, k < 1), 8.4 * z, HAGAR, 1, 0.55); ring(x, y, 14 * z, HAGAR, 0.7, 1.2); one(x + 26 * z, y + 5 - step(now + 1, k < 1), 5.6 * z, HAGAR, 1, 0.45); ring(x + 26 * z, y + 5, 10 * z, HAGAR, 0.7, 1); sack(x - 22 * z, y + 14, 0.5 * z); loaf(x - 38 * z, y + 14, 0.8 * z);
    },
    free({ s, now }) {
      const H = 206, k = ramp(s, 1.4, 5.4), q = ramp(s, 4, 6.8); sky(1 - 0.3 * q); dawn(0.35 * q); hills(H - 6, L, R, 0.8); soil(H - 6); haze(296, 200, 170, 0.9 * q); longTent(300, H + 12, 176, { door: 0, lit: 1 }); one(262, 224, 8.4, SARAH, 1, 0.5); ring(262, 224, 14, SARAH, 0.8, 1.2); one(284, 234, 6, '176,206,255', 1, 0.5); ring(284, 234, 10.5, GOLD, 0.9, 1.2); // 锁链丢在身后的地上；他们都走到自由的妇人这一边来，和以撒站在一起
      chain(6, 252, 66, 258, 2); chain(70, 262, 126, 252, 2); for (const [x, y] of [[36, 244], [96, 266]]) ring(x, y, 7, '176,186,212', 1, 2.6); [[24, 236, 240, 250], [50, 248, 268, 260], [78, 234, 306, 250], [102, 250, 330, 262], [40, 262, 346, 244], [120, 236, 296, 268], [66, 224, 370, 256]].forEach(([a, b, X, Y], n) => { const u = ramp(k, n * 0.06, 0.6 + n * 0.06); both(lerp(a, X, u), lerp(b, Y, u) - step(now + n, u > 0 && u < 1), 6.8, u); });
    },
  };
};
const IRONC = '176,186,212';
const t0 = (now, n) => ((now * 0.4 + n * 0.23) % 1) * 0.6;

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
