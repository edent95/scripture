// 主题插画:首页一张(莲花)+ 每部经书一张。构建时生成 SVG,零依赖。
// 语言和花纹章一致:只有 ink / faint / foil 三种颜色,图里不放字,数学只用来生成形状。
//
// 共用底层(frame):画框 380 × 380(viewBox -190 … 190)
//   · 黄金点:焦点在纵向 38.2%(y = -44.8),地面 / 水面在 61.8%(y = +44.8)
//   · 构造圆:以焦点为圆心,半径 14 × φ^k(14 → 96)
//   · 黄金螺旋:7 级正方形分割的四分之一圆弧,极点 = 焦点
//   · 光芒 34 道、珠环 55 颗(斐波那契),叶序种子 233 粒按黄金角 137.508° 排(可选)
// 主体:每张一个讲得出意思的物件,一个主动作;静止版(still)直接画动作完成后的样子。
// 只动 transform / opacity / 几何属性;页面上「减少动效」时换成静止版。

const PHI = (1 + Math.sqrt(5)) / 2;
const GOLDEN_ANGLE = 360 / PHI ** 2; // 137.507…°
const FY = -190 + 380 * (1 - 1 / PHI); // -44.8 焦点
const GY = -190 + 380 / PHI; //            +44.8 地面 / 水面
const RADII = [0, 1, 2, 3, 4].map((k) => 14 * PHI ** k); // 14, 22.7, 36.7, 59.3, 96
const f = (v) => (Math.abs(v) < 0.005 ? '0' : v.toFixed(2));
const range = (n) => Array.from({ length: n }, (_, i) => i);

const PALETTES = {
  light: { ink: 'rgba(40,52,44,0.62)', faint: 'rgba(40,52,44,0.2)', foil: 'rgba(184,134,47,0.9)', paper: '#ffffff' },
  dark: { ink: 'rgba(239,232,218,0.55)', faint: 'rgba(239,232,218,0.16)', foil: 'rgba(242,207,122,0.85)', paper: '#050505' },
};

const spin = (dur, dir, A) =>
  A ? `<animateTransform attributeName="transform" type="rotate" from="0" to="${360 * dir}" dur="${dur}s" repeatCount="indefinite"/>` : '';

// ───────────────────────── 共用底层 ─────────────────────────

function frame(P, A, { seeds = false, rays = true, spiral = true } = {}) {
  const out = [];
  out.push(
    `<g stroke="${P.faint}" stroke-width="0.4">${RADII.map((r) => `<circle cx="0" cy="${f(FY)}" r="${f(r)}"/>`).join('')}</g>`,
  );
  if (spiral) {
    const W = 196;
    const H = W / PHI;
    const sq = [];
    let x = 0, y = 0, w = W, h = H;
    for (let k = 0; k < 7; k += 1) {
      const s = Math.min(w, h);
      const dir = k % 4;
      let sx, sy;
      if (dir === 0) { sx = x; sy = y; x += s; w -= s; }
      else if (dir === 1) { sx = x + w - s; sy = y; y += s; h -= s; }
      else if (dir === 2) { sx = x + w - s; sy = y + h - s; w -= s; }
      else { sx = x; sy = y + h - s; h -= s; }
      sq.push([sx, sy, s, dir]);
    }
    // 切 7 次后剩下的小矩形中心就是螺旋极点,整组平移让它落在焦点
    const ox = -(x + w / 2), oy = FY - (y + h / 2);
    const arcs = sq
      .map(([sx, sy, s, dir]) => {
        const a0 = [[sx, sy + s], [sx, sy], [sx + s, sy], [sx + s, sy + s]][dir];
        const a1 = [[sx + s, sy], [sx + s, sy + s], [sx, sy + s], [sx, sy]][dir];
        return `M${f(a0[0] + ox)} ${f(a0[1] + oy)}A${f(s)} ${f(s)} 0 0 1 ${f(a1[0] + ox)} ${f(a1[1] + oy)}`;
      })
      .join('');
    out.push(
      `<g stroke="${P.faint}" stroke-width="0.35">${sq.map(([sx, sy, s]) => `<rect x="${f(sx + ox)}" y="${f(sy + oy)}" width="${f(s)}" height="${f(s)}"/>`).join('')}<rect x="${f(ox)}" y="${f(oy)}" width="${f(W)}" height="${f(H)}"/></g>`,
      `<path d="${arcs}" stroke="${P.foil}" stroke-width="0.6" opacity="0.55"/>`,
    );
  }
  if (rays) {
    const r0 = RADII[3], r1 = 140;
    const d = range(34)
      .map((i) => {
        const a = (i / 34) * Math.PI * 2;
        return `M${f(r0 * Math.sin(a))} ${f(-r0 * Math.cos(a))}L${f(r1 * Math.sin(a))} ${f(-r1 * Math.cos(a))}`;
      })
      .join('');
    out.push(`<g transform="translate(0 ${f(FY)})"><g>${spin(480, -1, A)}<path d="${d}" stroke="${P.faint}" stroke-width="0.4"/></g></g>`);
  }
  // 珠环:55 颗,每第 5 颗金
  const beads = range(55)
    .map((i) => {
      const a = (i / 55) * Math.PI * 2;
      const big = i % 5 === 0;
      return `<circle cx="${f(172 * Math.sin(a))}" cy="${f(-172 * Math.cos(a))}" r="${big ? 1.9 : 0.9}" fill="${big ? P.foil : P.ink}" stroke="none"/>`;
    })
    .join('');
  out.push(`<g>${spin(600, 1, A)}${beads}</g>`);
  out.push(`<circle r="178" stroke="${P.faint}" stroke-width="0.5"/><circle r="166" stroke="${P.faint}" stroke-width="0.5"/>`);
  if (seeds) {
    const n = 233;
    const c = RADII[4] / Math.sqrt(n);
    const dots = range(n)
      .map((i) => {
        const k = i + 1;
        const r = c * Math.sqrt(k);
        const a = (k * GOLDEN_ANGLE * Math.PI) / 180;
        return `<circle cx="${f(r * Math.cos(a))}" cy="${f(r * Math.sin(a))}" r="${f(0.45 + (0.55 * k) / n)}" opacity="${f(0.35 + (0.45 * (n - k)) / n)}"/>`;
      })
      .join('');
    out.push(`<g transform="translate(0 ${f(FY)})"><g fill="${P.ink}" stroke="none">${spin(360, 1, A)}${dots}</g></g>`);
  }
  return out.join('');
}

/** 主体统一裁在内圈里,不压珠环 */
const clipped = (body) => `<g clip-path="url(#inner)">${body}</g>`;
const DEFS = '<defs><clipPath id="inner"><circle r="165"/></clipPath></defs>';

/** 一片花瓣:基点 (0,0),尖朝上,长 L,最宽 L/φ²;描边 + 三条叶脉 */
function petal(L, { stroke, vein, fill, width }) {
  const w = L / PHI ** 2;
  const body = `M0 0C${f(w)} ${f(-L * 0.36)} ${f(w * 0.62)} ${f(-L * 0.8)} 0 ${f(-L)}C${f(-w * 0.62)} ${f(-L * 0.8)} ${f(-w)} ${f(-L * 0.36)} 0 0Z`;
  const veins = [0, 0.42, -0.42]
    .map((k) => `M0 ${f(-L * 0.06)}Q${f(w * k * 1.1)} ${f(-L * 0.5)} ${f(w * k * 0.35)} ${f(-L * 0.9)}`)
    .join('');
  return `<path d="${body}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/><path d="${veins}" stroke="${vein}" stroke-width="0.35"/>`;
}

/** 水面:按 φ 放大的同心椭圆;动时金色水波一圈圈散开 */
function water(P, A, { y = GY, rx0 = 13.6, reflect = 26 } = {}) {
  const out = [0, 1, 2, 3, 4].map((k) => {
    const rx = rx0 * PHI ** k;
    return `<ellipse cx="0" cy="${f(y)}" rx="${f(rx)}" ry="${f(rx * 0.16)}" stroke="${k < 2 ? P.ink : P.faint}" stroke-width="${k < 2 ? 0.5 : 0.4}"/>`;
  });
  if (A) {
    out.push(
      ...[0, 1, 2].map((k) => {
        const b = `begin="${f(k * 2.6)}s" dur="7.8s" repeatCount="indefinite"`;
        return `<ellipse cx="0" cy="${f(y)}" rx="20" ry="3.2" stroke="${P.foil}" stroke-width="0.5" opacity="0"><animate attributeName="rx" values="20;150" ${b}/><animate attributeName="ry" values="3.2;24" ${b}/><animate attributeName="opacity" values="0;0.8;0" keyTimes="0;0.15;1" ${b}/></ellipse>`;
      }),
    );
  }
  if (reflect) {
    const d = range(9)
      .map((i) => {
        const yy = y + 5 + i * 3.4;
        const hw = reflect * (1 - i / 11);
        return `M${f(-hw)} ${f(yy)}H${f(hw)}`;
      })
      .join('');
    out.push(`<path d="${d}" stroke="${P.faint}" stroke-width="0.5" stroke-dasharray="3 2"/>`);
  }
  return out.join('');
}

/** 地面:一条地平线 + 往下越来越密的横排线 */
function earth(P, { y = GY } = {}) {
  const d = range(12)
    .map((i) => {
      const yy = y + 4 + i * (5.2 - i * 0.28);
      return `M-170 ${f(yy)}H170`;
    })
    .join('');
  return `<path d="M-170 ${f(y)}H170" stroke="${P.ink}" stroke-width="0.6"/><path d="${d}" stroke="${P.faint}" stroke-width="0.4"/>`;
}

// ───────────────────────── 主体 ─────────────────────────

/** 首页:莲花从水面开出来,三层 8 / 5 / 3 片(斐波那契),中间一片金 */
function lotus(P, A) {
  const layer = (count, spread, L, style, delay) =>
    range(count)
      .map((i) => {
        const a = count === 1 ? 0 : -spread + (2 * spread * i) / (count - 1);
        const anim = A
          ? `<animateTransform attributeName="transform" type="rotate" from="0" to="${f(a)}" begin="${delay}s" dur="2.6s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.3 0 0.2 1"/>`
          : '';
        return `<g transform="rotate(${A ? 0 : f(a)})">${anim}${petal(L, style)}</g>`;
      })
      .join('');
  const pad = `<ellipse cx="0" cy="3" rx="48" ry="7" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>${range(13)
    .map((i) => {
      const a = Math.PI * (i / 12);
      return `<path d="M0 3L${f(-48 * Math.cos(a))} ${f(3 + 7 * Math.sin(a))}" stroke="${P.faint}" stroke-width="0.35"/>`;
    })
    .join('')}`;
  const flower = [
    layer(8, 74, 74, { stroke: P.faint, vein: P.faint, fill: P.paper, width: 0.5 }, 0.2),
    layer(5, 52, 88, { stroke: P.ink, vein: P.faint, fill: P.paper, width: 0.6 }, 0.7),
    layer(3, 30, 96, { stroke: P.ink, vein: P.faint, fill: P.paper, width: 0.75 }, 1.2),
    petal(101, { stroke: P.foil, vein: P.foil, fill: P.paper, width: 0.9 }),
  ].join('');
  return {
    frame: { seeds: true },
    body: water(P, A) + `<g transform="translate(0 ${f(GY)}) scale(1.14)">${pad}${flower}</g>` + `<circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`,
  };
}

/** 心经:空钵盛水,天上满月,水里一个月影 —— 水一动影就散,静下来又聚回(色即是空,空即是色) */
function heart(P, A) {
  const R = RADII[2];
  const moon = `<circle cx="0" cy="${f(FY)}" r="${f(R)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${[1, 2]
    .map((k) => `<circle cx="0" cy="${f(FY)}" r="${f(R / PHI ** k)}" stroke="${P.faint}" stroke-width="0.4"/>`)
    .join('')}${range(21)
    .map((i) => {
      const y = FY - R + (2 * R * (i + 0.5)) / 21;
      const hw = Math.sqrt(Math.max(0, R * R - (y - FY) ** 2));
      return `<path d="M${f(-hw * 0.96)} ${f(y)}H${f(hw * 0.96)}" stroke="${P.faint}" stroke-width="0.3"/>`;
    })
    .join('')}<circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  const rimY = GY - 22;
  const bowl = `<path d="M-64 ${f(rimY)}C-62 ${f(GY + 6)} -30 ${f(GY + 14)} 0 ${f(GY + 14)}C30 ${f(GY + 14)} 62 ${f(GY + 6)} 64 ${f(rimY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/>${range(9)
    .map((i) => {
      const t = (i + 1) / 10;
      const y = rimY + t * 34;
      const hw = 64 * Math.sqrt(1 - t * t * 0.86);
      return `<path d="M${f(-hw)} ${f(y)}Q0 ${f(y + 6)} ${f(hw)} ${f(y)}" stroke="${P.faint}" stroke-width="0.35"/>`;
    })
    .join('')}<ellipse cx="0" cy="${f(rimY)}" rx="64" ry="9" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><ellipse cx="0" cy="${f(rimY + 1.4)}" rx="56" ry="6.6" stroke="${P.faint}" stroke-width="0.45"/><ellipse cx="0" cy="${f(GY + 15)}" rx="18" ry="2.6" stroke="${P.ink}" stroke-width="0.5"/>`;
  const shadow = A
    ? `<ellipse cx="0" cy="${f(rimY + 1.4)}" rx="12" ry="2.4" fill="${P.foil}" stroke="none"><animate attributeName="rx" values="12;22;4;12;12" keyTimes="0;0.2;0.45;0.75;1" dur="7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0.35;0.1;1;1" keyTimes="0;0.2;0.45;0.75;1" dur="7s" repeatCount="indefinite"/></ellipse>${[0, 1]
        .map(
          (k) => `<ellipse cx="0" cy="${f(rimY + 1.4)}" rx="8" ry="1.4" stroke="${P.foil}" stroke-width="0.4" opacity="0"><animate attributeName="rx" values="8;52" begin="${k * 0.5}s" dur="7s" repeatCount="indefinite"/><animate attributeName="ry" values="1.4;6" begin="${k * 0.5}s" dur="7s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.9;0;0" keyTimes="0;0.08;0.4;1" begin="${k * 0.5}s" dur="7s" repeatCount="indefinite"/></ellipse>`,
        )
        .join('')}`
    : `<ellipse cx="0" cy="${f(rimY + 1.4)}" rx="12" ry="2.4" fill="${P.foil}" stroke="none"/>`;
  return { frame: { seeds: true }, body: earth(P) + moon + bowl + shadow };
}

/** 金刚经:金刚杵 —— 坚固、能断;杵身按 φ 分段,杵尖一闪 */
function diamond(P, A) {
  const half = (s) => {
    // s = -1 上半,+1 下半;中心珠在焦点
    const y = (v) => f(FY + s * v);
    const collar = `<ellipse cx="0" cy="${y(14)}" rx="15" ry="4.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><ellipse cx="0" cy="${y(20)}" rx="12" ry="3.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.5"/>`;
    const tip = 20 + 59.3; // 杵头长 = φ³ 圈半径
    const prongs = [30, 16, -16, -30]
      .map((w) => {
        const outer = Math.abs(w) > 20;
        // 从领口出发,先水平外张到 w,再竖直上升,最后向内弯成钩、收到杵尖下方
        return `<path d="M${f(w * 0.3)} ${y(22)}C${f(w * 1.1)} ${y(24)} ${f(w * 1.05)} ${y(34)} ${f(w)} ${y(46)}C${f(w * 0.95)} ${y(62)} ${f(w * 0.45)} ${y(tip - 6)} 0 ${y(tip - 3)}" stroke="${P.ink}" stroke-width="${outer ? 0.8 : 0.5}"/>${outer ? `<path d="M${f(w * 1.05)} ${y(40)}l${f(Math.sign(w) * 3)} ${f(s * -2)}" stroke="${P.ink}" stroke-width="0.6"/>` : ''}`;
      })
      .join('');
    const center = `<path d="M0 ${y(22)}V${y(tip)}" stroke="${P.foil}" stroke-width="0.9"/>`;
    const beads = [36, 50, 64].map((v) => `<circle cx="0" cy="${y(v)}" r="1.3" fill="${P.ink}" stroke="none"/>`).join('');
    return collar + prongs + center + beads;
  };
  const core = `<circle cx="0" cy="${f(FY)}" r="9" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><circle cx="0" cy="${f(FY)}" r="5.6" stroke="${P.faint}" stroke-width="0.4"/>`;
  const glint = (s, delay) => {
    const y = FY + s * 81;
    const star = `<path d="M0 ${f(y - 9)}V${f(y + 9)}M-9 ${f(y)}H9M-4 ${f(y - 4)}L4 ${f(y + 4)}M-4 ${f(y + 4)}L4 ${f(y - 4)}" stroke="${P.foil}" stroke-width="0.6"/>`;
    return A
      ? `<g opacity="0">${star}<animate attributeName="opacity" values="0;1;0;0" keyTimes="0;0.08;0.22;1" begin="${delay}s" dur="5.2s" repeatCount="indefinite"/></g>`
      : `<g opacity="0.8">${star}</g>`;
  };
  const halo = A
    ? `<circle cx="0" cy="${f(FY)}" r="16" stroke="${P.foil}" stroke-width="0.5" opacity="0"><animate attributeName="r" values="16;96" dur="5.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.8;0" keyTimes="0;0.1;1" dur="5.2s" repeatCount="indefinite"/></circle>`
    : '';
  // 影子:杵悬在空中,地上一道淡影
  const shadow = `<ellipse cx="0" cy="${f(GY + 10)}" rx="34" ry="4" stroke="${P.faint}" stroke-width="0.5"/>`;
  return { frame: { seeds: false }, body: shadow + halo + half(-1) + half(1) + core + glint(-1, 0.4) + glint(1, 3) };
}

/** 阿弥陀经:七宝池里一朵俯视的莲花,三层 8 / 13 / 21 片(斐波那契),一层层张开 */
function amitabha(P, A) {
  const ring = (count, L, base, style, delay, offset) =>
    `<g>${A ? `<animateTransform attributeName="transform" type="scale" from="0.55" to="1" begin="${delay}s" dur="2.8s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.3 0 0.2 1"/>` : ''}${range(count)
      .map((i) => {
        const a = (360 * i) / count + offset;
        return `<g transform="rotate(${f(a)}) translate(0 ${f(-base)})">${petal(L, style)}</g>`;
      })
      .join('')}</g>`;
  const flower = [
    ring(21, 42, 50, { stroke: P.faint, vein: P.faint, fill: P.paper, width: 0.5 }, 0.1, 0),
    ring(13, 44, 30, { stroke: P.ink, vein: P.faint, fill: P.paper, width: 0.6 }, 0.6, 360 / 26),
    ring(8, 36, 14, { stroke: P.foil, vein: P.faint, fill: P.paper, width: 0.75 }, 1.1, 0),
  ].join('');
  const pod = `<circle r="13" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(13)
    .map((i) => {
      const k = i + 1;
      const r = 3 * Math.sqrt(k);
      const a = (k * GOLDEN_ANGLE * Math.PI) / 180;
      return `<circle cx="${f(r * Math.cos(a))}" cy="${f(r * Math.sin(a))}" r="1.1" fill="${P.foil}" stroke="none"/>`;
    })
    .join('')}`;
  // 池面:以花为圆心的同心水纹(按 φ),比构造圆更实一点
  const pond = [1, 2, 3].map((k) => `<circle cx="0" cy="${f(FY)}" r="${f(96 * PHI ** (k / 3))}" stroke="${k === 1 ? P.ink : P.faint}" stroke-width="0.45" stroke-dasharray="${k === 1 ? '0' : '2 3'}"/>`).join('');
  return {
    frame: { seeds: false, rays: false },
    body: pond + `<g transform="translate(0 ${f(FY)})"><g>${spin(240, 1, A)}${flower}</g>${pod}</g>`,
  };
}

/** 无量寿经:海面上的落日,48 道光芒(四十八愿),长短交替,一明一暗 */
function sukhavati(P, A) {
  const R = RADII[3];
  const sun = `<path d="M${f(-R)} ${f(GY)}A${f(R)} ${f(R)} 0 0 1 ${f(R)} ${f(GY)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/>${[1, 2, 3]
    .map((k) => {
      const r = R / PHI ** k;
      return `<path d="M${f(-r)} ${f(GY)}A${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(GY)}" stroke="${P.faint}" stroke-width="0.45"/>`;
    })
    .join('')}${range(15)
    .map((i) => {
      const y = GY - (R * (i + 0.5)) / 15;
      const hw = Math.sqrt(Math.max(0, R * R - (GY - y) ** 2));
      return `<path d="M${f(-hw * 0.95)} ${f(y)}H${f(hw * 0.95)}" stroke="${P.faint}" stroke-width="0.3"/>`;
    })
    .join('')}`;
  const ray = (i, set) => {
    const a = Math.PI * (-0.5 + (i + 0.5) / 48) ; // 上半圆 48 道
    const long = i % 2 === 0;
    const r0 = R + 6, r1 = long ? 150 : 112;
    return `M${f(r0 * Math.sin(a))} ${f(GY - r0 * Math.cos(a))}L${f(r1 * Math.sin(a))} ${f(GY - r1 * Math.cos(a))}`;
  };
  const longD = range(48).filter((i) => i % 2 === 0).map((i) => ray(i)).join('');
  const shortD = range(48).filter((i) => i % 2 === 1).map((i) => ray(i)).join('');
  const pulse = (d, color, begin) =>
    `<path d="${d}" stroke="${color}" stroke-width="0.55">${A ? `<animate attributeName="opacity" values="1;0.25;1" dur="6s" begin="${begin}s" repeatCount="indefinite"/>` : ''}</path>`;
  const sea = range(10)
    .map((i) => {
      const y = GY + 4 + i * 4.4;
      const hw = 150 - i * 8;
      return `<path d="M${f(-hw)} ${f(y)}H${f(hw)}" stroke="${P.faint}" stroke-width="0.4"/>`;
    })
    .join('');
  // 日影在海面上:断续的金色横线,越往下越窄
  const glow = range(8)
    .map((i) => {
      const y = GY + 6 + i * 4.4;
      const hw = R * 0.7 * (1 - i / 9);
      return `<path d="M${f(-hw)} ${f(y)}H${f(hw)}" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="6 4" opacity="${f(0.9 - i * 0.09)}"/>`;
    })
    .join('');
  return {
    frame: { seeds: false, rays: false },
    body: pulse(longD, P.foil, 0) + pulse(shortD, P.ink, 3) + sea + glow + sun + `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>`,
  };
}

/** 法华经:宝塔从地涌出(见宝塔品)—— 七层,每层宽 × 1/√φ,从地底升起 */
function lotusSutra(P, A) {
  const tiers = [];
  let y = GY - 10; // 台基顶
  let w = 104;
  for (let k = 0; k < 7; k += 1) {
    const h = 15 * PHI ** (-k / 4);
    const body = `<rect x="${f(-w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
    const door = `<path d="M${f(-w * 0.09)} ${f(y)}V${f(y - h * 0.62)}A${f(w * 0.09)} ${f(w * 0.09)} 0 0 1 ${f(w * 0.09)} ${f(y - h * 0.62)}V${f(y)}" stroke="${P.faint}" stroke-width="0.45"/>`;
    const ew = w / 2 + 10;
    const ey = y - h;
    const eave = `<path d="M${f(-ew - 4)} ${f(ey - 5)}Q${f(-ew + 6)} ${f(ey)} ${f(-w / 2 + 2)} ${f(ey - 1)}L${f(w / 2 - 2)} ${f(ey - 1)}Q${f(ew - 6)} ${f(ey)} ${f(ew + 4)} ${f(ey - 5)}Q${f(ew - 8)} ${f(ey - 6)} ${f(w * 0.36)} ${f(ey - 8)}H${f(-w * 0.36)}Q${f(-ew + 8)} ${f(ey - 6)} ${f(-ew - 4)} ${f(ey - 5)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
    const hatch = range(Math.max(2, Math.round(h / 3)))
      .map((i) => `M${f(-w / 2 + 2)} ${f(y - 2 - i * 3)}H${f(-w * 0.12)}M${f(w * 0.12)} ${f(y - 2 - i * 3)}H${f(w / 2 - 2)}`)
      .join('');
    tiers.push(body + `<path d="${hatch}" stroke="${P.faint}" stroke-width="0.3"/>` + door + eave);
    y = ey - 8;
    w = w / Math.sqrt(PHI);
  }
  const spireBase = y;
  const rings = range(9).map((i) => `<ellipse cx="0" cy="${f(spireBase - 4 - i * 3.6)}" rx="${f(5 - i * 0.3)}" ry="1.2" stroke="${P.ink}" stroke-width="0.5"/>`).join('');
  const jewelY = spireBase - 4 - 9 * 3.6 - 6;
  const spire = `<path d="M0 ${f(spireBase)}V${f(jewelY)}" stroke="${P.ink}" stroke-width="0.6"/>${rings}<circle cx="0" cy="${f(jewelY)}" r="3.6" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/>`;
  const plinth = `<path d="M-64 ${f(GY)}L-58 ${f(GY - 10)}H58L64 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const tower = plinth + tiers.join('') + spire;
  const rise = A
    ? `<g clip-path="url(#above)"><g><animateTransform attributeName="transform" type="translate" values="0 170;0 0" keyTimes="0;1" dur="4.2s" fill="freeze" calcMode="spline" keySplines="0.25 0 0.2 1"/>${tower}</g></g>`
    : tower;
  const glow = A
    ? `<circle cx="0" cy="${f(jewelY)}" r="6" stroke="${P.foil}" stroke-width="0.5" opacity="0"><animate attributeName="r" values="6;60" begin="4.2s" dur="4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.9;0" keyTimes="0;0.1;1" begin="4.2s" dur="4s" repeatCount="indefinite"/></circle>`
    : '';
  // 地面裂开的几道线
  const cracks = `<path d="M-70 ${f(GY + 3)}L-84 ${f(GY + 12)}L-96 ${f(GY + 14)}M70 ${f(GY + 3)}L86 ${f(GY + 10)}L92 ${f(GY + 18)}M-40 ${f(GY + 4)}L-46 ${f(GY + 16)}M38 ${f(GY + 4)}L48 ${f(GY + 15)}" stroke="${P.ink}" stroke-width="0.5"/>`;
  return {
    frame: { seeds: false },
    defs: `<clipPath id="above"><rect x="-190" y="-190" width="380" height="${f(GY + 190)}"/></clipPath>`,
    body: earth(P) + cracks + rise + glow,
  };
}

/** 维摩诘经:空无一物的方丈室,门是一个黄金矩形,地板的透视线收向黄金点;天女散花,花瓣飘落 */
function vimalakirti(P, A) {
  const a = 40; // 门宽 2a,高 2a·φ,上沿是半圆拱
  const top = GY - 2 * a * PHI;
  const door = `<path d="M${-a} ${f(GY)}V${f(top + a)}A${a} ${a} 0 0 1 ${a} ${f(top + a)}V${f(GY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M${-a - 8} ${f(GY)}V${f(top + a)}A${a + 8} ${a + 8} 0 0 1 ${a + 8} ${f(top + a)}V${f(GY)}" stroke="${P.ink}" stroke-width="0.5"/>`;
  // 门里:地板透视线收向焦点(消失点 = 黄金点),后墙一条横线
  const backY = GY - 26;
  const floor = range(9)
    .map((i) => {
      const x = -a + (2 * a * i) / 8;
      const t = (backY - GY) / (FY - GY);
      return `M${f(x)} ${f(GY)}L${f(x + (0 - x) * t)} ${f(backY)}`;
    })
    .join('');
  const inner = `<g clip-path="url(#door)"><path d="${floor}" stroke="${P.faint}" stroke-width="0.4"/><path d="M${-a} ${f(backY)}H${a}" stroke="${P.ink}" stroke-width="0.45"/>${range(6)
    .map((i) => `<path d="M${-a} ${f(backY - 8 - i * 12)}H${a}" stroke="${P.faint}" stroke-width="0.3"/>`)
    .join('')}<circle cx="0" cy="${f(FY)}" r="2.2" fill="${P.foil}" stroke="none"/></g>`;
  const petals = [
    [-120, -150, 0], [-70, -170, 1.4], [-20, -160, 2.9], [40, -175, 0.7], [95, -155, 2.2], [135, -140, 3.6], [-140, -110, 4.4], [10, -130, 5.1],
  ];
  const fall = petals
    .map(([x, y, d], i) => {
      const p = petal(17, { stroke: i % 3 === 0 ? P.foil : P.ink, vein: P.faint, fill: P.paper, width: 0.55 });
      if (!A) {
        const yy = y + 60 + ((i * 47) % 150);
        return `<g transform="translate(${f(x + ((i * 13) % 20) - 10)} ${f(Math.min(yy, GY - 6))}) rotate(${(i * 67) % 360})">${p}</g>`;
      }
      const drift = i % 2 ? 26 : -26;
      return `<g transform="translate(${x} ${y})"><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + drift} ${f((y + GY) / 2)};${x} ${f(GY - 6)}" dur="9s" begin="${d}s" repeatCount="indefinite"/><g><animateTransform attributeName="transform" type="rotate" values="0;200;380" dur="9s" begin="${d}s" repeatCount="indefinite"/>${p}</g></g>`;
    })
    .join('');
  return {
    frame: { seeds: false },
    defs: `<clipPath id="door"><path d="M${-a} ${f(GY)}V${f(top + a)}A${a} ${a} 0 0 1 ${a} ${f(top + a)}V${f(GY)}Z"/></clipPath>`,
    body: earth(P) + door + inner + fall,
  };
}

/** 楞伽经:海中山顶的楞伽城;山下是心识之海,浪是一排排正弦波,永不停 */
function lankavatara(P, A) {
  const peak = FY + 6;
  const mountain = `<path d="M-118 ${f(GY)}C-84 ${f(GY - 10)} -56 ${f(peak + 34)} -32 ${f(peak + 5)}L0 ${f(peak)}L32 ${f(peak + 5)}C56 ${f(peak + 34)} 84 ${f(GY - 10)} 118 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const hatch = `<g clip-path="url(#mtn)"><path d="${range(40)
    .map((i) => `M${f(-140 + i * 7)} ${f(GY)}L${f(-140 + i * 7 + 60)} ${f(peak - 10)}`)
    .join('')}" stroke="${P.faint}" stroke-width="0.35"/></g>`;
  // 山顶的城:三座塔,中间最高(高之比 1 : φ : 1)
  const tower = (x, h, w) =>
    `<rect x="${f(x - w / 2)}" y="${f(peak - h)}" width="${f(w)}" height="${f(h)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/><path d="M${f(x - w / 2 - 2)} ${f(peak - h)}L${f(x)} ${f(peak - h - w * 0.8)}L${f(x + w / 2 + 2)} ${f(peak - h)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>${range(Math.floor(h / 6))
      .map((i) => `<path d="M${f(x - w / 2)} ${f(peak - 3 - i * 6)}H${f(x + w / 2)}" stroke="${P.faint}" stroke-width="0.3"/>`)
      .join('')}`;
  const city = `<path d="M-30 ${f(peak + 4)}H30V${f(peak - 6)}H-30Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>${tower(-18, 20, 11)}${tower(18, 20, 11)}${tower(0, 20 * PHI, 13)}<circle cx="0" cy="${f(peak - 20 * PHI - 13 * 0.8 - 4)}" r="2.2" fill="${P.foil}" stroke="none"/>`;
  // 海:六排正弦波,振幅与波长按 φ 递减
  const waves = range(6)
    .map((i) => {
      const y = GY + 6 + i * 8.5;
      const amp = 3.6 / PHI ** (i / 2);
      const lam = 34 / PHI ** (i / 3);
      let d = `M${f(-200 - lam)} ${f(y)}`;
      for (let x = -200 - lam; x <= 200 + lam; x += 2) d += `L${f(x)} ${f(y + amp * Math.sin((2 * Math.PI * x) / lam))}`;
      const move = A ? `<animateTransform attributeName="transform" type="translate" from="0 0" to="${f((i % 2 ? -1 : 1) * lam)} 0" dur="${f(3.4 + i * 0.6)}s" repeatCount="indefinite"/>` : '';
      return `<path d="${d}" stroke="${i === 0 ? P.ink : P.faint}" stroke-width="${i === 0 ? 0.55 : 0.45}">${move}</path>`;
    })
    .join('');
  return {
    frame: { seeds: false },
    defs: `<clipPath id="mtn"><path d="M-118 ${f(GY)}C-84 ${f(GY - 10)} -56 ${f(peak + 34)} -32 ${f(peak + 5)}L0 ${f(peak)}L32 ${f(peak + 5)}C56 ${f(peak + 34)} 84 ${f(GY - 10)} 118 ${f(GY)}Z"/></clipPath>`,
    body: waves + mountain + hatch + city,
  };
}

/** 薄伽梵歌:战车车轮 —— 轮心正好是黄金点,轮子落在地面上(半径 = 焦点到地面 = 89.6);8 粗 8 细辐条,慢慢转 */
function gita(P, A) {
  const R = GY - FY; // 89.6
  const spokes = range(16)
    .map((i) => {
      const a = (i / 16) * Math.PI * 2;
      const major = i % 2 === 0;
      const r0 = 18, r1 = R - 10;
      const s = Math.sin(a), c = -Math.cos(a);
      if (!major) return `<path d="M${f(r0 * s)} ${f(r0 * c)}L${f(r1 * s)} ${f(r1 * c)}" stroke="${P.ink}" stroke-width="0.45"/>`;
      // 粗辐条:两条平行线 + 中间一颗珠
      const nx = -c * 1.6, ny = s * 1.6;
      const m = (r0 + r1) / 2;
      return `<path d="M${f(r0 * s + nx)} ${f(r0 * c + ny)}L${f(r1 * s + nx)} ${f(r1 * c + ny)}M${f(r0 * s - nx)} ${f(r0 * c - ny)}L${f(r1 * s - nx)} ${f(r1 * c - ny)}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="${f(m * s)}" cy="${f(m * c)}" r="3.2" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/>`;
    })
    .join('');
  const rim = `<circle r="${f(R)}" fill="none" stroke="${P.ink}" stroke-width="0.9"/><circle r="${f(R - 10)}" stroke="${P.ink}" stroke-width="0.6"/>${range(48)
    .map((i) => {
      const a = (i / 48) * Math.PI * 2;
      return `<path d="M${f((R - 10) * Math.sin(a))} ${f(-(R - 10) * Math.cos(a))}L${f(R * Math.sin(a))} ${f(-R * Math.cos(a))}" stroke="${P.faint}" stroke-width="0.35"/>`;
    })
    .join('')}`;
  const hub = `<circle r="18" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><circle r="${f(18 / PHI)}" stroke="${P.faint}" stroke-width="0.45"/><circle r="${f(18 / PHI ** 2)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/>${range(8)
    .map((i) => {
      const a = ((i + 0.5) / 8) * Math.PI * 2;
      return `<circle cx="${f(14 * Math.sin(a))}" cy="${f(-14 * Math.cos(a))}" r="0.9" fill="${P.ink}" stroke="none"/>`;
    })
    .join('')}`;
  const ruts = `<path d="M-160 ${f(GY + 6)}H160M-160 ${f(GY + 11)}H160" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="8 5"/>`;
  return {
    frame: { seeds: false, rays: true },
    body: earth(P) + ruts + `<g transform="translate(0 ${f(FY)})"><g>${spin(36, 1, A)}${spokes}${rim}</g>${hub}</g>`,
  };
}

/** 瑜伽经:止息心的波动 —— 湖面的波纹振幅一路衰减到零,水面成镜,映出完整的月亮 */
function yoga(P, A) {
  const R = RADII[2];
  const moon = `<circle cx="0" cy="${f(FY)}" r="${f(R)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(21)
    .map((i) => {
      const y = FY - R + (2 * R * (i + 0.5)) / 21;
      const hw = Math.sqrt(Math.max(0, R * R - (y - FY) ** 2));
      return `<path d="M${f(-hw * 0.96)} ${f(y)}H${f(hw * 0.96)}" stroke="${P.faint}" stroke-width="0.3"/>`;
    })
    .join('')}<circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  // 水面:同一条线的两个形状(起伏 / 平直),SMIL 在两者之间插值
  const surface = (amp, y) => {
    let d = '';
    for (let x = -170; x <= 170; x += 4) {
      const env = Math.exp(-((x / 120) ** 2));
      d += `${x === -170 ? 'M' : 'L'}${f(x)} ${f(y + amp * env * Math.sin(x / 7))}`;
    }
    return d;
  };
  const lines = range(7)
    .map((i) => {
      const y = GY + i * 7;
      const calm = surface(0, y);
      const rough = surface(5 / PHI ** (i / 2), y);
      const anim = A
        ? `<animate attributeName="d" values="${rough};${calm};${calm};${rough}" keyTimes="0;0.55;0.92;1" dur="10s" repeatCount="indefinite" calcMode="spline" keySplines="0.2 0 0.3 1;0 0 1 1;0.6 0 1 1"/>`
        : '';
      return `<path d="${A ? rough : calm}" stroke="${i === 0 ? P.ink : P.faint}" stroke-width="${i === 0 ? 0.6 : 0.4}">${anim}</path>`;
    })
    .join('');
  // 倒影:水平静下来时才完整出现
  const reflection = `<g opacity="${A ? 0 : 1}">${A ? '<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.4;0.6;0.9;1" dur="10s" repeatCount="indefinite"/>' : ''}${range(10)
    .map((i) => {
      const y = GY + 4 + i * 3.6;
      const dy = y - GY;
      const hw = Math.sqrt(Math.max(0, R * R - (dy * 1.15 - R * 0.05) ** 2)) * 0.9;
      return hw > 1 ? `<path d="M${f(-hw)} ${f(y)}H${f(hw)}" stroke="${P.foil}" stroke-width="0.5" stroke-dasharray="${i % 2 ? '4 2' : '0'}"/>` : '';
    })
    .join('')}</g>`;
  return { frame: { seeds: true }, body: moon + lines + reflection };
}

// ───────────────────────── 新增 15 部共用的小件 ─────────────────────────

/** 循环里依次亮起:t0 开始亮、t1 全亮、hold 后熄;元素本身 opacity="0" */
const glow = (dur, t0, t1, hold = 0.9) =>
  `<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${f(t0)};${f(t1)};${f(hold)};1" dur="${dur}s" repeatCount="indefinite"/>`;

/** 从一点散开的金色圆环(r0 → r1),n 圈错开 */
const ripple = (P, cx, cy, r0, r1, dur, n = 3, width = 0.5) =>
  range(n)
    .map((k) => {
      const b = `begin="${f((k * dur) / n)}s" dur="${dur}s" repeatCount="indefinite"`;
      return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r0)}" stroke="${P.foil}" stroke-width="${width}" opacity="0"><animate attributeName="r" values="${f(r0)};${f(r1)}" ${b}/><animate attributeName="opacity" values="0;0.8;0" keyTimes="0;0.12;1" ${b}/></circle>`;
    })
    .join('');

/** 火焰:底在 (x,y),高 h;外焰描边、内焰一条线 */
const flame = (P, x, y, h, color, width = 0.6) =>
  `<path d="M${f(x)} ${f(y)}C${f(x + h * 0.26)} ${f(y - h * 0.22)} ${f(x + h * 0.22)} ${f(y - h * 0.6)} ${f(x)} ${f(y - h)}C${f(x - h * 0.22)} ${f(y - h * 0.6)} ${f(x - h * 0.26)} ${f(y - h * 0.22)} ${f(x)} ${f(y)}Z" fill="${P.paper}" stroke="${color}" stroke-width="${width}"/><path d="M${f(x)} ${f(y - h * 0.14)}C${f(x + h * 0.1)} ${f(y - h * 0.28)} ${f(x + h * 0.08)} ${f(y - h * 0.44)} ${f(x)} ${f(y - h * 0.62)}C${f(x - h * 0.08)} ${f(y - h * 0.44)} ${f(x - h * 0.1)} ${f(y - h * 0.28)} ${f(x)} ${f(y - h * 0.14)}Z" stroke="${color}" stroke-width="0.4"/>`;

/** 油灯:灯口中心在 (x,y),比例 s(直接乘坐标,线宽不跟着缩到看不见);火焰另画,底在 (x, y - 4s) */
function oilLamp(P, x, y, s, stroke) {
  const X = (v) => f(x + v * s);
  const Y = (v) => f(y + v * s);
  const w = f(Math.max(0.35, 0.65 * Math.min(1, s * 1.4)));
  const st = `fill="${P.paper}" stroke="${stroke}" stroke-width="${w}"`;
  return `<path d="M${X(-7)} ${Y(8)}L${X(-9)} ${Y(13)}H${X(9)}L${X(7)} ${Y(8)}" ${st}/><path d="M${X(-20)} ${Y(0)}Q${X(-17)} ${Y(10)} ${X(0)} ${Y(10)}Q${X(17)} ${Y(10)} ${X(20)} ${Y(0)}Z" ${st}/><ellipse cx="${X(0)}" cy="${Y(0)}" rx="${f(20 * s)}" ry="${f(3.4 * s)}" ${st}/><path d="M${X(0)} ${Y(-1)}V${Y(-4)}" stroke="${stroke}" stroke-width="${w}"/>`;
}

/** 一只张开的手:腕在 (0,0),指尖朝上,长 L;掌心一只眼(千手千眼) */
function hand(L, { stroke, eye, width, fill }) {
  const pw = L * 0.2; // 半掌宽
  const ph = L * 0.5; // 掌高
  const fw = pw * 0.48; // 指宽
  const fingers = [
    [-0.74, 0.36],
    [-0.25, 0.46],
    [0.25, 0.44],
    [0.74, 0.34],
  ]
    .map(([k, len]) => {
      const x = k * pw;
      return `<rect x="${f(x - fw / 2)}" y="${f(-ph - L * len + 1)}" width="${f(fw)}" height="${f(L * len + 2)}" rx="${f(fw / 2)}" transform="rotate(${f(k * 6)} ${f(x)} ${f(-ph)})" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
    })
    .join('');
  const thumb = `<rect x="${f(-fw / 2)}" y="${f(-L * 0.3)}" width="${f(fw * 1.05)}" height="${f(L * 0.3)}" rx="${f(fw / 2)}" transform="translate(${f(-pw * 0.9)} ${f(-ph * 0.3)}) rotate(-42)" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const palm = `<path d="M${f(-pw * 0.62)} 0C${f(-pw)} ${f(-ph * 0.35)} ${f(-pw * 1.05)} ${f(-ph * 0.8)} ${f(-pw)} ${f(-ph)}H${f(pw)}C${f(pw * 1.05)} ${f(-ph * 0.8)} ${f(pw)} ${f(-ph * 0.35)} ${f(pw * 0.62)} 0Z" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const ey = -ph * 0.55, ew = pw * 0.62;
  const eyeMark = `<path d="M${f(-ew)} ${f(ey)}Q0 ${f(ey - ew * 0.7)} ${f(ew)} ${f(ey)}Q0 ${f(ey + ew * 0.7)} ${f(-ew)} ${f(ey)}Z" stroke="${eye}" stroke-width="0.4"/><circle cx="0" cy="${f(ey)}" r="${f(ew * 0.3)}" fill="${eye}" stroke="none"/>`;
  return thumb + fingers + palm + eyeMark;
}

/** 一只卧着的鹿,朝右;原点在身体中间 */
function deer(P) {
  const st = (w) => `fill="${P.paper}" stroke="${P.ink}" stroke-width="${w}"`;
  const body = `<path d="M-30 6C-34 -6 -22 -14 -4 -14C14 -14 26 -10 30 0C32 8 24 12 10 12H-22C-28 12 -30 10 -30 6Z" ${st(0.6)}/>`;
  const hatch = `<path d="M-20 -6Q-4 -10 12 -6M-24 0Q-4 -4 18 0M-24 6Q-6 3 20 6" stroke="${P.faint}" stroke-width="0.35"/>`;
  const legs = `<path d="M8 12C16 15 26 15 34 12M-18 12C-24 15 -32 15 -38 11M-30 2L-36 -3" stroke="${P.ink}" stroke-width="0.55"/>`;
  const neck = `<path d="M14 -12C19 -25 24 -34 29 -42L41 -36C37 -26 33 -14 27 -4Z" ${st(0.6)}/>`;
  const head = `<path d="M29 -42C33 -50 43 -51 49 -45L57 -38C59 -35 56 -32 52 -33L41 -36Z" ${st(0.6)}/><circle cx="44" cy="-43" r="1" fill="${P.ink}" stroke="none"/>`;
  const ear = `<path d="M33 -46L24 -51L31 -44" ${st(0.5)}/>`;
  const antlers = `<path d="M36 -48C34 -60 30 -66 25 -74M32 -61L23 -63M29 -67L32 -75M40 -49C42 -61 46 -67 51 -74M43 -60L51 -62M47 -67L45 -76" stroke="${P.ink}" stroke-width="0.55"/>`;
  return antlers + legs + body + hatch + neck + head + ear;
}

/** 人的脚印:后跟在 (x,y),比例 s,脚尖朝上(往远处走) */
function footprint(P, x, y, s, color) {
  const sole = `<path d="M${f(x)} ${f(y)}C${f(x - 3.6 * s)} ${f(y)} ${f(x - 4.2 * s)} ${f(y - 4 * s)} ${f(x - 3.8 * s)} ${f(y - 7 * s)}C${f(x - 3.4 * s)} ${f(y - 10 * s)} ${f(x + 3.8 * s)} ${f(y - 10.5 * s)} ${f(x + 3.6 * s)} ${f(y - 6 * s)}C${f(x + 3.4 * s)} ${f(y - 3 * s)} ${f(x + 3 * s)} ${f(y)} ${f(x)} ${f(y)}Z" fill="${P.paper}" stroke="${color}" stroke-width="0.5"/>`;
  const toes = [-3.2, -1.6, 0, 1.5, 2.9]
    .map((dx, i) => `<circle cx="${f(x + dx * s)}" cy="${f(y - (12 + (i === 0 ? 0.6 : 0)) * s + Math.abs(dx + 0.4) * 0.35 * s)}" r="${f((i === 0 ? 1.1 : 0.8) * s)}" fill="${color}" stroke="none"/>`)
    .join('');
  return sole + toes;
}

// ───────────────────────── 新增 15 部 ─────────────────────────

/** 大悲咒:千手千眼 —— 内圈 13 只、外圈 21 只手像扇子一样张开,每只手掌心一只眼,中间一只大眼;观世音看见一切苦、伸手到一切处 */
function compassion(P, A) {
  const ring = (count, arm0, base, L, style, delay) =>
    range(count)
      .map((i) => {
        let a = (360 * i) / count + (count === 21 ? 360 / 42 : 0);
        if (a > 180) a -= 360;
        const anim = A
          ? `<animateTransform attributeName="transform" type="rotate" from="0" to="${f(a)}" begin="${delay}s" dur="3s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.3 0 0.2 1"/>`
          : '';
        const arm = `<path d="M-2.2 ${f(-arm0)}L${f(-L * 0.12)} ${f(-base)}M2.2 ${f(-arm0)}L${f(L * 0.12)} ${f(-base)}" stroke="${style.stroke}" stroke-width="${style.width}"/>`;
        return `<g transform="rotate(${A ? 0 : f(a)})">${anim}${arm}<g transform="translate(0 ${f(-base)})">${hand(L, style)}</g></g>`;
      })
      .join('');
  const outer = ring(21, 58, 80, 38, { stroke: P.faint, eye: P.ink, width: 0.5, fill: P.paper }, 0.2);
  const inner = ring(13, 27, 44, 52, { stroke: P.ink, eye: P.foil, width: 0.6, fill: P.paper }, 0.9);
  const ew = 20;
  const eye = `<circle r="27" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><circle r="${f(27 / PHI ** 0.5)}" stroke="${P.faint}" stroke-width="0.4"/><path d="M${-ew} 0Q0 -17 ${ew} 0Q0 17 ${-ew} 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><circle r="7.2" stroke="${P.ink}" stroke-width="0.6"/><circle r="${f(7.2 / PHI)}" stroke="${P.faint}" stroke-width="0.4"/><circle r="2.4" fill="${P.foil}" stroke="none"/>`;
  const halo = A ? ripple(P, 0, 0, 30, 110, 6.4, 2) : '';
  return {
    frame: { seeds: false },
    body: `<g transform="translate(0 ${f(FY)})">${halo}${outer}${inner}${eye}</g>`,
  };
}

/** 药师经:钵里盛着诃子(药果),钵上悬一颗琉璃宝珠,十二道光一道道亮起 —— 十二大愿 */
function medicine(P, A) {
  const R = 20;
  const outerPts = range(12).map((i) => [R * Math.sin((i * Math.PI) / 6), FY - R * Math.cos((i * Math.PI) / 6)]);
  const r2 = R / PHI;
  const innerPts = range(12).map((i) => [r2 * Math.sin(((i + 0.5) * Math.PI) / 6), FY - r2 * Math.cos(((i + 0.5) * Math.PI) / 6)]);
  const poly = (pts) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
  const facets = range(12)
    .map((i) => `M${f(outerPts[i][0])} ${f(outerPts[i][1])}L${f(innerPts[i][0])} ${f(innerPts[i][1])}L${f(outerPts[(i + 1) % 12][0])} ${f(outerPts[(i + 1) % 12][1])}`)
    .join('');
  const jewel = `<path d="${poly(outerPts)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><path d="${facets}" stroke="${P.faint}" stroke-width="0.4"/><path d="${poly(innerPts)}" stroke="${P.ink}" stroke-width="0.45"/><circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  const rays = range(12)
    .map((i) => {
      const a = (i * Math.PI) / 6;
      const s = Math.sin(a), c = -Math.cos(a);
      const r0 = 30, r1 = 118;
      const ray = `<path d="M${f(r0 * s)} ${f(FY + r0 * c)}L${f(r1 * s)} ${f(FY + r1 * c)}" stroke="${P.foil}" stroke-width="0.6"/><circle cx="${f((r1 + 5) * s)}" cy="${f(FY + (r1 + 5) * c)}" r="2.6" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/>`;
      const ghost = `<path d="M${f(r0 * s)} ${f(FY + r0 * c)}L${f(r1 * s)} ${f(FY + r1 * c)}" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="2 3"/>`;
      return A ? `${ghost}<g opacity="0">${glow(12, 0.04 + i * 0.05, 0.08 + i * 0.05)}${ray}</g>` : ray;
    })
    .join('');
  const glowRing = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[2])}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="1 3"/>`;
  // 钵:比心经的钵小,放在地面上,里面三颗诃子
  const rimY = GY - 4;
  const bowl = `<path d="M-44 ${f(rimY)}C-42 ${f(GY + 18)} -20 ${f(GY + 24)} 0 ${f(GY + 24)}C20 ${f(GY + 24)} 42 ${f(GY + 18)} 44 ${f(rimY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/>${range(6)
    .map((i) => {
      const t = (i + 1) / 7;
      const y = rimY + t * 26;
      const hw = 44 * Math.sqrt(1 - t * t * 0.8);
      return `<path d="M${f(-hw)} ${f(y)}Q0 ${f(y + 5)} ${f(hw)} ${f(y)}" stroke="${P.faint}" stroke-width="0.35"/>`;
    })
    .join('')}<ellipse cx="0" cy="${f(GY + 25)}" rx="14" ry="2.2" stroke="${P.ink}" stroke-width="0.5"/>`;
  const fruit = (x, tilt) =>
    `<g transform="translate(${x} ${f(rimY - 6)}) rotate(${tilt})"><ellipse rx="7" ry="11" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-3.5 -9.5Q-5 0 -3.5 9.5M0 -11V11M3.5 -9.5Q5 0 3.5 9.5" stroke="${P.faint}" stroke-width="0.35"/><path d="M0 -11q2 -4 6 -5" stroke="${P.ink}" stroke-width="0.5"/></g>`;
  const rim = `<path d="M-44 ${f(rimY)}A44 7 0 0 0 44 ${f(rimY)}" stroke="${P.ink}" stroke-width="0.75"/><path d="M-44 ${f(rimY)}A44 7 0 0 1 44 ${f(rimY)}" stroke="${P.ink}" stroke-width="0.6"/>`;
  return {
    frame: { seeds: false, rays: false },
    body: earth(P) + rays + glowRing + jewel + bowl + `<path d="M-44 ${f(rimY)}A44 7 0 0 1 44 ${f(rimY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>` + fruit(-17, -18) + fruit(17, 16) + fruit(0, 0) + rim,
  };
}

/** 普贤行愿品:沿黄金螺旋一盏接一盏的灯,由近到远依次点亮,越来越小、一直卷进极点 —— 愿无尽,供养无尽 */
function bhadracari(P, A) {
  // 对数螺旋:每转 90° 半径缩 φ,极点 = 焦点;灯每隔 60° 一盏
  const step = Math.PI / 3;
  const k0 = 0.5 * Math.PI; // 第一盏在极点正下方
  const R0 = 128;
  const at = (t) => {
    const r = R0 * PHI ** (-(t - k0) / (Math.PI / 2));
    return [r * Math.cos(t), FY + r * Math.sin(t), r];
  };
  let d = '';
  for (let t = k0; t <= k0 + 5.5 * Math.PI; t += 0.05) {
    const [x, y] = at(t);
    d += `${d ? 'L' : 'M'}${f(x)} ${f(y)}`;
  }
  const path = `<path d="${d}" stroke="${P.foil}" stroke-width="0.6" opacity="0.55"/>`;
  const N = 13;
  const lamps = range(N)
    .map((k) => {
      const [x, y, r] = at(k0 + k * step);
      const s = Math.max(0.12, (r / R0) * 1.05);
      const lamp = oilLamp(P, x, y, s, k < 7 ? P.ink : P.faint);
      const fl = flame(P, x, y - 4 * s, 24 * s, P.foil, Math.max(0.35, 0.6 * Math.min(1, s * 1.4)));
      const lit = A ? `<g opacity="0">${glow(13, 0.04 + k * 0.055, 0.08 + k * 0.055, 0.92)}${fl}</g>` : fl;
      return lamp + lit;
    })
    .join('');
  return {
    frame: { seeds: false, spiral: false },
    body: path + lamps + `<circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`,
  };
}

/** 中论:一条直路穿过「有」(左边实心的圆)和「无」(右边虚线的圆)之间,通向地平线上的黄金点;脚印一个个出现又消失 —— 去者不去,中道不落两边 */
function middleWay(P, A) {
  const H = FY; // 地平线
  const B = 168;
  const half = 30; // 近处路宽一半
  const ex = (y, side) => side * half * ((y - H) / (B - H));
  // 地面:透视线收向黄金点
  const grid = range(13)
    .map((i) => {
      const x = (i - 6) * 64;
      return x === 0 ? '' : `M${f(x)} ${B}L0 ${f(H)}`;
    })
    .join('');
  const ground = `<path d="${grid}" stroke="${P.faint}" stroke-width="0.35"/><path d="M${f(ex(B, -1))} ${B}L0 ${f(H)}L${f(ex(B, 1))} ${B}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  // 两边:左「有」实,右「无」空
  const r = RADII[1];
  const cy = H - r * 0.38;
  const being = `<circle cx="-104" cy="${f(cy)}" r="${f(r)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(13)
    .map((i) => {
      const y = cy - r + (2 * r * (i + 0.5)) / 13;
      const hw = Math.sqrt(Math.max(0, r * r - (y - cy) ** 2)) * 0.94;
      return `<path d="M${f(-104 - hw)} ${f(y)}H${f(-104 + hw)}" stroke="${P.ink}" stroke-width="0.35"/>`;
    })
    .join('')}`;
  const nonBeing = `<circle cx="104" cy="${f(cy)}" r="${f(r)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6" stroke-dasharray="2 3"/>`;
  const cliff = ground + being + nonBeing;
  // 脊面:几道横线表示透视
  const ridge = range(9)
    .map((i) => {
      const t = ((i + 1) / 9) ** 1.8;
      const y = H + t * (B - H);
      return `M${f(ex(y, -1))} ${f(y)}H${f(ex(y, 1))}`;
    })
    .join('');
  const horizon = `<path d="M-170 ${f(H)}H170" stroke="${P.ink}" stroke-width="0.6"/>`;
  const steps = range(8)
    .map((k) => {
      const t = 0.92 * PHI ** (-k * 0.62);
      const y = H + t * (B - H);
      const s = t * 2.2;
      const side = k % 2 ? 1 : -1;
      const x = side * half * t * 0.38;
      const fp = footprint(P, x, y, s, k === 0 ? P.foil : P.ink);
      if (!A) return `<g opacity="${f(1 - k * 0.08)}">${fp}</g>`;
      const t0 = 0.04 + k * 0.08;
      return `<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${f(t0)};${f(t0 + 0.03)};${f(t0 + 0.26)};1" dur="10s" repeatCount="indefinite"/>${fp}</g>`;
    })
    .join('');
  return {
    frame: { seeds: false },
    body: horizon + cliff + `<path d="${ridge}" stroke="${P.faint}" stroke-width="0.4"/>` + steps + `<circle cx="0" cy="${f(H)}" r="2.4" fill="${P.foil}" stroke="none"/>`,
  };
}

/** 唯识三十颂:种子一颗颗落进深井,井底是存了无数种子的「藏识」(阿赖耶识);上方是叶序排开的种子盘 —— 现行熏成种子,种子藏在识里 */
function thirtyVerses(P, A) {
  const W = 40; // 井内半宽
  const top = GY + 10;
  const ground = earth(P);
  const shaftBg = `<rect x="${-W - 9}" y="${f(GY)}" width="${2 * W + 18}" height="140" fill="${P.paper}" stroke="none"/>`;
  const bricks = [-1, 1]
    .map((side) => {
      const x0 = side * W, x1 = side * (W + 9);
      return range(16)
        .map((i) => {
          const y = top + i * 7;
          const mid = side * (W + (i % 2 ? 3 : 6));
          return `M${x0} ${f(y)}H${x1}M${mid} ${f(y)}V${f(y + 7)}`;
        })
        .join('') + `M${x0} ${f(top)}V170M${x1} ${f(GY)}V170`;
    })
    .join('');
  const shaft = `<path d="${bricks}" stroke="${P.faint}" stroke-width="0.4"/><path d="M${-W} ${f(top)}V170M${W} ${f(top)}V170" stroke="${P.ink}" stroke-width="0.55"/>`;
  // 井底的种子:黄金角排开,越往下越密
  const n = 89;
  const store = range(n)
    .map((i) => {
      const k = i + 1;
      const a = (k * GOLDEN_ANGLE * Math.PI) / 180;
      const r = Math.sqrt(k / n);
      const x = r * Math.cos(a) * (W - 6);
      const y = 140 + r * Math.sin(a) * 22;
      return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="1.4" ry="0.9" transform="rotate(${f((k * 37) % 180)} ${f(x)} ${f(y)})" fill="${P.ink}" stroke="none"/>`;
    })
    .join('');
  const store2 = `<ellipse cx="0" cy="140" rx="${W - 2}" ry="26" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="2 3"/>`;
  // 井栏:石圈,正面一段柱面
  const curb = `<path d="M-54 ${f(GY - 10)}V${f(GY + 2)}A54 10 0 0 0 54 ${f(GY + 2)}V${f(GY - 10)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(9)
    .map((i) => {
      const a = Math.PI * ((i + 0.5) / 9);
      const x = -54 * Math.cos(a);
      return `<path d="M${f(x)} ${f(GY - 10 + 10 * Math.sin(a))}V${f(GY + 2 + 10 * Math.sin(a))}" stroke="${P.faint}" stroke-width="0.4"/>`;
    })
    .join('')}<ellipse cx="0" cy="${f(GY - 10)}" rx="54" ry="10" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><ellipse cx="0" cy="${f(GY - 10)}" rx="${W}" ry="6.6" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M${-W + 4} ${f(GY - 8)}Q0 ${f(GY - 2)} ${W - 4} ${f(GY - 8)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const seed = (x, y, s = 1) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(2.4 * s)}" ry="${f(3.8 * s)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.7"/>`;
  const falling = A
    ? range(3)
        .map((k) => {
          const b = `begin="${f(k * 2)}s" dur="6s" repeatCount="indefinite"`;
          return `<g opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.1;0.82;0.9;1" ${b}/><animateTransform attributeName="transform" type="translate" values="0 0;0 ${f(GY - 10 - FY)}" calcMode="spline" keyTimes="0;1" keySplines="0.5 0 0.9 0.6" ${b}/>${seed(0, FY)}</g>`;
        })
        .join('')
    : [0, 1, 2].map((k) => seed(0, FY + 12 + k * 22, 1 - k * 0.1)).join('');
  const glowIn = A ? `<ellipse cx="0" cy="140" rx="10" ry="4" stroke="${P.foil}" stroke-width="0.5" opacity="0"><animate attributeName="rx" values="10;34" begin="1.6s" dur="2s" repeatCount="indefinite"/><animate attributeName="ry" values="4;20" begin="1.6s" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.8;0" begin="1.6s" dur="2s" repeatCount="indefinite"/></ellipse>` : '';
  return {
    frame: { seeds: true },
    body: ground + shaftBg + shaft + store2 + store + glowIn + falling + curb,
  };
}

/** 唯识二十论:一只眼睛,眼前飘着发丝和苍蝇 —— 眼翳的人看见的东西只在他的看见里:一眨眼,它们就跟着没了 */
function twentyVerses(P, A) {
  const a = 66, b = 30;
  const lid = (up, lo) => `M${-a} ${f(FY)}Q0 ${f(FY - up)} ${a} ${f(FY)}Q0 ${f(FY + lo)} ${-a} ${f(FY)}Z`;
  const open = lid(2 * b, 1.7 * b), shut = lid(-6, 8);
  const blinkAnim = A ? `<animate attributeName="d" values="${open};${open};${shut};${open};${open}" keyTimes="0;0.82;0.87;0.94;1" dur="8s" repeatCount="indefinite"/>` : '';
  const iris = `<circle cx="0" cy="${f(FY)}" r="25" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(34)
    .map((i) => {
      const t = (i / 34) * Math.PI * 2;
      return `<path d="M${f(10 * Math.cos(t))} ${f(FY + 10 * Math.sin(t))}L${f(24 * Math.cos(t + 0.12))} ${f(FY + 24 * Math.sin(t + 0.12))}" stroke="${P.faint}" stroke-width="0.35"/>`;
    })
    .join('')}<circle cx="0" cy="${f(FY)}" r="${f(25 / PHI)}" stroke="${P.faint}" stroke-width="0.4"/><circle cx="0" cy="${f(FY)}" r="9" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(9)
    .map((i) => {
      const y = FY - 9 + (18 * (i + 0.5)) / 9;
      const hw = Math.sqrt(Math.max(0, 81 - (y - FY) ** 2)) * 0.92;
      return `<path d="M${f(-hw)} ${f(y)}H${f(hw)}" stroke="${P.ink}" stroke-width="0.4"/>`;
    })
    .join('')}<circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  const eye = `<path d="${open}" fill="${P.paper}" stroke="none">${blinkAnim}</path><g clip-path="url(#eyeball)">${iris}</g><path d="${open}" stroke="${P.ink}" stroke-width="0.8">${blinkAnim}</path><path d="M${-a - 6} ${f(FY - 4)}Q0 ${f(FY - 2 * b - 18)} ${a + 6} ${f(FY - 4)}" stroke="${P.faint}" stroke-width="0.5"/><path d="M${-a + 10} ${f(FY + 10)}Q0 ${f(FY + 1.7 * b + 6)} ${a - 10} ${f(FY + 10)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const hair = (x, y, len, rot) => {
    let d = '';
    for (let i = 0; i <= 24; i += 1) {
      const t = i / 24;
      d += `${i ? 'L' : 'M'}${f(x + (t - 0.5) * len)} ${f(y + 3.2 * Math.sin(t * Math.PI * 2.4))}`;
    }
    return `<path d="${d}" transform="rotate(${rot} ${x} ${y})" stroke="${P.ink}" stroke-width="0.5"/>`;
  };
  const fly = (x, y) =>
    `<ellipse cx="${x - 2.4}" cy="${y - 1.6}" rx="2.6" ry="1.4" transform="rotate(-30 ${x - 2.4} ${y - 1.6})" stroke="${P.ink}" stroke-width="0.4"/><ellipse cx="${x + 2.4}" cy="${y - 1.6}" rx="2.6" ry="1.4" transform="rotate(30 ${x + 2.4} ${y - 1.6})" stroke="${P.ink}" stroke-width="0.4"/><ellipse cx="${x}" cy="${y}" rx="1.3" ry="2.4" fill="${P.ink}" stroke="none"/>`;
  const floaters = [
    [hair(-96, -120, 46, -18), 9, -6],
    [hair(70, -128, 38, 24), -8, 8],
    [hair(-120, 4, 34, 32), 6, 10],
    [hair(104, 18, 44, -28), -10, -6],
    [hair(-30, 40, 30, 8), 8, 4],
    [fly(-58, -104), 12, 8],
    [fly(118, -72), -10, 10],
    [fly(40, 30), 8, -10],
    [fly(-132, -54), 6, -8],
  ]
    .map(([shape, dx, dy], i) => {
      if (!A) return shape;
      return `<g><animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" dur="${f(11 + i * 1.3)}s" repeatCount="indefinite"/><g><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.82;0.85;0.92;1" dur="8s" repeatCount="indefinite"/>${shape}</g></g>`;
    })
    .join('');
  return {
    frame: { seeds: false },
    defs: `<clipPath id="eyeball"><path d="${open}">${blinkAnim}</path></clipPath>`,
    body: eye + floaters,
  };
}

/** 因明入正理论:山上冒烟,所以山里有火 —— 烟看得见(实线),火是推出来的(金色虚线);烟一团团往上升 */
function logic(P, A) {
  const peak = 2;
  const mtn = `M-150 ${f(GY)}C-100 ${f(GY - 6)} -46 ${f(peak + 22)} -14 ${f(peak)}H14C46 ${f(peak + 22)} 100 ${f(GY - 6)} 150 ${f(GY)}Z`;
  const mountain = `<path d="${mtn}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><g clip-path="url(#cone)"><path d="${range(34)
    .map((i) => `M${f(-150 + i * 6)} ${f(GY)}L${f(-150 + i * 6 + 34)} ${f(peak - 4)}`)
    .join('')}" stroke="${P.faint}" stroke-width="0.35"/></g>`;
  const crater = `<ellipse cx="0" cy="${f(peak)}" rx="14" ry="2.6" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  // 推出来的火:山体里一朵虚线火焰
  const fire = `<g stroke-dasharray="2.4 2.2">${flame(P, 0, GY - 4, 36, P.foil, 0.7)}</g>`;
  const fireGlow = A ? `<g opacity="0.5"><animate attributeName="opacity" values="0.35;1;0.35" dur="3.2s" repeatCount="indefinite"/>${fire}</g>` : fire;
  // 烟:一串圆团,从山口往上,越高越大越淡
  // 一团烟:三个圆叠成的云团(半径 R),只用几何属性变大,线宽不变
  const lobes = (x, y, R) => [[-0.46, 0.16, 0.6], [0.46, 0.16, 0.6], [0, -0.34, 0.66]].map(([dx, dy, k]) => [x + dx * R, y + dy * R, k * R]);
  const puff = (x, y, R, op) => `<g opacity="${f(op)}">${lobes(x, y, R)
    .map(([cx, cy, r]) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`)
    .join('')}<path d="M${f(x - R * 0.24)} ${f(y - R * 0.24)}A${f(R * 0.26)} ${f(R * 0.26)} 0 1 1 ${f(x + R * 0.16)} ${f(y + R * 0.06)}" stroke="${P.faint}" stroke-width="0.4"/></g>`;
  const path = [
    [0, peak - 3, 4],
    [3, -12, 7],
    [-3, -27, 9.5],
    [4, FY - 1, 12],
    [-5, -68, 14.5],
    [3, -96, 17],
    [-6, -128, 20],
    [2, -164, 23],
  ];
  const smoke = A
    ? range(7)
        .map((k) => {
          const b = `begin="${f(k * 1.4)}s" dur="9.8s" repeatCount="indefinite"`;
          const track = path.map(([x, y, R]) => lobes(x, y, R));
          const circles = range(3)
            .map((j) => {
              const v = (n) => track.map((t) => f(t[j][n])).join(';');
              return `<circle r="1" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"><animate attributeName="cx" values="${v(0)}" ${b}/><animate attributeName="cy" values="${v(1)}" ${b}/><animate attributeName="r" values="${v(2)}" ${b}/></circle>`;
            })
            .join('');
          return `<g opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.6;0.95;1" ${b}/>${circles}</g>`;
        })
        .reverse()
        .join('')
    : path.slice(0, 7).reverse().map(([x, y, R], i) => puff(x, y, R, 0.45 + i * 0.09)).join('');
  return {
    frame: { seeds: false },
    defs: `<clipPath id="cone"><path d="${mtn}"/></clipPath>`,
    body: earth(P) + smoke + mountain + fireGlow + crater,
  };
}

/** 佛所行赞:城门(桑奇式陀兰那:象柱头、三道横梁、梁头黄金涡卷、顶上法轮)外一条路,通向远处的菩提树;树上的光一圈圈散开 —— 出城,走向觉悟 */
function buddhacarita(P, A) {
  // 菩提叶:心形,长尾尖
  const leaf = (L) =>
    `<path d="M0 0C${f(-0.28 * L)} ${f(0.06 * L)} ${f(-0.46 * L)} ${f(-0.36 * L)} ${f(-0.13 * L)} ${f(-0.68 * L)}Q${f(-0.04 * L)} ${f(-0.8 * L)} 0 ${f(-L)}Q${f(0.04 * L)} ${f(-0.8 * L)} ${f(0.13 * L)} ${f(-0.68 * L)}C${f(0.46 * L)} ${f(-0.36 * L)} ${f(0.28 * L)} ${f(0.06 * L)} 0 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.5"/><path d="M0 0V${f(-0.8 * L)}" stroke="${P.faint}" stroke-width="0.35"/>`;
  const cy = FY;
  const canopy = [
    ...range(21).map((i) => [(360 * (i + 0.5)) / 21, 33, 13]),
    ...range(13).map((i) => [(360 * i) / 13, 21, 17]),
    ...range(8).map((i) => [(360 * (i + 0.5)) / 8, 8, 14]),
  ]
    .map(([a, r, L]) => `<g transform="rotate(${f(a)} 0 ${f(cy)}) translate(0 ${f(cy - r)})">${leaf(L)}</g>`)
    .join('');
  const trunk = `<path d="M-13 ${f(GY)}C-7 ${f(GY - 4)} -7 ${f(GY - 14)} -6 ${f(GY - 30)}C-5 ${f(cy + 40)} -4 ${f(cy + 30)} -3 ${f(cy + 18)}H3C4 ${f(cy + 30)} 5 ${f(cy + 40)} 6 ${f(GY - 30)}C7 ${f(GY - 14)} 7 ${f(GY - 4)} 13 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-1 ${f(GY - 2)}Q-2 ${f(GY - 30)} 0 ${f(cy + 30)}M3 ${f(GY - 4)}Q4 ${f(GY - 20)} 2 ${f(GY - 36)}" stroke="${P.faint}" stroke-width="0.35"/>`;
  const tree = trunk + canopy + `<circle cx="0" cy="${f(cy)}" r="2.6" fill="${P.foil}" stroke="none"/>`;
  // 路:两条透视线收向树根
  const road = `<path d="M-60 170L-6 ${f(GY)}M60 170L6 ${f(GY)}" stroke="${P.ink}" stroke-width="0.55"/><path d="${range(7)
    .map((i) => {
      const t = ((i + 1) / 8) ** 1.7;
      const y = GY + t * (170 - GY);
      const hw = 6 + t * 54;
      return `M${f(-hw)} ${f(y)}H${f(hw)}`;
    })
    .join('')}" stroke="${P.faint}" stroke-width="0.4"/>`;
  // 桑奇式陀兰那(torana):两根方柱,柱头是背靠背的一对象;柱头上托三道横梁,梁中间微微拱起,
  // 两端伸出柱外卷成黄金涡卷;梁与梁之间是方墩和小立柱,顶上正中一只法轮、两旁三宝标
  const C = 66; // 柱中心
  const ink = (w) => `fill="${P.paper}" stroke="${P.ink}" stroke-width="${w}"`;
  const post = (x) => `<rect x="${x - 7}" y="-71" width="14" height="241" ${ink(0.7)}/><path d="M${x - 4.5} -67V170M${x + 4.5} -67V170${range(6)
    .map((i) => `M${x - 4.5} ${-30 + i * 40}H${x + 4.5}`)
    .join('')}" stroke="${P.faint}" stroke-width="0.35"/>`;
  // 一只象,朝右,脚底中点在 (0,0)
  const elephant = `<path d="M-8 0V-5C-9.5 -7 -9.5 -12 -5 -13.5C-1 -14.8 4 -14.5 6.5 -13C9 -15 12.5 -14 13 -10.5C13.4 -7.5 12.6 -5.5 12.8 -3C13 -1.2 14 -0.6 15 -1.2C13.6 -0.2 11.6 -0.8 11.4 -3.4C11.2 -5 10.8 -6 9.6 -6.6L8 -6V0H5.5V-4.2Q0 -5.4 -5 -4.2V0Z" ${ink(0.55)}/><path d="M6.5 -12.5C4 -11.5 4 -7.5 6.8 -6.6C8.4 -8 8.6 -11 6.5 -12.5Z" ${ink(0.45)}/><path d="M-9 -10Q-10.6 -8 -10 -5" stroke="${P.ink}" stroke-width="0.45"/><path d="M-1.5 -14.2Q-2.4 -9 -1.5 -4.8M1.5 -14.4Q0.8 -9 1.5 -5" stroke="${P.faint}" stroke-width="0.35"/><circle cx="10.6" cy="-11" r="0.55" fill="${P.ink}" stroke="none"/><path d="M11.6 -6.4L14 -5.6" stroke="${P.foil}" stroke-width="0.55"/>`;
  const capital = (x) => `<path d="M${x - 7} -71L${x - 10} -77H${x + 10}L${x + 7} -71Z" ${ink(0.55)}/><path d="M${x - 3.5} -71.5L${x - 5} -76.5M${x} -71.5V-76.5M${x + 3.5} -71.5L${x + 5} -76.5" stroke="${P.faint}" stroke-width="0.35"/><rect x="${x - 20}" y="-80" width="40" height="3" ${ink(0.55)}/><g transform="translate(${x + 8} -80)">${elephant}</g><g transform="translate(${x - 8} -80) scale(-1 1)">${elephant}</g>`;
  // 黄金涡卷:中心 (cx,cy),外半径 R,转一圈半半径缩 φ^6;s=1 右端顺时针卷进去
  const volute = (cx, cy, R, s) => {
    const b = Math.log(PHI) / (Math.PI / 2);
    const pts = range(55).map((i) => {
      const t = (i / 54) * 3 * Math.PI;
      const r = R * Math.exp(-b * t);
      return `${f(cx + s * r * Math.sin(t))} ${f(cy - r * Math.cos(t))}`;
    });
    return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" ${ink(0.6)}/><path d="M${pts.join('L')}" stroke="${P.foil}" stroke-width="0.6"/>`;
  };
  // 一道横梁:顶 y,半长 L(到涡卷中心),中间拱起 2
  const beam = (y, L, R) => {
    const h = 9;
    const body = `<path d="M${-L} ${y}Q0 ${y - 4} ${L} ${y}V${y + h}Q0 ${y + h - 4} ${-L} ${y + h}Z" ${ink(0.65)}/>`;
    const panel = `<path d="M${-L + R + 2} ${y + 2.2}Q0 ${y - 1.8} ${L - R - 2} ${y + 2.2}M${-L + R + 2} ${y + h - 2.2}Q0 ${y + h - 6.2} ${L - R - 2} ${y + h - 2.2}${[-C, -22, 22, C]
      .map((x) => {
        const yy = y - 2 * (1 - (x / L) ** 2);
        return `M${x} ${f(yy + 2.2)}V${f(yy + h - 2.2)}`;
      })
      .join('')}" stroke="${P.faint}" stroke-width="0.35"/>`;
    return body + panel + volute(-L, y + h / 2, R, -1) + volute(L, y + h / 2, R, 1);
  };
  // 梁与梁之间:柱位上的方墩 + 中间五根小立柱
  const tier = (y0, y1) => {
    const mid = (x) => y0 - 2 * (1 - (x / 90) ** 2);
    const blocks = [-C, C].map((x) => `<rect x="${x - 6}" y="${f(y1)}" width="12" height="${f(mid(x) - y1 + 0.5)}" ${ink(0.55)}/>`).join('');
    const balusters = [-40, -20, 0, 20, 40]
      .map((x) => `<rect x="${x - 1.6}" y="${f(y1)}" width="3.2" height="${f(mid(x) - y1 + 0.5)}" ${ink(0.45)}/>`)
      .join('');
    return blocks + balusters;
  };
  // 顶饰:正中法轮(八辐),两旁三宝标(triratna)
  const wy = -151;
  const wheelTop = `<path d="M-3 -141L-4.5 ${wy + 7}H4.5L3 -141Z" ${ink(0.5)}/><g transform="translate(0 ${wy})"><g>${spin(40, 1, A)}<circle r="8" ${ink(0.65)}/><circle r="${f(8 / PHI)}" stroke="${P.faint}" stroke-width="0.35"/><path d="${range(8)
    .map((i) => {
      const a = (i / 8) * Math.PI * 2;
      return `M${f(1.6 * Math.sin(a))} ${f(-1.6 * Math.cos(a))}L${f(7.2 * Math.sin(a))} ${f(-7.2 * Math.cos(a))}`;
    })
    .join('')}" stroke="${P.ink}" stroke-width="0.45"/><circle r="1.6" fill="${P.foil}" stroke="none"/></g></g>`;
  const triratna = (x) => `<g transform="translate(${x} -141)"><path d="M-1.6 0V-3.5H1.6V0" ${ink(0.45)}/><circle cy="-6" r="2.6" ${ink(0.5)}/><path d="M-2.4 -8C-6 -9 -6.2 -13.5 -3.6 -13.8M2.4 -8C6 -9 6.2 -13.5 3.6 -13.8M0 -8.6V-13.6" stroke="${P.ink}" stroke-width="0.55"/><circle cy="-6" r="0.9" fill="${P.foil}" stroke="none"/></g>`;
  const gate = post(-C) + post(C) + capital(-C) + capital(C) + tier(-106, -114) + tier(-123, -131)
    + beam(-106, 90, 7.2) + beam(-123, 87, 6.8) + beam(-140, 82, 6.4) + wheelTop + triratna(-42) + triratna(42);
  const halo = A ? ripple(P, 0, cy, 30, 120, 6, 3) : [1, 2].map((k) => `<circle cx="0" cy="${f(cy)}" r="${f(30 * PHI ** (k * 0.7))}" stroke="${P.foil}" stroke-width="0.45" opacity="${f(0.7 / k)}"/>`).join('');
  return {
    frame: { seeds: false },
    body: earth(P) + road + halo + tree + gate,
  };
}

/** 慈经:一双捧起的手护着一点光,慈心像水波一样一圈圈散开,没有边 —— 像母亲护着独子那样,把善意给一切众生 */
function metta(P, A) {
  const cy = FY + 4; // 光点
  // 一只捧起的手(左手;右手镜像):前臂从左下角伸进来,手掌弯成半只碗,手指在外上方收拢
  const Y = (v) => f(FY + v);
  const handPath = `M-128 170L-64 ${Y(48)}C-76 ${Y(30)} -78 ${Y(2)} -70 ${Y(-14)}C-66 ${Y(-22)} -55 ${Y(-22)} -51 ${Y(-15)}C-44 ${Y(0)} -24 ${Y(20)} -1 ${Y(24)}V${Y(40)}C-14 ${Y(54)} -28 ${Y(60)} -42 ${Y(64)}L-92 170`;
  const fingerLines = `M-69 ${Y(-6)}C-62 ${Y(-12)} -56 ${Y(-10)} -52 ${Y(-4)}M-71 ${Y(4)}C-62 ${Y(-2)} -54 ${Y(2)} -48 ${Y(8)}M-71 ${Y(14)}C-62 ${Y(8)} -52 ${Y(12)} -44 ${Y(16)}M-60 ${Y(46)}C-50 ${Y(40)} -36 ${Y(38)} -24 ${Y(40)}`;
  const oneHand = `<path d="${handPath}Z" fill="${P.paper}" stroke="none"/><path d="${handPath}" stroke="${P.ink}" stroke-width="0.75"/><path d="${fingerLines}" stroke="${P.faint}" stroke-width="0.45"/><g clip-path="url(#cup)"><path d="${range(18)
    .map((i) => `M${f(-130 + i * 8)} 170L${f(-130 + i * 8 + 60)} ${Y(20)}`)
    .join('')}" stroke="${P.faint}" stroke-width="0.3"/></g>`;
  const hands = `<g>${oneHand}</g><g transform="scale(-1 1)">${oneHand}</g>`;
  const cup = `${handPath}Z`;
  const light = `<circle cx="0" cy="${f(cy)}" r="11" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><circle cx="0" cy="${f(cy)}" r="${f(11 / PHI)}" stroke="${P.faint}" stroke-width="0.4"/><circle cx="0" cy="${f(cy)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  const rings = A
    ? ripple(P, 0, cy, 16, 170, 9, 4, 0.55)
    : [1, 2, 3, 4].map((k) => `<circle cx="0" cy="${f(cy)}" r="${f(14 * PHI ** k)}" stroke="${P.foil}" stroke-width="0.5" opacity="${f(0.9 - k * 0.15)}"/>`).join('');
  return {
    frame: { seeds: false, rays: false },
    defs: `<clipPath id="cup"><path d="${cup}Z"/></clipPath>`,
    body: rings + light + hands,
  };
}

/** 吉祥经:十级台阶一路向上通到黄金点,一级一级亮起 —— 吉祥不是兆头,是一条条做到的德行,最后一级是心不动 */
function mangala(P, A) {
  const N = 10;
  const steps = [];
  let y = 172, w = 112, h = 27;
  for (let k = 0; k < N; k += 1) {
    const w2 = w * 0.86;
    const tread = h * 0.32; // 踏面(俯看的梯形)
    steps.push({ y, w, w2, h, tread });
    y = y - h - tread;
    w = w2 * 0.98;
    h *= 0.86;
  }
  const topY = y;
  const draw = steps
    .map(({ y: yb, w: wb, w2, h: hh, tread }, k) => {
      const yr = yb - hh; // 立面顶
      const riser = `<path d="M${f(-wb)} ${f(yb)}V${f(yr)}H${f(wb)}V${f(yb)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
      const hatch = `<path d="${range(Math.max(1, Math.round(hh / 4)))
        .map((i) => `M${f(-wb + 2)} ${f(yb - 2 - i * 4)}H${f(wb - 2)}`)
        .join('')}" stroke="${P.faint}" stroke-width="0.3"/>`;
      const tr = `<path d="M${f(-wb)} ${f(yr)}L${f(-w2)} ${f(yr - tread)}H${f(w2)}L${f(wb)} ${f(yr)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`;
      const edge = `<path d="M${f(-wb + 3)} ${f(yr)}H${f(wb - 3)}" stroke="${P.foil}" stroke-width="0.9"/>`;
      const lit = A ? `<g opacity="0">${glow(11, 0.04 + k * 0.06, 0.07 + k * 0.06, 0.9)}${edge}</g>` : `<g opacity="${f(0.45 + k * 0.05)}">${edge}</g>`;
      return riser + hatch + tr + lit;
    })
    .reverse()
    .join('');
  // 两侧扶墙
  const last = steps[N - 1];
  const wallL = `M${f(-steps[0].w - 8)} 172L${f(-last.w2 - 4)} ${f(topY)}`;
  const walls = `<path d="${wallL}M${f(steps[0].w + 8)} 172L${f(last.w2 + 4)} ${f(topY)}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const sunY = FY;
  const sun = `<circle cx="0" cy="${f(sunY)}" r="${f(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><circle cx="0" cy="${f(sunY)}" r="${f(RADII[0])}" stroke="${P.faint}" stroke-width="0.4"/><circle cx="0" cy="${f(sunY)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  const sunGlow = A ? `<g opacity="0">${glow(11, 0.64, 0.7, 0.92)}${ripple(P, 0, sunY, 24, 80, 3.2, 2)}</g>` : '';
  return {
    frame: { seeds: false },
    body: sun + sunGlow + draw + walls,
  };
}

/** 转法轮经:鹿野苑 —— 八辐法轮立在柱头上,两只鹿卧在两旁;轮子转起来,内圈十二颗珠是四谛三转十二行相 */
function dhammacakka(P, A) {
  const R = 46;
  const spokes = range(8)
    .map((i) => {
      const a = (i / 8) * Math.PI * 2;
      const s = Math.sin(a), c = -Math.cos(a);
      const r0 = 13, r1 = R - 7;
      const nx = -c, ny = s;
      const m = r0 + (r1 - r0) * 0.38;
      // 辐条:中段鼓起的梭形
      return `<path d="M${f(r0 * s)} ${f(r0 * c)}L${f(m * s + nx * 2.6)} ${f(m * c + ny * 2.6)}L${f(r1 * s)} ${f(r1 * c)}L${f(m * s - nx * 2.6)} ${f(m * c - ny * 2.6)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
    })
    .join('');
  const rim = `<circle r="${R}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><circle r="${R - 7}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>${range(34)
    .map((i) => {
      const a = (i / 34) * Math.PI * 2;
      return `<path d="M${f((R - 7) * Math.sin(a))} ${f(-(R - 7) * Math.cos(a))}L${f(R * Math.sin(a))} ${f(-R * Math.cos(a))}" stroke="${P.faint}" stroke-width="0.35"/>`;
    })
    .join('')}`;
  const hub = `<circle r="13" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${range(12)
    .map((i) => {
      const a = (i / 12) * Math.PI * 2;
      return `<circle cx="${f(9.4 * Math.sin(a))}" cy="${f(-9.4 * Math.cos(a))}" r="1.1" fill="${P.foil}" stroke="none"/>`;
    })
    .join('')}<circle r="${f(13 / PHI ** 2)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/>`;
  const wheel = `<g transform="translate(0 ${f(FY)})"><g>${spin(48, 1, A)}${rim}${spokes}${hub}</g></g>`;
  // 柱头:方板 + 倒覆莲 + 台座
  const top = FY + R;
  const capital = `<rect x="-26" y="${f(top)}" width="52" height="7" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-16 ${f(top + 7)}C-18 ${f(top + 16)} -28 ${f(top + 24)} -30 ${f(top + 30)}H30C28 ${f(top + 24)} 18 ${f(top + 16)} 16 ${f(top + 7)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="${range(9)
    .map((i) => {
      const x = -24 + i * 6;
      return `M${f(x * 0.55)} ${f(top + 8)}Q${f(x * 0.9)} ${f(top + 20)} ${f(x)} ${f(top + 29)}`;
    })
    .join('')}" stroke="${P.faint}" stroke-width="0.4"/><rect x="-38" y="${f(top + 30)}" width="76" height="${f(GY - top - 30)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-38 ${f(top + 36)}H38" stroke="${P.faint}" stroke-width="0.4"/>`;
  const deerL = `<g transform="translate(-104 ${f(GY - 13)}) scale(0.9)">${deer(P)}</g>`;
  const deerR = `<g transform="translate(104 ${f(GY - 13)}) scale(-0.9 0.9)">${deer(P)}</g>`;
  return {
    frame: { seeds: false },
    body: earth(P) + capital + wheel + deerL + deerR,
  };
}

/** 大念处经:四个套在一起的框(身、受、心、法),正中一个圆随呼吸一张一缩 —— 一呼一吸都清清楚楚地看着 */
function satipatthana(P, A) {
  const frames = [18, 29, 47, 76]
    .map((h, k) => {
      const inner = h - 4;
      const color = k === 0 ? P.foil : P.ink;
      const corners = [-1, 1]
        .flatMap((sx) => [-1, 1].map((sy) => `<circle cx="${f(sx * (h + 0))}" cy="${f(FY + sy * h)}" r="${k === 3 ? 1.9 : 1.2}" fill="${k === 3 ? P.foil : P.ink}" stroke="none"/>`))
        .join('');
      return `<rect x="${-h}" y="${f(FY - h)}" width="${2 * h}" height="${2 * h}" stroke="${color}" stroke-width="${k === 0 ? 0.8 : 0.65}"/><rect x="${-inner}" y="${f(FY - inner)}" width="${2 * inner}" height="${2 * inner}" stroke="${P.faint}" stroke-width="0.4"/>${corners}`;
    })
    .join('');
  // 框与框之间的排线,像一层层的衬底
  const hatch = `<path d="${range(30)
    .map((i) => {
      const y = FY - 76 + 4 + i * 5;
      return `M-72 ${f(y)}H-51M51 ${f(y)}H72`;
    })
    .join('')}" stroke="${P.faint}" stroke-width="0.3"/>`;
  const ease = 'calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"';
  const breath = A
    ? `<circle cx="0" cy="${f(FY)}" r="5" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"><animate attributeName="r" values="5;12.5;5" dur="8s" repeatCount="indefinite" ${ease}/></circle><circle cx="0" cy="${f(FY)}" r="8" stroke="${P.foil}" stroke-width="0.4" opacity="0.6"><animate attributeName="r" values="8;${f(RADII[4] * 0.9)};8" dur="8s" repeatCount="indefinite" ${ease}/><animate attributeName="opacity" values="0.6;0.15;0.6" dur="8s" repeatCount="indefinite" ${ease}/></circle>`
    : `<circle cx="0" cy="${f(FY)}" r="12.5" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/>`;
  // 地上一条呼吸的起伏线:四口气
  let wave = '';
  for (let x = -150; x <= 150; x += 3) {
    const env = Math.cos((x / 150) * (Math.PI / 2));
    wave += `${x === -150 ? 'M' : 'L'}${x} ${f(GY + 34 - 9 * env * Math.sin((x / 300) * Math.PI * 8))}`;
  }
  return {
    frame: { seeds: false },
    body: hatch + frames + breath + `<circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>` + `<path d="M-170 ${f(GY + 34)}H170" stroke="${P.faint}" stroke-width="0.4"/><path d="${wave}" stroke="${P.ink}" stroke-width="0.55"/>`,
  };
}

/** 法句经:洪水里的一座小岛,岛上一盏灯;水一阵阵涨上来,总漫不过岛顶 —— 「智者以精进、不放逸、自制,为自己造一座洪水淹不没的岛」 */
function dhammapada(P, A) {
  const top = FY + 24;
  const isl = `M-112 ${f(GY + 30)}C-80 ${f(GY - 6)} -54 ${f(top + 16)} -26 ${f(top + 4)}C-12 ${f(top - 2)} 12 ${f(top - 2)} 26 ${f(top + 4)}C54 ${f(top + 16)} 80 ${f(GY - 6)} 112 ${f(GY + 30)}Z`;
  const island = `<path d="${isl}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><g clip-path="url(#isle)"><path d="${range(30)
    .map((i) => `M${f(-100 + i * 7)} ${f(GY + 30)}L${f(-100 + i * 7 + 40)} ${f(top - 6)}`)
    .join('')}" stroke="${P.faint}" stroke-width="0.35"/><path d="M-50 ${f(top + 26)}l10 -4l8 3M18 ${f(top + 20)}l12 -3l6 4M-20 ${f(top + 44)}l14 -2" stroke="${P.ink}" stroke-width="0.45"/></g>`;
  const lampY = top - 1;
  const lamp = oilLamp(P, 0, lampY - 8, 0.9, P.ink) + flame(P, 0, lampY - 11.6, 24, P.foil, 0.7);
  const lampGlow = A ? ripple(P, 0, FY, 10, 70, 5, 2, 0.45) : `<circle cx="0" cy="${f(FY)}" r="${f(RADII[2])}" stroke="${P.foil}" stroke-width="0.45" opacity="0.6"/>`;
  // 洪水:七排浪,每排一个填纸色的形状,压住岛脚
  const waves = range(7)
    .map((i) => {
      const y = GY + 4 + i * 9;
      const amp = 4.2 / PHI ** (i / 3);
      const lam = 30 / PHI ** (i / 4);
      let d = `M${f(-200 - lam)} 200L${f(-200 - lam)} ${f(y)}`;
      for (let x = -200 - lam; x <= 200 + lam; x += 2) d += `L${f(x)} ${f(y - amp * Math.abs(Math.sin((Math.PI * x) / lam)))}`;
      d += `L${f(200 + lam)} 200Z`;
      const move = A ? `<animateTransform attributeName="transform" type="translate" from="0 0" to="${f((i % 2 ? -1 : 1) * lam)} 0" dur="${f(2.6 + i * 0.5)}s" repeatCount="indefinite"/>` : '';
      return `<path d="${d}" fill="${P.paper}" stroke="${i < 2 ? P.ink : P.faint}" stroke-width="${i < 2 ? 0.6 : 0.45}">${move}</path>`;
    })
    .join('');
  const surge = A
    ? `<g><animateTransform attributeName="transform" type="translate" values="0 8;0 -16;0 8" dur="9s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"/>${waves}</g>`
    : `<g transform="translate(0 -8)">${waves}</g>`;
  // 远处的水平线
  const far = `<path d="M-170 ${f(GY - 2)}H-90M90 ${f(GY - 2)}H170M-160 ${f(GY - 8)}H-110M110 ${f(GY - 8)}H160" stroke="${P.faint}" stroke-width="0.4"/>`;
  return {
    frame: { seeds: false },
    defs: `<clipPath id="isle"><path d="${isl}"/></clipPath>`,
    body: far + lampGlow + island + lamp + surge,
  };
}

/** 数论颂:原质(三股缠成的根)像舞者一样展开二十三谛 —— 觉、我慢、十一根、五唯、五大 —— 在静观不动的原人面前展开又收回 */
function samkhya(P, A) {
  const rx = 0, ry = 140; // 原质的根
  const lv = [
    { r: 26, n: 1 },
    { r: 48, n: 1 },
    { r: 74, n: 11 },
    { r: 100, n: 5 },
    { r: 124, n: 5 },
  ];
  const span = (n, wide) => (n === 1 ? [0] : range(n).map((i) => -wide + (2 * wide * i) / (n - 1)));
  const pos = (r, a) => [rx + r * Math.sin((a * Math.PI) / 180), ry - r * Math.cos((a * Math.PI) / 180)];
  const nodes = [];
  const angles = [span(1, 0), span(1, 0), span(11, 72), span(5, 40), span(5, 50)];
  lv.forEach((L, k) => angles[k].forEach((a) => nodes.push({ k, a, p: pos(L.r, a) })));
  const at = (k) => nodes.filter((n) => n.k === k);
  const edges = [];
  edges.push([[rx, ry], at(0)[0].p, 0]);
  edges.push([at(0)[0].p, at(1)[0].p, 1]);
  at(2).forEach((n) => edges.push([at(1)[0].p, n.p, 2]));
  at(3).forEach((n) => edges.push([at(1)[0].p, n.p, 3]));
  at(3).forEach((n, i) => edges.push([n.p, at(4)[i].p, 4]));
  const level = (k) => {
    const lines = edges
      .filter((e) => e[2] === k)
      .map(([a, b]) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`)
      .join('');
    const dots = at(k)
      .map((n) => `<circle cx="${f(n.p[0])}" cy="${f(n.p[1])}" r="${k < 2 ? 4 : k === 4 ? 3.4 : 2.6}" fill="${P.paper}" stroke="${k === 4 ? P.ink : k < 2 ? P.ink : P.ink}" stroke-width="0.6"/>${k < 2 ? `<circle cx="${f(n.p[0])}" cy="${f(n.p[1])}" r="1.3" fill="${P.ink}" stroke="none"/>` : ''}`)
      .join('');
    const body = `<path d="${lines}" stroke="${k === 2 ? P.faint : P.ink}" stroke-width="${k === 2 ? 0.5 : 0.55}"/>${dots}`;
    if (!A) return body;
    const t0 = 0.04 + k * 0.08;
    return `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${f(t0)};${f(t0 + 0.08)};${f(0.86 - k * 0.07)};${f(0.94 - k * 0.07)};1" dur="14s" repeatCount="indefinite"/><g transform="translate(${rx} ${ry})"><g><animateTransform attributeName="transform" type="scale" values="0.2;0.2;1;1;0.2;0.2" keyTimes="0;${f(t0)};${f(t0 + 0.08)};${f(0.86 - k * 0.07)};${f(0.94 - k * 0.07)};1" dur="14s" repeatCount="indefinite"/><g transform="translate(${-rx} ${-ry})">${body}</g></g></g></g>`;
  };
  // 扇面:几道淡的弧,像舞裙的褶
  const folds = lv.map((L) => {
    const [x0, y0] = pos(L.r, -78);
    const [x1, y1] = pos(L.r, 78);
    return `M${f(x0)} ${f(y0)}A${L.r} ${L.r} 0 0 1 ${f(x1)} ${f(y1)}`;
  }).join('');
  // 原质的根:三股(三德)缠成一颗
  const root = `<circle cx="${rx}" cy="${ry}" r="11" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${[0, 120, 240]
    .map((a, i) => `<path d="M${rx} ${ry - 9}C${rx + 7} ${ry - 4} ${rx - 7} ${ry + 4} ${rx} ${ry + 9}" transform="rotate(${a} ${rx} ${ry})" stroke="${[P.foil, P.ink, P.faint][i]}" stroke-width="0.6"/>`)
    .join('')}`;
  // 原人:不动的观者,只是一只静静看着的眼,不连着任何线
  const seer = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><path d="M-15 ${f(FY)}Q0 ${f(FY - 11)} 15 ${f(FY)}Q0 ${f(FY + 11)} -15 ${f(FY)}Z" stroke="${P.ink}" stroke-width="0.6"/><circle cx="0" cy="${f(FY)}" r="4.4" stroke="${P.ink}" stroke-width="0.5"/><circle cx="0" cy="${f(FY)}" r="2.2" fill="${P.foil}" stroke="none"/><circle cx="0" cy="${f(FY)}" r="${f(RADII[2])}" stroke="${P.faint}" stroke-width="0.4"/>`;
  return {
    frame: { seeds: false },
    body: `<path d="${folds}" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="2 3"/>` + range(5).map(level).join('') + root + seer,
  };
}

/** 奥义书(蛙氏):「唵」的三个音 A、U、M 是醒、梦、熟睡三层,像三只碗一层层亮起;响完之后只剩一点 —— 第四位,寂静 */
function upanishads(P, A) {
  const arc = (r) => `M${f(-r)} ${f(FY)}A${f(r)} ${f(r)} 0 0 0 ${f(r)} ${f(FY)}`;
  const radii = [RADII[4], RADII[3], RADII[2]]; // A 醒(最外)→ U 梦 → M 熟睡
  const bowls = radii
    .map((r, i) => {
      const base = `<path d="${arc(r)}" stroke="${P.ink}" stroke-width="0.75"/><path d="${arc(r + 3.4)}${arc(r - 3.4)}" stroke="${P.faint}" stroke-width="0.4"/>${[-1, 1].map((s) => `<circle cx="${f(s * r)}" cy="${f(FY)}" r="1.9" fill="${P.ink}" stroke="none"/>`).join('')}`;
      const lit = `<path d="${arc(r)}" stroke="${P.foil}" stroke-width="1.1"/>`;
      if (!A) return base;
      const t0 = 0.05 + i * 0.17;
      return `${base}<g opacity="0"><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;${f(t0)};${f(t0 + 0.04)};${f(t0 + 0.2)};1" dur="12s" repeatCount="indefinite"/>${lit}</g>`;
    })
    .join('');
  // 半月 + 一点(第四位)
  const cres = `<path d="M-15 ${f(FY + 6)}A16 16 0 0 0 15 ${f(FY + 6)}A20 20 0 0 1 -15 ${f(FY + 6)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const by = FY - 6;
  const bindu = `<circle cx="0" cy="${f(by)}" r="4.2" fill="${P.foil}" stroke="none"/>`;
  const still = A
    ? `<g opacity="0">${glow(12, 0.6, 0.66, 0.95)}${ripple(P, 0, by, 6, 60, 2.6, 2, 0.45)}<circle cx="0" cy="${f(by)}" r="9" stroke="${P.foil}" stroke-width="0.6"/></g>`
    : `<circle cx="0" cy="${f(by)}" r="9" stroke="${P.foil}" stroke-width="0.6"/>`;
  // 水平的一条静线:声音落下后的寂静
  const hush = `<path d="M-170 ${f(FY)}H${f(-RADII[4] - 10)}M${f(RADII[4] + 10)} ${f(FY)}H170" stroke="${P.faint}" stroke-width="0.45"/>`;
  return {
    frame: { seeds: true },
    body: hush + bowls + cres + still + bindu,
  };
}

/** 古兰经:八角星(两个正方形叠成)一层层向外展开的几何花窗,内外两层朝相反方向慢慢转 —— 不画人、不画物,只有几何 */
function quran(P, A) {
  const pt = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
  const ring = (r, n, rot, step = 1) => `M${range(n).map((i) => pt(r, rot + (360 * step * i) / n).map(f).join(' ')).join('L')}Z`;
  const khatam = (r, rot = 0) => ring(r, 4, rot) + ring(r, 4, rot + 45);
  const at = (r, deg, body) => `<g transform="translate(${pt(r, deg).map(f).join(' ')})">${body}</g>`;
  const core = `<path d="${khatam(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.85"/><path d="${khatam(RADII[0], 22.5)}" stroke="${P.foil}" stroke-width="0.5"/><circle r="3" stroke="${P.foil}" stroke-width="0.6"/>`;
  // {8/3} 星:八个顶点每隔两个连一条线,一笔画成
  const star = `<g>${spin(260, 1, A)}<path d="${ring(RADII[3], 8, 22.5, 3)}" stroke="${P.ink}" stroke-width="0.65"/><path d="${ring(RADII[2], 8, 0, 3)}" stroke="${P.faint}" stroke-width="0.45"/></g>`;
  const outer = `<g>${spin(380, -1, A)}<path d="${khatam(RADII[4])}" stroke="${P.ink}" stroke-width="0.55"/><path d="${ring(RADII[4], 8, 22.5)}" stroke="${P.faint}" stroke-width="0.4"/>${range(8)
    .map((i) => at(RADII[4], 22.5 + 45 * i, `<path d="${khatam(4.6)}" stroke="${P.foil}" stroke-width="0.5"/>`))
    .join('')}</g>`;
  const beads = range(16)
    .map((i) => at(76, (360 * i) / 16, `<path d="${ring(2.6, 4, 45)}" stroke="${P.ink}" stroke-width="0.45"/>`))
    .join('');
  return {
    frame: { seeds: false, spiral: false },
    body: `<g transform="translate(0 ${f(FY)})">${outer}${star}${beads}${core}</g>`,
  };
}

/** 道德经:两山之间的谷,一道水从高处流进最低处的静水 —— 上善若水,处众人之所恶;上方一个空的圆是「无」(当其无,有车之用) */
function daodejing(P, A) {
  const top = FY - 8;
  const hill = (s, k) =>
    `M${f(s * 172)} ${f(GY)}C${f(s * 124)} ${f(GY - 66 * k)} ${f(s * 96)} ${f(top - 30 * k)} ${f(s * 62)} ${f(top - 44 * k)}C${f(s * 44)} ${f(top - 10 * k)} ${f(s * 28)} ${f(GY - 36 * k)} ${f(s * 13)} ${f(GY)}`;
  const hills = [-1, 1]
    .map(
      (s) =>
        `<path d="${hill(s, 1)}Z" fill="${P.paper}" stroke="none"/><path d="${hill(s, 1)}" stroke="${P.ink}" stroke-width="0.75"/><path d="${hill(s, 0.72)}" stroke="${P.faint}" stroke-width="0.45"/><path d="${hill(s, 0.46)}" stroke="${P.faint}" stroke-width="0.4"/>`,
    )
    .join('');
  const flow = `M0 ${f(top + 26)}C15 ${f(top + 52)} -15 ${f(GY - 50)} 0 ${f(GY - 24)}C9 ${f(GY - 12)} -5 ${f(GY - 6)} 0 ${f(GY)}`;
  const stream = `<path d="${flow}" stroke="${P.foil}" stroke-width="0.95" stroke-dasharray="5 4">${A ? '<animate attributeName="stroke-dashoffset" values="0;-18" dur="2.6s" repeatCount="indefinite"/>' : ''}</path>`;
  const empty = `<circle cx="0" cy="${f(top)}" r="${f(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(top)}" r="${f(RADII[2])}" stroke="${P.faint}" stroke-width="0.4"/>`;
  return { frame: { seeds: false }, body: water(P, A, { reflect: 20 }) + hills + stream + empty };
}

/** 出埃及记:一丛着了火却没有烧掉的荆棘(3:2),旁边一根牧人的手杖(4:2)和一双脱下的鞋(3:5「把脚上的鞋脱下来」) —— 不画人 */
function exodus(P, A) {
  const tips = [[-30, FY + 8], [-14, FY - 14], [2, FY - 24], [18, FY - 12], [34, FY + 6]];
  const stems = tips
    .map(([x, y], i) => `<path d="M${i % 2 ? 4 : -4} ${f(GY)}C${f(x * 0.3)} ${f(GY - 30)} ${f(x * 0.9)} ${f((GY + y) / 2)} ${x} ${f(y + 12)}" stroke="${P.ink}" stroke-width="0.7"/>`)
    .join('');
  const twigs = [[-22, GY - 40], [-8, GY - 58], [10, GY - 52], [24, GY - 36]]
    .map(([x, y], i) => `<path d="M${x} ${f(y)}L${f(x + (i % 2 ? 14 : -14))} ${f(y - 14)}" stroke="${P.faint}" stroke-width="0.5"/><ellipse cx="${f(x + (i % 2 ? 14 : -14))}" cy="${f(y - 14)}" rx="3.4" ry="1.7" transform="rotate(${i % 2 ? -40 : 40} ${f(x + (i % 2 ? 14 : -14))} ${f(y - 14)})" stroke="${P.ink}" stroke-width="0.45"/>`)
    .join('');
  const fire = `<g>${ntPulse(A, 2.6, 0.6)}${tips.map(([x, y], i) => flame(P, x, y + 14, 34 + (i === 2 ? 14 : 0) - (i % 2) * 6, P.foil, 0.85)).join('')}</g>`;
  const glow = [1, 2].map((k) => `<circle cx="0" cy="${f(FY + 6)}" r="${f(RADII[k] + 22)}" stroke="${P.foil}" stroke-width="0.4" stroke-dasharray="2 5">${ntFlow(A, -14, 4 + k)}</circle>`).join('');
  const staff = `<path d="M82 ${f(GY)}L92 ${f(GY - 100)}C95 ${f(GY - 118)} 74 ${f(GY - 126)} 68 ${f(GY - 110)}" stroke="${P.ink}" stroke-width="0.85"/><path d="M85 ${f(GY - 30)}L86 ${f(GY - 40)}M88 ${f(GY - 66)}L89 ${f(GY - 74)}" stroke="${P.faint}" stroke-width="0.5"/>`;
  const sandal = (x, y, r) => `<g transform="translate(${x} ${f(y)}) rotate(${r})"><path d="M-17 0C-17 -5 -8 -6 0 -6C10 -6 17 -4 17 0C17 5 8 6 0 6C-9 6 -17 5 -17 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M-6 -5C-5 -13 5 -13 6 -5M-11 0H11" stroke="${P.ink}" stroke-width="0.5"/></g>`;
  const shoes = sandal(-82, GY + 10, -6) + sandal(-110, GY + 20, 8);
  return { frame: { seeds: false }, body: ntGround(P) + glow + stems + twigs + fire + staff + shoes };
}

/** 利未记:一座四个角上带尖角的方形祭坛(出 27:1-2),坛上柴火烧着,一缕烟往上升 —— 不画人 */
function leviticus(P, A) {
  const top = GY - 50;
  const hx = (x, y, s) => `<path d="M${f(x - s * 3)} ${f(y)}L${f(x)} ${f(y - 15)}L${f(x + s * 3)} ${f(y)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const body = `<path d="M-52 ${f(GY)}V${f(top)}H52V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M-52 ${f(top)}L-40 ${f(top - 12)}H64L52 ${f(top)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M52 ${f(top)}V${f(GY)}L64 ${f(GY - 12)}V${f(top - 12)}" stroke="${P.faint}" stroke-width="0.5"/>${range(4).map((i) => `<path d="M-52 ${f(top + 12 + i * 9)}H52" stroke="${P.faint}" stroke-width="0.4"/>`).join('')}<path d="M-52 ${f(GY - 6)}H52" stroke="${P.ink}" stroke-width="0.5"/>`;
  const horns = hx(-52, top, 1) + hx(52, top, 1) + hx(-40, top - 12, 0.8) + hx(64, top - 12, 0.8);
  const wood = `<path d="M-30 ${f(top - 5)}L26 ${f(top - 14)}M-24 ${f(top - 13)}L32 ${f(top - 5)}M-34 ${f(top - 9)}H34" stroke="${P.ink}" stroke-width="0.7"/>`;
  const fire = `<g>${ntPulse(A, 2.4, 0.6)}${flame(P, -14, top - 8, 38, P.foil, 0.9)}${flame(P, 6, top - 8, 54, P.foil, 0.95)}${flame(P, 24, top - 8, 32, P.foil, 0.85)}</g>`;
  const sx = 6;
  const smoke = `<path d="M${sx} ${f(top - 66)}C${sx - 22} ${f(top - 84)} ${sx + 22} ${f(top - 98)} ${sx - 4} ${f(top - 118)}C${sx - 22} ${f(top - 132)} ${sx + 12} ${f(top - 142)} ${sx + 2} ${f(top - 156)}" stroke="${P.ink}" stroke-width="0.7" stroke-dasharray="6 4">${ntFlow(A, -20, 3.4)}</path><path d="M${sx + 10} ${f(top - 70)}C${sx + 30} ${f(top - 88)} ${sx - 6} ${f(top - 102)} ${sx + 14} ${f(top - 122)}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="3 5">${ntFlow(A, -16, 4.4)}</path>`;
  return { frame: { seeds: false }, body: ntGround(P) + smoke + body + wood + horns + fire };
}

/** 民数记:旷野中央一座长方形的帐幕(民 2),四周东西南北各三支派、十二组小帐篷整齐排开(俯视) —— 不画人 */
function numbers(P, A) {
  const tent = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-11 8L0 -8L11 8Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.65"/><path d="M0 -8V8" stroke="${P.faint}" stroke-width="0.4"/></g>`;
  const slots = [];
  [-38, 0, 38].forEach((o) => {
    slots.push([o, -66, 0], [o, 66, 0], [-104, o, 0], [104, o, 0]);
  });
  const tents = slots.map(([x, y, r]) => tent(x, y, r)).join('');
  const camp = `<rect x="-124" y="-84" width="248" height="168" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="2 4"/><rect x="-62" y="-42" width="124" height="84" stroke="${P.faint}" stroke-width="0.4"/>`;
  const court = `<rect x="-38" y="-17" width="76" height="34" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><rect x="-20" y="-9" width="26" height="18" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"></rect><path d="M-20 0H6M-28 -17V17" stroke="${P.faint}" stroke-width="0.4"/>`;
  const spokes = `<path d="M0 -42V-56M0 42V56M-62 0H-94M62 0H94" stroke="${P.faint}" stroke-width="0.45"/>`;
  const dot = `<g>${ntPulse(A, 3.2, 0.4)}<circle cx="-7" cy="0" r="2.6" fill="${P.foil}" stroke="none"/><circle cx="-7" cy="0" r="6" stroke="${P.foil}" stroke-width="0.5"/></g>`;
  return { frame: { seeds: false }, body: camp + spokes + tents + court + dot };
}

/** 申命记:两块并排立着的圆顶石版,各刻五道横线(十条诫命,5:22),背后是一座山(摩西死在尼波山,34:1) —— 不画人 */
function deuteronomy(P, A) {
  const peak = FY - 30;
  const ridge = (k, dy) => `M${f(-150 * k)} ${f(GY)}C${f(-100 * k)} ${f(GY - 6)} ${f(-50 * k)} ${f(peak + dy + 40)} ${f(-14 * k)} ${f(peak + dy + 10)}L0 ${f(peak + dy)}L${f(18 * k)} ${f(peak + dy + 12)}C${f(56 * k)} ${f(peak + dy + 44)} ${f(104 * k)} ${f(GY - 8)} ${f(150 * k)} ${f(GY)}`;
  const mount = `<path d="${ridge(1, 0)}Z" fill="${P.paper}" stroke="none"/><path d="${ridge(1, 0)}" stroke="${P.ink}" stroke-width="0.75"/><path d="${ridge(0.62, 38)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const tab = (x0) => {
    const w = 40, h = 70, t = GY - h;
    const edge = `M${x0} ${f(GY)}V${f(t + w / 2)}A${w / 2} ${w / 2} 0 0 1 ${x0 + w} ${f(t + w / 2)}V${f(GY)}Z`;
    const lines = range(5).map((i) => `<path d="M${x0 + 8} ${f(t + 24 + i * 8.5)}H${x0 + w - 8}" stroke="${P.ink}" stroke-width="0.7"/>`).join('');
    return `<path d="${edge}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${x0 + 4} ${f(GY)}V${f(t + w / 2)}A${w / 2 - 4} ${w / 2 - 4} 0 0 1 ${x0 + w - 4} ${f(t + w / 2)}V${f(GY)}" stroke="${P.faint}" stroke-width="0.4"/>${lines}`;
  };
  const tablets = `<g>${ntPulse(A, 4.6, 0.7)}${tab(-46)}${tab(6)}</g>`;
  const sun = `<circle cx="0" cy="${f(peak - 16)}" r="3" stroke="${P.foil}" stroke-width="0.6"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + mount + tablets + sun };
}

/** 马可福音:加利利湖上一条小船,船尾一张撒下去的网(「得人的渔夫」);天在焦点处裂开,一道光落到桅顶 —— 不画人 */
function mark(P, A) {
  const deck = GY - 9;
  const hull = `M-50 ${f(deck)}C-34 ${f(GY + 7)} 30 ${f(GY + 7)} 46 ${f(deck)}Z`;
  const boat = `<path d="${hull}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-40 ${f(deck + 5)}H38" stroke="${P.faint}" stroke-width="0.45"/><path d="M-4 ${f(deck)}V${f(FY + RADII[2])}M-4 ${f(FY + RADII[2] + 6)}L-30 ${f(deck - 12)}M-4 ${f(FY + RADII[2] + 6)}L24 ${f(deck - 12)}" stroke="${P.ink}" stroke-width="0.6"/>`;
  // 网:从船尾撒出去的一把扇形线,两道横弧收住
  const net = `<g stroke="${P.ink}" stroke-width="0.45">${range(7)
    .map((i) => `<path d="M46 ${f(deck)}L${f(62 + i * 9)} ${f(GY + 4 + (i % 2) * 3)}"/>`)
    .join('')}</g><path d="M58 ${f(GY - 3)}Q88 ${f(GY - 12)} 118 ${f(GY - 1)}M54 ${f(GY - 6)}Q76 ${f(GY - 13)} 100 ${f(GY - 8)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  // 裂开的天:两道向上分开的弧,中间一个空的圆,一道虚线的光落到桅顶
  const sky = [-1, 1]
    .map((s) => `<path d="M${f(s * 5)} ${f(FY - RADII[1])}C${f(s * 14)} ${f(FY - 58)} ${f(s * 46)} ${f(FY - 92)} ${f(s * 96)} ${f(FY - 118)}" stroke="${P.ink}" stroke-width="0.6"/><path d="M${f(s * 12)} ${f(FY - RADII[1] + 2)}C${f(s * 26)} ${f(FY - 46)} ${f(s * 62)} ${f(FY - 72)} ${f(s * 118)} ${f(FY - 88)}" stroke="${P.faint}" stroke-width="0.4"/>`)
    .join('');
  const light = `<path d="M-4 ${f(FY + RADII[1])}V${f(FY + RADII[2])}" stroke="${P.foil}" stroke-width="0.95" stroke-dasharray="4 3">${A ? '<animate attributeName="stroke-dashoffset" values="0;-14" dur="2.4s" repeatCount="indefinite"/>' : ''}</path>`;
  const opening = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(FY)}" r="${f(RADII[0])}" stroke="${P.faint}" stroke-width="0.4"/>`;
  return { frame: { seeds: false }, body: water(P, A, { reflect: 22 }) + sky + light + opening + net + boat };
}

/** 创世记:水面上罩着一层拱顶(第 1 章的「穹苍」),顶的上面还有几道水纹;顶下左边一轮太阳、右边一弯月亮和几颗星,水中间露出一块干地,地上一株刚冒头的苗 —— 不画人 */
function genesis(P, A) {
  const R = 118;
  const dome = `<path d="M${-R} ${f(GY)}A${R} ${R} 0 0 1 ${R} ${f(GY)}" stroke="${P.ink}" stroke-width="0.85"/><path d="M${-R + 7} ${f(GY)}A${R - 7} ${R - 7} 0 0 1 ${R - 7} ${f(GY)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const upper = [0, 1, 2]
    .map((k) => {
      const r = R + 12 + k * 11;
      const a0 = 0.5 + k * 0.1;
      const x = r * Math.cos(a0);
      const y = GY - r * Math.sin(a0);
      return `<path d="M${f(-x)} ${f(y)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}" stroke="${k ? P.faint : P.ink}" stroke-width="${k ? 0.45 : 0.55}" stroke-dasharray="${9 - k * 2} ${5 + k}">${ntFlow(A, k % 2 ? 28 : -28, 5 + k)}</path>`;
    })
    .join('');
  const sun = `<g>${ntPulse(A, 5, 0.55)}<circle cx="-52" cy="${f(FY - 4)}" r="15" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/>${range(12)
    .map((i) => {
      const a = (i * Math.PI) / 6;
      return `<path d="M${f(-52 + 20 * Math.cos(a))} ${f(FY - 4 + 20 * Math.sin(a))}L${f(-52 + (i % 2 ? 25 : 29) * Math.cos(a))} ${f(FY - 4 + (i % 2 ? 25 : 29) * Math.sin(a))}" stroke="${P.foil}" stroke-width="0.6"/>`;
    })
    .join('')}</g>`;
  const moon = `<path d="M58 ${f(FY - 20)}a14 14 0 1 0 10 24a11 11 0 1 1 -10 -24Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const star = (x, y, s) => `<path d="M${x} ${f(y - s)}L${f(x + s * 0.26)} ${f(y - s * 0.26)}L${x + s} ${f(y)}L${f(x + s * 0.26)} ${f(y + s * 0.26)}L${x} ${f(y + s)}L${f(x - s * 0.26)} ${f(y + s * 0.26)}L${x - s} ${f(y)}L${f(x - s * 0.26)} ${f(y - s * 0.26)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.7"/>`;
  const stars = star(22, FY - 46, 4.5) + star(84, FY + 22, 3.5) + star(34, FY + 4, 3) + star(-8, FY - 64, 3.5) + star(92, FY - 34, 2.6);
  const land = `<path d="M-46 ${f(GY)}C-30 ${f(GY - 20)} 26 ${f(GY - 24)} 50 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-22 ${f(GY - 6)}H24M-10 ${f(GY - 12)}H16" stroke="${P.faint}" stroke-width="0.4"/>`;
  const sprout = `<path d="M2 ${f(GY - 19)}V${f(GY - 40)}M2 ${f(GY - 30)}C-8 ${f(GY - 32)} -12 ${f(GY - 40)} -10 ${f(GY - 46)}C-2 ${f(GY - 44)} 2 ${f(GY - 38)} 2 ${f(GY - 30)}M2 ${f(GY - 34)}C10 ${f(GY - 36)} 15 ${f(GY - 44)} 13 ${f(GY - 50)}C5 ${f(GY - 48)} 2 ${f(GY - 42)} 2 ${f(GY - 34)}" stroke="${P.ink}" stroke-width="0.65" fill="${P.paper}"/>`;
  return { frame: { seeds: false, rays: false }, body: water(P, A, { reflect: 20 }) + upper + dome + stars + moon + sun + land + sprout };
}

/** 马太福音:一座山(登山宝训),山顶上方焦点处一颗八芒的星(东方的星),星光一道虚线落到山顶;山脚几级台阶似的等高线 —— 不画人 */
function matthew(P, A) {
  const peak = FY + RADII[2] + 4;
  const ridge = (k) => `M${f(-150 * k)} ${f(GY)}C${f(-92 * k)} ${f(GY - 20 * k)} ${f(-44 * k)} ${f(peak + (1 - k) * 60 + 26)} 0 ${f(peak + (1 - k) * 60)}C${f(44 * k)} ${f(peak + (1 - k) * 60 + 26)} ${f(92 * k)} ${f(GY - 20 * k)} ${f(150 * k)} ${f(GY)}`;
  const mount = `<path d="${ridge(1)}Z" fill="${P.paper}" stroke="none"/><path d="${ridge(1)}" stroke="${P.ink}" stroke-width="0.8"/><path d="${ridge(0.72)}" stroke="${P.faint}" stroke-width="0.45"/><path d="${ridge(0.46)}" stroke="${P.faint}" stroke-width="0.4"/><path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/>`;
  const pt = (r, deg) => `${f(r * Math.cos((deg * Math.PI) / 180))} ${f(FY + r * Math.sin((deg * Math.PI) / 180))}`;
  const star = `<g>${spin(300, 1, A)}<path d="M${range(16).map((i) => pt(i % 2 ? RADII[0] * 0.42 : RADII[1], -90 + 22.5 * i)).join('L')}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/></g><circle cx="0" cy="${f(FY)}" r="2.4" stroke="${P.foil}" stroke-width="0.6"/>`;
  const light = `<path d="M0 ${f(FY + RADII[1] + 3)}V${f(peak - 3)}" stroke="${P.foil}" stroke-width="0.95" stroke-dasharray="4 3">${A ? '<animate attributeName="stroke-dashoffset" values="0;-14" dur="2.4s" repeatCount="indefinite"/>' : ''}</path>`;
  return { frame: { seeds: false }, body: mount + light + star };
}

/** 路加福音:一条路弯弯曲曲走向地平线上的一座城门(「往耶路撒冷去」),焦点处一轮日头,路面一道金色虚线 —— 不画人 */
function luke(P, A) {
  const hx = 0;
  const hy = GY - 2;
  const edge = (s) => `M${f(s * 120)} 190C${f(s * 70)} ${f(GY + 96)} ${f(s * 96)} ${f(GY + 52)} ${f(s * 34)} ${f(GY + 30)}C${f(s * 6)} ${f(GY + 20)} ${f(s * 16)} ${f(GY + 8)} ${f(hx + s * 5)} ${f(hy)}`;
  const road = `<path d="${edge(-1)}" stroke="${P.ink}" stroke-width="0.7"/><path d="${edge(1)}" stroke="${P.ink}" stroke-width="0.7"/><path d="M0 188C-18 ${f(GY + 96)} 24 ${f(GY + 52)} 4 ${f(GY + 30)}C-6 ${f(GY + 20)} 6 ${f(GY + 8)} ${f(hx)} ${f(hy + 1)}" stroke="${P.foil}" stroke-width="0.9" stroke-dasharray="6 5">${A ? '<animate attributeName="stroke-dashoffset" values="0;-22" dur="3s" repeatCount="indefinite"/>' : ''}</path>`;
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/>${range(4).map((k) => `<path d="M${f(-150 + k * 14)} ${f(GY + 22 + k * 26)}H${f(-60 - k * 10)}M${f(60 + k * 10)} ${f(GY + 22 + k * 26)}H${f(150 - k * 14)}" stroke="${P.faint}" stroke-width="0.4"/>`).join('')}`;
  // 城:一道墙、一座拱门、两边几级高低不同的方块
  const wall = [-58, -40, -24, 24, 40, 58].map((x, i) => `<rect x="${f(x - 7)}" y="${f(GY - 14 - (i % 3) * 5)}" width="14" height="${f(14 + (i % 3) * 5)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`).join('');
  const gate = `<path d="M-13 ${f(GY)}V${f(GY - 20)}A13 13 0 0 1 13 ${f(GY - 20)}V${f(GY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><path d="M-6 ${f(GY)}V${f(GY - 13)}A6 6 0 0 1 6 ${f(GY - 13)}V${f(GY)}" stroke="${P.foil}" stroke-width="0.6"/>`;
  const sun = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(FY)}" r="${f(RADII[0])}" stroke="${P.faint}" stroke-width="0.4"/>`;
  return { frame: { seeds: false }, body: ground + road + wall + gate + sun };
}

/** 约翰福音:黑夜里的一盏灯(「光照在黑暗里」)放在水边的石台上,灯焰在焦点处,一圈圈光晕向外;两边各一枝葡萄藤(「我是真葡萄树」) —— 不画人 */
function john(P, A) {
  const base = GY - 4;
  const lamp = `<path d="M-22 ${f(base)}C-22 ${f(base - 16)} -10 ${f(base - 24)} 0 ${f(base - 24)}C10 ${f(base - 24)} 22 ${f(base - 16)} 22 ${f(base)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M22 ${f(base - 8)}C30 ${f(base - 10)} 34 ${f(base - 16)} 36 ${f(base - 22)}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-30 ${f(base)}H30M-26 ${f(base + 5)}H26" stroke="${P.ink}" stroke-width="0.55"/><path d="M0 ${f(base - 24)}V${f(FY + RADII[0] + 2)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const flame = `<path d="M0 ${f(FY - RADII[0])}C${f(RADII[0] * 0.8)} ${f(FY - 2)} ${f(RADII[0] * 0.7)} ${f(FY + RADII[0] * 0.8)} 0 ${f(FY + RADII[0])}C${f(-RADII[0] * 0.7)} ${f(FY + RADII[0] * 0.8)} ${f(-RADII[0] * 0.8)} ${f(FY - 2)} 0 ${f(FY - RADII[0])}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95">${A ? `<animateTransform attributeName="transform" type="scale" values="1 1;1.04 0.96;1 1" dur="2.8s" repeatCount="indefinite" additive="sum"/>` : ''}</path>`;
  const halo = [1, 2, 3].map((k) => `<circle cx="0" cy="${f(FY)}" r="${f(RADII[k])}" stroke="${P.foil}" stroke-width="${k === 1 ? 0.6 : 0.4}" stroke-dasharray="${k === 1 ? 'none' : '2 5'}"/>`).join('');
  // 葡萄藤:一条从地面升起的弯枝,几片叶(小菱形)和一串葡萄(几个小圆)
  const vine = (s) => {
    const stem = `M${f(s * 150)} ${f(GY)}C${f(s * 128)} ${f(GY - 46)} ${f(s * 150)} ${f(GY - 92)} ${f(s * 112)} ${f(GY - 128)}C${f(s * 92)} ${f(GY - 148)} ${f(s * 96)} ${f(GY - 176)} ${f(s * 70)} ${f(GY - 190)}`;
    const leaf = (x, y) => `<path d="M${f(x)} ${f(y - 7)}L${f(x + 6)} ${f(y)}L${f(x)} ${f(y + 7)}L${f(x - 6)} ${f(y)}Z" stroke="${P.ink}" stroke-width="0.45"/>`;
    const grapes = range(6).map((i) => `<circle cx="${f(s * 126 + ((i % 3) - 1) * 5 + (i > 2 ? 2.5 : 0))}" cy="${f(GY - 70 + Math.floor(i / 3) * 5 + (i > 4 ? 5 : 0))}" r="2.6" stroke="${P.foil}" stroke-width="0.5"/>`).join('');
    return `<path d="${stem}" stroke="${P.ink}" stroke-width="0.6"/>${leaf(s * 140, GY - 40)}${leaf(s * 128, GY - 104)}${leaf(s * 96, GY - 150)}${grapes}`;
  };
  return { frame: { seeds: false, rays: false }, body: water(P, A, { reflect: 18 }) + vine(-1) + vine(1) + halo + lamp + flame };
}

/** 使徒行传:焦点处一朵火焰,下面一弧十一朵小火焰(五旬节);地面是一段地球的弧线,一条金色虚线从这头走到那头(「直到地极」) —— 不画人 */
function acts(P, A) {
  const flameAt = (x, y, s, w) => `<path d="M${f(x)} ${f(y - 9 * s)}C${f(x + 6 * s)} ${f(y - 2 * s)} ${f(x + 5 * s)} ${f(y + 6 * s)} ${f(x)} ${f(y + 8 * s)}C${f(x - 5 * s)} ${f(y + 6 * s)} ${f(x - 6 * s)} ${f(y - 2 * s)} ${f(x)} ${f(y - 9 * s)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="${w}"/>`;
  const big = `<g>${A ? '<animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0" dur="2.6s" repeatCount="indefinite"/>' : ''}${flameAt(0, FY, 1.7, 0.95)}</g>`;
  const small = range(11)
    .map((i) => {
      const a = ((200 + (140 * i) / 10) * Math.PI) / 180;
      return flameAt(RADII[4] * 0.86 * Math.cos(a), FY + 46 - RADII[4] * 0.86 * Math.sin(a) * -1 * 0.55, 0.62, 0.6);
    })
    .join('');
  // 地球的一段弧:一个很大的圆只露出顶上一截,上面几条经线
  const R = 260;
  const cy = GY + R - 6;
  const globe = `<path d="M-170 ${f(GY + 54)}A${R} ${R} 0 0 1 170 ${f(GY + 54)}" stroke="${P.ink}" stroke-width="0.75"/>${[-110, -55, 0, 55, 110].map((x) => `<path d="M${f(x)} ${f(cy - Math.sqrt(R * R - x * x))}Q${f(x * 0.82)} ${f(GY + 70)} ${f(x * 0.7)} 190" stroke="${P.faint}" stroke-width="0.4"/>`).join('')}`;
  const route = `<path d="M-150 ${f(GY + 40)}C-90 ${f(GY - 6)} -30 ${f(GY + 22)} 30 ${f(GY - 2)}C76 ${f(GY - 20)} 116 ${f(GY + 14)} 152 ${f(GY + 38)}" stroke="${P.foil}" stroke-width="0.9" stroke-dasharray="5 4">${A ? '<animate attributeName="stroke-dashoffset" values="0;-18" dur="2.8s" repeatCount="indefinite"/>' : ''}</path>${[[-150, 40], [30, -2], [152, 38]].map(([x, y]) => `<circle cx="${x}" cy="${f(GY + y)}" r="2.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`).join('')}`;
  return { frame: { seeds: false }, body: globe + route + small + big };
}

/** 罗马书:一卷摊开的信(两根轴、几行字用短线表示),轴上一枚圆印;信的上方焦点处一个空的圆,一条虚线从信走到圆 —— 不画人 */
function romans(P, A) {
  const top = GY - 78;
  const bot = GY - 6;
  const sheet = `<path d="M-64 ${f(top)}H64V${f(bot)}H-64Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/>`;
  const rod = (y) => `<path d="M-74 ${f(y)}H74" stroke="${P.ink}" stroke-width="0.9"/><circle cx="-76" cy="${f(y)}" r="3.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="76" cy="${f(y)}" r="3.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const lines = range(7)
    .map((i) => `<path d="M-50 ${f(top + 12 + i * 8.6)}H${f(50 - ((i * 37) % 26))}" stroke="${i === 3 ? P.foil : P.faint}" stroke-width="${i === 3 ? 0.7 : 0.45}"/>`)
    .join('');
  const seal = `<circle cx="44" cy="${f(bot - 12)}" r="7" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/><circle cx="44" cy="${f(bot - 12)}" r="3.4" stroke="${P.foil}" stroke-width="0.5"/>`;
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/><path d="M-120 ${f(GY + 14)}H120M-84 ${f(GY + 30)}H84" stroke="${P.faint}" stroke-width="0.4"/>`;
  const ring = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[1])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(FY)}" r="${f(RADII[0])}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const thread = `<path d="M0 ${f(top - 6)}V${f(FY + RADII[1] + 3)}" stroke="${P.foil}" stroke-width="0.9" stroke-dasharray="4 3">${A ? '<animate attributeName="stroke-dashoffset" values="0;14" dur="2.6s" repeatCount="indefinite"/>' : ''}</path>`;
  return { frame: { seeds: false }, body: ground + sheet + lines + seal + rod(top) + rod(bot) + thread + ring };
}

/** 大学:一棵树,根扎在地面以下(「物有本末」,根是本),树干长到焦点;焦点处一个金色的小圆(身),外面一圈圈向外推开的环(家、国、天下) —— 不画人 */
function daxue(P, A) {
  const crown = FY + RADII[1] + 4;
  const trunk = `<path d="M-11 ${f(GY)}C-6 ${f(GY - 30)} -5 ${f(crown + 30)} -2 ${f(crown)}H2C5 ${f(crown + 30)} 6 ${f(GY - 30)} 11 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M0 ${f(GY - 4)}V${f(crown + 10)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const branch = (s, k) =>
    `M${f(s * 2)} ${f(GY - 30 - k * 22)}C${f(s * (14 + k * 8))} ${f(GY - 44 - k * 22)} ${f(s * (30 + k * 12))} ${f(GY - 70 - k * 26)} ${f(s * (RADII[2] + 8 - k * 10))} ${f(FY + 6 - k * 4)}`;
  const branches = [-1, 1].map((s) => [0, 1, 2].map((k) => `<path d="${branch(s, k)}" stroke="${k === 2 ? P.faint : P.ink}" stroke-width="${k === 2 ? 0.45 : 0.65 - k * 0.1}"/>`).join('')).join('');
  // 根:地面以下几条向两边、向下伸开的线,金色(本)
  const roots = range(7)
    .map((i) => {
      const s = (i - 3) / 3;
      return `M0 ${f(GY)}C${f(s * 16)} ${f(GY + 18)} ${f(s * 52)} ${f(GY + 26 + Math.abs(s) * 8)} ${f(s * 96)} ${f(GY + 58 - Math.abs(s) * 14)}`;
    })
    .join('');
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/><path d="${roots}" stroke="${P.foil}" stroke-width="0.7"/>`;
  // 身 → 家 → 国 → 天下:同心环,动的时候一圈圈依次亮起
  const rings = [1, 2, 3]
    .map((k, i) => `<circle cx="0" cy="${f(FY)}" r="${f(RADII[k])}" stroke="${k === 1 ? P.ink : P.faint}" stroke-width="${k === 1 ? 0.6 : 0.45}" stroke-dasharray="${k === 1 ? 'none' : '2 4'}">${A ? `<animate attributeName="opacity" values="1;0.35;1" dur="4.8s" begin="${f(i * 1.6)}s" repeatCount="indefinite"/>` : ''}</circle>`)
    .join('');
  const self = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[0])}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(FY)}" r="3" fill="${P.foil}" stroke="none"/>`;
  return { frame: { seeds: false }, body: ground + branches + trunk + rings + self };
}

/** 无我相经:水面上冒起五个水泡(色、受、想、行、识),一个个胀大、变形、散掉,没有一个停得住;
 *  焦点是一个虚线的金色空环 —— 一圈圈找下来,中间没有一个做得了主的「我」。不画人 */
function anattalakkhana(P, A) {
  const water = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(5)
    .map((i) => `<path d="M${f(-150 + i * 18)} ${f(GY + 10 + i * 9)}H${f(150 - i * 18)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.05)}"/>`)
    .join('')}`;
  // 五个泡:从水面一路排到焦点两侧,大小按构造圆
  const spots = [[-92, GY - 18, 0], [-50, GY - 58, 1], [0, FY + RADII[2] + 40, 2], [50, GY - 58, 3], [92, GY - 18, 4]];
  const bubbles = spots
    .map(([x, y, k], i) => {
      const r = 9 + (k % 3) * 3;
      const ring = `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M${f(x - r * 0.45)} ${f(y - r * 0.35)}A${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(x + r * 0.1)} ${f(y - r * 0.62)}" stroke="${P.faint}" stroke-width="0.5"/>`;
      const anim = A
        ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 -16;0 -26" dur="6.5s" begin="${f(i * 1.3)}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.75;1" dur="6.5s" begin="${f(i * 1.3)}s" repeatCount="indefinite"/>`
        : '';
      const ripple = `<ellipse cx="${f(x)}" cy="${f(GY)}" rx="${f(r * 1.6)}" ry="2.2" stroke="${P.faint}" stroke-width="0.45"/>`;
      return ripple + `<g${A ? ' opacity="0"' : ''}>${ring}${anim}</g>`;
    })
    .join('');
  // 焦点:一圈圈往里找的虚线环,最里面是空的
  const rings = [3, 2, 1]
    .map((k, i) => `<circle cx="0" cy="${f(FY)}" r="${f(RADII[k] * 0.62)}" stroke="${k === 1 ? P.foil : P.faint}" stroke-width="${k === 1 ? 0.9 : 0.45}" stroke-dasharray="${k === 1 ? '3 3' : '2 5'}">${A ? `<animate attributeName="opacity" values="1;0.3;1" dur="5.2s" begin="${f(i * 1.7)}s" repeatCount="indefinite"/>` : ''}</circle>`)
    .join('');
  return { frame: { seeds: false }, body: water + bubbles + rings };
}

/** 稻秆经:地下一粒种子(虚线金边,动的时候一明一暗 —— 种子消失的同时芽长出来),
 *  一根稻秆从地面长到焦点,焦点一个金环是抽穗的那一节;稻穗从焦点往右垂下,十二粒谷子一粒接一粒出现(十二缘起,一环引出一环)。
 *  两边四片长叶,地下几条根。不画人 */
function salistamba(P, A) {
  const seedY = GY + 26;
  const soil = range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('');
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${soil}`;
  const roots = range(5)
    .map((i) => {
      const s = (i - 2) / 2;
      return `<path d="M0 ${f(seedY + 3)}C${f(s * 6)} ${f(seedY + 10)} ${f(s * 18)} ${f(seedY + 16)} ${f(s * 30)} ${f(seedY + 26 - Math.abs(s) * 6)}" stroke="${P.faint}" stroke-width="0.5"/>`;
    })
    .join('');
  const seed = `<ellipse cx="0" cy="${f(seedY)}" rx="10" ry="6" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.85" stroke-dasharray="2.2 1.8">${A ? '<animate attributeName="opacity" values="1;0.25;1" dur="7s" repeatCount="indefinite"/>' : ''}</ellipse>`;
  const top = FY;
  const stalk = `<path d="M0 ${f(seedY - 4)}C2 ${f(GY - 34)} -4 ${f(top + 58)} 0 ${f(top)}" stroke="${P.ink}" stroke-width="0.95"/>`;
  // 四片长叶,左右交替,越往上越短
  const leaves = range(4)
    .map((k) => {
      const s = k % 2 ? 1 : -1;
      const by = GY - 8 - k * 24;
      const len = 104 - k * 16;
      const tipX = s * len, tipY = by - 52 + k * 6;
      return `<path d="M0 ${f(by)}C${f(s * len * 0.35)} ${f(by - 14)} ${f(s * len * 0.72)} ${f(by - 30)} ${f(tipX)} ${f(tipY)}C${f(s * len * 0.6)} ${f(by - 14)} ${f(s * len * 0.28)} ${f(by + 2)} 0 ${f(by + 9)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`;
    })
    .join('');
  // 稻穗:从焦点往右上弯出再垂下的一条二次曲线,十二粒谷子顺着曲线排
  const p0 = [0, top], p1 = [84, top - 52], p2 = [120, top + 66];
  const at = (t) => [0, 1].map((j) => (1 - t) ** 2 * p0[j] + 2 * (1 - t) * t * p1[j] + t ** 2 * p2[j]);
  const tan = (t) => [0, 1].map((j) => 2 * (1 - t) * (p1[j] - p0[j]) + 2 * t * (p2[j] - p1[j]));
  const rachis = `<path d="M${f(p0[0])} ${f(p0[1])}Q${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const grains = range(12)
    .map((i) => {
      const t = 0.16 + (i / 11) * 0.82;
      const [x, y] = at(t);
      const [dx, dy] = tan(t);
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      const side = i % 2 ? 1 : -1;
      const ox = (-dy / Math.hypot(dx, dy)) * 7 * side, oy = (dx / Math.hypot(dx, dy)) * 7 * side;
      const last = i === 11;
      const g = `<ellipse cx="${f(x + ox)}" cy="${f(y + oy)}" rx="7" ry="3.2" transform="rotate(${f(ang + side * 28)} ${f(x + ox)} ${f(y + oy)})" fill="${last ? P.foil : P.paper}" stroke="${last ? P.foil : P.ink}" stroke-width="0.55"/>`;
      return A
        ? `<g opacity="0">${g}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.85;1" dur="9s" begin="${f(i * 0.45)}s" repeatCount="indefinite"/></g>`
        : g;
    })
    .join('');
  const node = `<circle cx="0" cy="${f(top)}" r="${f(RADII[0] * 0.5)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><circle cx="0" cy="${f(top)}" r="2.2" fill="${P.foil}" stroke="none"/>`;
  return { frame: { seeds: false }, body: ground + roots + seed + leaves + stalk + rachis + grains + node };
}

/** 中庸:一杆秤横在焦点上,两头各挂一只一样大的秤盘;动的时候秤杆轻轻往两边晃,最后停在正中(不偏不倚)。
 *  焦点一个金色小圆是支点(中);一根铅垂线从支点直落到水面。天上一道 V 字的鸢影、水面下几圈涟漪(「鸢飞戾天，鱼跃于渊」,道上下察)。不画人 */
function zhongyong(P, A) {
  const L = RADII[3] + 26; // 秤杆半长
  const water = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 24)} ${f(GY + 12 + i * 10)}H${f(150 - i * 24)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  const ripples = [1, 2, 3]
    .map((k, i) => `<ellipse cx="62" cy="${f(GY + 22)}" rx="${f(6 * k)}" ry="${f(1.6 * k)}" stroke="${P.faint}" stroke-width="0.45">${A ? `<animate attributeName="opacity" values="0;1;0" dur="4.2s" begin="${f(i * 1.4)}s" repeatCount="indefinite"/>` : ''}</ellipse>`)
    .join('');
  const kite = `<path d="M-74 ${f(FY - 92)}L-62 ${f(FY - 84)}L-50 ${f(FY - 92)}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const plumb = `<path d="M0 ${f(FY)}V${f(GY)}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="2 4"/><path d="M-4 ${f(GY - 8)}L0 ${f(GY)}L4 ${f(GY - 8)}Z" fill="${P.foil}" stroke="none"/>`;
  const pan = (x) =>
    `<path d="M${f(x)} ${f(FY)}L${f(x - 18)} ${f(FY + 46)}M${f(x)} ${f(FY)}L${f(x + 18)} ${f(FY + 46)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M${f(x - 24)} ${f(FY + 46)}Q${f(x)} ${f(FY + 62)} ${f(x + 24)} ${f(FY + 46)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const beam = `<path d="M${f(-L)} ${f(FY)}H${f(L)}" stroke="${P.ink}" stroke-width="0.9"/>${pan(-L + 6)}${pan(L - 6)}`;
  const swing = A
    ? `<animateTransform attributeName="transform" type="rotate" values="0 0 ${f(FY)};-5 0 ${f(FY)};3 0 ${f(FY)};-1.5 0 ${f(FY)};0 0 ${f(FY)};0 0 ${f(FY)}" keyTimes="0;0.15;0.32;0.48;0.62;1" dur="8s" repeatCount="indefinite"/>`
    : '';
  const pivot = `<path d="M0 ${f(FY - RADII[1])}V${f(FY)}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="0" cy="${f(FY)}" r="${f(RADII[0] * 0.5)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(FY)}" r="2.6" fill="${P.foil}" stroke="none"/>`;
  return { frame: { seeds: false }, body: water + ripples + kite + plumb + `<g>${beam}${swing}</g>` + pivot };
}

/** 孝经:一座飞檐的宗庙立在五级台阶上(五等人:天子、诸侯、卿大夫、士、庶人,各有各的孝,台阶从下往上依次亮起);
 *  焦点是堂前小几上的一碗热饭,金色的热气一缕缕往上升 —— 活着时奉养、去世后祭祀,都是这一碗。不画人 */
function xiaojing(P, A) {
  const floor = GY - 30;
  const eave = FY - RADII[2];
  const earthLines = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  const steps = range(5)
    .map((i) => {
      const w = 112 - i * 8, y = GY - (i + 1) * 6;
      const lit = A ? `<animate attributeName="opacity" values="0;1;0" keyTimes="0;0.2;1" dur="7.5s" begin="${f(i * 1.5)}s" repeatCount="indefinite"/>` : '';
      return `<path d="M${-w} ${f(y + 6)}V${f(y)}H${w}V${f(y + 6)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M${-w} ${f(y)}H${w}" stroke="${P.foil}" stroke-width="0.9" opacity="${A ? 0 : 0.55}">${lit}</path>`;
    })
    .join('');
  const pillars = [-68, -42, 42, 68]
    .map((x) => `<path d="M${x - 2.6} ${f(floor)}V${f(eave)}H${x + 2.6}V${f(floor)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M${x - 5} ${f(floor)}H${x + 5}" stroke="${P.ink}" stroke-width="1.1"/>`)
    .join('');
  const beam = `<path d="M-76 ${f(eave)}H76M-76 ${f(eave + 6)}H76" stroke="${P.ink}" stroke-width="0.6"/>${range(13)
    .map((i) => `<path d="M${-72 + i * 12} ${f(eave)}V${f(eave + 6)}" stroke="${P.faint}" stroke-width="0.4"/>`)
    .join('')}`;
  const ridge = eave - 40;
  const roof = `<path d="M-46 ${f(ridge)}H46C56 ${f(ridge + 22)} 78 ${f(eave - 8)} 106 ${f(eave - 12)}L98 ${f(eave)}H-98L-106 ${f(eave - 12)}C-78 ${f(eave - 8)} -56 ${f(ridge + 22)} -46 ${f(ridge)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-52 ${f(ridge - 5)}Q-48 ${f(ridge)} -44 ${f(ridge)}H44Q48 ${f(ridge)} 52 ${f(ridge - 5)}" stroke="${P.foil}" stroke-width="0.9"/>${range(11)
    .map((i) => { const k = (i - 5) / 5; return `<path d="M${f(k * 40)} ${f(ridge + 2)}Q${f(k * 48)} ${f(ridge + 24)} ${f(k * 84)} ${f(eave - 2)}" stroke="${P.faint}" stroke-width="0.4"/>`; })
    .join('')}`;
  const table = `<path d="M-27 ${f(FY + 24)}H27M-21 ${f(FY + 24)}V${f(floor)}M21 ${f(FY + 24)}V${f(floor)}M-21 ${f(FY + 33)}H21" stroke="${P.ink}" stroke-width="0.8"/>`;
  const bowl = `<path d="M-15 ${f(FY + 6)}C-14 ${f(FY + 16)} -8 ${f(FY + 20)} -6 ${f(FY + 20)}V${f(FY + 24)}H6V${f(FY + 20)}C8 ${f(FY + 20)} 14 ${f(FY + 16)} 15 ${f(FY + 6)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M-13 ${f(FY + 6)}Q0 ${f(FY - 6)} 13 ${f(FY + 6)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.7"/>`;
  const steam = [-6, 0, 6]
    .map((x, i) => `<path d="M${x} ${f(FY - 4)}q-3.5 -5 0 -10t0 -10" stroke="${P.foil}" stroke-width="0.7" opacity="${A ? 0 : 0.8}">${A ? `<animate attributeName="opacity" values="0;0.9;0" dur="4.8s" begin="${f(i * 1.6)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 2;0 -5" dur="4.8s" begin="${f(i * 1.6)}s" repeatCount="indefinite"/>` : ''}</path>`)
    .join('');
  return { frame: { seeds: false, spiral: false }, body: earthLines + steps + pillars + beam + roof + table + bowl + steam };
}

/** 论语:「为政以德,譬如北辰,居其所,而众星共之」—— 焦点是不动的北极星,四圈星轨绕着它慢慢转;
 *  地上摊开一卷竹简(学生们记下来的话)。不画人 */
function lunyu(P, A) {
  const land = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  const pt = (r, a) => `${f(r * Math.cos(a))} ${f(FY + r * Math.sin(a))}`;
  const orbits = [RADII[1], RADII[2], 48, RADII[3], 78]
    .map((r, i) => {
      const n = 3 + i;
      const arcs = range(n)
        .map((k) => {
          const a = (k / n) * 2 * Math.PI + i * GOLDEN_ANGLE * (Math.PI / 180), b = a + 0.62;
          return `<path d="M${pt(r, a)}A${f(r)} ${f(r)} 0 0 1 ${pt(r, b)}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="${pt(r, b).split(' ')[0]}" cy="${pt(r, b).split(' ')[1]}" r="1.7" fill="${P.foil}" stroke="none"/>`;
        })
        .join('');
      return `<g>${arcs}${A ? `<animateTransform attributeName="transform" type="rotate" from="0 0 ${f(FY)}" to="360 0 ${f(FY)}" dur="${60 + i * 12}s" repeatCount="indefinite"/>` : ''}</g>`;
    })
    .join('');
  const star = `<path d="M0 ${f(FY - 15)}L2.6 ${f(FY - 2.6)}L15 ${f(FY)}L2.6 ${f(FY + 2.6)}L0 ${f(FY + 15)}L-2.6 ${f(FY + 2.6)}L-15 ${f(FY)}L-2.6 ${f(FY - 2.6)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><circle cx="0" cy="${f(FY)}" r="2.2" fill="${P.foil}" stroke="none"/>`;
  const slips = range(14)
    .map((i) => `<path d="M${f(-63 + i * 9)} ${f(GY + 18)}h7.4v46h-7.4z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/><path d="M${f(-59.3 + i * 9)} ${f(GY + 30)}v${f(12 + ((i * 7) % 13))}" stroke="${P.faint}" stroke-width="0.6" stroke-dasharray="2.4 1.8"/>`)
    .join('');
  const cords = [25, 57].map((d) => `<path d="M-66 ${f(GY + d)}H66" stroke="${P.foil}" stroke-width="0.7"/>`).join('');
  return { frame: { seeds: false, spiral: false }, body: land + orbits + star + slips + cords };
}

/** 宝经:三颗切面宝石排成三角(佛、法、僧),轮流亮起;地上一根深埋的城门石柱(因陀罗柱),
 *  四面的风一道道吹过,石柱不动 —— 「看透圣谛的人像城门石柱,四面的风吹不动」。不画人 */
function ratana(P, A) {
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  // 一颗宝石:上面梯形冠部、下面三角亭部,加几条切面线
  const gem = (w) => {
    const t = w * 0.62, h1 = w * 0.42, h2 = w * 0.95;
    return `<path d="M${f(-t)} ${f(-h1)}H${f(t)}L${f(w)} 0L0 ${f(h2)}L${f(-w)} 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.65"/>` +
      `<path d="M${f(-w)} 0H${f(w)}M${f(-t)} ${f(-h1)}L${f(-t * 0.45)} 0L0 ${f(-h1)}L${f(t * 0.45)} 0L${f(t)} ${f(-h1)}M${f(-t * 0.45)} 0L0 ${f(h2)}L${f(t * 0.45)} 0" stroke="${P.faint}" stroke-width="0.45"/>`;
  };
  const R = RADII[3] * 0.62;
  const gems = range(3)
    .map((k) => {
      const a = -Math.PI / 2 + (k * 2 * Math.PI) / 3;
      const x = R * Math.cos(a), y = FY + R * Math.sin(a);
      const lit = A
        ? `<g opacity="0"><circle r="${f(RADII[1])}" stroke="${P.foil}" stroke-width="0.8"/>${glow(9, 0.05 + k * 0.3, 0.12 + k * 0.3, 0.3 + k * 0.3)}</g>`
        : `<circle r="${f(RADII[1])}" stroke="${P.foil}" stroke-width="0.6" opacity="0.6"/>`;
      return `<g transform="translate(${f(x)} ${f(y)})">${lit}${gem(15)}</g>`;
    })
    .join('');
  const ring = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[3])}" stroke="${P.foil}" stroke-width="0.9" stroke-dasharray="3 3"/><circle cx="0" cy="${f(FY)}" r="2.4" fill="${P.foil}" stroke="none"/>`;
  // 城门石柱:立在地上,下半截埋进地里(虚线)
  const px = 0, top = GY - 30;
  const pillar = `<path d="M${f(px - 6)} ${f(GY)}V${f(top + 4)}Q${f(px)} ${f(top - 4)} ${f(px + 6)} ${f(top + 4)}V${f(GY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>` +
    `<path d="M${f(px - 6)} ${f(GY)}V${f(GY + 26)}H${f(px + 6)}V${f(GY)}" stroke="${P.faint}" stroke-width="0.5" stroke-dasharray="2 2"/>` +
    range(5).map((i) => `<path d="M${f(px - 4)} ${f(top + 8 + i * 4.5)}H${f(px + 4)}" stroke="${P.faint}" stroke-width="0.3"/>`).join('');
  // 风:左右各两道弧线,从柱边掠过
  const wind = range(4)
    .map((i) => {
      const side = i % 2 ? 1 : -1;
      const y = top + 6 + Math.floor(i / 2) * 12;
      const d = `M${f(side * 150)} ${f(y)}Q${f(side * 60)} ${f(y - 6)} ${f(side * 14)} ${f(y + 2)}`;
      const anim = A
        ? `<animate attributeName="stroke-dashoffset" values="120;0" dur="${f(3 + i * 0.4)}s" repeatCount="indefinite"/>`
        : '';
      return `<path d="${d}" stroke="${P.ink}" stroke-width="0.5" stroke-dasharray="30 90" stroke-dashoffset="0">${anim}</path>`;
    })
    .join('');
  return { frame: { seeds: false }, body: ground + wind + pillar + ring + gems };
}

/** 卡拉玛经:十支箭头从四面八方指过来(传说、经典、推理、老师……十种「凭这个就信」),都停在虚线环外;
 *  环里一点自己亮起来 —— 「当你们自己知道」。地上四块垫脚石是四种安心。不画人 */
function kalama(P, A) {
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  const R = RADII[2];
  // 十支箭头:上半圈和两侧,避开地面以下;每支从远处指向焦点,箭尖停在环外
  const arrows = range(10)
    .map((i) => {
      const a = Math.PI * (1.08 + (i * 0.84) / 9); // 从左下方绕过头顶到右下方
      const ux = Math.cos(a), uy = Math.sin(a);
      const r0 = RADII[4] + 22 + (i % 2) * 10, r1 = R + 9;
      const x0 = r0 * ux, y0 = FY + r0 * uy, x1 = r1 * ux, y1 = FY + r1 * uy;
      const nx = -uy, ny = ux;
      const head = `M${f(x1 + ux * 7 + nx * 3)} ${f(y1 + uy * 7 + ny * 3)}L${f(x1)} ${f(y1)}L${f(x1 + ux * 7 - nx * 3)} ${f(y1 + uy * 7 - ny * 3)}`;
      const anim = A ? `<animate attributeName="opacity" values="0.25;1;0.25" dur="7s" begin="${f(i * 0.7)}s" repeatCount="indefinite"/>` : '';
      return `<g opacity="${A ? 0.25 : 0.8}"><path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="${P.ink}" stroke-width="0.55" stroke-dasharray="${i % 2 ? '5 3' : '1 0'}"/><path d="${head}" stroke="${P.ink}" stroke-width="0.6"/>${anim}</g>`;
    })
    .join('');
  // 焦点:虚线金环,里面一点自己亮
  const ring = `<circle cx="0" cy="${f(FY)}" r="${f(R)}" stroke="${P.foil}" stroke-width="0.9" stroke-dasharray="3 3"/>`;
  const core = `<circle cx="0" cy="${f(FY)}" r="3.2" fill="${P.foil}" stroke="none"/>` +
    (A ? ripple(P, 0, FY, 4, R - 3, 6, 2, 0.5) : `<circle cx="0" cy="${f(FY)}" r="${f(RADII[0])}" stroke="${P.foil}" stroke-width="0.5" opacity="0.7"/>`);
  // 四块垫脚石
  const stones = range(4)
    .map((i) => {
      const x = -78 + i * 52, w = 15 - (i % 2) * 2;
      return `<path d="M${f(x - w)} ${f(GY)}Q${f(x - w * 0.6)} ${f(GY - 7)} ${f(x)} ${f(GY - 7.5)}Q${f(x + w * 0.7)} ${f(GY - 7)} ${f(x + w)} ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M${f(x - w * 0.5)} ${f(GY + 5)}H${f(x + w * 0.5)}" stroke="${P.faint}" stroke-width="0.4"/>`;
    })
    .join('');
  return { frame: { seeds: false, rays: false }, body: ground + arrows + ring + core + stones };
}

/** 善生经:中间一点向东、南、西、北、上、下伸出六条线,线头各一盏小灯(六方 = 父母、老师、妻儿、朋友、仆工、修行人),
 *  一圈虚线把四方连起来;动的时候六盏灯一盏接一盏亮。不画人 */
function sigalovada(P, A) {
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  const RX = RADII[4], RY = RADII[2] * 0.8;
  const ends = [0.35, 1.92, 3.49, 5.06].map((a) => [RX * Math.cos(a), FY + RY * Math.sin(a)]).concat([[0, FY - RADII[3]], [0, FY + RADII[3]]]);
  const ring = `<ellipse cx="0" cy="${f(FY)}" rx="${f(RX)}" ry="${f(RY)}" stroke="${P.ink}" stroke-width="0.5" stroke-dasharray="3 3"/>`;
  const arms = ends
    .map(([x, y], i) => {
      const anim = A ? `<animate attributeName="opacity" values="0.25;1;1;0.25" keyTimes="0;0.1;0.8;1" dur="9s" begin="${f(i * 1.5)}s" repeatCount="indefinite"/>` : '';
      return `<g opacity="${A ? 0.25 : 0.9}"><path d="M0 ${f(FY)}L${f(x)} ${f(y)}" stroke="${P.foil}" stroke-width="0.7"/><circle cx="${f(x)}" cy="${f(y)}" r="6.5" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/><circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="${P.foil}" stroke="none"/>${anim}</g>`;
    })
    .join('');
  const core = `<circle cx="0" cy="${f(FY)}" r="3.4" fill="${P.ink}" stroke="none"/>`;
  return { frame: { seeds: false, rays: false }, body: ground + ring + arms + core };
}

/** 蛇喻经:一片水,这边的岸低、对面的岸高;一只筏子(五根并排的木头)停在对岸水边,
 *  一点光已经离开筏子走到坡上(法像筏子,过了河就放下);动的时候水纹轻轻晃,那点光一圈圈亮。不画人 */
function alagaddupama(P, A) {
  const water = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(5)
    .map((i) => `<path d="M${f(-140 + i * 20)} ${f(GY + 14 + i * 11)}H${f(40 - i * 8)}" stroke="${P.faint}" stroke-width="${f(0.5 - i * 0.06)}" stroke-dasharray="14 6">${A ? `<animate attributeName="stroke-dashoffset" values="0;20" dur="${6 + i}s" repeatCount="indefinite"/>` : ''}</path>`)
    .join('')}`;
  const near = `<path d="M-170 ${f(GY - 8)}Q-140 ${f(GY - 6)} -122 ${f(GY + 10)}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const far = `<path d="M52 ${f(GY + 40)}L66 ${f(GY + 4)}Q92 ${f(GY - 40)} 170 ${f(FY - 6)}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const raft = `<g transform="translate(54 ${f(GY + 14)}) rotate(-24)">${range(5)
    .map((i) => `<path d="M-22 ${f(i * 3.6 - 7.2)}H22" stroke="${P.foil}" stroke-width="1.6" stroke-linecap="round"/>`)
    .join('')}<path d="M-12 -10V10M12 -10V10" stroke="${P.ink}" stroke-width="0.6"/></g>`;
  const steps = [[78, GY - 8], [92, GY - 26], [106, GY - 44]].map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.1" fill="${P.foil}" stroke="none" opacity="0.7"/>`).join('');
  const lx = 122, ly = FY - 18;
  const core = `<circle cx="${lx}" cy="${f(ly)}" r="3.4" fill="${P.foil}" stroke="none"/>` +
    (A ? ripple(P, lx, ly, 4, RADII[1], 6, 2, 0.5) : `<circle cx="${lx}" cy="${f(ly)}" r="${f(RADII[0])}" stroke="${P.foil}" stroke-width="0.5" opacity="0.7"/>`);
  return { frame: { seeds: false, rays: false, spiral: false }, body: water + near + far + raft + steps + core };
}

/** 回诤论:沙地尽头一叠水纹似的虚线(蜃景),底下的沙纹是实线;一条金色的虚线(一句话)从近处走到它跟前,
 *  停在一点金光上 —— 说「那里没有水」,不是把水弄没,只是让人知道。动的时候虚线水纹轻轻晃。不画人 */
function vigraha(P, A) {
  const sand = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(5)
    .map((i) => `<path d="M${f(-150 + i * 10)} ${f(GY + 16 + i * 13)}Q${f(-60)} ${f(GY + 10 + i * 13)} 0 ${f(GY + 16 + i * 13)}T${f(150 - i * 10)} ${f(GY + 16 + i * 13)}" stroke="${P.faint}" stroke-width="${f(0.55 - i * 0.06)}"/>`)
    .join('')}`;
  const mx = 44;
  const mirage = range(6)
    .map((i) => {
      const w = 70 - Math.abs(i - 2) * 9, y = FY + 8 + i * 7;
      return `<path d="M${f(mx - w)} ${f(y)}H${f(mx + w)}" stroke="${P.ink}" stroke-width="0.6" stroke-dasharray="3 6" opacity="${f(0.85 - i * 0.1)}">${A ? `<animate attributeName="stroke-dashoffset" values="0;9;0" dur="${5 + i}s" repeatCount="indefinite"/>` : ''}</path>`;
    })
    .join('');
  const sx = -118, sy = GY + 70, ex = mx - 22, ey = FY + 34;
  const speech = `<path d="M${sx} ${f(sy)}Q${f((sx + ex) / 2 - 10)} ${f(ey - 6)} ${f(ex)} ${f(ey)}" stroke="${P.foil}" stroke-width="1" stroke-dasharray="7 6" stroke-linecap="round">${A ? `<animate attributeName="stroke-dashoffset" values="26;0" dur="3s" repeatCount="indefinite"/>` : ''}</path>`;
  const from = `<circle cx="${sx}" cy="${f(sy)}" r="3" fill="${P.foil}" stroke="none"/>`;
  const core = `<circle cx="${mx}" cy="${f(FY + 22)}" r="3.2" fill="${P.foil}" stroke="none"/>` +
    (A ? ripple(P, mx, FY + 22, 4, RADII[1], 6, 2, 0.5) : `<circle cx="${mx}" cy="${f(FY + 22)}" r="${f(RADII[0])}" stroke="${P.foil}" stroke-width="0.5" opacity="0.7"/>`);
  return { frame: { seeds: false, rays: false, spiral: false }, body: sand + mirage + speech + from + core };
}

/** 安般念经:迦提月的满月挂在焦点(佛讲这部经的那个满月夜),月外一圈细环慢慢胀开又收回,像一吸一呼;
 *  月下半圈十六颗小点分成四组、每组四颗(十六步,身、受、心、法),一颗接一颗亮起;水面上月亮的倒影几道虚线。不画人 */
function anapanasati(P, A) {
  const water = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 24)} ${f(GY + 12 + i * 10)}H${f(150 - i * 24)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  // 倒影:月亮正下方水里几道越来越短的金色虚线
  const reflect = range(4)
    .map((i) => `<path d="M${f(-26 + i * 5)} ${f(GY + 7 + i * 9)}H${f(26 - i * 5)}" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="4 3" opacity="${f(0.8 - i * 0.15)}"/>`)
    .join('');
  const R = RADII[2];
  const moon = `<circle cx="0" cy="${f(FY)}" r="${f(R)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><circle cx="0" cy="${f(FY)}" r="${f(R - 4)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const ease = 'calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1"';
  const breath = A
    ? `<circle cx="0" cy="${f(FY)}" r="${f(R + 4)}" stroke="${P.foil}" stroke-width="0.5"><animate attributeName="r" values="${f(R + 4)};${f(RADII[3] + 8)};${f(R + 4)}" dur="8s" repeatCount="indefinite" ${ease}/><animate attributeName="opacity" values="0.9;0.25;0.9" dur="8s" repeatCount="indefinite" ${ease}/></circle>`
    : `<circle cx="0" cy="${f(FY)}" r="${f(RADII[3])}" stroke="${P.foil}" stroke-width="0.5" opacity="0.6"/>`;
  // 十六颗点:沿月亮外的一段圆弧(从左下绕过头顶到右下),四组之间留空
  const RR = RADII[4];
  const dots = range(16)
    .map((i) => {
      const g = Math.floor(i / 4), k = i % 4;
      const a = Math.PI * (1.02 + (g * 0.25 + k * 0.05) / 0.9 * 0.96);
      const x = RR * Math.cos(a), y = FY + RR * Math.sin(a);
      const anim = A ? `<animate attributeName="opacity" values="0.2;1;1;0.2" keyTimes="0;0.06;0.9;1" dur="16s" begin="${i}s" repeatCount="indefinite"/>` : '';
      return `<circle cx="${f(x)}" cy="${f(y)}" r="${k === 3 ? 2.2 : 1.5}" fill="${k === 3 ? P.foil : P.ink}" stroke="none" opacity="${A ? 0.2 : 0.85}">${anim}</circle>`;
    })
    .join('');
  return { frame: { seeds: false, rays: false }, body: water + reflect + breath + moon + dots };
}

/** 犀牛角经:草地尽头伏着犀牛的头,一根独角向上弯,角尖正好点在黄金点;角尖外一圈月亮似的金环慢慢亮起。
 *  左右成对的草叶都被风吹弯,只有这根角不动 —— 「像犀牛那根独角一样,一个人走下去」。不画人 */
function rhinoceros(P, A) {
  const Y = (v) => f(GY + v);
  const ground = `<path d="M-170 ${f(GY + 62)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(3)
    .map((i) => `<path d="M${f(-140 + i * 24)} ${f(GY + 74 + i * 11)}H${f(140 - i * 24)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  // 头的侧影(朝左):厚唇、鼻梁上托着角、额头、耳朵、颈上两道皮褶,往右没入画框
  const head = `M170 ${Y(-34)}C140 ${Y(-46)} 112 ${Y(-42)} 92 ${Y(-30)}C78 ${Y(-24)} 64 ${Y(-16)} 50 ${Y(-10)}C38 ${Y(-4)} 26 ${Y(2)} 14 ${Y(-2)}C0 ${Y(-8)} -14 ${Y(-8)} -24 ${Y(2)}C-34 ${Y(12)} -40 ${Y(26)} -36 ${Y(38)}C-32 ${Y(48)} -20 ${Y(50)} -8 ${Y(46)}C10 ${Y(48)} 30 ${Y(56)} 52 ${Y(56)}C66 ${Y(56)} 78 ${Y(60)} 88 ${Y(62)}H170Z`;
  const ear = `M86 ${Y(-28)}C78 ${Y(-46)} 84 ${Y(-62)} 94 ${Y(-68)}C104 ${Y(-58)} 106 ${Y(-44)} 100 ${Y(-33)}Z`;
  const detail = `M-36 ${Y(36)}C-26 ${Y(32)} -14 ${Y(34)} -4 ${Y(40)}M-26 ${Y(14)}C-22 ${Y(10)} -17 ${Y(12)} -18 ${Y(17)}M112 ${Y(-40)}C102 ${Y(-10)} 102 ${Y(26)} 116 ${Y(60)}M134 ${Y(-44)}C122 ${Y(-8)} 124 ${Y(30)} 140 ${Y(61)}M92 ${Y(-62)}C89 ${Y(-52)} 90 ${Y(-42)} 93 ${Y(-34)}`;
  const eye = `<path d="M42 ${Y(12)}C47 ${Y(7)} 55 ${Y(7)} 60 ${Y(12)}C55 ${Y(16)} 47 ${Y(16)} 42 ${Y(12)}Z" stroke="${P.ink}" stroke-width="0.6"/><circle cx="51" cy="${Y(11.5)}" r="2.2" fill="${P.ink}" stroke="none"/>`;
  // 角:根部坐在鼻梁上,向上弯,尖端 = 焦点 (0, FY)
  const horn = `M-25 ${Y(3)}C-28 ${Y(-30)} -20 ${Y(-64)} 0 ${f(FY)}C-4 ${Y(-56)} 0 ${Y(-28)} 13 ${Y(-2)}C2 ${Y(-8)} -14 ${Y(-8)} -25 ${Y(3)}Z`;
  const grain = range(4)
    .map((i) => `M${f(-18 + i * 7)} ${Y(-6)}C${f(-20 + i * 6)} ${Y(-30)} ${f(-14 + i * 3.5)} ${Y(-54)} ${f(-6 + i * 1.2)} ${Y(-72)}`)
    .join('');
  const body = `<path d="${head}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><path d="${ear}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="${detail}" stroke="${P.ink}" stroke-width="0.5"/>${eye}` +
    `<path d="${horn}" fill="${P.paper}" stroke="${P.foil}" stroke-width="1.1"/><path d="${grain}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const R = RADII[2];
  const moon = `<circle cx="0" cy="${f(FY)}" r="${f(R)}" stroke="${P.foil}" stroke-width="0.8">${A ? '<animate attributeName="opacity" values="0.35;1;0.35" dur="9s" repeatCount="indefinite"/>' : ''}</circle><circle cx="0" cy="${f(FY)}" r="2.2" fill="${P.foil}" stroke="none"/>`;
  // 草:两片一对,跟着风弯
  const grass = [-128, -104, -82, -60]
    .map((x, i) => {
      const h = 26 + (i % 3) * 9;
      const sway = A ? `<animateTransform attributeName="transform" type="rotate" values="-3;5;-3" dur="${f(5 + i * 0.6)}s" repeatCount="indefinite"/>` : '';
      return `<g transform="translate(${x} ${f(GY + 62)})"><g>${sway}<path d="M0 0Q2 ${f(-h * 0.6)} 13 ${f(-h)}M0 0Q-3 ${f(-h * 0.5)} 4 ${f(-h * 0.8)}" stroke="${P.ink}" stroke-width="0.55"/></g></g>`;
    })
    .join('');
  return { frame: { seeds: false, rays: false }, body: moon + ground + grass + body };
}

/** 燃烧经:地面上一排六盏火苗(眼、耳、鼻、舌、身、心),一直在晃、在烧;
 *  焦点是第七朵火,慢慢变小、熄掉,只剩一圈金色的环 —— 看清一切在燃烧、不再着迷,火就灭了。不画人 */
function adittapariyaya(P, A) {
  const ground = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 22)} ${f(GY + 12 + i * 11)}H${f(150 - i * 22)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  // 一朵火苗:底部圆、顶上尖,外焰一笔、内焰一笔
  const flame = (h, w) =>
    `<path d="M0 0C${f(-w)} 0 ${f(-w)} ${f(-h * 0.45)} ${f(-w * 0.35)} ${f(-h * 0.7)}C${f(-w * 0.1)} ${f(-h * 0.85)} 0 ${f(-h * 0.92)} 0 ${f(-h)}C0 ${f(-h * 0.92)} ${f(w * 0.1)} ${f(-h * 0.85)} ${f(w * 0.35)} ${f(-h * 0.7)}C${f(w)} ${f(-h * 0.45)} ${f(w)} 0 0 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>` +
    `<path d="M0 ${f(-h * 0.08)}C${f(-w * 0.45)} ${f(-h * 0.08)} ${f(-w * 0.4)} ${f(-h * 0.4)} 0 ${f(-h * 0.6)}C${f(w * 0.4)} ${f(-h * 0.4)} ${f(w * 0.45)} ${f(-h * 0.08)} 0 ${f(-h * 0.08)}Z" stroke="${P.faint}" stroke-width="0.5"/>`;
  const lamps = range(6)
    .map((i) => {
      const x = -125 + i * 50;
      const h = 22 + (i % 3) * 5;
      const flick = A
        ? `<animateTransform attributeName="transform" type="scale" values="1 1;0.92 1.08;1.04 0.95;1 1" dur="${f(2.4 + i * 0.35)}s" repeatCount="indefinite"/>`
        : '';
      const dish = `<path d="M${f(x - 9)} ${f(GY - 4)}Q${f(x)} ${f(GY + 3)} ${f(x + 9)} ${f(GY - 4)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`;
      return `${dish}<g transform="translate(${f(x)} ${f(GY - 5)})"><g>${flame(h, 7)}${flick}</g></g>`;
    })
    .join('');
  // 焦点:一朵大火慢慢缩小、熄掉,又重新来过;外面一圈虚线金环一直不动
  const big = `<g transform="translate(0 ${f(FY + 26)})"><g>${flame(56, 17)}${A ? `<animateTransform attributeName="transform" type="scale" values="1;1;0.2;0.2;1" keyTimes="0;0.35;0.7;0.9;1" dur="11s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.35;0.7;0.9;1" dur="11s" repeatCount="indefinite"/>` : ''}</g></g>`;
  const ring = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[2])}" stroke="${P.foil}" stroke-width="0.9" stroke-dasharray="3 3"/>`;
  return { frame: { seeds: false }, body: ground + lamps + ring + big };
}

/** 庄子·内篇:水面上一只蝴蝶停在焦点,翅膀慢慢开合(庄周梦蝶);高处一只大鸟张着垂天的长翅缓缓滑过(逍遥游的鹏),
 *  水下几道倒影的虚线。不画人 */
function zhuangzi(P, A) {
  const sea = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 24)} ${f(GY + 12 + i * 10)}q8 -3 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  // 大鹏:一道很长的弧形双翼,翼尖细,慢慢从左往右漂一点
  const W = RADII[4] * 1.2;
  const peng = `<g transform="translate(0 ${f(FY - 96)})"><g><path d="M${f(-W)} 6Q${f(-W / 2)} -14 0 0Q${f(W / 2)} -14 ${f(W)} 6" stroke="${P.ink}" stroke-width="0.7"/><path d="M${f(-W * 0.8)} 4Q${f(-W / 2)} -8 0 2Q${f(W / 2)} -8 ${f(W * 0.8)} 4" stroke="${P.faint}" stroke-width="0.45"/><path d="M-4 1L0 6L4 1" stroke="${P.ink}" stroke-width="0.6"/>${A ? `<animateTransform attributeName="transform" type="translate" values="-14 0;14 -4;-14 0" dur="18s" repeatCount="indefinite"/>` : ''}</g></g>`;
  // 蝴蝶:左右各一大一小两片翅,绕身体中线开合(scale x)
  const wing = (sx) =>
    `<path d="M0 0C${f(sx * 10)} -30 ${f(sx * 44)} -34 ${f(sx * 40)} -8C${f(sx * 38)} 4 ${f(sx * 16)} 4 0 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>` +
    `<path d="M0 2C${f(sx * 20)} 4 ${f(sx * 34)} 14 ${f(sx * 24)} 30C${f(sx * 14)} 38 ${f(sx * 4)} 22 0 2Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>` +
    `<circle cx="${f(sx * 26)}" cy="-14" r="4" stroke="${P.foil}" stroke-width="0.8"/>`;
  const flap = A ? `<animateTransform attributeName="transform" type="scale" values="1 1;0.25 1;1 1;1 1" keyTimes="0;0.2;0.4;1" dur="5s" repeatCount="indefinite"/>` : '';
  const body = `<path d="M0 -14V22" stroke="${P.ink}" stroke-width="1.1"/><path d="M0 -14Q-4 -24 -10 -28M0 -14Q4 -24 10 -28" stroke="${P.ink}" stroke-width="0.5"/>`;
  const fly = `<g transform="translate(0 ${f(FY)})"><g>${wing(-1)}${wing(1)}${flap}</g>${body}</g>`;
  // 倒影:水面下一只淡淡的虚线蝴蝶(梦与醒)
  const mirror = `<g transform="translate(0 ${f(GY + 30)}) scale(0.5 -0.5)" stroke-dasharray="2 3" opacity="0.6"><path d="M0 0C-10 -30 -44 -34 -40 -8C-38 4 -16 4 0 0ZM0 0C10 -30 44 -34 40 -8C38 4 16 4 0 0Z" stroke="${P.faint}" stroke-width="0.8"/></g>`;
  const ring = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[3])}" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="2 4"/>`;
  return { frame: { seeds: false }, body: sea + mirror + ring + peng + fly };
}

// ───────────────────────── 新约其余 21 部(书信与启示录) ─────────────────────────

/** 地面:一条地平线 + 两道短排线(和罗马书那张一样) */
const ntGround = (P) =>
  `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/><path d="M-120 ${f(GY + 14)}H120M-84 ${f(GY + 30)}H84" stroke="${P.faint}" stroke-width="0.4"/>`;
/** 缓慢明灭 */
const ntPulse = (A, dur = 4.2, lo = 0.45, begin = 0) =>
  A ? `<animate attributeName="opacity" values="1;${lo};1" dur="${dur}s" begin="${f(begin)}s" repeatCount="indefinite"/>` : '';
/** 虚线流动 */
const ntFlow = (A, to = -14, dur = 2.6) =>
  A ? `<animate attributeName="stroke-dashoffset" values="0;${to}" dur="${dur}s" repeatCount="indefinite"/>` : '';

/** 哥林多前书:一面圆铜镜立在叉形的架子上,镜面里只有几道模糊的虚弧(13:12「现在是对着镜子看,模糊不清」) —— 不画人 */
function corinthians1(P, A) {
  const r = 46;
  const arm = r + 9;
  const neck = GY - 26;
  const stand =
    `<path d="M${-arm} ${f(FY)}C${-arm} ${f(FY + 52)} -26 ${f(neck)} 0 ${f(neck)}C26 ${f(neck)} ${arm} ${f(FY + 52)} ${arm} ${f(FY)}" stroke="${P.ink}" stroke-width="0.85"/>` +
    `<path d="M${-arm} ${f(FY)}H${-r}M${arm} ${f(FY)}H${r}" stroke="${P.ink}" stroke-width="0.7"/>` +
    `<circle cx="${-arm}" cy="${f(FY)}" r="3" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="${arm}" cy="${f(FY)}" r="3" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>` +
    `<path d="M-4 ${f(neck)}V${f(GY - 8)}H4V${f(neck)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>` +
    `<path d="M-36 ${f(GY)}L-25 ${f(GY - 8)}H25L36 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/>`;
  const disc = `<circle cx="0" cy="${f(FY)}" r="${r}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><circle cx="0" cy="${f(FY)}" r="${r - 5}" stroke="${P.ink}" stroke-width="0.5"/>`;
  // 镜里的影子:几道错开的虚弧,看不出是什么
  const blur = [[-10, 8, 22], [8, 14, 15], [-2, 24, 9]]
    .map(([x, y, rr]) => `<path d="M${f(x - rr)} ${f(FY + y)}A${rr} ${rr} 0 0 1 ${f(x + rr)} ${f(FY + y)}" stroke="${P.ink}" stroke-width="0.5" stroke-dasharray="1.5 3.5"/>`)
    .join('');
  const dim = `<path d="M-24 ${f(FY - 8)}Q-2 ${f(FY - 36)} 26 ${f(FY - 12)}" stroke="${P.foil}" stroke-width="0.95" stroke-dasharray="3 4">${ntPulse(A, 5, 0.3)}</path><path d="M-14 ${f(FY - 4)}Q0 ${f(FY - 20)} 16 ${f(FY - 6)}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="2 4"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + stand + disc + blur + dim };
}

/** 哥林多后书:一只瓦罐立在地上,罐身一道裂纹,罐口里金色的光往上散(4:7「这宝贝放在瓦器里」) —— 不画人 */
function corinthians2(P, A) {
  const m = GY - 82;
  const jar = `<path d="M-13 ${f(GY)}C-46 ${f(GY - 8)} -54 ${f(GY - 50)} -24 ${f(GY - 66)}C-17 ${f(GY - 70)} -15 ${f(GY - 75)} -18 ${f(m)}H18C15 ${f(GY - 75)} 17 ${f(GY - 70)} 24 ${f(GY - 66)}C54 ${f(GY - 50)} 46 ${f(GY - 8)} 13 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/>`;
  const bands = `<path d="M-41 ${f(GY - 44)}Q0 ${f(GY - 36)} 41 ${f(GY - 44)}M-44 ${f(GY - 30)}Q0 ${f(GY - 21)} 44 ${f(GY - 30)}M-30 ${f(GY - 9)}Q0 ${f(GY - 4)} 30 ${f(GY - 9)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M22 ${f(GY - 62)}l-6 10l7 8l-5 11l4 9" stroke="${P.ink}" stroke-width="0.5"/>`;
  const mouth = `<ellipse cx="0" cy="${f(m)}" rx="18" ry="4.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><ellipse cx="0" cy="${f(m)}" rx="12" ry="2.4" stroke="${P.foil}" stroke-width="0.7"/>`;
  const rays = range(9)
    .map((i) => {
      const deg = -64 + i * 16;
      const a = (deg * Math.PI) / 180;
      const r0 = 9, r1 = 84 - Math.abs(deg) * 0.55;
      return `<path d="M${f(r0 * Math.sin(a))} ${f(m - r0 * Math.cos(a))}L${f(r1 * Math.sin(a))} ${f(m - r1 * Math.cos(a))}" stroke="${P.foil}" stroke-width="${i === 4 ? 0.95 : 0.7}" stroke-dasharray="5 4">${ntFlow(A, -18, 2.8)}</path>`;
    })
    .join('');
  return { frame: { seeds: false, rays: false }, body: ntGround(P) + rays + jar + bands + mouth };
}

/** 加拉太书:一副从中间断开的木轭立在地上,两边各一个弓,原来拴着的绳断了垂在两边(5:1「不要再被奴役的轭辖制」) —— 不画牲口、不画人 */
function galatians(P, A) {
  const y0 = GY - 60;
  const half = (s) => {
    const beam = `M${s * 6} ${f(y0 - 2)}C${s * 22} ${f(y0 - 22)} ${s * 58} ${f(y0 - 24)} ${s * 94} ${f(y0 - 2)}L${s * 91} ${f(y0 + 16)}C${s * 60} ${f(y0 - 3)} ${s * 28} ${f(y0 - 1)} ${s * 10} ${f(y0 + 23)}L${s * 4} ${f(y0 + 15)}L${s * 11} ${f(y0 + 8)}Z`;
    const grain = `M${s * 16} ${f(y0 - 4)}C${s * 30} ${f(y0 - 17)} ${s * 58} ${f(y0 - 18)} ${s * 86} ${f(y0 - 1)}`;
    const bow = `M${s * 28} ${f(y0 + 2)}V${f(GY - 21)}A21 21 0 0 ${s > 0 ? 0 : 1} ${s * 70} ${f(GY - 21)}V${f(y0)}`;
    const pins = `M${s * 24} ${f(y0 - 18)}H${s * 32}M${s * 66} ${f(y0 - 22)}H${s * 74}`;
    return `<path d="${bow}" stroke="${P.ink}" stroke-width="0.75"/><path d="${beam}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="${grain}" stroke="${P.faint}" stroke-width="0.4"/><path d="${pins}" stroke="${P.ink}" stroke-width="0.6"/>`;
  };
  // 断绳:从梁的两头垂下来,末端散开
  const rope = (s) =>
    `<path d="M${s * 88} ${f(y0 + 3)}C${s * 116} ${f(y0 + 6)} ${s * 126} ${f(y0 + 34)} ${s * 114} ${f(GY - 16)}M${s * 114} ${f(GY - 16)}l${s * -5} 9M${s * 114} ${f(GY - 16)}l${s * 1} 10M${s * 114} ${f(GY - 16)}l${s * 6} 8" stroke="${P.foil}" stroke-width="0.95">${ntPulse(A, 4.6, 0.5, s > 0 ? 0 : 2.3)}</path><path d="M${s * 83} ${f(y0 - 8)}L${s * 86} ${f(y0 + 13)}M${s * 88} ${f(y0 - 5)}L${s * 91} ${f(y0 + 16)}" stroke="${P.foil}" stroke-width="0.7"/>`;
  const snap = range(5)
    .map((i) => {
      const a = ((-150 + i * 30) * Math.PI) / 180;
      return `M${f(10 * Math.cos(a))} ${f(y0 - 6 + 10 * Math.sin(a))}L${f(19 * Math.cos(a))} ${f(y0 - 6 + 19 * Math.sin(a))}`;
    })
    .join('');
  return { frame: { seeds: false }, body: ntGround(P) + half(-1) + half(1) + rope(-1) + rope(1) + `<path d="${snap}" stroke="${P.faint}" stroke-width="0.5"/>` };
}

/** 以弗所书:一堵砖墙从中间拆开一道参差的口子,一条金色的路从近处穿过口子走到地平线,地上几块拆下来的砖(2:14「拆毁了中间隔断的墙」) —— 不画人 */
function ephesians(P, A) {
  const top = GY - 50, bot = GY + 22, rows = 6;
  const h = (bot - top) / rows;
  const gap = [24, 14, 20, 11, 17, 10];
  const side = (s) => {
    let d = `M${s * 170} ${f(top)}`;
    gap.forEach((g, i) => { d += `H${s * g}V${f(top + (i + 1) * h)}`; });
    d += `H${s * 170}`;
    let j = '';
    for (let i = 0; i < rows; i += 1) {
      if (i > 0) j += `M${s * 170} ${f(top + i * h)}H${s * Math.max(gap[i - 1], gap[i])}`;
      for (let x = 156 - (i % 2) * 14; x > gap[i] + 8; x -= 28) j += `M${s * x} ${f(top + i * h)}V${f(top + (i + 1) * h)}`;
    }
    return `<path d="${d}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="${j}" stroke="${P.ink}" stroke-width="0.4"/>`;
  };
  const far = `<path d="M-30 ${f(GY)}H30" stroke="${P.ink}" stroke-width="0.5"/>`;
  const loose = [[-44, bot + 16, 16], [40, bot + 12, -22], [58, bot + 36, 7]]
    .map(([x, y, r]) => `<rect x="${f(x - 10)}" y="${f(y - 4.5)}" width="20" height="9" transform="rotate(${r} ${f(x)} ${f(y)})" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`)
    .join('');
  const fore = `<path d="M-150 ${f(bot + 28)}H-64M70 ${f(bot + 28)}H150M-130 ${f(bot + 58)}H-70M78 ${f(bot + 58)}H130" stroke="${P.faint}" stroke-width="0.4"/>`;
  const road = `<path d="M-66 190L-8 ${f(bot)}L-1.5 ${f(GY)}M66 190L8 ${f(bot)}L1.5 ${f(GY)}" stroke="${P.foil}" stroke-width="0.95"/><path d="M0 188V${f(GY + 4)}" stroke="${P.foil}" stroke-width="0.7" stroke-dasharray="6 5">${ntFlow(A, 22, 3)}</path>`;
  return { frame: { seeds: false }, body: far + side(-1) + side(1) + fore + loose + road };
}

/** 腓立比书:几条跑道收向地平线,尽头立着一根标杆,杆顶一顶叶子编的冠(3:14「向着标杆直跑」) —— 不画人 */
function philippians(P, A) {
  const k = (y) => 0.05 + (0.95 * (y - GY)) / (190 - GY);
  const lanes = [-156, -94, -32, 32, 94, 156]
    .map((x, i) => `<path d="M${x} 190L${f(x * 0.05)} ${f(GY)}" stroke="${i === 0 || i === 5 ? P.ink : P.faint}" stroke-width="${i === 0 || i === 5 ? 0.65 : 0.45}"/>`)
    .join('');
  const bars = [GY + 9, GY + 24, GY + 50, GY + 96]
    .map((y) => `<path d="M${f(-156 * k(y))} ${f(y)}H${f(156 * k(y))}" stroke="${P.faint}" stroke-width="0.4"/>`)
    .join('');
  const run = `<path d="M0 188V${f(GY + 6)}" stroke="${P.ink}" stroke-width="0.6" stroke-dasharray="7 6">${ntFlow(A, 26, 2.4)}</path>`;
  const horizon = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/>`;
  const R = 21;
  const post = `<path d="M-2.2 ${f(GY)}V${f(FY + R + 9)}H2.2V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><path d="M-10 ${f(GY)}L-6 ${f(GY - 6)}H6L10 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M-5 ${f(FY + R + 9)}H5" stroke="${P.ink}" stroke-width="0.7"/>`;
  const leaves = range(16)
    .map((i) => {
      const deg = -62 + (i * 304) / 15;
      const a = (deg * Math.PI) / 180;
      const tilt = deg + (deg < 90 ? 180 : 0) + (i % 2 ? 26 : -26) * (deg < 90 ? -1 : 1);
      return `<path d="M0 -8C3.6 -3.4 3.6 3.4 0 8C-3.6 3.4 -3.6 -3.4 0 -8Z" transform="translate(${f(R * Math.cos(a))} ${f(FY + R * Math.sin(a))}) rotate(${f(tilt)})" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/>`;
    })
    .join('');
  const wreath = `<g>${ntPulse(A, 5, 0.6)}<circle cx="0" cy="${f(FY)}" r="${R}" stroke="${P.foil}" stroke-width="0.5"/>${leaves}<path d="M0 ${f(FY + R)}l-5 9M0 ${f(FY + R)}l5 9" stroke="${P.foil}" stroke-width="0.7"/></g>`;
  return { frame: { seeds: false }, body: lanes + bars + run + horizon + post + wreath };
}

/** 歌罗西书:层层同心的环(天球),一组斜着的经线和一根轴,正中一个金点(1:17「万有靠他而立」) */
function colossians(P, A) {
  const R = 92;
  const rings = [[R, 0.85], [70, 0.6], [48, 0.55], [27, 0.5]]
    .map(([r, w]) => `<circle cx="0" cy="${f(FY)}" r="${r}" stroke="${P.ink}" stroke-width="${w}"/>`)
    .join('');
  const merid = `<g transform="rotate(-23 0 ${f(FY)})">${[0.3, 0.62, 0.88].map((q, i) => `<ellipse cx="0" cy="${f(FY)}" rx="${f(R * q)}" ry="${R}" stroke="${i === 1 ? P.ink : P.faint}" stroke-width="0.45"/>`).join('')}<ellipse cx="0" cy="${f(FY)}" rx="${R}" ry="${f(R * 0.2)}" stroke="${P.ink}" stroke-width="0.5"/><path d="M0 ${f(FY - R - 14)}V${f(FY + R + 14)}" stroke="${P.ink}" stroke-width="0.55" stroke-dasharray="1 3"/><circle cx="0" cy="${f(FY - R - 14)}" r="2.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/><circle cx="0" cy="${f(FY + R + 14)}" r="2.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/></g>`;
  const core = `<circle cx="0" cy="${f(FY)}" r="10" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9">${ntPulse(A, 4.8, 0.35)}</circle><circle cx="0" cy="${f(FY)}" r="3.6" fill="${P.foil}" stroke="none"/>`;
  return { frame: { seeds: false, rays: false, spiral: false }, body: rings + merid + core };
}

/** 帖撒罗尼迦前书:一支长号角斜着指向天上,号口几道金色的声波,天上几道云的弧线(4:16「上帝的号角吹响」) —— 不画人 */
function thessalonians1(P, A) {
  const tube = `<path d="M4 -1.7L150 -3.4C166 -4.6 178 -10 188 -23L188 23C178 10 166 4.6 150 3.4L4 1.7Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><ellipse cx="188" cy="0" rx="4.5" ry="23" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M4 -3.6L-3 -5V5L4 3.6Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M52 -4.6V4.6M57 -4.7V4.7M118 -5.4V5.4M123 -5.5V5.5" stroke="${P.ink}" stroke-width="0.6"/>`;
  const waves = [36, 50, 64]
    .map((r, i) => {
      const a = (30 * Math.PI) / 180;
      return `<path d="M${f(188 + r * Math.cos(a))} ${f(-r * Math.sin(a))}A${r} ${r} 0 0 1 ${f(188 + r * Math.cos(a))} ${f(r * Math.sin(a))}" stroke="${P.foil}" stroke-width="${f(0.95 - i * 0.15)}">${ntPulse(A, 3, 0.2, i * 0.5)}</path>`;
    })
    .join('');
  const horn = `<g transform="translate(-104 ${f(GY - 8)}) rotate(-37)">${tube}${waves}</g>`;
  const clouds = `<path d="M-128 -84a12 12 0 0 1 22 -6a16 16 0 0 1 30 -2a11 11 0 0 1 20 8M74 4a10 10 0 0 1 18 -5a13 13 0 0 1 24 0a9 9 0 0 1 16 7M-44 -132a9 9 0 0 1 16 -4a12 12 0 0 1 22 0a9 9 0 0 1 15 6" stroke="${P.ink}" stroke-width="0.6"/><path d="M-116 -72h52M84 14h44M-36 -122h40" stroke="${P.faint}" stroke-width="0.4"/>`;
  return { frame: { seeds: false, rays: false }, body: ntGround(P) + clouds + horn };
}

/** 帖撒罗尼迦后书:一张信纸的末尾,最后一行是金色的签名线,一支芦苇笔斜搁在签名尽头(3:17「我保罗亲笔问安」) —— 不画手 */
function thessalonians2(P, A) {
  const top = FY - 46, bot = GY + 6;
  const sheet = `<path d="M-74 ${f(top)}H48L62 ${f(top + 14)}V${f(bot)}H-74Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M48 ${f(top)}V${f(top + 14)}H62" stroke="${P.ink}" stroke-width="0.5"/>`;
  const lines = range(7)
    .map((i) => `M-58 ${f(top + 22 + i * 13)}H${f(46 - ((i * 29) % 22))}`)
    .join('');
  const sy = bot - 20;
  const sign = `<path d="M-52 ${f(sy)}c6 -13 10 -13 12 0s8 11 12 0s8 -13 13 -1c5 8 12 6 20 -3q6 -7 14 -3" stroke="${P.foil}" stroke-width="0.95">${ntPulse(A, 4.4, 0.4)}</path>`;
  const pen = `<g transform="translate(20 ${f(sy - 7)}) rotate(-56)"><path d="M0 0L11 -3.4H132L127 3.4H11Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M0 0H9M52 -3.4V3.4M55 -3.4V3.4M98 -3.4V3.4M101 -3.4V3.4" stroke="${P.ink}" stroke-width="0.5"/><path d="M14 -1H124" stroke="${P.faint}" stroke-width="0.4"/></g>`;
  return { frame: { seeds: false }, body: ntGround(P) + `<g transform="rotate(-5)">${sheet}<path d="${lines}" stroke="${P.faint}" stroke-width="0.5"/>${sign}${pen}</g>` };
}

/** 提摩太前书:一根带凹槽的立柱立在层层基座上,地面以下是砌好的根基,柱顶托着一条金色的横梁(3:15「真理的柱石和根基」) */
function timothy1(P, A) {
  const cap = FY + 2, st = FY + 13, sb = GY - 17;
  const footing = `<path d="M-56 ${f(GY)}V${f(GY + 26)}H56V${f(GY)}M-56 ${f(GY + 13)}H56M-20 ${f(GY)}V${f(GY + 13)}M20 ${f(GY)}V${f(GY + 13)}M-38 ${f(GY + 13)}V${f(GY + 26)}M0 ${f(GY + 13)}V${f(GY + 26)}M38 ${f(GY + 13)}V${f(GY + 26)}" stroke="${P.ink}" stroke-width="0.5" stroke-dasharray="2 2.5"/>`;
  const base = `<path d="M-36 ${f(GY)}H36V${f(GY - 6)}H-36Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><path d="M-28 ${f(GY - 6)}H28V${f(GY - 11)}H-28Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M-20 ${f(GY - 11)}Q-24 ${f(GY - 14)} -20 ${f(sb)}H20Q24 ${f(GY - 14)} 20 ${f(GY - 11)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const shaft = `<path d="M-16 ${f(sb)}L-13 ${f(st)}H13L16 ${f(sb)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="${[-0.66, -0.33, 0, 0.33, 0.66].map((q) => `M${f(16 * q)} ${f(sb - 2)}L${f(13 * q)} ${f(st + 2)}`).join('')}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const capital = `<path d="M-13 ${f(st)}H13L22 ${f(cap + 4)}V${f(cap)}H-22V${f(cap + 4)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><circle cx="-22" cy="${f(cap + 6)}" r="4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="22" cy="${f(cap + 6)}" r="4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="-22" cy="${f(cap + 6)}" r="1.4" stroke="${P.ink}" stroke-width="0.4"/><circle cx="22" cy="${f(cap + 6)}" r="1.4" stroke="${P.ink}" stroke-width="0.4"/>`;
  const beam = `<path d="M-88 ${f(cap - 17)}H88l-4 6l4 5l-4 6H-88l4 -6l-4 -5l4 -6Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95">${ntPulse(A, 5, 0.5)}</path><path d="M-80 ${f(cap - 5.5)}H80" stroke="${P.foil}" stroke-width="0.45"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + footing + base + shaft + capital + beam };
}

/** 提摩太后书:三卷卷起的书叠在一起,前面一张摊开的皮卷,旁边一顶金色的冠(4:13「把书卷带来,特别是那些皮卷」、4:8「公义的冠冕」) —— 不画人 */
function timothy2(P, A) {
  const roll = (x, y, L, r) =>
    `<path d="M${x} ${f(y - r)}H${x + L}A${f(r * 0.42)} ${r} 0 0 1 ${x + L} ${f(y + r)}H${x}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><ellipse cx="${x}" cy="${f(y)}" rx="${f(r * 0.42)}" ry="${r}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><ellipse cx="${x}" cy="${f(y)}" rx="${f(r * 0.24)}" ry="${f(r * 0.58)}" stroke="${P.ink}" stroke-width="0.4"/><path d="M${f(x + L * 0.46)} ${f(y - r)}V${f(y + r)}M${f(x + L * 0.52)} ${f(y - r)}V${f(y + r)}" stroke="${P.faint}" stroke-width="0.5"/>`;
  const pile = roll(-96, GY - 17, 74, 10) + roll(-112, GY - 10, 78, 10) + roll(-102, GY - 30, 74, 10);
  const skin = `<path d="M-46 ${f(GY + 17)}C-26 ${f(GY + 11)} 12 ${f(GY + 15)} 44 ${f(GY + 10)}L62 ${f(GY + 46)}C34 ${f(GY + 51)} -6 ${f(GY + 47)} -30 ${f(GY + 56)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><path d="M-46 ${f(GY + 17)}c-7 1 -8 9 -2 10c4 0 5 -5 2 -6" stroke="${P.ink}" stroke-width="0.55"/><path d="${range(4).map((i) => { const t = (i + 1) / 5; return `M${f(-36 + 16 * t)} ${f(GY + 17 + 38 * t)}Q${f(4 + 18 * t)} ${f(GY + 10 + 37 * t)} ${f(38 + 18 * t)} ${f(GY + 11 + 36 * t)}`; }).join('')}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const cx = 96, by = GY - 5, ty = GY - 17;
  const crown = `<g>${ntPulse(A, 4.6, 0.5)}<path d="M${cx - 26} ${f(ty)}L${cx - 20} ${f(ty - 25)}L${cx - 13} ${f(ty - 5)}L${cx - 6.5} ${f(ty - 28)}L${cx} ${f(ty - 6)}L${cx + 6.5} ${f(ty - 28)}L${cx + 13} ${f(ty - 5)}L${cx + 20} ${f(ty - 25)}L${cx + 26} ${f(ty)}V${f(by)}A26 6 0 0 1 ${cx - 26} ${f(by)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${cx - 26} ${f(ty)}A26 6 0 0 0 ${cx + 26} ${f(ty)}" stroke="${P.foil}" stroke-width="0.7"/>${[-20, -6.5, 6.5, 20].map((d, i) => `<circle cx="${cx + d}" cy="${f(ty - (i === 0 || i === 3 ? 27.5 : 30.5))}" r="1.8" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/>`).join('')}</g>`;
  return { frame: { seeds: false }, body: ntGround(P) + pile + skin + crown };
}

/** 提多书:海面上的一座岛,用一层层等高线叠起来,近处岸上一盏小灯(1:5「我把你留在克里特」) —— 不画人 */
function titus(P, A) {
  const cx = -6, cy = GY + 16;
  const blob = (R, dy, k) => {
    const pts = range(60).map((i) => {
      const a = (i / 60) * Math.PI * 2;
      const r = R * (1 + 0.15 * Math.sin(2 * a + 0.6 + k * 0.7) + 0.09 * Math.sin(3 * a + 1.7 + k) + 0.05 * Math.sin(5 * a + k * 2));
      return `${f(cx + k * 5 + r * Math.cos(a))} ${f(cy - dy + r * Math.sin(a) * 0.4)}`;
    });
    return `M${pts.join('L')}Z`;
  };
  const sea = range(9)
    .map((i) => {
      const y = GY - 30 + i * 14;
      return range(8).map((j) => `M${f(-164 + j * 44 + (i % 2) * 22)} ${f(y)}q5 -3 10 0t10 0`).join('');
    })
    .join('');
  const levels = [[100, 0, 0], [74, 13, 1], [50, 28, 2], [29, 44, 3], [12, 58, 4]]
    .map(([R, dy, k]) => `<path d="${blob(R, dy, k)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="${f(0.85 - k * 0.09)}"/>`)
    .join('');
  const lx = 44, ly = cy + 20;
  const lamp = `<circle cx="${lx}" cy="${f(ly - 9)}" r="13" stroke="${P.foil}" stroke-width="0.45" stroke-dasharray="2 4"/>${A ? ripple(P, lx, ly - 9, 6, 26, 5, 2, 0.5) : ''}${oilLamp(P, lx, ly, 0.5, P.ink)}${flame(P, lx, ly - 2, 14, P.foil, 0.9)}`;
  return { frame: { seeds: false, rays: false }, body: `<path d="${sea}" stroke="${P.faint}" stroke-width="0.45"/>` + levels + lamp };
}

/** 腓利门书:一封折起来的小信靠在地上,原来捆着它的绳结已经解开,金色的绳松松地绕了一圈(一封为逃走的奴仆求情的短信) —— 不画人 */
function philemon(P, A) {
  const top = GY - 80, bot = GY - 3;
  const letter = `<path d="M-62 ${f(top)}H62V${f(bot)}H-62Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M-62 ${f(top)}L0 ${f(top + 42)}L62 ${f(top)}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-62 ${f(bot)}L-16 ${f(top + 31)}M62 ${f(bot)}L16 ${f(top + 31)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const cord = `<path d="M-104 ${f(GY - 8)}C-84 ${f(GY - 34)} -40 ${f(GY - 30)} -12 ${f(GY - 56)}C6 ${f(GY - 74)} 34 ${f(FY + 2)} 18 ${f(FY - 16)}C4 ${f(FY - 32)} -26 ${f(FY - 20)} -16 ${f(FY + 2)}C-6 ${f(FY + 24)} 34 ${f(GY - 66)} 58 ${f(GY - 46)}C78 ${f(GY - 30)} 92 ${f(GY - 30)} 110 ${f(GY - 10)}" stroke="${P.foil}" stroke-width="0.95" stroke-dasharray="${A ? '9 3' : 'none'}">${ntFlow(A, -24, 5)}</path><path d="M-104 ${f(GY - 8)}l-7 4M-104 ${f(GY - 8)}l-3 7M110 ${f(GY - 10)}l7 3M110 ${f(GY - 10)}l3 7" stroke="${P.foil}" stroke-width="0.6"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + `<g transform="rotate(-5 0 ${f(GY)})">${letter}</g>` + cord };
}

/** 希伯来书:挂在横杆上的幔子,一边撕开拉到旁边,露出后面一个带抬杠的方柜的金色轮廓(10:20「穿过幔子」) —— 不画人 */
function hebrews(P, A) {
  const top = -116;
  const rod = `<path d="M-120 ${top}H120" stroke="${P.ink}" stroke-width="0.95"/><circle cx="-123" cy="${top}" r="3.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><circle cx="123" cy="${top}" r="3.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  // 左边:垂到地的半幅,内侧是撕开的毛边
  const n = Math.round((GY - top - 3) / 13);
  const step = (GY - top - 3) / n;
  let tear = '';
  for (let i = 1; i <= n; i += 1) tear += `L${f(-30 + (i % 2 ? 3.5 : -2.5) * (i === n ? 0 : 1))} ${f(top + 3 + i * step)}`;
  const left = `<path d="M-110 ${top + 3}H-30${tear}q-6.6 5 -13.2 0t-13.2 0t-13.2 0t-13.2 0t-13.2 0t-14 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="${[-97, -84, -71, -58, -45].map((x, i) => `M${x} ${top + 3}Q${x + (i % 2 ? 3 : -3)} ${f((top + GY) / 2)} ${x} ${f(GY - 2)}`).join('')}" stroke="${P.faint}" stroke-width="0.45"/>`;
  // 右边:拉开、在腰上束住的半幅
  const ty = GY - 60;
  const right = `<path d="M34 ${top + 3}H110V${f(GY)}H82C83 ${f(GY - 24)} 85 ${f(GY - 44)} 88 ${f(ty)}C70 ${f(ty - 34)} 44 ${top + 54} 34 ${top + 3}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M52 ${top + 3}C58 ${top + 56} 80 ${f(ty - 30)} 93 ${f(ty)}M70 ${top + 3}C74 ${top + 52} 90 ${f(ty - 30)} 98 ${f(ty)}M88 ${top + 3}C90 ${top + 50} 98 ${f(ty - 30)} 103 ${f(ty)}M91 ${f(ty + 6)}V${f(GY - 2)}M98 ${f(ty + 6)}V${f(GY - 2)}M104 ${f(ty + 6)}V${f(GY - 2)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M86 ${f(ty)}H110M86 ${f(ty + 5)}H110" stroke="${P.ink}" stroke-width="0.6"/>`;
  const hooks = [-104, -90, -76, -62, -48, -34, 40, 54, 68, 82, 96, 108].map((x) => `<circle cx="${x}" cy="${top}" r="2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.45"/>`).join('');
  const ax = 16;
  const ark = `<g>${ntPulse(A, 5, 0.45)}<path d="M${ax - 25} ${f(GY - 34)}H${ax + 25}V${f(GY - 4)}H${ax - 25}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${ax - 28} ${f(GY - 39)}H${ax + 28}V${f(GY - 34)}H${ax - 28}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/><path d="M${ax - 21} ${f(GY - 4)}V${f(GY)}M${ax + 21} ${f(GY - 4)}V${f(GY)}M${ax - 40} ${f(GY - 17)}H${ax + 40}" stroke="${P.foil}" stroke-width="0.8"/><circle cx="${ax - 19}" cy="${f(GY - 17)}" r="2.8" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/><circle cx="${ax + 19}" cy="${f(GY - 17)}" r="2.8" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/></g>`;
  const beyond = `<path d="${[-14, 0, 14].map((d) => `M${ax + d} ${f(GY - 46)}L${f(ax + d * 2.1)} ${f(FY + 6)}`).join('')}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="2 4"/>`;
  return { frame: { seeds: false, rays: false }, body: ntGround(P) + beyond + ark + left + right + rod + hooks };
}

/** 雅各书:船尾的一只舵 —— 长长的舵柄、舵杆和水线下面一片金色的舵叶,旁边是大得多的船身(3:4「船虽然大,只用小小的舵」) —— 不画人 */
function james(P, A) {
  const hull = `<path d="M0 -70C-50 -62 -112 -64 -175 -78V${f(GY + 14)}C-110 ${f(GY + 56)} -44 ${f(GY + 84)} 0 ${f(GY + 84)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M0 -44C-52 -38 -112 -40 -170 -52M0 -14C-54 -8 -114 -10 -170 -22M0 ${f(GY + 30)}C-50 ${f(GY + 30)} -112 ${f(GY + 14)} -170 ${f(GY - 10)}M0 ${f(GY + 58)}C-44 ${f(GY + 58)} -100 ${f(GY + 40)} -150 ${f(GY + 12)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const stock = `<path d="M4 -98H13V${f(GY + 88)}H4Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><rect x="-3" y="-30" width="18" height="5" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/><rect x="-3" y="${f(GY + 36)}" width="18" height="5" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`;
  const blade = `<path d="M13 ${f(GY - 14)}L46 ${f(GY - 2)}C64 ${f(GY + 30)} 64 ${f(GY + 62)} 54 ${f(GY + 88)}H13Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95">${ntPulse(A, 5, 0.55)}</path><path d="M13 ${f(GY + 14)}H55M13 ${f(GY + 40)}H61M13 ${f(GY + 66)}H59" stroke="${P.foil}" stroke-width="0.45"/>`;
  const tiller = `<path d="M13 -91L-96 -103A4.2 4.2 0 0 1 -95 -111.4L13 -99Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M4 -106H13V-88H4Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const wave = (y, x0, nseg) => `M${x0} ${f(y)}q7 -5 14 0${'t14 0'.repeat(nseg - 1)}`;
  const water = `<path d="${wave(GY, -168, 24)}" stroke="${P.ink}" stroke-width="0.65"/><path d="${wave(GY + 18, 70, 6)}${wave(GY + 36, 84, 4)}${wave(GY - 14, 60, 7)}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="20 8">${ntFlow(A, -28, 4)}</path>`;
  return { frame: { seeds: false }, body: hull + stock + blade + tiller + water };
}

/** 彼得前书:一块金色的大房角石,上面一层层垒起几块小石头,像一堵正在砌的墙(2:5–7「活石」「房角石」) —— 不画人 */
function peter1(P, A) {
  const box = (x, y, w, h, dx, dy, stroke, sw) =>
    `<path d="M${x} ${f(y - h)}l${dx} ${dy}h${w}l${-dx} ${-dy}Z" fill="${P.paper}" stroke="${stroke}" stroke-width="${sw}"/><path d="M${x + w} ${f(y)}l${dx} ${dy}v${-h}l${-dx} ${-dy}Z" fill="${P.paper}" stroke="${stroke}" stroke-width="${sw}"/><path d="M${x} ${f(y)}h${w}v${-h}h${-w}Z" fill="${P.paper}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const X = -66, H = 50;
  const corner = `<g>${ntPulse(A, 5.2, 0.6)}${box(X, GY, 96, H, 34, -17, P.foil, 0.95)}</g>`;
  const chisel = range(15)
    .map((i) => `M${X + 12 + (i % 5) * 18 + (Math.floor(i / 5) % 2) * 6} ${f(GY - 10 - Math.floor(i / 5) * 14)}l4 -4`)
    .join('');
  const small = [
    [X, GY - H, 30, 17], [X + 32, GY - H, 36, 17], [X + 70, GY - H, 26, 17],
    [X, GY - H - 17, 42, 16], [X + 44, GY - H - 17, 30, 16],
    [X, GY - H - 33, 28, 15],
  ]
    .map(([x, y, w, h]) => box(x, y, w, h, 11, -5.5, P.ink, 0.7))
    .join('');
  return { frame: { seeds: false }, body: ntGround(P) + corner + `<path d="${chisel}" stroke="${P.faint}" stroke-width="0.5"/>` + small };
}

/** 彼得后书:天快亮的地平线(几道刚冒头的弧),上方焦点处一颗四芒的晨星,暗的地上一盏小灯(1:19「像灯照在暗处,直到天亮、晨星升起」) —— 不画人 */
function peter2(P, A) {
  const dawn = [26, 46, 70, 100]
    .map((r, i) => `<path d="M${-r} ${f(GY)}A${r} ${r} 0 0 1 ${r} ${f(GY)}" stroke="${i === 0 ? P.ink : P.faint}" stroke-width="${i === 0 ? 0.6 : 0.45}" stroke-dasharray="${i === 0 ? 'none' : '2 5'}"/>`)
    .join('');
  const hills = `<path d="M-170 ${f(GY)}V${f(GY - 10)}C-140 ${f(GY - 24)} -110 ${f(GY - 20)} -86 ${f(GY - 8)}C-74 ${f(GY - 2)} -64 ${f(GY)} -52 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M170 ${f(GY)}V${f(GY - 16)}C144 ${f(GY - 30)} 118 ${f(GY - 16)} 98 ${f(GY - 8)}C84 ${f(GY - 2)} 74 ${f(GY)} 62 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const pt = (x, y) => `${f(x)} ${f(FY + y)}`;
  const star = `<g>${ntPulse(A, 3.6, 0.45)}<path d="M${pt(0, -30)}L${pt(3.2, -3.2)}L${pt(17, 0)}L${pt(3.2, 3.2)}L${pt(0, 30)}L${pt(-3.2, 3.2)}L${pt(-17, 0)}L${pt(-3.2, -3.2)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${pt(7, -7)}L${pt(13, -13)}M${pt(-7, -7)}L${pt(-13, -13)}M${pt(7, 7)}L${pt(13, 13)}M${pt(-7, 7)}L${pt(-13, 13)}" stroke="${P.foil}" stroke-width="0.6"/></g>`;
  const lx = -74, ly = GY + 30;
  const lamp = `<circle cx="${lx}" cy="${f(ly - 4)}" r="27" fill="${P.paper}" stroke="${P.faint}" stroke-width="0.45" stroke-dasharray="2 4"/>${oilLamp(P, lx, ly, 0.72, P.ink)}${flame(P, lx, ly - 3, 15, P.ink, 0.65)}`;
  return { frame: { seeds: false }, body: dawn + earth(P) + hills + lamp + star };
}

/** 约翰一书:一个圆,左半排满密线(暗),右半空白(光),中间一道金色的分界线(1:5「上帝是光,在他里面毫无黑暗」) */
function john1(P, A) {
  const r = 72, cy = GY - 80;
  const hatch = range(40)
    .map((i) => -r + 2.5 + i * 1.7 + i * i * 0.045)
    .filter((x) => x < -2.5)
    .map((x) => { const h = Math.sqrt(r * r - x * x); return `M${f(x)} ${f(cy - h)}V${f(cy + h)}`; })
    .join('');
  const disc = `<circle cx="0" cy="${f(cy)}" r="${r}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="${hatch}" stroke="${P.ink}" stroke-width="0.5"/>`;
  const glowArcs = [14, 30, 48].map((x) => { const h = Math.sqrt(r * r - x * x) * 0.5; return `M${x} ${f(cy - h)}V${f(cy + h)}`; }).join('');
  const edge = `<path d="M0 ${f(cy - r - 18)}V${f(cy + r + 14)}" stroke="${P.foil}" stroke-width="0.95" stroke-dasharray="${A ? '8 3' : 'none'}">${ntFlow(A, -22, 3.2)}</path><circle cx="0" cy="${f(cy - r - 18)}" r="2.2" fill="${P.foil}" stroke="none"/>`;
  return { frame: { seeds: false, rays: false, spiral: false }, body: ntGround(P) + disc + `<path d="${glowArcs}" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="1 5"/>` + edge };
}

/** 约翰二书:一只墨水瓶(瓶里的墨面是金线),拔下的塞子放在一旁,前面一张只写了两行的小纸(第 12 节「我不愿意用纸墨写」) —— 不画人 */
function john2(P, A) {
  const body = `<path d="M-20 ${f(GY)}C-25 ${f(GY)} -27 ${f(GY - 4)} -27 ${f(GY - 10)}V${f(GY - 52)}C-27 ${f(GY - 66)} -5 ${f(GY - 66)} -3 ${f(GY - 78)}V${f(GY - 92)}H23V${f(GY - 78)}C25 ${f(GY - 66)} 47 ${f(GY - 66)} 47 ${f(GY - 52)}V${f(GY - 10)}C47 ${f(GY - 4)} 45 ${f(GY)} 40 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M-7 ${f(GY - 99)}H27V${f(GY - 92)}H-7Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><path d="M-20 ${f(GY - 50)}V${f(GY - 46)}M41 ${f(GY - 56)}C42 ${f(GY - 60)} 38 ${f(GY - 62)} 30 ${f(GY - 64)}" stroke="${P.faint}" stroke-width="0.5"/>`;
  const ink = `<path d="${range(6).map((i) => `M${f(-23 + (i === 5 ? 3 : 0))} ${f(GY - 33 + i * 6)}H${f(43 - (i === 5 ? 3 : 0))}`).join('')}" stroke="${P.ink}" stroke-width="0.5"/><ellipse cx="10" cy="${f(GY - 41)}" rx="37" ry="4.6" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95">${ntPulse(A, 4.4, 0.45)}</ellipse>`;
  const cork = `<path d="M70 ${f(GY)}L73 ${f(GY - 13)}H89L92 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M72 ${f(GY - 6)}H90" stroke="${P.faint}" stroke-width="0.45"/>`;
  const sheet = `<path d="M-122 ${f(GY + 14)}L-46 ${f(GY + 8)}L-28 ${f(GY + 50)}L-112 ${f(GY + 58)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-110 ${f(GY + 22)}L-56 ${f(GY + 17.5)}M-108 ${f(GY + 30)}L-76 ${f(GY + 27.4)}" stroke="${P.ink}" stroke-width="0.5"/><path d="M-106 ${f(GY + 38)}L-42 ${f(GY + 32.6)}M-104 ${f(GY + 46)}L-38 ${f(GY + 40.4)}" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="1 4"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + body + ink + cork + sheet };
}

/** 约翰三书:一面墙上一扇半开的门,门缝里透出金色的光,光落在门前一条弯弯的小路上(第 5–8 节:接待出外的弟兄) —— 不画人 */
function john3(P, A) {
  const top = FY - 24;
  const wall = `<path d="M-112 ${f(GY)}V${f(top - 26)}H112V${f(GY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M-124 ${f(top - 26)}H124M-118 ${f(top - 32)}H118" stroke="${P.ink}" stroke-width="0.6"/><path d="${range(5).map((i) => `M-106 ${f(top - 6 + i * 24)}H-48M48 ${f(top - 6 + i * 24)}H106`).join('')}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const jamb = `<path d="M-38 ${f(GY)}V${f(top)}H38V${f(GY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M-46 ${f(GY)}H46V${f(GY + 5)}H-46Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.65"/>`;
  const light = `<g>${ntPulse(A, 4.6, 0.5)}<path d="M4 ${f(top + 7)}H31V${f(GY)}H4Z" stroke="${P.foil}" stroke-width="0.95"/><path d="M11 ${f(top + 12)}V${f(GY - 4)}M18 ${f(top + 12)}V${f(GY - 4)}M25 ${f(top + 12)}V${f(GY - 4)}" stroke="${P.foil}" stroke-width="0.45"/><path d="M8 ${f(GY + 10)}L-34 180M15 ${f(GY + 10)}L-4 184M22 ${f(GY + 10)}L26 184M28 ${f(GY + 10)}L54 180" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="5 5"/></g>`;
  const leaf = `<path d="M-31 ${f(top + 7)}L4 ${f(top + 18)}V${f(GY + 13)}L-31 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M-25 ${f(top + 16)}L-2 ${f(top + 24)}V${f(FY + 44)}L-25 ${f(FY + 40)}ZM-25 ${f(FY + 48)}L-2 ${f(FY + 53)}V${f(GY + 5)}L-25 ${f(GY - 6)}Z" stroke="${P.faint}" stroke-width="0.45"/><circle cx="-1" cy="${f(FY + 48)}" r="2.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`;
  const path = `<path d="M-74 190C-58 ${f(GY + 96)} -6 ${f(GY + 62)} 3 ${f(GY + 14)}M70 190C78 ${f(GY + 100)} 60 ${f(GY + 40)} 36 ${f(GY + 6)}" stroke="${P.ink}" stroke-width="0.65"/>`;
  const ground = `<path d="M-170 ${f(GY)}H-112M112 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/><path d="M-150 ${f(GY + 22)}H-40M62 ${f(GY + 22)}H150M-140 ${f(GY + 52)}H-62M84 ${f(GY + 52)}H140" stroke="${P.faint}" stroke-width="0.4"/>`;
  return { frame: { seeds: false }, body: wall + jamb + ground + path + light + leaf };
}

/** 犹大书:几朵空空的、没有雨的云被风吹着走,下面几颗拖着尾巴、各飞各的星,底下是翻腾的浪(第 12–13 节「没有雨的云」「流荡的星」) —— 不画人 */
function jude(P, A) {
  const cloud = (x, y, s, stroke, w) =>
    `<path d="M${f(x - 35 * s)} ${f(y)}a${f(12 * s)} ${f(12 * s)} 0 0 1 ${f(10 * s)} ${f(-20 * s)}a${f(17 * s)} ${f(17 * s)} 0 0 1 ${f(30 * s)} ${f(-8 * s)}a${f(14 * s)} ${f(14 * s)} 0 0 1 ${f(24 * s)} ${f(6 * s)}a${f(12 * s)} ${f(12 * s)} 0 0 1 ${f(6 * s)} ${f(22 * s)}Z" fill="${P.paper}" stroke="${stroke}" stroke-width="${w}"/><path d="M${f(x - 12 * s)} ${f(y - 8 * s)}a${f(10 * s)} ${f(10 * s)} 0 0 1 ${f(16 * s)} ${f(-4 * s)}M${f(x + 44 * s)} ${f(y - 6 * s)}h${f(16 * s)}M${f(x + 40 * s)} ${f(y - 13 * s)}h${f(10 * s)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const clouds = cloud(-8, -112, 0.9, P.ink, 0.6) + cloud(-84, -74, 1.2, P.ink, 0.75) + cloud(66, -66, 1.35, P.ink, 0.75);
  const star = (x, y) => `<path d="M${x} ${y - 7}L${x + 1.8} ${y - 1.8}L${x + 7} ${y}L${x + 1.8} ${y + 1.8}L${x} ${y + 7}L${x - 1.8} ${y + 1.8}L${x - 7} ${y}L${x - 1.8} ${y - 1.8}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/>`;
  const wander = [
    [-112, 14, 'C-92 -4 -74 -24 -40 -20'],
    [-14, -22, 'C4 -6 34 -8 52 -30'],
    [104, 10, 'C82 -2 96 -24 118 -30'],
    [34, 22, 'C8 30 -22 12 -52 24'],
  ]
    .map(([x, y, c], i) => `<path d="M${x} ${y}${c}" stroke="${P.ink}" stroke-width="0.55" stroke-dasharray="7 4">${ntFlow(A, 22, 2.4 + i * 0.5)}</path>${star(x, y)}`)
    .join('');
  const sea = `<path d="M-170 ${f(GY)}q11 -11 22 0${'t22 0'.repeat(15)}" stroke="${P.ink}" stroke-width="0.65"/><path d="M-160 ${f(GY + 16)}q11 -8 22 0${'t22 0'.repeat(14)}M-150 ${f(GY + 32)}q11 -6 22 0${'t22 0'.repeat(13)}M-128 ${f(GY + 48)}q11 -5 22 0${'t22 0'.repeat(11)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  return { frame: { seeds: false, rays: false }, body: sea + clouds + wander };
}

/** 启示录:七个灯台在地上排成一道弧,弧的中间上方一卷卷着的书,用七个金色的印封着(1:12 七个金灯台、5:1 七印封严的书卷) —— 不画人 */
function revelation(P, A) {
  const stand = (x, y, s) =>
    `<path d="M${f(x - 10 * s)} ${f(y)}H${f(x + 10 * s)}L${f(x + 5 * s)} ${f(y - 6 * s)}H${f(x - 5 * s)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M${f(x)} ${f(y - 6 * s)}V${f(y - 42 * s)}" stroke="${P.ink}" stroke-width="0.75"/><circle cx="${f(x)}" cy="${f(y - 24 * s)}" r="${f(2.6 * s)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/><path d="M${f(x - 9 * s)} ${f(y - 48 * s)}Q${f(x)} ${f(y - 34 * s)} ${f(x + 9 * s)} ${f(y - 48 * s)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>${flame(P, x, y - 48 * s, 14 * s, P.ink, 0.6)}`;
  const order = [3, 2, 4, 1, 5, 0, 6];
  const stands = order
    .map((i) => {
      const d = Math.sin((Math.PI * i) / 6);
      return stand(-129 + 43 * i, GY + 50 - 44 * d, 1 - 0.2 * d);
    })
    .join('');
  const arc = `<path d="M-129 ${f(GY + 50)}Q0 ${f(GY - 40)} 129 ${f(GY + 50)}" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="2 4"/>`;
  const cy = FY + 2, L = 50, r = 12;
  const scroll = `<path d="M${-L} ${f(cy - r)}H${L}A${f(r * 0.42)} ${r} 0 0 1 ${L} ${f(cy + r)}H${-L}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><ellipse cx="${-L}" cy="${f(cy)}" rx="${f(r * 0.42)}" ry="${r}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.75"/><ellipse cx="${-L}" cy="${f(cy)}" rx="${f(r * 0.24)}" ry="${f(r * 0.58)}" stroke="${P.ink}" stroke-width="0.4"/><path d="M${-L + 5} ${f(cy + 4)}H${L + 4}" stroke="${P.ink}" stroke-width="0.5"/>`;
  const seals = range(7)
    .map((i) => `<g>${ntPulse(A, 7, 0.3, i)}<circle cx="${-36 + i * 12.4}" cy="${f(cy + 4)}" r="4.6" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/><circle cx="${-36 + i * 12.4}" cy="${f(cy + 4)}" r="1.5" fill="${P.foil}" stroke="none"/></g>`)
    .join('');
  const horizon = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.55"/>`;
  return { frame: { seeds: false }, body: horizon + arc + stands + scroll + seals };
}

// ───────────────────────── 旧约历史书七卷 ─────────────────────────

/** 约书亚记:一支羊角号,号口朝着一段缺了口、正在倒下的城墙,声波一道道弧线送过去(6:20「角声一响,城墙就塌陷」) —— 不画人 */
function joshua(P, A) {
  const by = FY - 16;
  const y0 = GY - 46;
  const horn = `<path d="M-132 ${f(y0 - 6)}C-70 ${f(y0 - 2)} -46 ${f(by + 10)} -6 ${f(by - 14)}C-6 ${f(by - 6)} -6 ${f(by + 6)} -6 ${f(by + 14)}C-40 ${f(by + 30)} -70 ${f(y0 + 10)} -132 ${f(y0 + 2)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><ellipse cx="-6" cy="${f(by)}" rx="4" ry="14" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-120 ${f(y0 - 2)}C-72 ${f(y0 + 2)} -46 ${f(by + 20)} -10 ${f(by - 6)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M-132 ${f(y0 - 6)}V${f(y0 + 2)}M-136 ${f(y0 - 7)}V${f(y0 + 3)}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const waves = [30, 46, 62]
    .map((r, i) => `<path d="M${f(-6 + r * Math.cos(-0.6))} ${f(by + r * Math.sin(-0.6))}A${r} ${r} 0 0 1 ${f(-6 + r * Math.cos(0.6))} ${f(by + r * Math.sin(0.6))}" stroke="${P.foil}" stroke-width="${i ? 0.8 : 0.95}" stroke-dasharray="${6 - i} 4">${ntFlow(A, -20, 2 + i * 0.5)}</path>`)
    .join('');
  const bricks = [];
  range(6).forEach((r) => {
    const y = GY - 14 * (r + 1);
    const off = r % 2 ? 11 : 0;
    const hw = r < 5 ? 24 - r * 4 : 0;
    for (let x = 26 - off; x < 146; x += 22) {
      const w = Math.min(22, 146 - x);
      const x0 = Math.max(x, 26);
      const cx = (x0 + x + w) / 2;
      if (hw && Math.abs(cx - 84) < hw) continue;
      bricks.push(`<rect x="${f(x0)}" y="${f(y)}" width="${f(x + w - x0)}" height="14" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`);
    }
  });
  const fall = [[58, GY - 8, 24], [78, GY - 6, -12], [96, GY - 7, 18], [66, GY - 22, -30]]
    .map(([x, y, r]) => `<rect x="${x - 9}" y="${f(y - 5)}" width="18" height="11" transform="rotate(${r} ${x} ${f(y)})" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`)
    .join('');
  const tumble = `<g>${A ? '<animateTransform attributeName="transform" type="translate" values="0 0;2 5;0 0" dur="5s" repeatCount="indefinite"/>' : ''}<rect x="${f(90)}" y="${f(GY - 66)}" width="18" height="11" transform="rotate(32 99 ${f(GY - 60)})" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/></g>`;
  return { frame: { seeds: false }, body: ntGround(P) + bricks.join('') + fall + tumble + horn + waves };
}

/** 士师记:一只陶罐,罐口露出一支点着的火把,旁边一支角制的号(7:19-20 基甸的三百人打破瓦罐、露出火把、吹响角) —— 不画人 */
function judges(P, A) {
  const m = GY - 84;
  const jar = `<path d="M-43 ${f(GY)}C-76 ${f(GY - 8)} -84 ${f(GY - 52)} -54 ${f(GY - 68)}C-47 ${f(GY - 72)} -45 ${f(GY - 77)} -48 ${f(m)}H-12C-15 ${f(GY - 77)} -13 ${f(GY - 72)} -6 ${f(GY - 68)}C24 ${f(GY - 52)} 16 ${f(GY - 8)} -17 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M-72 ${f(GY - 36)}Q-30 ${f(GY - 28)} 12 ${f(GY - 36)}M-64 ${f(GY - 50)}Q-30 ${f(GY - 44)} 4 ${f(GY - 50)}" stroke="${P.faint}" stroke-width="0.45"/><ellipse cx="-30" cy="${f(m)}" rx="18" ry="3.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const torch = `<path d="M-30 ${f(m)}L-24 ${f(FY - 22)}" stroke="${P.ink}" stroke-width="1.3"/><path d="M-30 ${f(m)}L-24 ${f(FY - 22)}" stroke="${P.paper}" stroke-width="0.5"/><path d="M-30 ${f(FY - 14)}L-18 ${f(FY - 14)}L-16 ${f(FY - 26)}L-30 ${f(FY - 26)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7" transform="rotate(8 -24 ${f(FY - 20)})"/><g>${ntPulse(A, 2.2, 0.6)}${flame(P, -23, FY - 26, 46, P.foil, 0.95)}</g>`;
  const shards = `<path d="M-90 ${f(GY - 2)}l7 -7l8 4z M-3 ${f(GY - 2)}l9 -5l4 7z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/>`;
  const hy = GY - 4;
  const horn = `<path d="M30 ${f(hy)}C48 ${f(hy - 36)} 100 ${f(hy - 44)} 130 ${f(hy - 22)}C122 ${f(hy - 20)} 118 ${f(hy - 12)} 122 ${f(hy - 2)}C104 ${f(hy - 22)} 66 ${f(hy - 18)} 40 ${f(hy + 2)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M130 ${f(hy - 22)}C132 ${f(hy - 12)} 128 ${f(hy - 4)} 122 ${f(hy - 2)}" stroke="${P.ink}" stroke-width="0.7"/><path d="M26 ${f(hy)}H38M26 ${f(hy + 3)}H40" stroke="${P.ink}" stroke-width="0.6"/><path d="M52 ${f(hy - 24)}C78 ${f(hy - 30)} 100 ${f(hy - 28)} 118 ${f(hy - 20)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + shards + jar + torch + horn };
}

/** 路得记:一捆扎起来的大麦穗(2:17 路得把捡来的打了,有一伊法大麦),旁边一只脱下的鞋(4:7-8「脱下鞋来交给邻舍」) —— 不画人 */
function ruth(P, A) {
  const tie = GY - 30;
  const stalks = range(9).map((i) => {
    const k = (i - 4) / 4;
    const tx = k * 46;
    const ty = FY - 52 + Math.abs(k) * 22;
    return { tx, ty, bx: k * 12 };
  });
  const lines = stalks
    .map(({ tx, ty, bx }) => `<path d="M${f(-70 + bx)} ${f(GY)}C${f(-70 + bx)} ${f(GY - 30)} ${f(-70 + tx * 0.5)} ${f(tie - 8)} ${f(-70 + tx)} ${f(ty + 30)}" stroke="${P.ink}" stroke-width="0.55"/>`)
    .join('');
  const ears = stalks
    .map(({ tx, ty }) => {
      const x = -70 + tx;
      const grains = range(5).map((j) => {
        const y = ty + 30 - j * 7;
        return `<ellipse cx="${f(x - 3.4)}" cy="${f(y)}" rx="1.8" ry="3.4" transform="rotate(-24 ${f(x - 3.4)} ${f(y)})" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/><ellipse cx="${f(x + 3.4)}" cy="${f(y - 3)}" rx="1.8" ry="3.4" transform="rotate(24 ${f(x + 3.4)} ${f(y - 3)})" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.6"/>`;
      }).join('');
      return `${grains}<path d="M${f(x)} ${f(ty + 32)}V${f(ty - 14)}M${f(x)} ${f(ty - 6)}L${f(x - 5)} ${f(ty - 30)}M${f(x)} ${f(ty - 6)}L${f(x + 5)} ${f(ty - 30)}" stroke="${P.faint}" stroke-width="0.45"/>`;
    })
    .join('');
  const band = `<path d="M-90 ${f(tie)}Q-70 ${f(tie + 7)} -50 ${f(tie)}M-90 ${f(tie + 7)}Q-70 ${f(tie + 14)} -50 ${f(tie + 7)}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-66 ${f(tie + 5)}L-60 ${f(tie + 20)}M-62 ${f(tie + 5)}L-52 ${f(tie + 18)}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const sandal = `<g transform="translate(70 ${f(GY - 12)}) rotate(-6) scale(1.2)"><path d="M-42 0C-42 -9 -22 -11 0 -12C24 -14 46 -13 48 -3C49 7 32 12 6 12C-20 12 -42 10 -42 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M-38 4C-20 9 12 10 44 5" stroke="${P.faint}" stroke-width="0.45"/><path d="M-36 -5C-38 -30 -22 -34 -14 -12" stroke="${P.ink}" stroke-width="0.7"/><path d="M-2 -11L16 -30L32 -9M16 -30V-12" stroke="${P.ink}" stroke-width="0.7"/><circle cx="16" cy="-30" r="1.6" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.5"/></g>`;
  const dot = `<g>${ntPulse(A, 4, 0.45)}<circle cx="-70" cy="${f(FY - 30)}" r="${f(RADII[3] * 0.8)}" stroke="${P.foil}" stroke-width="0.5" stroke-dasharray="2 5"/></g>`;
  return { frame: { seeds: false }, body: ntGround(P) + dot + lines + ears + band + sandal };
}

/** 撒母耳记上:一盏点着的油灯(3:3「神的灯还没有熄灭」),旁边一只盛油的牛角,油一滴一滴往下落(16:13 撒母耳拿着盛油的角膏立大卫) —— 不画人 */
function samuel1(P, A) {
  const lx = -56, ly = GY - 30;
  const lamp = oilLamp(P, lx, ly, 1.5, P.ink) + `<g>${ntPulse(A, 2.6, 0.6)}${flame(P, lx, ly - 6, 42, P.foil, 0.95)}</g><path d="M${lx - 30} ${f(ly + 12)}H${lx + 30}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const hy = FY - 6;
  const horn = `<path d="M34 ${f(hy - 14)}C58 ${f(hy - 26)} 90 ${f(hy - 44)} 112 ${f(hy - 74)}C98 ${f(hy - 58)} 70 ${f(hy - 22)} 48 ${f(hy + 10)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><ellipse cx="41" cy="${f(hy - 2)}" rx="6" ry="14" transform="rotate(-30 41 ${f(hy - 2)})" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M52 ${f(hy - 12)}C74 ${f(hy - 26)} 92 ${f(hy - 44)} 104 ${f(hy - 62)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const drops = [0, 1, 2]
    .map((k) => {
      const y = hy + 20 + k * 26;
      const o = A ? `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.2;0.8;1" dur="3s" begin="${f(k)}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 -6;0 10" dur="3s" begin="${f(k)}s" repeatCount="indefinite"/>` : '';
      return `<path d="M${f(46 - k * 1)} ${f(y - 6)}C${f(49 - k)} ${f(y)} ${f(50 - k)} ${f(y + 2)} ${f(46 - k)} ${f(y + 5)}C${f(42 - k)} ${f(y + 2)} ${f(43 - k)} ${f(y)} ${f(46 - k)} ${f(y - 6)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8">${o}</path>`;
    })
    .join('');
  const stream = `<path d="M46 ${f(hy + 6)}V${f(hy + 12)}" stroke="${P.foil}" stroke-width="0.8"/>`;
  const pool = `<ellipse cx="42" cy="${f(GY - 2)}" rx="22" ry="4" stroke="${P.foil}" stroke-width="0.7"/><ellipse cx="42" cy="${f(GY - 2)}" rx="11" ry="2" stroke="${P.faint}" stroke-width="0.45"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + lamp + pool + horn + stream + drops };
}

/** 撒母耳记下:一把竖琴(大卫弹琴),旁边一顶王冠(5:3 大卫作以色列的王) —— 不画人 */
function samuel2(P, A) {
  const top = FY - 66;
  const neck = `M-82 ${f(top)}C-62 ${f(top - 14)} -20 ${f(top - 14)} 24 ${f(top + 2)}`;
  const base = GY - 2;
  const col = `<path d="M-82 ${f(top)}V${f(base)}" stroke="${P.ink}" stroke-width="1.6"/><path d="M-82 ${f(top)}V${f(base)}" stroke="${P.paper}" stroke-width="0.7"/><path d="${neck}" stroke="${P.ink}" stroke-width="1.5"/><path d="${neck}" stroke="${P.paper}" stroke-width="0.6"/>`;
  const diag = (x) => top + 2 + ((24 - x) / 106) * (base - top - 2);
  const bez = (a, b, c, d, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
  const box = `<path d="M24 ${f(top + 2)}L-82 ${f(base)}" stroke="${P.ink}" stroke-width="0.9"/><path d="M24 ${f(top + 12)}L-82 ${f(base + 0)}" stroke="${P.ink}" stroke-width="0.6"/><path d="M24 ${f(top + 2)}V${f(top + 12)}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const strings = range(9)
    .map((i) => {
      const t = (i + 1) / 10;
      const x = bez(-82, -62, -20, 24, t);
      const y = bez(top, top - 14, top - 14, top + 2, t);
      return `<path d="M${f(x)} ${f(y)}V${f(diag(x))}" stroke="${P.foil}" stroke-width="0.7"/>`;
    })
    .join('');
  const strings2 = `<g>${ntPulse(A, 3, 0.4)}${strings}</g>`;
  const cx = 94;
  const crown = `<path d="M${cx - 24} ${f(GY - 2)}V${f(GY - 20)}L${cx - 24} ${f(GY - 20)}L${cx - 30} ${f(GY - 50)}L${cx - 12} ${f(GY - 34)}L${cx} ${f(GY - 58)}L${cx + 12} ${f(GY - 34)}L${cx + 30} ${f(GY - 50)}L${cx + 24} ${f(GY - 20)}V${f(GY - 2)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><path d="M${cx - 24} ${f(GY - 12)}H${cx + 24}M${cx - 24} ${f(GY - 20)}H${cx + 24}" stroke="${P.ink}" stroke-width="0.55"/><g>${ntPulse(A, 4.4, 0.5)}${[[-30, 50], [0, 58], [30, 50]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${f(GY - dy)}" r="3.2" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.9"/>`).join('')}${[-12, 0, 12].map((dx) => `<circle cx="${cx + dx}" cy="${f(GY - 11)}" r="2.2" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/>`).join('')}</g>`;
  return { frame: { seeds: false }, body: ntGround(P) + box + col + strings2 + crown };
}

/** 列王纪上:一座殿的正面,门前左右各立一根铜柱,柱顶有石榴的网格(7:15-22 所罗门殿前的两根柱子) —— 不画人 */
function kings1(P, A) {
  const hw = 66, top = GY - 82;
  const wall = `<path d="M${-hw} ${f(GY)}V${f(top)}H${hw}V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M${-hw - 8} ${f(top)}H${hw + 8}V${f(top - 8)}H${-hw - 8}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M${-hw + 6} ${f(top + 12)}H${hw - 6}" stroke="${P.faint}" stroke-width="0.45"/>${range(6).map((i) => `<path d="M${-hw + 6 + i * 22} ${f(top + 4)}V${f(top + 12)}`).length ? '' : ''}${[-1, 1].map((s) => `<path d="M${s * 52 - 5} ${f(top + 26)}V${f(top + 44)}M${s * 52 + 5} ${f(top + 26)}V${f(top + 44)}M${s * 52 - 5} ${f(top + 26)}H${s * 52 + 5}" stroke="${P.ink}" stroke-width="0.6"/>`).join('')}`;
  const door = `<path d="M-15 ${f(GY)}V${f(GY - 36)}A15 15 0 0 1 15 ${f(GY - 36)}V${f(GY)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M0 ${f(GY - 51)}V${f(GY)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M-22 ${f(GY)}V${f(GY - 38)}A22 22 0 0 1 22 ${f(GY - 38)}V${f(GY)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const steps = `<path d="M-84 ${f(GY + 6)}H84M-76 ${f(GY + 12)}H76" stroke="${P.faint}" stroke-width="0.45"/>`;
  const pillar = (x) => {
    const pt = GY - 74;
    return `<path d="M${x - 8} ${f(GY)}V${f(pt + 14)}M${x + 8} ${f(GY)}V${f(pt + 14)}" stroke="${P.ink}" stroke-width="0.85"/><path d="M${x - 12} ${f(GY)}H${x + 12}V${f(GY - 5)}H${x - 12}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M${x - 13} ${f(pt + 14)}Q${x} ${f(pt + 8)} ${x + 13} ${f(pt + 14)}L${x + 10} ${f(pt)}H${x - 10}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${x - 12} ${f(pt + 8)}H${x + 12}M${x - 7} ${f(pt + 14)}L${x - 5} ${f(pt)}M${x + 7} ${f(pt + 14)}L${x + 5} ${f(pt)}" stroke="${P.foil}" stroke-width="0.5"/>${range(3).map((i) => `<circle cx="${x + (i - 1) * 7}" cy="${f(pt - 5)}" r="3" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/>`).join('')}${range(5).map((i) => `<path d="M${x - 8} ${f(pt + 26 + i * 9)}H${x + 8}" stroke="${P.faint}" stroke-width="0.4"/>`).join('')}`;
  };
  const pillars = `<g>${ntPulse(A, 4.4, 0.55)}${pillar(-38)}${pillar(38)}</g>`;
  return { frame: { seeds: false }, body: ntGround(P) + steps + wall + door + pillars };
}

/** 列王纪下:一辆带着火焰的战车升在半空(2:11 火车火马),车下落着一件卷起来的外衣(2:13 以利亚的外衣从他身上掉下来) —— 不画人也不画马 */
function kings2(P, A) {
  const cy = FY - 22;
  const fires = [[-46, 36], [-30, 44], [-14, 32], [2, 46], [18, 34], [34, 40]]
    .map(([x, h]) => flame(P, x, cy + 42, h, P.foil, 0.85))
    .join('');
  const wheel = `<circle cx="-4" cy="${f(cy + 22)}" r="22" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><circle cx="-4" cy="${f(cy + 22)}" r="5" stroke="${P.ink}" stroke-width="0.6"/><g>${A ? `<animateTransform attributeName="transform" type="rotate" from="0 -4 ${f(cy + 22)}" to="360 -4 ${f(cy + 22)}" dur="24s" repeatCount="indefinite"/>` : ''}${range(8).map((i) => { const a = (i / 8) * Math.PI * 2; return `<path d="M${f(-4 + 5 * Math.cos(a))} ${f(cy + 22 + 5 * Math.sin(a))}L${f(-4 + 22 * Math.cos(a))} ${f(cy + 22 + 22 * Math.sin(a))}" stroke="${P.ink}" stroke-width="0.5"/>`; }).join('')}</g><circle cx="-4" cy="${f(cy + 22)}" r="17" stroke="${P.faint}" stroke-width="0.45"/>`;
  const car = `<path d="M-44 ${f(cy - 14)}H26C34 ${f(cy - 14)} 40 ${f(cy - 30)} 38 ${f(cy - 46)}L34 ${f(cy - 46)}C34 ${f(cy - 34)} 30 ${f(cy - 26)} 22 ${f(cy - 26)}H-44Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M-44 ${f(cy - 14)}C-44 ${f(cy + 4)} -20 ${f(cy + 6)} 0 ${f(cy + 6)}C20 ${f(cy + 6)} 34 ${f(cy + 2)} 36 ${f(cy - 14)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M-44 ${f(cy - 14)}V${f(cy - 46)}M-44 ${f(cy - 46)}H-30" stroke="${P.ink}" stroke-width="0.7"/><path d="M-30 ${f(cy - 20)}H20M-30 ${f(cy - 8)}Q0 ${f(cy - 2)} 30 ${f(cy - 8)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M38 ${f(cy - 10)}L88 ${f(cy - 2)}" stroke="${P.ink}" stroke-width="0.8"/><circle cx="90" cy="${f(cy - 2)}" r="2.4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`;
  const trail = [-60, -78, -96]
    .map((x, i) => `<path d="M${x} ${f(cy + 14 + i * 8)}C${x - 22} ${f(cy + 4 + i * 8)} ${x - 36} ${f(cy + 28 + i * 8)} ${x - 62} ${f(cy + 18 + i * 8)}" stroke="${P.foil}" stroke-width="${0.9 - i * 0.2}" stroke-dasharray="6 4">${ntFlow(A, 20, 2.2 + i * 0.4)}</path>`)
    .join('');
  const my = GY - 10;
  const mantle = `<path d="M-52 ${f(my - 8)}H44C54 ${f(my - 8)} 54 ${f(my + 8)} 44 ${f(my + 8)}H-52Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><ellipse cx="-52" cy="${f(my)}" rx="8" ry="8" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><circle cx="-52" cy="${f(my)}" r="4.5" stroke="${P.ink}" stroke-width="0.5"/><circle cx="-52" cy="${f(my)}" r="1.8" stroke="${P.ink}" stroke-width="0.4"/><path d="M-36 ${f(my - 8)}Q-32 ${f(my)} -36 ${f(my + 8)}M-8 ${f(my - 8)}Q-4 ${f(my)} -8 ${f(my + 8)}M22 ${f(my - 8)}Q26 ${f(my)} 22 ${f(my + 8)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M48 ${f(my - 6)}l6 -4M48 ${f(my)}l8 0M48 ${f(my + 6)}l6 4" stroke="${P.ink}" stroke-width="0.5"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + trail + `<g>${ntPulse(A, 2.4, 0.65)}${fires}</g>` + wheel + car + mantle };
}

/** 历代志上:一卷展开的卷轴,上面一行行短横线(名字),旁边一棵分出许多枝的树(1-9 章的家谱,从亚当数起) —— 不画人 */
function chronicles1(P, A) {
  const top = GY - 74, bot = GY - 8, x0 = -118, x1 = -20;
  const roll = (x) => `<rect x="${x - 5}" y="${f(top - 4)}" width="10" height="${f(bot - top + 8)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><ellipse cx="${x}" cy="${f(top - 4)}" rx="5" ry="2.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><ellipse cx="${x}" cy="${f(bot + 4)}" rx="5" ry="2.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const sheet = `<path d="M${x0} ${f(top)}H${x1}V${f(bot)}H${x0}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/>`;
  const lens = [34, 52, 28, 60, 40, 48, 22, 56];
  const lines = lens
    .map((w, i) => {
      const y = top + 9 + i * 7.4;
      const st = i === 2 ? P.foil : P.ink;
      return `<path d="M${x0 + 12} ${f(y)}h${w}" stroke="${st}" stroke-width="${i === 2 ? 0.95 : 0.55}"/><path d="M${x0 + 18 + w} ${f(y)}h${f(Math.min(20, x1 - x0 - 24 - w))}" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="2 2"/>`;
    })
    .join('');
  const tips = [];
  const branch = (x, y, len, ang, d) => {
    const nx = x + len * Math.sin(ang), ny = y - len * Math.cos(ang);
    const seg = `<path d="M${f(x)} ${f(y)}L${f(nx)} ${f(ny)}" stroke="${d < 3 ? P.ink : P.faint}" stroke-width="${f(Math.max(0.45, 1.1 - d * 0.22))}"/>`;
    if (d === 4) { tips.push([nx, ny]); return seg; }
    return seg + branch(nx, ny, len * 0.74, ang - 0.46, d + 1) + branch(nx, ny, len * 0.74, ang + 0.46, d + 1);
  };
  const tree = branch(72, GY, 40, 0, 0);
  const nodes = tips.map(([x, y], i) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.9" fill="${P.paper}" stroke="${i === 7 ? P.foil : P.ink}" stroke-width="${i === 7 ? 0.95 : 0.5}"/>`).join('');
  const roots = `<path d="M62 ${f(GY)}Q72 ${f(GY - 4)} 82 ${f(GY)}" stroke="${P.ink}" stroke-width="0.7"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + roll(x0) + sheet + roll(x1) + lines + roots + tree + `<g>${ntPulse(A, 3.6, 0.5)}${nodes}</g>` };
}

/** 历代志下:一座殿的正面在右(3-4 章所罗门建殿:前廊、两根柱子),左边一只带两根长杠的箱子(5:7-10 把约柜抬进殿) —— 只画箱子和杠,不画人 */
function chronicles2(P, A) {
  const tl = 18, tr = 122, tt = GY - 60;
  const temple = `<path d="M${tl} ${f(GY)}V${f(tt)}H${tr}V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M${tl - 8} ${f(tt)}L${(tl + tr) / 2} ${f(tt - 26)}L${tr + 8} ${f(tt)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M${tl - 6} ${f(GY + 6)}H${tr + 6}M${tl - 12} ${f(GY + 12)}H${tr + 12}" stroke="${P.faint}" stroke-width="0.45"/><path d="M${tl} ${f(tt + 8)}H${tr}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const cols = [30, 52, 88, 110].map((x) => `<path d="M${x - 4} ${f(GY)}V${f(tt + 8)}M${x + 4} ${f(GY)}V${f(tt + 8)}" stroke="${P.ink}" stroke-width="0.6"/>`).join('');
  const door = `<path d="M62 ${f(GY)}V${f(GY - 30)}A8 8 0 0 1 78 ${f(GY - 30)}V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M70 ${f(GY - 38)}V${f(GY)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const oc = `<circle cx="70" cy="${f(tt - 10)}" r="4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const by = GY - 28;
  const bars = [GY - 15, GY - 9].map((y) => `<path d="M-132 ${f(y)}H-24" stroke="${P.ink}" stroke-width="1.1"/><path d="M-132 ${f(y)}H-24" stroke="${P.paper}" stroke-width="0.4"/>`).join('');
  const ark = `<path d="M-108 ${f(by)}H-48V${f(GY - 4)}H-108Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M-112 ${f(by)}H-44V${f(by - 7)}H-112Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M-100 ${f(by + 6)}H-56M-100 ${f(by + 12)}H-56" stroke="${P.faint}" stroke-width="0.45"/>${[-104, -52].map((x) => `<circle cx="${x}" cy="${f(GY - 12)}" r="2.2" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`).join('')}`;
  const ray = `<path d="M-78 ${f(by - 12)}V${f(by - 40)}M-92 ${f(by - 12)}L-100 ${f(by - 34)}M-64 ${f(by - 12)}L-56 ${f(by - 34)}" stroke="${P.foil}" stroke-width="0.8" stroke-dasharray="4 3">${ntFlow(A, -14, 2.4)}</path>`;
  return { frame: { seeds: false }, body: ntGround(P) + temple + cols + door + oc + bars + ark + `<g>${ntPulse(A, 3.4, 0.5)}${ray}</g>` };
}

/** 以斯拉记:一排刚垒起的石头根基,还没有墙(3:10 工匠立殿根基),旁边一卷展开的书卷(7:6 以斯拉是通达摩西律法的文士) —— 不画人 */
function ezra(P, A) {
  const rows = [[GY - 14, [-132, -104, -70, -44, -8, 22, 56], 0], [GY - 28, [-118, -90, -52, -22, 14, 40], 1]];
  const stones = rows
    .map(([y, xs, r]) => xs.slice(0, -1).map((x, i) => {
      const w = xs[i + 1] - x;
      const lead = r === 1 && i === 2;
      return `<rect x="${x}" y="${f(y)}" width="${w}" height="14" fill="${P.paper}" stroke="${lead ? P.foil : P.ink}" stroke-width="${lead ? 0.95 : 0.7}"/>`;
    }).join(''))
    .join('');
  const tools = `<path d="M-138 ${f(GY - 14)}V${f(GY - 36)}M-142 ${f(GY - 14)}V${f(GY - 32)}" stroke="${P.faint}" stroke-width="0.45"/><path d="M-92 ${f(GY + 8)}H70" stroke="${P.faint}" stroke-width="0.4" stroke-dasharray="2 3"/>`;
  const sx0 = 86, sx1 = 134, top = GY - 66, bot = GY - 2;
  const roll = (x) => `<rect x="${x - 4}" y="${f(top - 3)}" width="8" height="${f(bot - top + 6)}" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><ellipse cx="${x}" cy="${f(top - 3)}" rx="4" ry="1.8" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  const lines = range(7).map((i) => `<path d="M${sx0 + 8} ${f(top + 8 + i * 8)}h${i % 3 === 2 ? 22 : 32}" stroke="${i === 0 ? P.foil : P.ink}" stroke-width="${i === 0 ? 0.95 : 0.5}"/>`).join('');
  const scroll = roll(sx0) + `<path d="M${sx0} ${f(top)}H${sx1}V${f(bot)}H${sx0}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/>` + lines + roll(sx1);
  const up = `<path d="M-20 ${f(GY - 36)}V${f(GY - 56)}M-26 ${f(GY - 50)}L-20 ${f(GY - 58)}L-14 ${f(GY - 50)}" stroke="${P.foil}" stroke-width="0.7" stroke-dasharray="3 3">${ntFlow(A, -12, 2.4)}</path>`;
  return { frame: { seeds: false }, body: ntGround(P) + tools + stones + `<g>${ntPulse(A, 3.8, 0.5)}${up}</g>` + scroll };
}

/** 尼希米记:一段修了一半的城墙,一边高一边低、中间有缺口(2:13 城墙拆毁、6:15 五十二天修成),墙边一道城门,墙头放着一把泥刀 —— 不画人 */
function nehemiah(P, A) {
  const h1 = GY - 78, h2 = GY - 44, h3 = GY - 24;
  const wall = `<path d="M-134 ${f(GY)}V${f(h1)}H-44L-40 ${f(h2)}H-26L-20 ${f(GY - 10)}L-12 ${f(GY - 6)}L-6 ${f(h3)}H40V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/>`;
  const crenel = range(5).map((i) => `<rect x="${-134 + i * 18}" y="${f(h1 - 8)}" width="10" height="8" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/>`).join('');
  const courses = range(5).map((i) => {
    const y = h1 + 14 + i * 12;
    const off = i % 2 ? 9 : 0;
    return `<path d="M-134 ${f(y)}H-46" stroke="${P.faint}" stroke-width="0.45"/>${range(5).map((k) => `<path d="M${-122 + off + k * 18} ${f(y - 12)}V${f(y)}" stroke="${P.faint}" stroke-width="0.4"/>`).join('')}`;
  }).join('');
  const low = [GY - 14, GY - 4].map((y) => `<path d="M-6 ${f(y)}H40" stroke="${P.faint}" stroke-width="0.45"/>`).join('') + `<path d="M12 ${f(h3)}V${f(GY - 14)}M26 ${f(GY - 14)}V${f(GY - 4)}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const rubble = `<path d="M-30 ${f(GY)}l6 -7l9 7z M-8 ${f(GY)}l7 -5l6 5z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.55"/><path d="M-24 ${f(GY - 7)}l5 -5l7 5" stroke="${P.faint}" stroke-width="0.4"/>`;
  const gx0 = 52, gx1 = 122, gt = GY - 62;
  const gate = `<path d="M${gx0} ${f(GY)}V${f(gt)}H${gx1}V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/>${range(4).map((i) => `<rect x="${gx0 + i * 18}" y="${f(gt - 7)}" width="10" height="7" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`).join('')}<path d="M70 ${f(GY)}V${f(GY - 30)}A17 17 0 0 1 104 ${f(GY - 30)}V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M87 ${f(GY - 47)}V${f(GY)}M70 ${f(GY - 20)}H104" stroke="${P.faint}" stroke-width="0.45"/><path d="M${gx0} ${f(GY - 50)}H${gx1}" stroke="${P.faint}" stroke-width="0.4"/>`;
  const trowel = `<g transform="translate(12 ${f(h3 - 3)}) rotate(-6)"><g>${A ? '<animateTransform attributeName="transform" type="rotate" values="0;-5;0" dur="4s" repeatCount="indefinite"/>' : ''}<path d="M-20 0L-4 -4.4V4.4Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M-4 0H10" stroke="${P.foil}" stroke-width="0.9"/><rect x="10" y="-2.4" width="12" height="4.8" rx="2" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.8"/></g></g>`;
  return { frame: { seeds: false }, body: ntGround(P) + wall + crenel + courses + low + rubble + gate + trowel };
}

/** 以斯帖记:一枚带印面的戒指(3:12、8:8 用王的戒指盖印)和一支王杖(5:2 王向以斯帖伸出金杖)交叉放着 —— 不画人 */
function esther(P, A) {
  const cy = GY - 62, cx = -4;
  const rod = `<path d="M-112 ${f(GY - 8)}L106 ${f(GY - 118)}" stroke="${P.ink}" stroke-width="2.4"/><path d="M-112 ${f(GY - 8)}L106 ${f(GY - 118)}" stroke="${P.paper}" stroke-width="1"/><path d="M-118 ${f(GY - 4)}L-104 ${f(GY - 12)}" stroke="${P.ink}" stroke-width="1.2"/><circle cx="108" cy="${f(GY - 119)}" r="7" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/><circle cx="108" cy="${f(GY - 119)}" r="2.6" stroke="${P.ink}" stroke-width="0.5"/>${[0, 1, 2, 3, 4].map((i) => { const a = -0.46 + (i - 2) * 0.5; return `<path d="M${f(108 + 8 * Math.cos(a - 1.1))} ${f(GY - 119 + 8 * Math.sin(a - 1.1))}L${f(108 + 14 * Math.cos(a - 1.1))} ${f(GY - 119 + 14 * Math.sin(a - 1.1))}" stroke="${P.ink}" stroke-width="0.5"/>`; }).join('')}<path d="M-60 ${f(GY - 30)}L-52 ${f(GY - 34)}M-30 ${f(GY - 45)}L-22 ${f(GY - 49)}" stroke="${P.ink}" stroke-width="1.4"/>`;
  const ring = `<path fill-rule="evenodd" d="M${cx + 30} ${f(cy)}A30 30 0 1 0 ${cx - 30} ${f(cy)}A30 30 0 1 0 ${cx + 30} ${f(cy)}ZM${cx + 22} ${f(cy)}A22 22 0 1 1 ${cx - 22} ${f(cy)}A22 22 0 1 1 ${cx + 22} ${f(cy)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><circle cx="${cx}" cy="${f(cy)}" r="26" stroke="${P.faint}" stroke-width="0.4"/>`;
  const by = cy - 38;
  const bezel = `<path d="M${cx - 15} ${f(by + 8)}L${cx - 9} ${f(by - 10)}H${cx + 9}L${cx + 15} ${f(by + 8)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${cx - 9} ${f(by - 1)}H${cx + 9}M${cx} ${f(by - 10)}V${f(by + 8)}" stroke="${P.foil}" stroke-width="0.5"/><circle cx="${cx}" cy="${f(by - 1)}" r="3.4" stroke="${P.foil}" stroke-width="0.6"/>`;
  const seal = `<g>${ntPulse(A, 3.2, 0.45)}<path d="M${cx - 38} ${f(by - 14)}L${cx - 26} ${f(by - 4)}M${cx + 38} ${f(by - 14)}L${cx + 26} ${f(by - 4)}M${cx} ${f(by - 22)}V${f(by - 14)}" stroke="${P.foil}" stroke-width="0.6"/></g>`;
  return { frame: { seeds: false }, body: ntGround(P) + rod + ring + bezel + seal };
}

/** 约伯记:倒塌的房子四个角(1:19 大风撞房子的四角),地上一件撕开的外袍(1:20),旁边还亮着一盏灯 —— 不画人 */
function job(P, A) {
  const post = (x, h, t) => `<path d="M${x} ${f(GY)}L${f(x + t)} ${f(GY - h)}l9 ${f(t / 6)}L${x + 11} ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.85"/>${range(Math.floor(h / 14)).map((i) => `<path d="M${f(x + (t * (i + 1) * 14) / h)} ${f(GY - (i + 1) * 14)}h9" stroke="${P.faint}" stroke-width="0.45"/>`).join('')}`;
  const posts = post(-128, 92, 0) + post(-84, 48, 8) + post(74, 62, -8) + post(120, 104, 0);
  const beams = `<path d="M-118 ${f(GY - 92)}L-22 ${f(GY - 4)}l5 -6L-112 ${f(GY - 97)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M124 ${f(GY - 104)}L34 ${f(GY - 6)}l-6 -5L118 ${f(GY - 108)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/>`;
  const rubble = [[-66, 12], [-48, 8], [52, 10], [100, 8]].map(([x, h]) => `<path d="M${x} ${f(GY)}l5 ${-h}l11 -2l6 ${h + 2}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`).join('');
  const wind = [0, 1, 2].map((i) => `<path d="M-96 ${f(GY - 128 - i * 15)}C-40 ${f(GY - 146 - i * 15)} 20 ${f(GY - 112 - i * 15)} 84 ${f(GY - 132 - i * 15)}" stroke="${P.faint}" stroke-width="0.6"/>`).join('');
  const robe = `<path d="M-34 ${f(GY)}C-30 ${f(GY - 16)} -18 ${f(GY - 24)} -8 ${f(GY - 20)}L-3 ${f(GY - 8)}L1 ${f(GY - 22)}C14 ${f(GY - 22)} 24 ${f(GY - 12)} 28 ${f(GY)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M-24 ${f(GY - 3)}L-14 ${f(GY - 16)}M18 ${f(GY - 3)}L10 ${f(GY - 16)}M-3 ${f(GY - 8)}L-5 ${f(GY - 1)}" stroke="${P.ink}" stroke-width="0.5"/>`;
  const light = `<path d="M-13 ${f(GY - 44)}Q0 ${f(GY - 32)} 13 ${f(GY - 44)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M0 ${f(GY - 38)}V${f(GY - 28)}" stroke="${P.ink}" stroke-width="0.8"/><g>${ntPulse(A, 2.6, 0.6)}${flame(P, 0, GY - 45, 22, P.foil, 0.8)}</g>`;
  return { frame: { seeds: false }, body: ntGround(P) + wind + posts + beams + rubble + robe + light };
}

/** 但以理书:一面墙,墙上写着几个字母样的记号(5:5 墙上的字),墙前一座点着的灯台(5:5 在灯台对面的粉墙上) —— 不画人也不画手 */
function daniel(P, A) {
  const wt = GY - 124;
  const wall = `<path d="M-104 ${f(GY)}V${f(wt)}H104V${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/>${range(6).map((i) => `<path d="M-104 ${f(wt + 16 + i * 17)}H104" stroke="${P.faint}" stroke-width="0.4"/>`).join('')}`;
  const glyph = (x, k) => {
    const y = wt + 18;
    const g = [
      `M${x - 7} ${f(y)}H${x + 7}M${x + 7} ${f(y)}V${f(y + 18)}M${x - 7} ${f(y + 8)}L${x} ${f(y + 18)}`,
      `M${x - 7} ${f(y)}V${f(y + 18)}M${x - 7} ${f(y + 9)}H${x + 7}M${x + 7} ${f(y)}V${f(y + 9)}`,
      `M${x - 7} ${f(y)}H${x + 7}L${x - 7} ${f(y + 18)}H${x + 7}`,
      `M${x - 7} ${f(y + 18)}V${f(y)}H${x + 7}M${x + 7} ${f(y)}L${x} ${f(y + 18)}`,
    ][k];
    return `<path d="${g}" stroke="${P.foil}" stroke-width="0.95"/>`;
  };
  const glyphs = `<g>${ntPulse(A, 3.4, 0.4)}${[-54, -18, 18, 54].map((x, k) => glyph(x, k)).join('')}</g>`;
  const top = GY - 54;
  const arms = [1, 2, 3].flatMap((k) => [-1, 1].map((s) => {
    const x = s * k * 16, ys = GY - 34 + k * 6 - 6;
    return `<path d="M0 ${f(ys)}C${f(x * 0.9)} ${f(ys + 2)} ${f(x)} ${f(ys - 6)} ${f(x)} ${f(top)}" stroke="${P.ink}" stroke-width="0.8"/>`;
  })).join('');
  const lamps = [-48, -32, -16, 0, 16, 32, 48].map((x, i) => `<path d="M${x - 4} ${f(top)}h8l-2 4h-4z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><g>${ntPulse(A, 1.8 + (i % 3) * 0.4, 0.6, i * 0.2)}${flame(P, x, top - 0.5, 15, P.ink, 0.6)}</g>`).join('');
  const stand = `<path d="M-14 ${f(GY)}L-8 ${f(GY - 8)}H8L14 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.8"/><path d="M0 ${f(GY - 8)}V${f(top)}" stroke="${P.ink}" stroke-width="1.1"/><circle cx="0" cy="${f(GY - 24)}" r="2.6" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>`;
  return { frame: { seeds: false }, body: ntGround(P) + wall + glyphs + arms + stand + lamps };
}

/** 约拿书:浪上一艘倾斜的小船(1:4 海中起大风,船几乎破坏),水里露出一条大鱼的尾巴(1:17 上帝安排大鱼吞了约拿) —— 不画人 */
function jonah(P, A) {
  const wave = (y, amp, x0, x1, n, st, w) => {
    const dx = (x1 - x0) / n;
    return `<path d="M${x0} ${f(y)}${range(n).map((i) => `q${f(dx / 2)} ${f(i % 2 ? amp : -amp)} ${f(dx)} 0`).join('')}" stroke="${st}" stroke-width="${w}"/>`;
  };
  const sea = wave(GY + 2, 5, -150, 150, 10, P.ink, 0.6) + wave(GY + 16, 4, -150, 150, 10, P.faint, 0.45) + wave(GY + 30, 3, -130, 130, 8, P.faint, 0.4);
  const boat = `<g transform="translate(-44 ${f(GY - 20)}) rotate(-18)"><g>${A ? '<animateTransform attributeName="transform" type="rotate" values="0;4;0;-3;0" dur="5s" repeatCount="indefinite"/>' : ''}<path d="M-40 0H40C34 14 20 22 0 22C-20 22 -34 14 -40 0Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/><path d="M-34 8H34" stroke="${P.faint}" stroke-width="0.45"/><path d="M-4 0V-56" stroke="${P.ink}" stroke-width="0.9"/><path d="M-2 -52L26 -14H-2Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.7"/><path d="M-6 -50L-30 -22H-6Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/></g></g>`;
  const crest = `<path d="M-84 ${f(GY - 4)}q-10 -14 -26 -10M-80 ${f(GY - 12)}q-8 -12 -22 -10" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="3 3">${ntFlow(A, -12, 2)}</path>`;
  const tx = 82, ty = GY - 46;
  const tail = `<g>${A ? '<animateTransform attributeName="transform" type="rotate" values="0 82 44.8;-4 82 44.8;0 82 44.8;3 82 44.8;0 82 44.8" dur="4.4s" repeatCount="indefinite"/>' : ''}<path d="M${tx - 8} ${f(GY + 2)}C${tx - 12} ${f(GY - 20)} ${tx - 4} ${f(ty + 14)} ${tx - 2} ${f(ty)}M${tx + 8} ${f(GY + 2)}C${tx + 12} ${f(GY - 20)} ${tx + 6} ${f(ty + 14)} ${tx + 2} ${f(ty)}" stroke="${P.ink}" stroke-width="0.9"/><path d="M${tx - 2} ${f(ty)}C${tx - 16} ${f(ty - 4)} ${tx - 28} ${f(ty - 14)} ${tx - 32} ${f(ty - 32)}C${tx - 20} ${f(ty - 26)} ${tx - 10} ${f(ty - 20)} ${tx} ${f(ty - 12)}C${tx + 10} ${f(ty - 20)} ${tx + 20} ${f(ty - 26)} ${tx + 32} ${f(ty - 32)}C${tx + 28} ${f(ty - 14)} ${tx + 16} ${f(ty - 4)} ${tx + 2} ${f(ty)}Z" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${tx} ${f(ty - 2)}V${f(ty - 12)}" stroke="${P.foil}" stroke-width="0.5"/></g>`;
  const ring = `<ellipse cx="${tx}" cy="${f(GY + 2)}" rx="24" ry="4" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><ellipse cx="${tx}" cy="${f(GY + 2)}" rx="38" ry="7" stroke="${P.faint}" stroke-width="0.45"/>`;
  return { frame: { seeds: false }, body: sea + ring + tail + boat + crest };
}

/** 入菩萨行论:水面上一座三孔拱桥(「对想到对岸去的人,愿我是船,是堤,是桥」),桥顶立一盏灯(「需要灯的,愿我是灯」),
 *  焦点是一轮慢慢升起来的月亮(菩提心是「升起来的一轮心月,让世间烦恼的燥热凉下来」),水里一圈月影,桥边泊一条小船。不画人 */
function bodhicarya(P, A) {
  const water = `<path d="M-170 ${f(GY)}H170" stroke="${P.ink}" stroke-width="0.6"/>${range(4)
    .map((i) => `<path d="M${f(-150 + i * 24)} ${f(GY + 12 + i * 10)}H${f(150 - i * 24)}" stroke="${P.faint}" stroke-width="${f(0.45 - i * 0.06)}"/>`)
    .join('')}`;
  // 桥身:上沿一道大弧(桥面),下面中间一个大拱、两边各一个小拱
  const deck = `<path d="M-130 ${f(GY)}Q0 ${f(GY - 84)} 130 ${f(GY)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.9"/>` +
    `<path d="M-116 ${f(GY)}Q0 ${f(GY - 70)} 116 ${f(GY)}" stroke="${P.faint}" stroke-width="0.45"/>`;
  const arch = (cx, rx, ry) => `<path d="M${f(cx - rx)} ${f(GY)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(GY)}" stroke="${P.ink}" stroke-width="0.65"/>`;
  const arches = arch(0, 44, 28) + arch(-82, 15, 11) + arch(82, 15, 11);
  // 桥栏:沿桥面等距的九根短柱
  const posts = range(9)
    .map((i) => {
      const t = 0.14 + (i / 8) * 0.72;
      const x = -130 + 260 * t, y = GY - 168 * t * (1 - t);
      return `<path d="M${f(x)} ${f(y)}v-5" stroke="${P.ink}" stroke-width="0.5"/>`;
    })
    .join('');
  // 桥顶的灯:一根灯柱、一只灯盏、一点金色的火
  const ly = GY - 42;
  const lamp = `<path d="M0 ${f(ly)}V${f(ly - 13)}M-5 ${f(ly - 13)}Q0 ${f(ly - 8)} 5 ${f(ly - 13)}Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/>` +
    `<path d="M0 ${f(ly - 14)}C-3 ${f(ly - 17)} -1 ${f(ly - 20)} 0 ${f(ly - 23)}C1 ${f(ly - 20)} 3 ${f(ly - 17)} 0 ${f(ly - 14)}Z" fill="${P.foil}" stroke="none">${A ? '<animate attributeName="opacity" values="1;0.55;1" dur="3.2s" repeatCount="indefinite"/>' : ''}</path>`;
  // 月亮:从桥后升到焦点
  const r = RADII[1];
  const moon = `<g transform="translate(0 ${f(FY)})"><g>${A ? '<animateTransform attributeName="transform" type="translate" values="0 30;0 0;0 0;0 30" keyTimes="0;0.4;0.92;1" dur="16s" repeatCount="indefinite"/>' : ''}` +
    `<circle r="${f(r)}" fill="${P.paper}" stroke="${P.foil}" stroke-width="0.95"/><path d="M${f(-r * 0.55)} ${f(-r * 0.6)}A${f(r * 0.82)} ${f(r * 0.82)} 0 0 0 ${f(-r * 0.55)} ${f(r * 0.6)}" stroke="${P.faint}" stroke-width="0.5"/></g></g>`;
  const halo = `<circle cx="0" cy="${f(FY)}" r="${f(RADII[2])}" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="2 4" opacity="0.7"/>`;
  // 水里的月影:大拱下面几道越来越短的金色虚线
  const shadow = range(3)
    .map((i) => `<path d="M${f(-16 + i * 4)} ${f(GY + 8 + i * 7)}H${f(16 - i * 4)}" stroke="${P.foil}" stroke-width="0.6" stroke-dasharray="3 3">${A ? `<animate attributeName="opacity" values="0.3;1;0.3" dur="5s" begin="${f(i * 0.8)}s" repeatCount="indefinite"/>` : ''}</path>`)
    .join('');
  // 小船:泊在右边桥脚外的水面上
  const boat = `<g transform="translate(104 ${f(GY + 20)})"><g>${A ? '<animateTransform attributeName="transform" type="rotate" values="0;3;0;-3;0" dur="6s" repeatCount="indefinite"/>' : ''}<path d="M-16 -3Q0 7 16 -3Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="0.6"/><path d="M-8 -3h16" stroke="${P.faint}" stroke-width="0.4"/></g></g>`;
  return { frame: { seeds: false }, body: halo + moon + water + deck + arches + posts + lamp + shadow + boat };
}

const SUBJECTS = {
  lotus,
  'heart-sutra': heart,
  'diamond-sutra': diamond,
  'amitabha-sutra': amitabha,
  'infinite-life-sutra': sukhavati,
  'lotus-sutra': lotusSutra,
  'vimalakirti-sutra': vimalakirti,
  'lankavatara-sutra': lankavatara,
  'bhagavad-gita': gita,
  'yoga-sutras': yoga,
  'great-compassion-mantra': compassion,
  'medicine-buddha-sutra': medicine,
  'samantabhadra-vows': bhadracari,
  'rice-seedling-sutra': salistamba,
  'mulamadhyamakakarika': middleWay,
  'trimsika': thirtyVerses,
  'vimsatika': twentyVerses,
  'nyayapravesa': logic,
  bodhicaryavatara: bodhicarya,
  vigrahavyavartani: vigraha,
  buddhacarita,
  'metta-sutta': metta,
  'mangala-sutta': mangala,
  'ratana-sutta': ratana,
  'rhinoceros-sutta': rhinoceros,
  'dhammacakkappavattana-sutta': dhammacakka,
  'anattalakkhana-sutta': anattalakkhana,
  'fire-sermon': adittapariyaya,
  'kalama-sutta': kalama,
  'sigalovada-sutta': sigalovada,
  'alagaddupama-sutta': alagaddupama,
  'anapanasati-sutta': anapanasati,
  'satipatthana-sutta': satipatthana,
  dhammapada,
  'samkhya-karika': samkhya,
  upanishads,
  'tao-te-ching': daodejing,
  'great-learning': daxue,
  'doctrine-of-the-mean': zhongyong,
  'classic-of-filial-piety': xiaojing,
  analects: lunyu,
  zhuangzi,
  quran,
  genesis,
  exodus,
  leviticus,
  numbers,
  deuteronomy,
  joshua,
  judges,
  ruth,
  '1samuel': samuel1,
  '2samuel': samuel2,
  '1kings': kings1,
  '2kings': kings2,
  '1chronicles': chronicles1,
  '2chronicles': chronicles2,
  ezra,
  nehemiah,
  esther,
  job,
  daniel,
  jonah,
  mark,
  matthew,
  luke,
  john,
  acts,
  romans,
  '1corinthians': corinthians1,
  '2corinthians': corinthians2,
  galatians,
  ephesians,
  philippians,
  colossians,
  '1thessalonians': thessalonians1,
  '2thessalonians': thessalonians2,
  '1timothy': timothy1,
  '2timothy': timothy2,
  titus,
  philemon,
  hebrews,
  james,
  '1peter': peter1,
  '2peter': peter2,
  '1john': john1,
  '2john': john2,
  '3john': john3,
  jude,
  revelation,
};
export const SCENE_NAMES = Object.keys(SUBJECTS);

export function sceneSvg(name, { palette = 'light', animate = true } = {}) {
  const P = typeof palette === 'string' ? PALETTES[palette] : palette;
  const s = SUBJECTS[name](P, animate);
  const defs = DEFS.replace('</defs>', `${s.defs ?? ''}</defs>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -190 380 380" fill="none" stroke-linecap="round" stroke-linejoin="round">${defs}${frame(P, animate, s.frame)}${clipped(s.body)}</svg>`;
}

/**
 * 首页封面墙用的线稿:静止,颜色跟封面墨色走(paper = 封面底色,实心件才不会露白)。
 * 原图按 380px 画,线宽 0.4–0.9;封面上只有 150–400px,所以线宽改成不随缩放变,再整体加粗到屏幕上看得见。
 */
export function coverSceneSvg(name, { bg, ink, foil }) {
  const rgba = (hex, a) => `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')},${a})`;
  const svg = sceneSvg(name, { palette: { ink: rgba(ink, 0.78), faint: rgba(ink, 0.26), foil, paper: bg }, animate: false });
  return svg
    .replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${(Number(w) * 1.5).toFixed(2)}"`)
    .replace(/(<svg[^>]*>)/, '$1<style>*{vector-effect:non-scaling-stroke}</style>');
}
