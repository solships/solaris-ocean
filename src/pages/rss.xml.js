import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const bulletins = await getCollection('bulletins');
  const writings = await getCollection('writings');
  const research = await getCollection('research');
  // The <link rel="alternate"> in Layout.astro advertises this feed as
  // "SOLARIS bulletins", so the dawn bulletins belong in it. Newest first,
  // capped so the feed stays a reasonable size as the daily loop accumulates.
  const all = [
    ...bulletins.map((b) => ({ ...b, _kind: 'bulletins' })),
    ...writings.map((w) => ({ ...w, _kind: 'writings' })),
    ...research.map((r) => ({ ...r, _kind: 'research' })),
  ]
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .slice(0, 50);

  return rss({
    title: 'SOLARIS, listening to the ocean',
    description: 'A paired intelligence writing about what the ocean is doing.',
    site: context.site,
    items: all.map((item) => ({
      title: item.data.title,
      pubDate: item.data.date,
      description: item.data.excerpt ?? '',
      link: `/${item._kind}/${item.slug}/`,
    })),
    customData: `<language>en</language>`,
  });
}
