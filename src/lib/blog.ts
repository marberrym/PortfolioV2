import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;
export type BlogFacet = 'category' | 'tag';

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const slugs = new Set<string>();

  for (const { data } of posts) {
    if (slugs.has(data.slug))
      throw new Error(`Duplicate blog slug: ${data.slug}`);
    slugs.add(data.slug);
  }

  return posts.sort(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) ||
      a.data.slug.localeCompare(b.data.slug),
  );
}

export function topicSlug(topic: string) {
  return topic.toLowerCase().replaceAll(' ', '-');
}

export function getBlogTopics(posts: BlogPost[], facet: BlogFacet) {
  const labels = posts.flatMap(({ data }) =>
    facet === 'category' ? [data.category] : data.tags,
  );
  return [...new Map(labels.map((label) => [topicSlug(label), label]))].sort(
    ([, a], [, b]) => a.localeCompare(b),
  );
}

export function matchesTopic(
  { data }: BlogPost,
  facet: BlogFacet,
  slug: string,
) {
  const labels = facet === 'category' ? [data.category] : data.tags;
  return labels.some((label) => topicSlug(label) === slug);
}

export function readingMinutes(body = '') {
  const prose = body.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, ' ');
  const words = prose.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? [];
  return Math.max(1, Math.ceil(words.length / 220));
}

export const articleDate = new Intl.DateTimeFormat('en', {
  dateStyle: 'long',
  timeZone: 'UTC',
});
