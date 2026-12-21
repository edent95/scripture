// 每页的「内容指纹 + 最后改动日」:dist/page-index.json = { "/heart-sutra/": ["<指纹>", "2026-12-22"], … }
// 部署时先抓线上那一份当上一版:指纹没变就沿用旧日期,变了才写今天。sitemap 的 lastmod 与 IndexNow 要交的网址都从这里来。
// (2026-12-22 以前 lastmod 每次部署全站写成当天,搜索引擎分不出哪页真的改过,面板每天交 Bing 的配额也一直花在重交旧页上。)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

/** 只看标题、描述和 <main> 正文:换样式、脚本、页头页脚不算这一页改了 */
export function fingerprint(html) {
  const pick = (re) => re.exec(html)?.[1] ?? '';
  const text = [pick(/<title>([\s\S]*?)<\/title>/), pick(/<meta name="description" content="([^"]*)"/), pick(/<main>([\s\S]*)<\/main>/)];
  return createHash('sha256').update(text.join('\n')).digest('hex').slice(0, 12);
}

/** 上一版读不到 / 读不懂都当成没有:全站算新页,不会让部署失败 */
export function loadPrevious(file) {
  if (!file || !existsSync(file)) return {};
  try {
    const d = JSON.parse(readFileSync(file, 'utf8'));
    return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
  } catch {
    return {};
  }
}

/** pages: [[path, html], …] → { index, changed }；changed = 新页或内容变了的页 */
export function pageIndex(pages, previous, today) {
  const index = {};
  const changed = [];
  for (const [path, html] of pages) {
    const hash = fingerprint(html);
    const old = Array.isArray(previous[path]) ? previous[path] : null;
    if (old && old[0] === hash && /^\d{4}-\d{2}-\d{2}$/.test(old[1])) index[path] = [hash, old[1]];
    else {
      index[path] = [hash, today];
      changed.push(path);
    }
  }
  return { index, changed };
}
