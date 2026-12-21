#!/usr/bin/env node
// 部署上线后,把这次真的改过的页交给 IndexNow(Bing 等搜索引擎几分钟内来抓)。
//   node scripts/indexnow.mjs <changed.json> [--dry-run]
// changed.json 由 build.mjs 写(环境变量 CHANGED_PAGES),是路径数组。密钥本来就是公开的:
// IndexNow 靠抓 https://scripture.eden-tan.com/<key>.txt(在 src/ 里)确认站是我们的。
import { readFileSync } from 'node:fs';

export const INDEXNOW_KEY = 'c7562f17ab74db13759771dfc3627214';
const SITE = 'https://scripture.eden-tan.com';
const HOST = 'scripture.eden-tan.com';

export function payload(paths) {
  return { host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: paths.slice(0, 10_000).map((p) => SITE + p) };
}

/** 刚部署完密钥文件可能还没生效,这时推会 403,所以先等它答对 */
async function waitForKey(url, tries = 12) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { cache: 'no-store' }).catch(() => null);
    if (res?.ok && (await res.text()).trim() === INDEXNOW_KEY) return;
    await new Promise((r) => setTimeout(r, 10_000));
  }
  throw new Error(`${url} 还没上线`);
}

async function main() {
  const [file, flag] = process.argv.slice(2);
  const paths = JSON.parse(readFileSync(file, 'utf8'));
  console.log(`IndexNow: ${paths.length} 页改过`);
  for (const p of paths.slice(0, 50)) console.log(`  ${p}`);
  if (!paths.length || flag === '--dry-run') return;
  const body = payload(paths);
  await waitForKey(body.keyLocation);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  // 200 = 收下,202 = 收下、密钥待核
  if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow HTTP ${res.status} ${await res.text()}`);
  console.log(`IndexNow HTTP ${res.status}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
