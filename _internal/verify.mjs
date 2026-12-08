import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const siteOrigin = 'https://fanqiangruanjian.homes';
const forbidden = ['非官网', '非官方机场', '第三方机场推广', '推广链接可能获得佣金', '推广佣金', '商业披露', '商业推广', '待核实', '落地页', 'rel="sponsored"'];

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else if (ent.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const htmlFiles = walk(dist);
const errors = [];
const warnings = [];
let jsonldCount = 0;
const titles = new Map();
const descriptions = new Map();
const inboundLinks = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  for (const term of forbidden) {
    if (html.includes(term)) errors.push(`Forbidden term "${term}" in ${rel}`);
  }
  const tMatch = html.match(/<title>([^<]+)<\/title>/);
  if (!tMatch) errors.push(`Missing <title> in ${rel}`);
  else {
    const t = tMatch[1].trim();
    if (!titles.has(t)) titles.set(t, []);
    titles.get(t).push(rel);
  }

  const dMatch = html.match(/<meta name="description" content="([^"]+)">/);
  if (!dMatch) errors.push(`Missing meta description in ${rel}`);
  else {
    const d = dMatch[1].trim();
    if (!descriptions.has(d)) descriptions.set(d, []);
    descriptions.get(d).push(rel);
  }

  if (!/<link rel="canonical" href="https:\/\/fanqiangruanjian\.homes/.test(html)) errors.push(`Missing/invalid canonical in ${rel}`);
  if (!/<h1[\s>]/.test(html)) errors.push(`Missing <h1> in ${rel}`);

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
      jsonldCount++;
    } catch (e) {
      errors.push(`Invalid JSON-LD in ${rel}: ${e.message}`);
    }
  }

  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)];
  for (const m of hrefMatches) {
    const target = m[1];
    if (target.startsWith('/_astro/') || target.startsWith('/pagefind/') || target.endsWith('.svg') || target.endsWith('.xml')) {
      const f = path.join(dist, target.slice(1));
      if (!fs.existsSync(f)) errors.push(`Broken asset/xml link ${target} in ${rel}`);
      continue;
    }
    const clean = target.replace(/^\/|\/$/g, '');
    const candidate1 = clean ? path.join(dist, clean, 'index.html') : path.join(dist, 'index.html');
    const candidate2 = path.join(dist, clean);
    if (!fs.existsSync(candidate1) && !fs.existsSync(candidate2)) {
      errors.push(`Broken internal link "${target}" in ${rel}`);
    } else {
      const normalized = clean ? `/${clean}/` : '/';
      const selfNorm = rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '/')}`;
      if (normalized !== selfNorm) inboundLinks.add(normalized);
    }
  }
}

for (const [t, pages] of titles.entries()) {
  if (pages.length > 1) errors.push(`Duplicate <title> "${t}" on: ${pages.join(', ')}`);
}
for (const [d, pages] of descriptions.entries()) {
  if (pages.length > 1) errors.push(`Duplicate meta description "${d.slice(0, 40)}..." on: ${pages.join(', ')}`);
}

// Sitemap check
const smIdxPath = path.join(dist, 'sitemap-index.xml');
const sm0Path = path.join(dist, 'sitemap-0.xml');
let sitemapUrls = [];
const orphans = [];
if (!fs.existsSync(smIdxPath) || !fs.existsSync(sm0Path)) {
  errors.push('Missing sitemap-index.xml or sitemap-0.xml');
} else {
  const sm0 = fs.readFileSync(sm0Path, 'utf8');
  sitemapUrls = [...sm0.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const u of sitemapUrls) {
    if (!u.startsWith(siteOrigin)) {
      errors.push(`Wrong host in sitemap: ${u}`);
      continue;
    }
    const p = u.slice(siteOrigin.length).replace(/^\/|\/$/g, '');
    const f = p ? path.join(dist, p, 'index.html') : path.join(dist, 'index.html');
    if (!fs.existsSync(f)) errors.push(`Sitemap URL missing in dist: ${u}`);
    const norm = p ? `/${p}/` : '/';
    if (!inboundLinks.has(norm)) orphans.push(norm);
  }
}
if (orphans.length > 0) warnings.push(`Orphan sitemap URLs: ${orphans.join(', ')}`);

const robotsPath = path.join(dist, 'robots.txt');
if (!fs.existsSync(robotsPath)) errors.push('Missing robots.txt');
const rssPath = path.join(dist, 'rss.xml');
if (!fs.existsSync(rssPath)) errors.push('Missing rss.xml');
const pfPath = path.join(dist, 'pagefind', 'pagefind-entry.json');
if (!fs.existsSync(pfPath)) errors.push('Missing pagefind-entry.json');
const htmlSitemapPath = path.join(dist, 'sitemap', 'index.html');
if (!fs.existsSync(htmlSitemapPath)) errors.push('Missing HTML sitemap (/sitemap/)');

console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  uniqueTitles: titles.size,
  uniqueDescriptions: descriptions.size,
  sitemapUrls: sitemapUrls.length,
  orphanUrls: orphans.length,
  jsonldBlocks: jsonldCount,
  pagefindReady: fs.existsSync(pfPath),
  rssReady: fs.existsSync(rssPath),
  robotsReady: fs.existsSync(robotsPath),
  htmlSitemapReady: fs.existsSync(htmlSitemapPath),
  errorsCount: errors.length,
  errors: errors.slice(0, 30),
  warnings,
}, null, 2));

if (errors.length > 0) process.exit(1);
