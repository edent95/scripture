// 本地预览：先构建，再起静态服务；content/、translations/、novel/ 或 src/ 有改动就重新构建。
// 端口取 PORT，没有就现取空闲端口（listen(0)），不写死。
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, watch } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = process.env.OUT_DIR ?? join(ROOT, 'dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function rebuild() {
  try {
    build();
    console.log(`[${new Date().toLocaleTimeString()}] rebuilt`);
  } catch (e) {
    console.error(`build failed: ${e.message}`);
  }
}

// 「连接我的设备」的本地替身：只在内存里，重启就没了。真正的规则在 Eden 仓库的 database.rules.json（scriptureSync）
const groups = new Map();
function syncStub(req, res, code) {
  const reply = (status, body) => res.writeHead(status, { 'content-type': TYPES['.json'], 'cache-control': 'no-store' }).end(body);
  const group = groups.get(code) ?? { p: {}, l: {} };
  if (req.method === 'GET') return reply(200, JSON.stringify(groups.get(code) ?? null));
  let body = '';
  req.on('data', (d) => { body += d; });
  req.on('end', () => {
    const next = structuredClone(group);
    try {
      for (const [path, value] of Object.entries(JSON.parse(body))) {
        const [kind, book, ch] = path.split('/');
        if (kind === 'p') {
          if (value < (next.p[book]?.[ch] ?? 0)) return reply(401, '{"error":"Permission denied"}');
          (next.p[book] ??= {})[ch] = value;
        } else {
          if (value.t < (next.l[book]?.t ?? 0)) return reply(401, '{"error":"Permission denied"}');
          next.l[book] = value;
        }
      }
    } catch { return reply(400, '{"error":"bad request"}'); }
    groups.set(code, next);
    res.writeHead(204).end();
  });
}

export function startServer(port = 0, host = '127.0.0.1') {
  const server = createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const code = pathname.match(/^\/__sync\/([0-9a-z]{20})\.json$/)?.[1];
    if (code) return syncStub(req, res, code);
    let file = normalize(join(OUT, pathname));
    if (!file.startsWith(OUT)) return res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) {
      // 和 GitHub Pages 一样：目录不带斜杠就 301 到带斜杠的
      if (!pathname.endsWith('/')) return res.writeHead(301, { location: `${pathname}/` }).end();
      file = join(file, 'index.html');
    }
    if (!existsSync(file)) {
      res.writeHead(404, { 'content-type': TYPES['.html'] });
      return res.end(readFileSync(join(OUT, '404.html')));
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(port, host, () => resolve(server)));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  rebuild();
  for (const dir of ['content', 'translations', 'novel', 'src']) watch(join(ROOT, dir), { recursive: true }, rebuild);
  const server = await startServer(Number(process.env.PORT ?? 0), process.env.HOST ?? '127.0.0.1');
  console.log(`preview: http://localhost:${server.address().port}/`);
}
