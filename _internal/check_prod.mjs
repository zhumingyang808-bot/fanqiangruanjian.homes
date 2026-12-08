import fs from 'node:fs';
import path from 'node:path';

function walk(d, o = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f, o);
    else if (/\.(html|xml|txt)$/.test(e.name)) o.push(f);
  }
  return o;
}

const files = walk('dist');
const bad = [];
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  for (const s of ['localhost', '127.0.0.1', '192.168.0.175', 'example.com']) {
    if (t.includes(s)) bad.push(`${f} -> ${s}`);
  }
}

const readRobots = (p) => {
  const html = fs.readFileSync(p, 'utf8');
  const m = html.match(/name="robots" content="([^"]+)"/);
  return m ? m[1] : null;
};

console.log(JSON.stringify({
  badDomainRefs: bad,
  indexRobots: readRobots('dist/index.html'),
  kuailiRobots: readRobots('dist/brands/kuaili/index.html'),
  guidesRobots: readRobots('dist/guides/windows-clash-verge-rev/index.html'),
  searchRobots: readRobots('dist/search/index.html'),
  err404Robots: readRobots('dist/404.html'),
  goKuailiRobots: readRobots('dist/go/kuaili/index.html'),
  robotsTxt: fs.readFileSync('dist/robots.txt', 'utf8').trim(),
}, null, 2));

if (bad.length > 0) process.exit(1);
