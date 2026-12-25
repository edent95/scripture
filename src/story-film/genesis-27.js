// 《创世记》第 27 章，「讲成故事」的写法：雅各披着哥哥的衣服、手上包着羊皮，走进瞎眼父亲的帐篷；祝福拿到了，家却住不下去了。
// 反复回来的是父亲的帐篷（tent…），每一回进来的人不同。镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加雅各穿着以扫衣服的样子。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';

const FUR = '#8a4a2a', FUR2 = '#6b3620', FUR3 = '#b06a3e', BEST = '#b9502c';
const MORE = { jesau: { ...FOLK.jacob, top: BEST, cloth: BEST, shade: '#8f3a20', sash: '#4a2a1c', edge: '#f0c46a' } };

const ROOM = { cx: 200, cy: 140, z: 1, vx: 470, vs: 0, vl: 0, il: 0, out: 0, touch: 0, bless: 0, shake: 0, weep: 0, nod: 0, eve: 0, lamp: 0 };
const CAMP = { cx: 200, cy: 140, z: 1, jx: 232, rx: 160, ex: 300, arm: 0, hold: 0, talk: 0, night: 0, nod: 0 };
const FLAP = { cx: 180, cy: 130, z: 0.8, ex: 170, wx: -84, dusk: 0, nod: 0 };
const START = {
  tentA: { ...ROOM }, tentB: { ...ROOM, vx: 400 }, tentC: { ...ROOM, vx: 420, eve: 0.5 }, tentD: { ...ROOM, vx: 330, eve: 1, lamp: 1, cx: 220 },
  flapA: { ...FLAP }, flapB: { ...FLAP, ex: 620, dusk: 0.5 }, flapC: { ...FLAP, ex: 900, dusk: 1 },
  campA: { ...CAMP }, campB: { ...CAMP, night: 1, ex: -900 },
  hands: { cx: 200, cy: 140, z: 1, sl: 0, near: 0 },
  cook: { cx: 220, cy: 150, z: 1, jx: 420 },
  dress: { cx: 190, cy: 146, z: 1.1, on: 0, tie: 0, look: 0, food: 0, fold: 0, eve: 0 },
  carry: { cx: 60, cy: 140, z: 1, x: 30, ex: 560 },
  field: { cx: 200, cy: 120, z: 0.8, dew: 0 },
  nations: { cx: 200, cy: 150, z: 1.5, bow: 0 },
  soup: { cx: 200, cy: 150, z: 1.1, give: 0 },
  dry: { cx: 200, cy: 120, z: 0.75, x: 120 },
  yoke: { cx: 210, cy: 160, z: 1.3, off: 0 },
  knife: { cx: 200, cy: 150, z: 1 },
  road: { cx: 200, cy: 120, z: 1.2, x: 120 },
};
/** 同 people.js 的 chain，但离开再回到同一个布景时，人留在上次的地方（给这一回另起一个名字「布景~次数」，起始样子 = 上次离开时） */
const weave = (rows) => { const last = {}, seen = {}; let prev, id; return rows.map(([at, set, dur, q]) => { if (set !== prev) { seen[set] = (seen[set] ?? 0) + 1; id = seen[set] > 1 ? `${set}~${seen[set]}` : set; if (last[set]) START[id] = Object.fromEntries(Object.keys(START[set]).map((k) => [k, last[set][k]])); } prev = set; last[set] = { ...(last[set] ?? START[set]), ...q }; return { at, set: id, dur, p: last[set] }; }); };
export const BEATS = weave([
  ['谁走进帐篷，他要听声音', 'tentA', 7, { out: 1, cx: 170, cy: 150, z: 1.35 }],
  ['一走近就是野地的气味', 'tentA', 6, { vx: 232, out: 0.3, cx: 190, cy: 142, z: 1.15, who: 'esau', gear: 1 }],
  ['不知道哪一天死', 'tentA', 6, { vx: 222, vs: 1, out: 0, cx: 146, cy: 172, z: 2.2, nod: 0.12 }],
  ['拿来给我吃，好让我在死以前', 'tentA', 7, { cx: 180, cy: 168, z: 1.6, nod: 0, il: 0.12, talk: 1 }],
  ['大步出去了', 'flapA', 5, { ex: 420, cx: 260, cy: 140, z: 0.95 }],
  ['有个人站着没有动', 'flapA', 7, { ex: 900, cx: -70, cy: 160, z: 1.7 }],
  ['长得一点也不像', 'campA', 7, { rx: 168, cx: 220, cy: 142, z: 1.05 }],
  ['利百加压低了声音', 'campA', 7, { talk: 1, ex: 372, cx: 240, cy: 158, z: 1.45 }],
  ['两只好的山羊羔来', 'campA', 6, { talk: 0.5, cx: 340, cy: 180, z: 1.7 }],
  ['他把袖子拉上去', 'campA', 7, { talk: 0, arm: 1, ex: 420, cx: 216, cy: 164, z: 2.5, nod: 0.25 }],
  ['「万一父亲摸我，」他说', 'hands', 7, { mode: 'fear', near: 1, z: 1.12 }],
  ['利百加没有退', 'campA', 6, { hold: 1, arm: 0.7, rx: 172, cx: 200, cy: 152, z: 2, nod: 0, ex: 900, jx: 232 }],
  ['雅各就去了', 'campA', 6, { hold: 0, arm: 0, jx: 330, cx: 250, cy: 136, z: 0.95 }],
  ['锅架在火上', 'cook', 7, { jx: 290, cx: 216, cy: 162, z: 1.35 }],
  ['她打开箱子', 'dress', 8, { cx: 190, cy: 154, z: 1.45 }],
  ['还有手。利百加把山羊羔的皮', 'hands', 8, { mode: 'wrap', near: 1, z: 1.15 }],
  ['两只毛茸茸的手', 'dress', 6, { on: 1, look: 1, cx: 214, cy: 166, z: 2.3 }],
  ['她把好菜和饼放到', 'dress', 6, { look: 0, food: 1, cx: 190, cy: 168, z: 1.9 }],
  ['从这里到父亲的帐篷', 'carry', 9, { x: 262, cx: 240, cy: 144, z: 1.25, ex: 440 }],
  ['帐篷里很暗', 'tentB', 6, { vx: 312, cx: 230, cy: 138, z: 1, who: 'jesau', bowl: 'hand' }],
  ['现在说出自己的名字', 'tentB', 5, { cx: 308, cy: 156, z: 2.5 }],
  ['你的长子。」雅各说', 'tentB', 6, { vx: 256, cx: 200, cy: 152, z: 1.45 }],
  ['以撒没有去接那只碗', 'tentB', 6, { cx: 196, cy: 164, z: 2.1, il: -0.06 }],
  ['这一句，雅各没有准备', 'tentB', 6, { cx: 250, cy: 148, z: 2.7, nod: 0.15 }],
  ['我儿，你过来，让我摸摸你', 'tentB', 6, { out: 1, il: 0.14, cx: 166, cy: 158, z: 1.8, nod: 0 }],
  ['他跪下来，把两只手伸过去', 'tentB', 6, { vx: 216, vs: 1, out: 0, touch: 1, il: 0.14, vl: 0.12, cx: 176, cy: 172, z: 1.7, bowl: 'floor' }],
  ['老人的手指摸到了毛', 'hands', 9, { mode: 'touch', near: 1, sl: 1, z: 1.2 }],
  ['手指停住了', 'tentB', 7, { cx: 172, cy: 174, z: 2.2, touch: 1, vs: 1, vx: 216, vl: 0.12, il: 0.14 }],
  ['雅各一声也不敢出', 'tentB', 6, { cx: 210, cy: 172, z: 3.1, touch: 0.6, nod: 0.2 }],
  ['以撒又问了一次', 'tentB', 6, { vl: 0.05, il: 0.05, cx: 190, cy: 150, z: 1.25, touch: 0, nod: 0 }],
  ['每一阵脚步声', 'tentB', 7, { cx: 246, cy: 156, z: 1.5, vl: -0.05, turn: 1, bowl: 'isaac', nod: 0 }],
  ['老人靠在他肩上', 'tentB', 7, { vx: 190, vl: 0.42, il: 0.42, hug: 1, cx: 162, cy: 170, z: 2.3, turn: 0, bowl: 'floor2' }],
  ['像耶和华赐福的田野的气味', 'field', 7, { cx: 200, cy: 134, z: 1 }],
  ['天上的露水，肥沃的地', 'field', 7, { cx: 250, cy: 178, z: 1.9, dew: 1 }],
  ['各国向你下拜', 'nations', 7, { bow: 1, cx: 200, cy: 136, z: 0.95 }],
  ['一碗红汤，换走了', 'soup', 9, { give: 1, cx: 200, cy: 172, z: 1.7 }],
  ['以为面前跪着的是以扫', 'tentB', 7, { turn: 0, vx: 200, vs: 1, vl: 0.42, il: 0.36, bless: 1, touch: 0, hug: 0, cx: 172, cy: 156, z: 1.5, bowl: 'floor2' }],
  ['背着猎物回来了', 'flapB', 7, { ex: 330, wx: -84, cx: 170, cy: 128, z: 0.72 }],
  ['高高兴兴端着碗进来', 'tentC', 6, { vx: 262, cx: 216, cy: 146, z: 1.2, who: 'esau', bowl: 'hand', left: 1 }],
  ['抖得停不下来', 'tentC', 6, { shake: 1, cx: 142, cy: 170, z: 2.4 }],
  ['空碗还在他脚边', 'tentC', 6, { shake: 0.6, cx: 172, cy: 208, z: 2.6 }],
  ['以扫手里的碗掉在地上', 'tentC', 7, { vx: 250, weep: 1, cx: 214, cy: 156, z: 1.45, shake: 0.2, bowl: 'drop' }],
  ['雅各在外面听见了', 'flapB', 7, { ex: 900, wx: -84, nod: 0.3, cx: -72, cy: 166, z: 2 }],
  ['已经算计了我两次', 'tentC', 7, { vx: 238, vs: 0, vl: 0.1, weep: 0, talk: 1, cx: 224, cy: 146, z: 1.9, bowl: 'spill', shake: 0 }],
  ['他往前跪了一步', 'tentC', 6, { vx: 214, vs: 1, vl: 0.2, talk: 1, cx: 190, cy: 166, z: 1.6 }],
  ['以撒两手空空', 'tentC', 6, { empty: 1, talk: 0, nod: 0.25, cx: 152, cy: 190, z: 2.7 }],
  ['以扫又哭了', 'tentC', 6, { weep: 1, empty: 0, nod: 0, cx: 196, cy: 136, z: 0.95 }],
  ['以扫住的地方要', 'dry', 8, { x: 250, cx: 250, cy: 138, z: 1.05 }],
  ['给他留了一道口子', 'yoke', 7, { off: 1, cx: 224, cy: 164, z: 1.5 }],
  ['他坐在火边磨刀', 'knife', 8, { cx: 216, cy: 178, z: 1.9 }],
  ['有人把这话告诉了利百加', 'campB', 7, { talk: 1, rx: 172, cx: 200, cy: 150, z: 1.4 }],
  ['逃到哈兰我哥哥拉班那里去', 'road', 8, { x: 250, cx: 236, cy: 112, z: 0.85 }],
  ['住些日子，是多少日子', 'campB', 7, { talk: 0, hold: 1, arm: 0.6, rx: 176, cx: 206, cy: 154, z: 2.4 }],
  ['利百加进去见以撒', 'tentD', 8, { vx: 236, cx: 192, cy: 154, z: 1.45, who: 'rebekah', talk: 1 }],
  ['雅各把哥哥的衣服叠好', 'dress', 7, { fold: 1, on: 0, eve: 1, cx: 200, cy: 180, z: 1.8 }],
  ['父亲又在叫人了', 'flapC', 8, { wx: 330, ex: 1200, cx: 250, cy: 138, z: 1.05 }],
]);

const base = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, tent, sheep, jar, rock, bush, wheat, ridge, heldBow } = S;
  const fr = (x) => ((x % 1) + 1) % 1;
  const dim = (a, c = '14,14,48') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  /** 手真正落在哪（和 people.js 里算法一样） */
  const handAt = (x, y, { k = 1, face = 1, sit = 0, seat = 14, lean = 0 }, h, o = 5) => { const sx = lerp(0, -4, sit) + Math.sin(lean) * 35 + o, sy = lerp(-47, -seat, sit) - Math.cos(lean) * 35 + 5, dx = h[0] - sx, dy = h[1] - sy, q = Math.min(1, 39.8 / Math.max(1, Math.hypot(dx, dy))); return [x + face * k * (sx + dx * q), y + k * (sy + dy * q)]; };
  const tuft = (x, y, r) => { oval(x, y, r + 0.6, r * 0.95, FUR); for (let i = 0; i < 11; i++) { const t = (i / 11) * 6.283, u = x + Math.cos(t) * r * 0.62, w = y + Math.sin(t) * r * 0.62; limb([[u, w], [u + Math.cos(t) * 1.4, w + 2.6 + Math.sin(t)]], i % 2 ? FUR2 : FUR3, 1.2); } };
  /** 穿着以扫衣服的雅各：两手和脖子包着羊皮 */
  const furry = (x, y, o) => { person('jesau', x, y, o); const sit = o.sit ?? 0, h1 = o.h1 ?? (sit > 0.5 ? [17, -(o.seat ?? 14) - 11] : [6, -39.5]); const [ax, ay] = handAt(x, y, o, h1); if (o.h2) { const [bx, by] = handAt(x, y, o, o.h2, -4); tuft(bx, by, 5); } tuft(ax, ay, 5.4); };
  const bowl = (x, y, k = 1, { full = 1, now = 0, rot = 0, c = '#b0653a', f = '#6b3a22', steam = 0 } = {}) => put(x, y, k, () => { g.beginPath(); g.arc(0, -8, 13, 0, Math.PI); g.closePath(); g.fillStyle = c; g.fill(); oval(0, -8, 13, 3.4, full ? f : '#5a3324'); if (full) for (const [u, r] of [[-5, 3], [2, 3.6], [7, 2.6]]) oval(u, -9.5, r, 2.2, '#a5683c'); limb([[-10, -3.4], [10, -3.4]], '#e0b060', 1.3); if (steam) for (let n = 0; n < 3; n++) { const u = fr(now * 0.4 + n / 3); oval(-6 + n * 6 + Math.sin(now * 2 + n) * 2, -14 - u * 22, 2 + u * 4, 3 + u * 5, `rgba(255,244,226,${0.28 * (1 - u)})`); } }, rot);
  const quiver = (x, y, f) => put(x, y, 1, () => { limb([[-15, -86], [-7, -58]], '#5a3a26', 9); for (const u of [-3, 0, 3]) { limb([[-16 + u, -88], [-19 + u, -102]], '#d8b777', 1.4); oval(-19.5 + u, -103, 1.8, 3.6, '#f2ead9', -0.2); } }, 0, f);
  /** 猎物搭在肩上：一只小鹿，睡着的样子 */
  const catchOn = (x, y, f) => put(x, y, 1, () => { oval(-3, -84, 21, 7.5, '#b98350'); limb([[13, -85], [21, -76]], '#b98350', 6); oval(24, -73, 6, 4, '#b98350', 0.5); limb([[18, -80], [14, -86]], '#8f5f36', 2.4); for (const u of [8, 12, -16, -20]) limb([[u, -80], [u + (u > 0 ? 1 : -1), -64]], '#8f5f36', 2.6); }, 0, f);

  // ── 帐篷里 ──
  const cushion = (x, y, w, c) => { box(x, y, w, 12, c, 6); limb([[x + 6, y + 3], [x + w - 6, y + 3]], 'rgba(255,240,210,.35)', 1.6); };
  /** 帐篷里面：左边垫子，右边门口；eve 0 白天 1 晚上 */
  const inside = (eve, lamp, now, day = '#a9d0d8') => {
    wash(['#2b1f28', '#4a3334', '#6d4c40'], -120, 240);
    return () => {
      for (let k = -9; k < 16; k++) { g.beginPath(); g.moveTo(k * 90 + 40, -500); g.quadraticCurveTo(k * 90 + 52, 60, k * 90 + 34, 232); g.strokeStyle = k % 2 ? 'rgba(30,18,24,.35)' : 'rgba(214,170,130,.1)'; g.lineWidth = k % 2 ? 20 : 8; g.stroke(); }
      for (const x of [-300, 50, 296, 640]) { box(x - 3.5, -300, 7, 540, '#8a5f3e'); }
      g.beginPath(); g.moveTo(-1600, -60); for (let x = -1600; x < 1900; x += 245) g.quadraticCurveTo(x + 122, 74, x + 245, 14); g.lineTo(1900, -900); g.lineTo(-1600, -900); g.closePath(); g.fillStyle = '#33252d'; g.fill();
      // 门口
      poly([[326, 236], [334, 110], [352, 96], [392, 98], [408, 114], [414, 236]], day); fade(eve, () => { const q = g.createLinearGradient(0, 96, 0, 236); q.addColorStop(0, '#7d4672'); q.addColorStop(0.7, '#df7f58'); q.addColorStop(1, '#f6c27a'); poly([[326, 236], [334, 110], [352, 96], [392, 98], [408, 114], [414, 236]], q); });
      poly([[328, 236], [329, 206], [360, 198], [413, 204], [414, 236]], eve > 0.6 ? '#7c5a4c' : '#b39a6a'); poly([[404, 110], [416, 96], [440, 240], [412, 238], [400, 170]], '#4f3a40'); poly([[336, 108], [326, 102], [316, 238], [328, 238]], '#4f3a40');
      box(-1600, 232, 3600, 900, '#5b4038'); poly([[326, 234], [414, 234], [350, 300], [180, 300]], `rgba(255,220,160,${0.22 * (1 - eve * 0.5)})`);
      box(60, 233, 220, 8, '#9a4a42', 3); for (let k = 0; k < 11; k++) limb([[70 + k * 20, 234], [70 + k * 20, 240]], '#e0b878', 2);
      jar(18, 236, 1, '#a5603a'); jar(-10, 238, 0.8, '#c98a4a');
      cushion(76, 222, 88, '#6f7f9a'); cushion(76, 211, 74, '#b98a4e'); cushion(72, 201, 34, '#8a5a6a');
      if (lamp > 0.02) { limb([[56, 40], [56, 122]], '#8a5f3e', 1.4); glow(56, 128, 190, 0.45 * lamp, '255,190,110'); oil(56, 134, 0.95, now, lamp); }
    };
  };
  function tentSet({ s, now, p, B }) {
    const q = B.p, v = cam(p, now), br = Math.sin(now * 1.2) * 0.5, draw = inside(p.eve, p.lamp, now), who = q.who, IX = 134, IY = 238, seat = 26;
    lens(v, 1, () => {
      draw(); glow(200, 150, 190, 0.16, '255,214,160');
      const sh = p.shake * Math.sin(now * 34) * 1.5, V = { face: q.turn && s > 1.2 ? 1 : -1, sit: p.vs, seat: 14, lean: p.vl + p.weep * 0.22, nod: p.nod * (who === 'jesau' ? 1 : 0) + p.weep * 0.45, breath: br + p.weep * Math.sin(now * 7) * 0.8 };
      const moving = Math.abs(p.vx - q.vx) > 4 && p.vs < 0.5; if (moving) V.step = now * 6.5;
      const F = V.face, tw = (wx, wy) => [(wx - p.vx) * F, wy - 238];
      // 来的人的手
      const carry = q.bowl === 'hand' || (q.bowl === 'floor' && p.vs < 0.45);
      if (carry) { V.h1 = [31, -62]; V.h2 = [29, -58]; }
      else if (p.weep > 0.05) { const h = handAt(p.vx, 238, V, [22, p.vs > 0.5 ? -56 : -88]); V.h1 = [lerp(24, 15, p.weep) + Math.sin(V.lean) * 26, lerp(-60, p.vs > 0.5 ? -62 : -92, p.weep)]; V.h2 = [V.h1[0] + 1, V.h1[1] + 6]; void h; }
      else if (p.touch > 0.03) { V.h1 = tw(lerp(p.vx - 18, 177, p.touch), lerp(210, 190, p.touch)); V.h2 = tw(lerp(p.vx - 14, 184, p.touch), lerp(212, 196, p.touch)); }
      else if (q.hug) { V.h1 = tw(p.vx - 32, 192); V.h2 = tw(p.vx - 28, 200); }
      else if (q.talk && who !== 'esau') { V.h1 = [28, -64 - Math.sin(now * 1.7) * 3]; }
      else if (q.talk && q.bowl) { V.h1 = [p.vs > 0.5 ? 33 : 30, (p.vs > 0.5 ? -50 : -66) - Math.sin(now * 2) * 3]; V.h2 = [p.vs > 0.5 ? 30 : 26, p.vs > 0.5 ? -42 : -58]; }
      // 以撒
      const iw = (wx, wy) => [wx - IX - sh, wy - IY], I = { face: 1, sit: 1, seat, lean: p.il + 0.05, nod: p.nod * (who === 'jesau' ? 0 : 1) + (q.hug ? 0.12 : 0), breath: br };
      I.h1 = p.bless > 0.03 ? iw(lerp(166, 184, p.bless), lerp(200, 165, p.bless)) : p.touch > 0.03 ? iw(lerp(158, 172, p.touch), lerp(200, 186, p.touch)) : q.hug ? iw(183, 203) : q.bowl === 'isaac' ? iw(163, 184) : q.empty ? iw(160, 200) : p.out > 0.03 ? iw(lerp(158, 180, p.out), lerp(200, 172 + Math.sin(now * 1.4) * 3, p.out)) : q.talk && !who?.startsWith('reb') && q.who === 'esau' && !q.left ? iw(170, 178 - Math.sin(now * 1.6) * 3) : p.shake > 0.1 ? iw(160 + Math.sin(now * 29) * 1.6, 190 + Math.cos(now * 31) * 1.6) : null;
      I.h2 = q.empty ? iw(153, 202) : p.touch > 0.03 ? iw(168, 193) : p.shake > 0.1 ? iw(154 + Math.cos(now * 27) * 1.6, 196) : null;
      const isaac = () => person('isaacold', IX + sh, IY, I);
      const guest = () => { if (!who || p.vx > 460) return; if (who === 'jesau') furry(p.vx, 238, V); else { if (q.gear) quiver(p.vx, 238 + (p.vs > 0.05 ? 33 * p.vs : 0), F); person(who, p.vx, 238, V); } };
      if (p.bless > 0.03 || p.touch > 0.03 || q.hug) { guest(); isaac(); if (q.hug && who === 'jesau') { const [hx, hy] = handAt(p.vx, 238, V, V.h1); tuft(hx, hy, 5.4); } } else { isaac(); guest(); }
      // 碗
      if (carry && who) { const [bx, by] = handAt(p.vx, 238, V, V.h1); bowl(bx + F * 5, by + 2, 1, { now, steam: 1 }); if (who === 'jesau') tuft(bx, by, 5); }
      if (q.bowl === 'floor' && p.vs >= 0.45) bowl(240, 246, 1, { now, steam: 1 });
      if (q.bowl === 'isaac') { bowl(167, 188, 1, { now, steam: 1 }); jar(232, 246, 0.62, '#8a4a5a'); }
      if (q.bowl === 'floor2' || q.left) { bowl(180, 249, 1, { full: 0 }); jar(262, 246, 0.62, '#8a4a5a'); }
      if (q.bowl === 'drop') { const u = cl(s / 0.75), rx = 214; if (u < 1) bowl(rx, lerp(178, 250, u * u), 1, { rot: -u * 2 }); }
      if ((q.bowl === 'drop' && s >= 0.75) || q.bowl === 'spill') { oval(210, 249, 26, 4.4, '#6b3a22'); for (const [u, w] of [[-18, 0], [8, 2], [20, -1], [-4, 3]]) oval(210 + u, 248 + w, 4, 2.4, '#a5683c'); bowl(236, 250, 1, { full: 0, rot: -1.75 }); }
      dim(0.2 * p.eve * (1 - p.lamp * 0.5));
    });
  }

  // ── 帐篷外面 ──
  function flapSet({ s, now, p, B }) {
    const v = cam(p, now), d = p.dusk, sh = B.set.startsWith('flapA') ? 0 : 1;
    sky('day', v, now, { sun: d > 0 ? null : [330, 30, 14], hills: ['#b9a98a', '#a08f6c'], y: 200 }); if (d > 0) fade(d, () => sky('dusk', v, now, { sun: [330, 150, 16], hills: ['#7a4a68', '#5f3d5c'], y: 200 }));
    lens(v, 1, () => {
      flat(222, d > 0.6 ? '#8f6a58' : '#c9ab78'); for (let n = 0; n < 40; n++) oval(-700 + RN[n] * 1700, 240 + RN[n + 40] * 60, 7, 1.6, 'rgba(110,80,50,.22)');
      tent(560, 226, 1.2, d > 0.6 ? 0.8 : 0, '#6a4f4a', '#54403f'); bush(470, 226, 0.9); bush(-300, 228, 1.2);
      const lit = B.set.startsWith('flapC') ? 0.9 : B.set.startsWith('flapB') ? 0.35 : 0.14; tent(120, 234, 2.9, lit); jar(236, 240, 0.9);
      if (B.set.startsWith('flapC')) { put(168, 234, 0.8, () => person('isaacold', 0, 0, { sit: 1, seat: 22, h1: [32, -62 - Math.sin(now * 2) * 3], breath: Math.sin(now) * 0.5 })); poly([[110, 236], [232, 236], [330, 300], [150, 300]], 'rgba(255,200,120,.2)'); }
      const go = Math.abs(p.ex - B.p.ex) > 5, f = B.set.startsWith('flapB') ? -1 : 1;
      if (p.ex < 880) { if (B.set.startsWith('flapB')) { person('esau', p.ex, 240, { face: -1, step: go ? now * 6 : null, h1: [9, -78], h2: [-6, -74], lean: 0.12 }); catchOn(p.ex, 240, -1); } else { quiver(p.ex, 240, f); person('esau', p.ex, 240, { face: f, step: go ? now * 7 : null, h1: [22, -52] }); heldBow(p.ex + 22 * f, 188, 74); } }
      const br = Math.sin(now * 1.1) * 0.5;
      if (B.set.startsWith('flapA')) person('rebekah', p.wx, 240, { face: 1, lean: 0.12, nod: 0.12, h1: [27, -76], h2: [10, -56], breath: br });
      if (B.set.startsWith('flapB')) furry(p.wx, 240, { face: 1, nod: p.nod, h1: [17, -52], h2: [13, -46], breath: br });
      if (B.set.startsWith('flapC')) person('jacob', p.wx, 240, { face: -1, breath: br, nod: 0.04 });
      dim(B.set.startsWith('flapC') ? 0.18 : 0);
    });
  }

  function campSet({ now, p, B }) {
    const v = cam(p, now), n = p.night, br = Math.sin(now * 1.2) * 0.5, H = 196;
    if (n > 0.5) sky('night', v, now, { sun: [80, 26, 12], hills: ['#3d3a62', '#33305a'], y: H }); else sky('day', v, now, { sun: [70, 24, 14], hills: ['#c4b48e', '#ad9a70'], y: H });
    lens(v, 0.45, () => { if (p.ex < 880 && n < 0.5) { const go = Math.abs(p.ex - B.p.ex) > 1; put(p.ex, 192 - Math.sin(p.ex * 0.017 + 4) * 7, 0.27, () => { quiver(0, 0, 1); person('esau', 0, 0, { step: go ? now * 6 : now * 3, h1: [20, -52] }); heldBow(20, -52, 74); }); } });
    lens(v, 1, () => {
      flat(218, n > 0.5 ? '#574a5e' : '#cdb07c'); for (let k = 0; k < 50; k++) oval(-700 + RN[k] * 1700, 236 + RN[k + 50] * 70, 8, 1.6, n > 0.5 ? 'rgba(20,16,40,.3)' : 'rgba(110,80,50,.2)');
      tent(56, 226, 1.35, n * 0.8, '#5a4448', '#463439'); bush(-140, 226, 1.1, n > 0.5 ? '#3d4a56' : undefined); tent(-250, 224, 1, n * 0.4);
      // 羊圈
      for (let k = 0; k < 7; k++) sheep(316 + k * 24, 232 + (k % 3) * 5, k === 1 || k === 4 ? 0.62 : 0.95, now, k % 3 === 1 ? '#8a5a3a' : '#f2ead9', k % 2 ? -1 : 1, k % 3 === 0 ? 1 : 0);
      for (let k = 0; k < 9; k++) limb([[300 + k * 24, 250], [300 + k * 24, 224]], '#7a5636', 4); limb([[292, 230], [500, 230]], '#8f6740', 3); limb([[292, 241], [500, 241]], '#8f6740', 3);
      if (n > 0.5) { glow(200, 226, 130, 0.3, '255,180,100'); }
      const go = Math.abs(p.jx - B.p.jx) > 4, face = B.p.jx > 300 ? 1 : -1;
      const jh = p.arm > 0.05 ? [lerp(10, 32, p.arm), lerp(-42, -66, p.arm)] : null;
      person('jacob', p.jx, 242, { face, step: go ? now * 6 : null, nod: p.nod, h1: jh, h2: p.arm > 0.6 && p.hold < 0.1 ? [20, -58] : null, breath: br });
      if (jh && p.arm > 0.8) { const [hx, hy] = [p.jx - 17, 174]; limb([[hx + 2, hy + 6], [hx + 9, hy + 1]], FOLK.jacob.cloth, 8); }
      person('rebekah', p.rx, 242, { face: 1, lean: 0.06 + p.talk * 0.08, h1: p.hold > 0.05 ? [lerp(16, p.jx - p.rx - 26, p.hold), lerp(-46, -68, p.hold)] : p.talk > 0.05 ? [lerp(12, 24, p.talk), lerp(-44, -70 - Math.sin(now * 1.8) * 3, p.talk)] : null, breath: br });
      if (n > 0.5) dim(0.2);
    });
  }

  // ── 手 ──
  /** 一只大手，原点在手腕，指尖朝右 */
  const bigHand = (x, y, k, rot, flip, { skin, sleeve, edge = '#e8cf9a', fur = 0, curl = 0, from = -330 }) => put(x, y, k, () => {
    limb([[from, 0], [-6, 0]], skin, 33); oval(19, 0, 27, 19, skin);
    limb([[10, -13], [28, -25], [45, -22]], skin, 10);
    for (let i = 0; i < 4; i++) { const by = -11 + i * 7.4, len = [66, 73, 71, 60][i]; limb([[32, by], [52, by - 2 + i * 1.4 + curl * 3], [len, by - 1 + i * 2 + curl * 13]], skin, 8.6); if (i) limb([[34, by - 3.8], [54, by - 5.2 + i * 1.4 + curl * 3]], 'rgba(70,36,24,.35)', 1.2); }
    if (fur > 0.02) {
      const x0 = lerp(34, -66, fur); limb([[x0, 0], [2, 0]], FUR, 39); oval(20, 0, 28, 21, FUR);
      for (let n = 0; n < 130; n++) { const u = lerp(x0 - 10, 47, RN[n]), m = 21 * (u > 18 ? Math.sqrt(Math.max(0.05, 1 - ((u - 18) / 31) ** 2)) : 1), w = (RN[n + 140] * 2 - 1) * m; limb([[u, w], [u + 9, w + (w > 0 ? 3.4 : -2.2)]], [FUR2, FUR3, '#9c5834'][n % 3], 2); }
      for (const u of [-46, -8]) if (u > x0) { limb([[u, -20], [u + 5, 0], [u, 20]], '#d9b98a', 3.2); }
    }
    if (sleeve) { poly([[from, -36], [-112, -30], [-104, 0], [-112, 32], [from, 38]], sleeve); limb([[-112, -30], [-104, 0], [-112, 32]], edge, 5); }
  }, rot, flip);
  const old = { skin: '#9b6440', sleeve: '#dfe3d0', edge: '#4f8a78' }, mum = { skin: '#b57c55', sleeve: '#c9566a', edge: '#f0c46a' };

  return {
    tentA: tentSet, tentB: tentSet, tentC: tentSet, tentD: tentSet, flapA: flapSet, flapB: flapSet, flapC: flapSet, campA: campSet, campB: campSet,
    /** 近景的手。fear 想象里伸来的手；wrap 母亲系羊皮；touch 父亲摸过来 */
    hands({ s, now, p, B }) {
      const v = cam(p, now), m = B.p.mode, a = p.near;
      wash(m === 'wrap' ? ['#5a3f3a', '#8a6248', '#a87a55'] : ['#191320', '#33232c', '#4d3535']);
      lens(v, 1, () => {
        glow(210, 130, 220, m === 'fear' ? 0.22 : 0.3, '255,206,150');
        if (m === 'fear') { bigHand(262, 176, 1, -0.06, -1, { skin: FOLK.jacob.skin, sleeve: FOLK.jacob.cloth, curl: 0.4 }); bigHand(lerp(-60, 142, a) + Math.sin(now * 1.3) * 3, 106 + Math.sin(now * 0.9) * 3, 1, 0.42, 1, { ...old, curl: 0.5 }); }
        if (m === 'wrap') {
          const k = ramp(s, 0.6, 3.4); poly([[60, 206], [120, 186], [210, 190], [330, 184], [380, 212], [300, 226], [130, 228]], '#7a4f38'); bigHand(268, 150, 1.05, 0.02, -1, { skin: FOLK.jacob.skin, sleeve: BEST, edge: '#f0c46a', fur: k });
          const t = Math.sin(now * 2) * 5; bigHand(lerp(60, 172, a) + t, 92, 0.72, 0.62, 1, { ...mum, curl: 1 }); bigHand(lerp(40, 158, a) - t, 224, 0.72, -0.55, 1, { ...mum, curl: -0.2 });
          if (k > 0.9) limb([[222 + t, 118], [262, 142], [212 - t, 192]], '#e6cfa0', 2.6);
        }
        if (m === 'touch') { const sl = ramp(s, 2, 5.6); bigHand(232, 176, 1.05, 0, -1, { skin: FOLK.jacob.skin, sleeve: BEST, edge: '#f0c46a', fur: 1 }); bigHand(lerp(-40, 100, cl(a * 1.1)) + sl * 108, 116 + Math.sin(now * 2.2) * 1.5, 1, 0.38, 1, { ...old, curl: 0.55 }); }
      });
    },
    cook({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 28, 14], hills: ['#c4b48e', '#ad9a70'], y: 196 });
      lens(v, 1, () => {
        flat(218, '#cdb07c'); tent(20, 226, 1.4, 0, '#5a4448', '#463439'); bush(420, 226, 1.1); jar(116, 244, 0.9); jar(96, 246, 0.7, '#c98a4a');
        limb([[176, 246], [204, 158]], '#6b4a30', 4); limb([[232, 246], [204, 158]], '#6b4a30', 4); limb([[204, 160], [204, 186]], '#3a2a26', 2); blaze(204, 246, 40, 22, now);
        g.beginPath(); g.arc(204, 200, 22, 0, Math.PI); g.closePath(); g.fillStyle = '#3f2f30'; g.fill(); oval(204, 200, 22, 5, '#7a4426'); limb([[182, 200], [204, 184], [226, 200]], '#3a2a26', 2);
        for (let n = 0; n < 4; n++) { const u = fr(now * 0.3 + n / 4); oval(196 + n * 5 + Math.sin(now + n) * 4, 192 - u * 56, 4 + u * 9, 5 + u * 8, `rgba(255,246,230,${0.3 * (1 - u)})`); }
        const t = Math.sin(now * 2) * 6; person('rebekah', 158, 244, { face: 1, lean: 0.16, nod: 0.15, h1: [36, -62 + Math.cos(now * 2) * 2], h2: [14, -50] }); limb([[193, 180], [204 + t, 201]], '#a8743f', 3.4);
        const go = Math.abs(p.jx - B.p.jx) > 4; sheep(p.jx + 36, 246, 0.72, now * (go ? 4 : 1), '#7d4c30', -1); person('jacob', p.jx, 244, { face: -1, step: go ? now * 6 : null, h1: [23, -56], h2: [20, -50] }); put(p.jx - 17, 192, 0.72, () => sheep(0, 0, 1, now, FUR, -1)); limb([[p.jx - 6, 186], [p.jx - 22, 190]], FOLK.jacob.skin, 6);
      });
    },
    /** 利百加的帐篷：箱子、以扫的衣服 */
    dress({ s, now, p, B }) {
      const v = cam(p, now); wash(['#5a3a44', '#8a5a50', '#ab7a5c'], -120, 240); const br = Math.sin(now * 1.2) * 0.5, last = B.p.fold;
      lens(v, 1, () => {
        for (let k = -9; k < 16; k++) limb([[k * 80 + 20, -400], [k * 80 + 14, 232]], k % 2 ? 'rgba(60,30,40,.22)' : 'rgba(255,220,180,.1)', k % 2 ? 16 : 7); box(56, -300, 7, 540, '#7a5236'); box(334, -300, 7, 540, '#7a5236');
        box(-1600, 236, 3600, 900, '#6d4a3e'); box(40, 238, 320, 8, '#3f7f7c', 3); for (let k = 0; k < 15; k++) limb([[52 + k * 21, 239], [52 + k * 21, 245]], '#f0d9a0', 2);
        // 箱子
        const X = last ? 236 : 92; put(X, 240, 1, () => { box(-34, -30, 68, 30, '#8a5636', 3); limb([[-34, -20], [34, -20]], '#e0b060', 3); poly([[-34, -30], [34, -30], [30, -58], [-30, -58]], '#6d4029'); limb([[-30, -57], [30, -57]], '#e0b060', 2.4); box(-28, -33, 56, 5, '#d9a24a', 2); });
        if (last) {
          const k = ramp(s, 2.4, 4), hy = lerp(186, 204, k), hx = lerp(196, 226, k); person('jacob', 172, 246, { sit: 1, seat: 14, lean: 0.12 + 0.2 * k, nod: 0.25, h1: [hx - 172, hy - 246], h2: [hx - 180, hy - 243], breath: br });
          put(hx + 6, hy - 1, 1, () => { box(-20, -11, 40, 13, BEST, 3); limb([[-18, -4], [18, -4]], '#8f3a20', 2); limb([[-18, -9], [18, -9]], '#f0c46a', 2); }); oval(hx - 4, hy + 2, 4, 4, FOLK.jacob.skin); put(140, 248, 0.8, () => { oval(0, -3, 20, 5, FUR); oval(10, -6, 14, 5, FUR3); });
          dim(0.26); glow(300, 170, 170, 0.35, '255,190,110'); oil(300, 172, 1, now, 1); box(286, 173, 28, 5, '#5f4130', 1);
        } else if (p.on < 0.5 && !B.p.on) {
          person('jacob', 238, 246, { face: -1, h1: [18, -58], h2: [14, -54], breath: br }); person('rebekah', 160, 246, { face: 1, h1: [lerp(24, 38, ramp(s, 0.4, 2)), lerp(-50, -86, ramp(s, 0.4, 2))], h2: [30, -80], breath: br });
          const y = lerp(198, 160, ramp(s, 0.4, 2)), x = lerp(180, 199, ramp(s, 0.4, 2)), w = Math.sin(now * 1.6) * 2; poly([[x - 15, y], [x + 16, y], [x + 24, y + 14], [x + 14, y + 18], [x + 15 + w, y + 66], [x - 14 + w, y + 66], [x - 13, y + 18], [x - 22, y + 14]], BEST); limb([[x - 14 + w, y + 64], [x + 15 + w, y + 64]], '#f0c46a', 3); limb([[x, y + 2], [x + w, y + 60]], '#8f3a20', 2.4); oval(x - 4, y, 4, 4, FOLK.rebekah.skin);
        } else {
          const fd = p.food; furry(232, 246, { face: -1, nod: 0.12 + p.look * 0.22, h1: [lerp(16, 26, Math.max(p.look, fd)), -60], h2: [lerp(10, 20, Math.max(p.look, fd)), -54], breath: br });
          person('rebekah', 166, 246, { face: 1, lean: 0.08, h1: fd > 0.05 ? [lerp(16, 34, fd), lerp(-44, -56, fd)] : null, breath: br });
          if (fd > 0.05) { fade(fd, () => { bowl(203, 192, 1, { now, steam: 1 }); oval(203, 178, 11, 4, '#e0b478'); oval(203, 175, 9, 3, '#edc78e'); }); tuft(211, 191, 5); }
        }
      });
    },
    /** 从利百加的帐篷走到父亲的帐篷 */
    carry({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 20, 15], hills: ['#c4b48e', '#ad9a70'], y: 196 });
      lens(v, 0.45, () => { put(p.ex, 190, 0.27, () => { quiver(0, 0, -1); person('esau', 0, 0, { face: -1, step: now * 6, h1: [20, -52] }); }); });
      lens(v, 1, () => { flat(218, '#cdb07c'); poly([[-200, 252], [360, 238], [360, 250], [-200, 276]], '#dcc494'); tent(-70, 228, 1.7, 0, '#8a5a50', '#6d4644'); tent(440, 236, 2.4, 0.12); bush(190, 226, 0.8); rock(120, 262, 0.7); jar(330, 250, 0.8);
        const y = 248, O = { face: 1, step: now * 4, h1: [31, -62], h2: [29, -57], nod: 0.14 }; furry(p.x, y, O); bowl(p.x + 36, y - 60, 1, { now, steam: 1 }); oval(p.x + 36, y - 73, 10, 3.4, '#e0b478'); tuft(p.x + 30, y - 61, 5); });
    },
    /** 祝福里的田野 */
    field({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [250, 120, 22], hills: ['#a98a86', '#8f8a62'], y: 198 });
      lens(v, 1, () => { flat(208, '#b99a4a'); wheat(-700, 1000, 226, 40, now); flat(236, '#a5863f'); wheat(-700, 1000, 262, 62, now + 1); for (const [x, k] of [[60, 1], [352, 1.1]]) put(x, 262, k, () => { limb([[0, 0], [2, -46]], '#6b4a30', 5); for (const [u, w, r] of [[-20, -50, 15], [4, -60, 17], [24, -50, 14]]) oval(u, w, r, r * 0.8, '#5f8a4f'); for (const u of [-16, 12]) for (let n = 0; n < 6; n++) oval(u + [-4, 1, 6, -1, 4, 1][n], -38 + [0, 0, 0, 5, 5, 10][n], 3.2, 3.2, '#7a3f6a'); });
        for (let n = 0; n < 46; n++) { const u = fr(now * 0.12 + RN[n]), x = -60 + RN[n + 50] * 560; oval(x, 30 + u * 210, 1.6, 2.4, `rgba(240,250,255,${p.dew * 0.8 * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 16; n++) { const x = 140 + n * 15; fade(p.dew, () => { glow(x, 206 + RN[n] * 30, 7, 0.6, '240,250,255'); oval(x, 206 + RN[n] * 30, 1.8, 2.2, '#fbffff'); }); } });
    },
    nations({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 96, 34], hills: ['#8a5068', '#6d4060'], y: 204 });
      lens(v, 1, () => { flat(214, '#8f6250'); g.beginPath(); g.ellipse(200, 236, 74, 30, 0, 0, 6.29); g.fillStyle = '#a87858'; g.fill(); person('jesau', 200, 214, { k: 0.8, face: 1, h1: [16, -50] });
        const W = ['man', 'woman', 'man2', 'woman2', 'elder', 'soldier', 'servant', 'brother', 'reuben', 'leah']; let i = 0; for (const [y, k, n, gap] of [[222, 0.44, 5, 34], [238, 0.54, 5, 42], [262, 0.68, 4, 52]]) for (const f of [1, -1]) for (let j = 0; j < (n > 4 ? 4 : 4); j++) { const x = 200 - f * (96 + j * gap); const b = cl(p.bow * 1.5 - j * 0.12); person(W[i++ % 10], x, y, { k, face: f, sit: b, seat: 13, lean: b * 1.05, nod: b * 0.3, h1: b > 0.4 ? [34, -8] : null, h2: b > 0.4 ? [30, -6] : null }); } });
    },
    /** 从前那一碗红汤 */
    soup({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 16], hills: ['#7a4a68', '#5f3d5c'], y: 200 });
      lens(v, 1, () => { flat(220, '#8f6a58'); tent(20, 228, 1.3, 0.4); blaze(120, 250, 34, 24, now); g.beginPath(); g.arc(120, 214, 18, 0, Math.PI); g.closePath(); g.fillStyle = '#3f2f30'; g.fill(); oval(120, 214, 18, 4, '#c03a26'); limb([[94, 250], [120, 188], [146, 250]], '#6b4a30', 3);
        const bx = lerp(196, 210, p.give); person('jacob', 176, 250, { sit: 1, seat: 14, h1: [bx - 176, -46], h2: [bx - 182, -42] }); quiver(256, 284, -1); person('esau', 256, 250, { face: -1, sit: 1, seat: 14, lean: 0.3, nod: 0.12, h1: [lerp(24, 36, p.give), -46], h2: [30, -38] }); heldBow(306, 236, 78, 1); bowl(bx + 4, 208, 1.15, { now, f: '#c8402a', steam: 1 }); });
    },
    dry({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [90, 70, 18], hills: ['#8a4a48', '#6d383c'], y: 190 });
      lens(v, 0.7, () => { for (const [x, w, h] of [[-160, 160, 150], [40, 110, 100], [330, 150, 170], [520, 170, 130]]) { poly([[x, 230], [x + w * 0.12, 230 - h * 0.8], [x + w * 0.35, 230 - h], [x + w * 0.7, 230 - h * 0.92], [x + w * 0.9, 230 - h * 0.5], [x + w, 230]], '#8a4238'); poly([[x + w * 0.6, 230], [x + w * 0.62, 230 - h * 0.94], [x + w * 0.7, 230 - h * 0.92], [x + w * 0.9, 230 - h * 0.5], [x + w, 230]], '#6b3030'); } });
      lens(v, 1, () => { flat(226, '#a8623f'); for (let n = 0; n < 26; n++) { const x = -400 + RN[n] * 1200, y = 240 + RN[n + 30] * 50; limb([[x, y], [x + 12, y + 3], [x + 20, y - 2]], '#7d4430', 1.8); } rock(90, 238, 1); rock(360, 250, 1.2); limb([[320, 236], [322, 196], [306, 180]], '#5a3a30', 4); limb([[321, 206], [338, 188]], '#5a3a30', 3);
        person('esau', p.x, 246, { step: now * 4, h1: [24, -50], lean: 0.06 }); put(p.x + 24, 196, 1, () => { limb([[-6, 0], [5, 0]], '#4a2a1c', 4); poly([[-2, -3], [2, -3], [2.6, -40], [0, -48], [-2.6, -40]], '#d6dde0'); }, 0.5); S.dust(262, now, 0.12); });
    },
    /** 轭从脖子上甩下来 */
    yoke({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 18], hills: ['#a98a86', '#8a7a68'], y: 200 }); const o = ramp(s, 1.4, 2.6), fall = ramp(s, 1.8, 3);
      lens(v, 1, () => { flat(220, '#9a7650'); for (let n = -6; n < 14; n++) limb([[n * 60 - 60, 300], [n * 40 + 40, 226]], 'rgba(80,50,34,.3)', 5); bush(20, 226, 1); const t = -0.3 * Math.sin(Math.PI * o);
        put(180, 250, 1.15, () => { for (const [u, c] of [[-40, '#6d4a36'], [22, '#6d4a36'], [-30, '#8f6246'], [32, '#8f6246']]) limb([[u, -40], [u, -3]], c, 9); oval(0, -54, 52, 23, '#8f6246'); limb([[-50, -60], [-58, -26]], '#6d4a36', 4); oval(-58, -24, 3.6, 6, '#4a3228'); put(40, -62, 1, () => { poly([[-14, -10], [22, -18], [26, 8], [-10, 22]], '#8f6246'); oval(34, -8, 17, 12, '#8f6246', 0.3); oval(46, -3, 8, 7, '#b88a68'); limb([[30, -17], [27, -27], [32, -36], [41, -39]], '#ece0c4', 4.4); limb([[36, -18], [38, -27], [46, -32]], '#d6c8a8', 4); limb([[20, -14], [10, -18]], '#6d4a36', 6); }, t); });
        const yx = lerp(230, 292, fall), yy = lerp(166, 250, fall * fall) - 26 * Math.sin(Math.PI * fall); put(yx, yy, 1.15, () => { limb([[-34, 0], [-12, -6], [12, -6], [34, 0]], '#5a3a26', 10); limb([[-34, -2], [-12, -8], [12, -8], [34, -2]], '#a8743f', 4); limb([[-13, -4], [-11, 26], [9, 26], [12, -4]], '#d9b98a', 3); }, fall * 2.7); });
    },
    knife({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#4a3550', '#3a2a45'], y: 200 }); const t = Math.sin(now * 2.6) * 9;
      lens(v, 1, () => { flat(222, '#54404a'); tent(360, 226, 1.2, 0.3); rock(166, 252, 1.3, '#7a6460', '#5f4c4c'); blaze(262, 252, 42, 42, now); for (const r of [-0.2, 0.2]) put(262, 253, 1, () => limb([[-24, 0], [24, 0]], '#4a2f26', 6), r);
        person('esau', 170, 252, { sit: 1, seat: 24, lean: 0.22, nod: 0.2, h1: [34 + t * 0.4, -46], h2: [30, -38] }); box(190, 213, 34, 7, '#8f8a8c', 2); put(206 + t, 208, 1, () => { limb([[-22, 0], [-10, 0]], '#4a2a1c', 5); poly([[-10, -4], [24, -3], [34, 2], [-10, 3]], '#dfe6ea'); limb([[-8, 2], [32, 2]], '#ffd9a0', 1.2); }); oval(188 + t, 208, 4.6, 4.6, FOLK.esau.skin); if (t > 6) for (let n = 0; n < 4; n++) oval(236 + RN[n] * 16, 204 - RN[n + 9] * 14, 1.2, 1.2, '#ffe1a0'); });
    },
    /** 往北很远的路 */
    road({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 90, 16], hills: null });
      lens(v, 0.2, () => ridge(176, 40, '#a98598', 0.012, 2)); lens(v, 0.4, () => ridge(196, 34, '#8f7080', 0.014, 0.5));
      lens(v, 1, () => { ridge(214, 24, '#9a7a62', 0.013, 3); flat(236, '#b08c62'); g.beginPath(); g.moveTo(-60, 320); g.bezierCurveTo(140, 266, 440, 282, 330, 236); g.bezierCurveTo(260, 216, 390, 208, 420, 186); g.strokeStyle = '#dcc494'; g.lineWidth = 9; g.lineCap = 'round'; g.stroke(); person('jacob', p.x, 279, { k: 0.55, step: now * 5, h1: [22, -52] }); put(p.x, 279, 0.55, () => S.staff(22, 0, 82)); bush(80, 246, 0.7); rock(330, 268, 0.7); });
    },
  };
};
const sets = (K) => { const B = base(K); return Object.fromEntries(Object.keys(START).map((id) => [id, B[id.split('~')[0]]])); };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
