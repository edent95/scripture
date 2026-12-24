// 《以斯帖记》第 4 章故事版的画面：末底改披麻蒙灰，哈他革在宫里和王门之间来回传话，以斯帖决定不照法令进去见王。
// 光照第 1 章：以斯帖 = 金加王后的小冠，末底改 = 青绿，王 = 紫加直筒冠，哈曼的命令 = 暗红的影，犹大人 = 蓝白，哈他革 = 橙，宫女 = 淡粉。
// 「别的地方」是哪里，经文没有说，画面只画一条从远处来的路和灯。以后共用的内院在 innerCourt(K)。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { AHAS, AIDE, ESTHER, FOLK, HAMAN, JEW, MAID, MORD, RND, susa } from './esther-1.js';
import { decree } from './esther-3.js';

/** 王宫的内院：正中一扇大门，门里看得见王和宝座；两边站着拿长枪的 */
export function innerCourt(K) {
  const { ell, fill, g, ink, path, seg } = K;
  const S = decree(K), { box, cypress, fade, haze, king, one, seatY, throne } = S;
  const spear = (x, y, h, a = 1) => fade(a, () => { seg(x, y, x, y - h, '214,190,150', 1, 2.2); path([[x - 4, y - h + 2], [x, y - h - 13], [x + 4, y - h + 2]]); g.closePath(); fill('rgb(214,224,244)'); });
  /** open 门开几成；kingOn 王的光有多亮 */
  /** 门扇不带门环（一对圈像眼睛）；关着的时候中间一道横门闩 */
  S.leaf = (x0, y0, w, h) => { if (w < 1) return; box(x0, y0, w, h, '#5a4028', GOLD, 1, 1.4); for (let u = 9; u < w; u += 9) seg(x0 + u, y0, x0 + u, y0 + h, '30,18,12', 0.8, 1.2); for (const q of [0.16, 0.82]) { box(x0, y0 + h * q - 5, w, 10, '#a87c34', '255,226,158', 1, 1); for (let u = 6; u < w - 2; u += 10) { ell(x0 + u, y0 + h * q, 2, 2); fill('#ffe9b8'); } } };
  const bolt = (x, y, half, a = 1) => { if (a <= 0.02) return; S.fade(a, () => { box(x - half, y - 5, half * 2, 10, '#8a6238', '255,226,158', 1, 1.5); for (const e of [-1, 1]) box(x + e * half * 0.62 - 4, y - 9, 8, 18, '#a87c34', '255,226,158', 1, 1.2); }); };
  const court = (now, { open = 1, kingOn = 1, day = 0.35, guards = 1 } = {}) => { S.yard(now, { gy: 182, day, trees: [-300, -190, 30, 370, 480, 590] }); box(126, 40, 148, 142, '#12182f', GOLD, 1, 2.2); box(114, 26, 172, 15, '#6a4a2e', GOLD, 1, 1.4); g.save(); g.beginPath(); g.rect(127, 41, 146, 140); g.clip(); haze(200, 120, 90, 80, open, AHAS); if (open > 0.02) { throne(200, 182, 0.92); king(200, seatY(182, 0.92), 9, kingOn); } const w = 73 * (1 - open); for (const e of [-1, 1]) { const x0 = e < 0 ? 127 : 273 - w; S.leaf(x0, 41, w, 140, -e); } bolt(200, 112, 46, cl(1 - open * 8)); g.restore(); for (const x of [96, 304]) { box(x - 9, 60, 18, 122, '#584448', '236,206,166', 1, 1.2); S.rosettes(x - 9, x + 9, 74, 18, 5); } if (guards) for (const e of [-1, 1]) for (const d of [96, 124]) { spear(200 + e * d, 218, 74); one(200 + e * d, 214, AIDE, 6.4); } };
  return { ...S, bolt, court, cypress, spear };
}

export const BEATS = [
  { at: '就撕裂衣服，穿上麻布', set: 'tear', dur: 7.5, p: {} },
  { at: '他走到城中，大声痛哭', set: 'cry', dur: 7, p: {} },
  { at: '穿着麻布的人不能进王的门', set: 'stop', dur: 7, p: {} },
  { at: '许多人铺着麻布和灰躺在地上', set: 'mourn', dur: 7.5, p: {} },
  { at: '她送衣服给末底改穿', set: 'clothes', dur: 8, p: {} },
  { at: '太监哈他革叫来', set: 'hathach', dur: 7, p: {} },
  { at: '那笔银子的确数', set: 'sum', dur: 7.5, p: {} },
  { at: '那道法令的抄本交给哈他革', set: 'copy', dur: 8, p: {} },
  { at: '只有一条法令：处死', set: 'uncalled', dur: 7.5, p: { step: 1 } },
  { at: '除非王向他伸出金杖', set: 'uncalled', dur: 7, p: { step: 1, rod: 1, z: 1 } },
  { at: '我已经三十天没有被召', set: 'thirty', dur: 7.5, p: {} },
  { at: '就比所有的犹大人更能逃脱', set: 'noescape', dur: 7.5, p: {} },
  { at: '从别的地方得到解脱和拯救', set: 'elsewhere', dur: 8, p: {} },
  { at: '不是为了这样的时刻呢', set: 'moment', dur: 7.5, p: {} },
  { at: '三天三夜不吃不喝', set: 'fast', dur: 9, p: {} },
  { at: '我若死，就死吧', set: 'resolve', dur: 8, p: {} },
  { at: '末底改就走了', set: 'gathered', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.uncalled = { step: 0, rod: 0, z: 0 };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, dawn, ell, fill, ink, jar, moon, path, ring, seg, sky } = K;
  const S = innerCourt(K), { box, calendar, cloth, couch, court, crown, cup, esther, fade, gate, gloom, hall, haze, house, ingot, king, lampstand, letter, mord, night, one, palaceFar, rings, robe, sack, scepter, scroll, seatY, shape, steps, table, tears, throne, town, wave } = S;
  const COLS = [-360, -250, -140, -30, 24, 376, 430, 540, 650, 760];
  /** 灰：一点点往下落 */
  const ash = (x, w, y0, y1, now, a = 1) => { for (let n = 0; n < 26; n++) { const t = (now * (0.16 + RND[n] * 0.12) + RND[n + 50]) % 1; ell(x + (RND[n + 90] - 0.5) * w + Math.sin(t * 6 + n) * 3, lerp(y0, y1, t), 1.6, 1.3); fill(`rgba(206,208,220,${0.85 * a * Math.sin(Math.PI * t)})`); } };
  /** 末底改和麻布：麻布平铺在他底下，光在上方隔开一点（不画成披着布的人） */
  const griev = (x, y, r, now, a = 1) => { sack(x, y + r * 2.3, r * 6.2, r * 0.9, a, 1); haze(x, y, r * 5, r * 4, 0.7 * a, MORD); mord(x, y, r, a * 0.9); };
  /** 从宫里到王门的剖面：左边王门外的广场，右边以斯帖的屋子 */
  const between = (now) => { night(150, 0.2); g.fillStyle = '#1c2650'; g.fillRect(L, 210, R - L, 400); town(182, L, 10, 0.8, 0.5, 23); g.fillStyle = '#1c2650'; g.fillRect(L, 182, 440, 400); gate(152, 212, 0.78); box(236, 84, 230, 128, '#3e2c48', GOLD, 1, 1.6); S.crenels(237, 466, 84, GOLD, 13); cloth(242, 270, 98, 92, 'blue', now); cloth(352, 384, 98, 92, 'blue', now); couch(322, 212, 0.72, 'gold', 'purple'); };
  return {
    tear({ now, s }) {
      S.room(214); box(46, 60, 40, 34, '#1c2c50', GOLD, 1, 1.4); S.lamp(338, 128, 1.3, now, 0.7); box(322, 136, 36, 6, '#6a4a2e', GOLD, 1, 1.1); const t = ramp(s, 0.8, 2.8), k = ramp(s, 3, 5.4); // 一件好衣服从领口往下裂成两半；再是麻布，再是灰
      for (const e of [-1, 1]) { g.save(); at(126 + e * 16 * t, 214, e * 0.13 * t, () => { path([[0, -90], [e * 60, -90], [e * 60, 10], [0, 10], [e * 3, -14], [-e * 3, -28], [e * 3, -42], [-e * 3, -56], [e * 3, -68]]); g.closePath(); g.clip(); robe(0, 0, 1.08, 'blue'); }); g.restore(); } if (t > 0 && t < 1) for (let n = 0; n < 6; n++) seg(126 - 5, 146 + n * 11, 126 + 5, 143 + n * 11, '226,240,255', 0.8, 1.2); fade(k, () => sack(268, 214, 120, 14, 1, 0.4 + 0.6 * k)); const x = lerp(200, 268, k); haze(x, 170, 60, 54, 0.9, MORD); mord(x, lerp(180, 182, k), 12, 1 - 0.1 * k); if (k > 0.2) ash(268, 120, 120, 210, now, k); tears(x, 198, 222, now, k);
    },
    cry({ now, s }) {
      night(160, 0.35); town(182, L, 128, 1.25, 0.7, 40); town(182, 284, R, 1.25, 0.7, 70); g.fillStyle = '#26305a'; g.fillRect(L, 182, R - L, 400); shape([[150, 182], [120, 230, -40, 300], [440, 300], [280, 230, 252, 182]]); g.closePath(); fill('#3a4270'); const t = ramp(s, 0.2, 3.6), x = 200, y = lerp(188, 236, t), r = lerp(7, 13, t); K.shout(x, y, 1, 150, MORD); griev(x, y, r, now); ash(x, 90, 150, 262, now, 0.8 * t); for (let n = 0; n < 20; n++) { const e = n % 2 ? 1 : -1; one(200 + e * lerp(60 + (n >> 1) * 12, 92 + (n >> 1) * 17, t), 206 + RND[n] * 66, FOLK, 4); } // 路上的人往两边让开
    },
    stop({ now, s }) {
      night(180, 0.35); town(182, L, 50, 0.9, 0.6, 44); town(182, 350, R, 0.9, 0.6, 81); gate(200, 206, 1.2); const t = ramp(s, 0.2, 3), y = lerp(290, 250, t); steps((q) => [200, lerp(300, y + 14, q)], t, MORD, 1.1, 0.2); griev(200, y, 12, now); ash(200, 70, 210, 280, now, 0.7); for (const e of [-1, 1]) { const u = ramp(s, 2.4, 4), d = lerp(46, 40, u); S.fade(1, () => at(200 + e * d, 230, -e * 0.62 * u, () => { seg(0, 0, 0, -78, '214,190,150', 1, 2.4); path([[-4, -76], [0, -90], [4, -76]]); g.closePath(); fill('rgb(214,224,244)'); })); one(200 + e * 52, 226, AIDE, 7); } // 两支长枪交叉，拦在门洞前
    },
    mourn({ now, s }) {
      night(130, 0.05); palaceFar(200, 132, 0.4, now, 0.5); const t = ramp(s, 0.4, 5.6); [[46, 178], [142, 170], [256, 176], [350, 168], [92, 236], [200, 228], [310, 238], [-40, 226], [440, 230], [-120, 176], [520, 180]].forEach(([x, y], n) => { const a = ramp(s, 0.3 + n * 0.3, 1.8 + n * 0.3), k = 0.8 + (y - 168) / 160; house(x - 20 * k, y, 34 * k, 26 * k, 1 - 0.8 * a); sack(x + 20 * k, y + 12 * k, 54 * k, 13 * k, a, 1); for (let m = 0; m < 3; m++) { const u = x + (4 + m * 16) * k; one(u, lerp(y - 12 * k, y + 1 * k, a), JEW, (5.6 - m * 1.2) * k, 1 - 0.35 * a); tears(u, y, y + 18 * k, now + m, 0.5 * a); } }); [[142, 200], [256, 206], [40, 262], [250, 264], [360, 262]].forEach(([x, y]) => fade(t, () => cup(1, x - 34, y, 0.72, 'silver', 0)));
    },
    clothes({ now, s }) {
      between(now); esther(322, 170, 10); one(350, 190, MAID, 5); one(296, 192, MAID, 5); griev(50, 232, 11, now); const a = ramp(s, 0.4, 3.2), b = ramp(s, 4.4, 7.4), q = a - b, x = lerp(300, 92, q); robe(x, 252 - Math.sin(q * Math.PI) * 8, 0.66, 'blue'); one(x + (b > 0 ? 30 : 28), 240, AIDE, 6.4); steps((u) => [lerp(300, 92, u), 262], a, AIDE, 1, 0.06); if (b > 0) wave(60, 228, 0, now, MORD, ramp(s, 3.6, 4.6), 3, 44, 0.6); tears(50, 226, 256, now, 0.8); // 衣服送到他跟前，又原样送回去
    },
    hathach({ now, s }) {
      between(now); esther(322, 170, 10); griev(50, 232, 11, now); const t = ramp(s, 1.2, 6), f = (q) => [lerp(296, 96, q), lerp(200, 238, Math.min(1, q * 1.6))]; wave(312, 172, Math.PI, now, GOLD, 1 - ramp(s, 3, 4.6), 4, 100, 0.4); steps((q) => [f(q)[0], f(q)[1] + 12], t, AIDE, 1.1, 0.05); haze(...f(t), 40, 36, 0.8, AIDE); one(...f(t), AIDE, 9);
    },
    sum({ now, s }) {
      night(180, 0.3); town(182, L, 30, 0.9, 0.6, 44); town(182, 370, R, 0.9, 0.6, 81); gate(296, 206, 0.9); griev(96, 246, 12, now); one(168, 244, AIDE, 10); wave(108, 242, 0, now, MORD, 1, 4, 56, 0.45); const t = ramp(s, 0.8, 5.6), N = Math.floor(45 * t); haze(120, 110, 120, 80, 0.8 * t, HAMAN); shape([[90, 214], [70, 190, 80, 168]]); for (const [x, y, r] of [[104, 212, 3], [108, 200, 4], [114, 186, 5]]) { ell(x, y, r, r); fill(`rgba(${MORD},0.7)`); } let m = 0; for (let row = 0; row < 5; row++) for (const u of [30, 98, 166]) for (let n = 0; n < 3; n++) if (m++ < N) ingot(u + n * 19 + (row % 2) * 3, 160 - row * 9.4, 0.86); one(118, lerp(120, 84, t), HAMAN, 9, t); // 一锭一锭，数得清清楚楚；上头是答应出银子的那一个
    },
    copy({ now, s }) {
      between(now); esther(322, 170, 10); griev(44, 236, 10, now); const t = ramp(s, 1.6, 5.4), f = (q) => [lerp(84, 268, q), 244 - Math.max(0, q - 0.7) * 100], [x, y] = f(t), k = ramp(s, 5.4, 7.2); steps((q) => [f(q)[0], f(q)[1] + 14], t, AIDE, 1.1, 0.06); one(x, y, AIDE, 9); if (k < 0.02) letter(lerp(58, x - 2, ramp(s, 0.4, 1.6)), y - 18, 0.95); else { haze(200, 66, 130, 70, 0.9 * k, HAMAN); scroll(200, 62, 190, 72, { open: lerp(0.1, 1, k), rows: 5 }); } if (k > 0) wave(320, 162, -2.2, now, GOLD, k, 3, 60, 0.4);
    },
    uncalled({ now, s, p, B }) {
      push(p.z, 203, 194, 1.75); const k = p.rod; court(now, { open: 1 }); const f = (q) => [200, lerp(300, 240, q)]; steps((q) => [200, lerp(300, 254, q)], p.step, FOLK, 1.1, 0.18); if (B.p.rod) { // 杖伸出来，灭了的光又亮
        scepter(208, 138, lerp(26, 74, k), Math.PI * 0.98, 1); haze(200, 238, 60, 50, k); ring(200, 240, 10, PALE, 0.8 * (1 - k), 1.4); one(200, 240, FOLK, 10, k); rings(200, 240, k, now, GOLD, 3, 20); } else { const d = ramp(s, 3, 5.6), u = ramp(s, 2.6, 4); for (const e of [-1, 1]) at(200 + e * 62, 262, -e * 0.95 * u, () => { seg(0, 0, 0, -76, '214,190,150', 1, 2.4); path([[-4, -74], [0, -88], [4, -74]]); g.closePath(); fill('rgb(214,224,244)'); }); one(...f(p.step), FOLK, 10, 1 - d); ring(200, 240, 10, PALE, 0.85 * d, 1.4); haze(200, 240, 50, 40, 0.8 * d, HAMAN); }
    },
    thirty({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.4, 6); box(56, 44, 288, 30, '#8a6040', '250,214,160', 1, 1.6); for (let n = 0; n < 30; n++) { const x = 70 + n * 9; ell(x, 59, 3.4, 4); fill(n < 30 * t ? '#e2bd84' : '#3a2418'); if (n < 30 * t) { ell(x - 1, 58, 1.2, 1.2); fill('#fff0cc'); } } // 三十个小坑一天天填满，门一直没有开
      box(236, 98, 110, 110, '#12182f', GOLD, 1, 2); box(226, 87, 130, 12, '#6a4a2e', GOLD, 1, 1.3); S.leaf(237, 99, 54, 108, 1); S.leaf(291, 99, 54, 108, -1); S.bolt(291, 154, 36); fade(0.6, () => haze(291, 150, 70, 60, 0.7, AHAS)); couch(108, 226, 1, 'gold', 'blue'); haze(108, 176, 66, 56, 0.9); esther(108, 180, 11); wave(118, 178, 0, now, GOLD, 0.6, 3, 90, 0.3); for (let n = 0; n < 4; n++) one(40 + n * 44, 250 + (n % 2) * 8, MAID, 5); lampstand(196, 222, 66, now, 1 - 0.6 * t);
    },
    noescape({ now, s }) {
      night(196, 0.05); palaceFar(200, 160, 0.86, now, 0.8); g.fillStyle = '#1c2650'; g.fillRect(L, 160, R - L, 400); town(216, L, R, 0.95, 0.8, 130); const t = ramp(s, 0.8, 6.4); for (let n = 0; n < 26; n++) one(-110 + n * 24 + RND[n] * 12, 232 + RND[n + 40] * 46, JEW, 4.6); haze(200, 118, 50, 44, 0.9); esther(200, 122, 9); // 红影从城里漫上来，漫过宫墙，也漫到她那里
      const y = lerp(300, 66, t), q = g.createLinearGradient(0, y, 0, 300); q.addColorStop(0, 'rgba(200,34,46,0.18)'); q.addColorStop(0.2, 'rgba(180,26,40,0.5)'); q.addColorStop(1, 'rgba(110,12,28,0.42)'); const P = []; for (let x = L; x <= R; x += 10) P.push([x, y + Math.sin(x * 0.03 + now) * 6 + Math.sin(x * 0.011 - now * 0.7) * 8]); path(P); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill(q); path(P); ink(HAMAN, 0.95, 2); ring(200, 122, 18, HAMAN, ramp(s, 5, 6.6), 2);
    },
    elsewhere({ now, s }) {
      sky(0.8); dawn(0.12); const t = ramp(s, 0.8, 4.6), k = ramp(s, 4.2, 7); K.hills(150, L, R, 0.9); g.fillStyle = '#1c2650'; g.fillRect(L, 150, R - L, 400); haze(44, 146, 110, 60, 1.2 * t, '255,214,150'); const f = (q) => [lerp(44, 150, q) + Math.sin(q * 5) * 12, lerp(150, 244, q)]; const P = []; for (let q = 0; q <= 1.001; q += 0.05) P.push(f(q)); path(P); ink('206,180,140', 0.5, 13); for (let n = 0; n < 12; n++) { const q = cl(t * 1.1 - n * 0.075); if (q > 0) { haze(...f(q), 16, 14, 0.7, '255,214,150'); one(...f(q), '255,214,150', 4.2); } } for (let n = 0; n < 16; n++) one(154 + Math.cos(n * 2.4) * Math.sqrt(n + 0.6) * 14, 256 + Math.sin(n * 2.4) * Math.sqrt(n + 0.6) * 5.6, JEW, lerp(3.6, 5.4, t), lerp(0.55, 1, t)); // 左边：远处来的灯，走到犹大人那里；右边：她和她父亲的家灭了
      house(310, 206, 66, 48, 1 - k, '#584a4c'); one(292, 224, JEW, 7, 1 - k); ring(292, 224, 7, PALE, 0.8 * k, 1.3); haze(330, 224, 44, 38, 0.9 * (1 - k)); esther(330, 224, 9, 1 - k); ring(330, 224, 9, PALE, 0.85 * k, 1.4); gloom(312, 206, 80, 60, 0.5 * k); fade(k, () => at(352, 246, 0.5, () => crown(0, 0, 0.9, 1, 6)));
    },
    moment({ now, s }) {
      hall({ cols: COLS }); const t = ramp(s, 0.6, 4.6); calendar(200, 84, 0.92, { upto: 342, mark: [12, 13], now }); const y = 214; haze(200, y, lerp(60, 130, t), lerp(50, 90, t), 1.1); esther(200, y, lerp(9, 15, t)); rings(200, y, t, now, GOLD, 4, 26); g.setLineDash([3, 5]); seg(196, 134, 200, lerp(134, 186, t), HAMAN, 0.95, 1.6); g.setLineDash([]); for (const e of [-1, 1]) for (let n = 0; n < 6; n++) one(200 + e * (90 + n * 26), 250 + (n % 2) * 12, JEW, 4.4, t); mord(200, 276, 7); // 那一天，和这个位子，对在一条线上
    },
    fast({ now, s }) {
      const u = cl(s / 8.6) * 3, m = u % 1, dn = Math.max(0, Math.sin(m * TAU2)); night(150, 0.1 + 0.6 * dn); if (s < 8.5) { if (m < 0.5) { const q = m * 2; haze(lerp(20, 380, q), 86 - Math.sin(q * Math.PI) * 66, 50, 50, 0.9); ell(lerp(20, 380, q), 86 - Math.sin(q * Math.PI) * 66, 10, 10); fill('#ffe29e'); } else { const q = m * 2 - 1; moon(lerp(20, 380, q), 86 - Math.sin(q * Math.PI) * 66, 1); } } else moon(200, 26, 1); for (let n = 0; n < 3; n++) { const a = cl(u - n); ring(176 + n * 24, 66, 7, GOLD, 0.6, 1.2); if (a > 0) { ell(176 + n * 24, 66, 5.4 * a, 5.4 * a); fill('#e2bd84'); } } // 三个圈：三天
      g.fillStyle = '#1c2650'; g.fillRect(L, 206, R - L, 400); town(208, L, 190, 0.95, 0.4, 130); box(214, 104, 230, 104, '#3e2c48', GOLD, 1, 1.6); S.crenels(215, 444, 104, GOLD, 13); cloth(220, 246, 118, 78, 'blue', now); cloth(362, 388, 118, 78, 'blue', now); haze(304, 172, 60, 40, 0.8); esther(304, 172, 9); for (let n = 0; n < 6; n++) one(266 + n * 15 + (n > 2 ? 0 : -6), 192 + (n % 2) * 5, MAID, 4.4); for (let n = 0; n < 24; n++) one(-90 + n * 12 + RND[n] * 6, 226 + RND[n + 30] * 30, JEW, 4.6, 0.85); mord(170, 236, 8); for (const [x, k] of [[36, 1], [76, 2], [116, 1], [250, 1], [290, 3], [330, 1], [372, 2]]) at(x, 280, k === 1 ? Math.PI : 0, () => cup(k, 0, k === 1 ? 11 : 0, 0.9, 'gold', 0)); // 碗都扣着
    },
    resolve({ now, s }) {
      court(now, { open: 0.02, guards: 1, day: 0.1 }); const t = ramp(s, 0.8, 6), y = lerp(296, 236, t); haze(200, y, lerp(60, 110, t), lerp(50, 80, t), 1.1); steps((q) => [200, lerp(310, y + 16, q)], t, ESTHER, 1.2, 0.14); esther(200, y, 13); haze(200, 172, 80, 40, 0.8 * (0.6 + 0.4 * Math.sin(now * 1.4)), HAMAN); for (let n = 0; n < 6; n++) one(200 + (n < 3 ? -1 : 1) * (40 + (n % 3) * 22), 284 - (n % 3) * 3, MAID, 5, 1 - 0.5 * t);
    },
    gathered({ now, s }) {
      night(150, 0.3); gate(320, 196, 0.72); town(186, L, 250, 1, 0.8, 130); g.fillStyle = '#1c2650'; g.fillRect(L, 196, R - L, 400); const t = ramp(s, 0, 4), x = lerp(300, 170, t); steps((q) => [lerp(300, 170, q), 252], t, MORD, 1.1, 0.07); for (let n = 0; n < 40; n++) { const u = ramp(s, 1.4 + RND[n] * 2, 4.8 + RND[n] * 2.4), a = n * 2.4, r = 34 + Math.sqrt(n / 40) * 78, X = 170 + Math.cos(a) * r * 1.25, Y = 240 + Math.sin(a) * r * 0.42; one(lerp(X + (X - 170) * 2.2, X, u), lerp(200, Y, u), JEW, 4.8, 0.3 + 0.7 * u); } haze(x, 238, 60, 48, 1, MORD); mord(x, 238, 12);
    },
  };
};
const TAU2 = Math.PI * 2;
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
