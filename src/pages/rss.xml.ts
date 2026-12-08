import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET() {
  const guides = (await getCollection('guides', (g) => !g.data.draft)).sort((a, b) => +b.data.published - +a.data.published);
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: SITE.url,
    items: guides.map((g) => ({ title: g.data.title, description: g.data.description, pubDate: g.data.updated ?? g.data.published, link: `/guides/${g.id}/` })),
    customData: '<language>zh-CN</language>',
  });
}
