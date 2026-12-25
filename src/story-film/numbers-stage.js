// 《民数记》各章共用：旷野里的会幕，和但支派那一家人。
// 会幕的样子照 shiloh-stage.js（示罗的帐幕、灯台、约柜同一套），只有门口不同：这时候它天天要拆、要抬，没有木门扇，挂的是蓝、紫、红三色的门帘（《出埃及记》26:36）。
// 用法：import { FAMILY, wildStage } from './numbers-stage.js'；const H = wildStage(S)；之后和 shilohStage(S) 一样用：H.tabernacle、H.court、H.inside、H.fence、H.ark、H.carried…
import { lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { SHILOH, shilohStage } from './shiloh-stage.js';

/** 但支派那一家：第 10、11、13、14 章是父亲、母亲和孩子；第 21 章孩子已经头发花白 */
export const FAMILY = {
  father: { ...FOLK.brother, top: '#7a5478', cloth: '#7a5478', shade: '#5c3e5b', sash: '#e0c890' },
  mother: { ...FOLK.woman2, top: '#b07a48', cloth: '#b07a48', shade: '#8c5e35', sash: '#f1ead8', wrap: '#4fa39a', band: '#f0d489' },
  kid: { ...FOLK.child },
  kidman: { ...FOLK.child, hair: '#8a8078', beard: '#8a8078', wrap: '#e6d8b4', band: '#8a5a34' },
};

export function wildStage(S) {
  const H = shilohStage(S), { poly, limb, box, put, lens } = S;
  /** 门帘，盖在 shiloh-stage 的木门和门框上；(x, y) 是门槛中点。open 0 垂着 → 1 往两边束起来 */
  const screen = (x, y, k = 1, { now = 0, open = 1, night = 0 } = {}) => put(x, y, k, () => {
    const n = night > 0.5, C = n ? ['#34406c', '#4c3a68', '#6a3450'] : ['#3f6aa8', '#7a4a8c', '#b8433a'], w = Math.sin(now * 0.9) * 1.2;
    for (const f of [-1, 1]) {
      const inner = [[2, -121], [lerp(1, 13, open), -88], [lerp(1, 23, open), -50], [lerp(1, 21, open) + w * 0.5, 2]], at = (u) => inner.map(([q, yy]) => [f * lerp(45, q, u), yy]);
      for (let i = 0; i < 6; i++) poly([...at(i / 6), ...at((i + 1) / 6).reverse()], C[i % 3]);
      for (let i = 1; i < 6; i++) limb(at(i / 6), 'rgba(30,18,44,.22)', 1.2);
      if (open > 0.3) limb([[f * 45, -52], [f * lerp(1, 23, open), -49]], n ? '#8a6a4a' : '#e9c27a', 4);
    }
    box(-50, -134, 100, 16, n ? '#74728f' : '#e6d2a4'); for (let i = 0; i < 8; i++) poly([[-50 + i * 12.5, -119], [-37.5 + i * 12.5, -119], [-43.75 + i * 12.5, -111]], C[i % 3]); limb([[-51, -127], [51, -127]], n ? '#8a6a4a' : '#e0a94c', 3);
  });
  const tabernacle = (x, y, k = 1, o = {}) => { H.tabernacle(x, y, k, o); screen(x, y, k, o); };
  const court = (v, now, o = {}) => { H.court(v, now, o); const { kind = 'day', open = 1 } = o; lens(v, 1, () => screen(SHILOH.door, 227, 1, { now, open, night: kind === 'night' || kind === 'dark' ? 1 : 0 })); };
  return { ...H, tabernacle, court, screen };
}
