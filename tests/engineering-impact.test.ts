import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, test } from 'vitest';
import ImpactHighlight from '../src/components/case-studies/ImpactHighlight.astro';
import StudyCard from '../src/components/case-studies/StudyCard.astro';
import ContentCard from '../src/components/ui/ContentCard.astro';
import { engineeringImpact } from '../src/data/engineering-impact';

describe('engineering impact', () => {
  test('renders applicable-user rollout with its qualifier and case study link', async () => {
    const container = await AstroContainer.create();
    const workflow = engineeringImpact.assistedWorkflow;
    const html = await container.renderToString(ImpactHighlight, {
      props: {
        highlight: workflow.highlights[0],
        href: `/${workflow.route}`,
      },
    });

    expect(html).toContain('100% of applicable users');
    expect(html).toContain('Rollout coverage for the assisted workflow.');
    expect(html).not.toContain('<time');
    expect(html).toContain('href="/work/ai-assisted-data-intelligence/"');
  });

  test('reports sustained adoption separately from the rollout coverage', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ImpactHighlight, {
      props: { highlight: engineeringImpact.assistedWorkflow.highlights[1] },
    });

    expect(html).toContain('Sustained adoption');
    expect(html).toContain('continued after rollout');
    expect(html).not.toContain('<time');
  });

  test.each([
    ['2000-01', 'January 2000', false],
    ['2000-01', 'January 2000', true],
    ['2000-01-02', 'January 2, 2000', false],
    ['2000-01-02', 'January 2, 2000', true],
  ] as const)(
    'formats a confirmed date %s as %s (compact %s)',
    async (observedOn, label, compact) => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(ImpactHighlight, {
        props: {
          compact,
          highlight: {
            kind: 'qualitative',
            label: 'Example highlight',
            qualifier: 'Example qualifier.',
            observedOn,
          },
        },
      });

      expect(html).toContain(`datetime="${observedOn}"`);
      expect(html.match(/<time\b[^>]*>([^<]*)<\/time>/)?.[1]?.trim()).toBe(
        label,
      );
    },
  );

  test('preserves the observation date in the homepage card without an inner link', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ImpactHighlight, {
      props: {
        studyTitle: 'Example study',
        highlight: {
          kind: 'qualitative',
          label: 'Example outcome',
          qualifier: 'Example qualifier.',
          observedOn: '2000-01',
        },
      },
    });
    expect(html).toContain('datetime="2000-01"');
    expect(html).toContain('January 2000');
    expect(html).not.toContain('href=');
  });

  test('keeps a qualitative highlight usable without a link', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ImpactHighlight, {
      props: { highlight: engineeringImpact.subscriptions.highlights[1] },
    });

    expect(html).toContain('Architecture reuse');
    expect(html).toContain('without a significant redesign');
    expect(html).not.toContain('href=');
  });
});

test.each([false, true])(
  'preserves the original card without highlights (compact %s)',
  async (compact) => {
    const container = await AstroContainer.create();
    const study = {
      id: 'example',
      data: { title: 'Example study', description: 'Study description.' },
    };
    const actual = await container.renderToString(StudyCard, {
      props: { study, compact },
    });
    const original = await container.renderToString(ContentCard, {
      props: {
        id: 'study-example',
        href: '/work/example/',
        data: study.data,
        heading: compact ? 'h3' : 'h2',
        compact,
      },
    });
    expect(actual.trim()).toBe(original.trim());
  },
);
