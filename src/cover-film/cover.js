// 封面画面的底：和经书故事版同一支画笔（story-film/kit.js）加封面常用的道具（props.js）。
// 一本书只有一刻，演 dur 秒，停在看得懂的那一幕。
// 封面是竖的：中间 300 宽（x 50–350）一定看得见，y 45 以上留给书名，y 262 以下留给那一句话，主角放在 y 60–250。
import { makeFilm } from '../story-film/kit.js';
import { props } from './props.js';
export const FIT = [300, 350]; // y 262 以下是给那一句话的（手机上英文会有三行）
export const BANNER = [310, 290]; // 书里的横幅：字在旁边，底下不用留空
export const cover = (dur, draw) => (g, { still = false, fit = FIT, cx = 0.5 } = {}) => {
  const film = makeFilm(g, { beats: [{ set: 'cover', dur, p: {} }], start: { cover: {} }, sets: (kit) => {
    const more = props(kit), scene = draw({ ...kit, ...more });
    return { cover: (f) => { more.tick(f.now); scene(f); } };
  } }, { still, fit, cx });
  film.go(0);
  return { dur, step: film.step, paint: film.paint };
};
