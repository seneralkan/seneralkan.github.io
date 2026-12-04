// Renders dist/cv/index.html to dist/cv.pdf. Run after `astro build`.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const root = new URL('../dist/', import.meta.url).pathname;
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  let path = normalize(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!path.startsWith(root)) return res.writeHead(403).end();
  try {
    if ((await stat(path)).isDirectory()) path = join(path, 'index.html');
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
    res.end(await readFile(path));
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ colorScheme: 'light' });
  const res = await page.goto(`http://127.0.0.1:${port}/cv/`, { waitUntil: 'networkidle' });
  if (!res?.ok()) throw new Error(`/cv/ returned ${res?.status()}, run \`npm run build\` first`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: join(root, 'cv.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: '16mm', bottom: '16mm', left: '16mm', right: '16mm' },
  });
  console.log('wrote dist/cv.pdf');
} finally {
  await browser.close();
  server.close();
}
