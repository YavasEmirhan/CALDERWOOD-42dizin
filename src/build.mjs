import fs from 'node:fs';
import path from 'node:path';
import { layout } from './lib.mjs';
import { SITE } from './data.mjs';
import enCore from './pages-en.mjs';
import enProducts from './pages-products.mjs';
import enAreas from './pages-areas.mjs';
import enBlog from './pages-blog.mjs';
import esPages from './pages-es.mjs';
import trPages from './pages-tr.mjs';

const OUT = path.resolve('dist');
const pages = [...enCore, ...enProducts, ...enAreas, ...enBlog, ...esPages, ...trPages];

const fileOf = (p) => {
  const clean = p.split('#')[0];
  if (clean === '/' || clean === '') return 'index.html';
  if (clean === '/es' || clean === '/tr') return clean.slice(1) + '/index.html';
  if (clean.startsWith('/assets/')) return clean.slice(1);
  return clean.slice(1) + '.html';
};
const known = new Set(pages.map(p => p.path));
const missing = new Set();

function relink(html, fromPath) {
  const fromDir = path.posix.dirname(fileOf(fromPath));
  return html.replace(/(href|src|action)="(\/[^"]*)"/g, (m, attr, target) => {
    const [p, hash] = target.split('#');
    const base = p || fromPath;
    if (!base.startsWith('/assets/') && !known.has(base)) missing.add(`${fromPath} -> ${base}`);
    let rel = path.posix.relative(fromDir, fileOf(base));
    if (!rel) rel = path.posix.basename(fileOf(base));
    return `${attr}="${rel}${hash !== undefined ? '#' + hash : ''}"`;
  });
}

fs.rmSync(OUT, { recursive: true, force: true });
const seen = new Set();
for (const page of pages) {
  if (seen.has(page.path)) throw new Error('duplicate path ' + page.path);
  seen.add(page.path);
  let html = page.raw ? page.raw : layout(page);
  // canonical/hreflang/og urls are absolute (SITE) and untouched; only root-relative links are rewritten
  html = relink(html, page.path);
  const file = path.join(OUT, fileOf(page.path));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
for (const f of ['site.css', 'site.js', 'tree3d.js', 'map.js', 'tree-logo.js', 'tree-logo.bin']) fs.copyFileSync(path.resolve('src/assets', f), path.join(OUT, 'assets', f));
for (const d of ['brand', 'team']) fs.cpSync(path.resolve('src/assets', d), path.join(OUT, 'assets', d), { recursive: true });

// sitemap with hreflang alternates, for the live Next.js build
const urls = pages.filter(p => !p.noindex && !p.raw).map(p => {
  const alts = p.alt ? Object.entries(p.alt).map(([l, a]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${a === '/' ? '/' : a}"/>`).join('') : '';
  return `<url><loc>${SITE}${p.path === '/' ? '/' : p.path}</loc>${alts}</url>`;
});
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /thank-you\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`built ${pages.length} pages`);
if (missing.size) { console.log('MISSING LINK TARGETS:'); for (const m of missing) console.log('  ' + m); process.exitCode = 1; }
