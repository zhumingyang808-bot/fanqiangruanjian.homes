import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

// 预览环境不阻断抓取（让爬虫读取页面 noindex），正式环境指向真实地图
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\n${SITE.indexable ? 'Allow: /' : 'Allow: /\n# preview build: pages carry noindex'}\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
