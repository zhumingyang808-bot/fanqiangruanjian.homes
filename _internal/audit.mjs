import fs from 'node:fs';
import path from 'node:path';

const dirs = ['clients', 'guides', 'knowledge', 'troubleshooting', 'reviews'];
const top6 = new Set(['kuaili.md', 'jilianyun.md', 'guangnianti.md', 'dalaoyun.md', 'guangsuyun.md', 'muguang.md']);
const report = {};

for (const d of dirs) {
  const p = path.join('src/content', d);
  const files = fs.readdirSync(p).filter((f) => f.endsWith('.md')).sort();
  const stats = files.map((f) => {
    let txt = fs.readFileSync(path.join(p, f), 'utf8');
    txt = txt
      .replace(/^---[\s\S]*?---/, '')
      .replace(/```[\s\S]*?```/g, '')
      .replace(/https?:\/\/\S+/g, '');
    const cjk = (txt.match(/[\u4e00-\u9fa5]/g) || []).length;
    const h2 = (txt.match(/^##\s+/gm) || []).length;
    return { file: f, cjk, h2 };
  });
  report[d] = {
    count: stats.length,
    min: Math.min(...stats.map((s) => s.cjk)),
    avg: Math.round(stats.reduce((a, b) => a + b.cjk, 0) / stats.length),
    max: Math.max(...stats.map((s) => s.cjk)),
    items: stats,
  };
}

fs.writeFileSync('_internal/wordcount_audit.json', JSON.stringify(report, null, 2));
for (const [d, v] of Object.entries(report)) {
  console.log(`${d}: count=${v.count}, min=${v.min}, avg=${v.avg}, max=${v.max}`);
}
console.log('top6:', report.reviews.items.filter((i) => top6.has(i.file)).map((i) => `${i.file}:${i.cjk}`).join(', '));
