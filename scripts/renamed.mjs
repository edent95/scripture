// 换了代号的书（2027-01-02，表在 src/sync-core.js 的 RENAMED）：旧网址每页留一张跳转页，指到新网址的同一页。
// GitHub Pages 做不了 301，所以是 canonical + 脚本马上跳（带上 ? 和 # 后面的东西，阅读进度的 #moved= 也靠它带过去）+ meta refresh 兜底。
// 不写 noindex：noindex 和 canonical 打架，Google 会把旧页直接丢掉而不是并到新网址。跳转页不进 sitemap 和 page-index.json。
import { RENAMED } from '../src/sync-core.js';

export { RENAMED };
const OLD = Object.fromEntries(Object.entries(RENAMED).map(([old, to]) => [to, old]));

/** 新网址 /en/analects/3/ → 旧网址 /en/lunyu/3/；这本书没换过代号就回 null */
export function oldPath(path) {
  const m = path.match(/^(\/en)?\/([a-z0-9-]+)\/(.*)$/);
  return m && OLD[m[2]] ? `${m[1] ?? ''}/${OLD[m[2]]}/${m[3]}` : null;
}

export function renamedPage(site, path, lang) {
  const to = site + path;
  const t = lang === 'en' ? { html: 'en', title: 'This page has moved', text: 'This page is now at' } : { html: 'zh-Hans', title: '这一页换了网址', text: '这一页现在在' };
  return `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<script>location.replace('${path}' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${path}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<link rel="canonical" href="${to}">
</head>
<body><p>${t.text} <a href="${path}">${to.replace('https://', '')}</a></p></body>
</html>
`;
}
