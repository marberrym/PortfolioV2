import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, test } from 'vitest';
import ImpactHighlight from '../src/components/case-studies/ImpactHighlight.astro';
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
    ['2000-01', 'January 2000'],
    ['2000-01-02', 'January 2, 2000'],
  ] as const)(
    'formats a confirmed date %s as %s',
    async (observedOn, label) => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(ImpactHighlight, {
        props: {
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
