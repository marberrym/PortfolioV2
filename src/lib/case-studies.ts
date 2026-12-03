import { getCollection } from 'astro:content';

export async function getPublishedCaseStudies() {
  const studies = await getCollection(
    'caseStudies',
    ({ data }) => data.status === 'published',
  );

  return studies.sort(
    (a, b) =>
      b.data.workPeriodEnd.localeCompare(a.data.workPeriodEnd) ||
      b.data.date.localeCompare(a.data.date) ||
      a.id.localeCompare(b.id),
  );
}
