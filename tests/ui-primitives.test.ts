import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Button } from '../src/components/ui/Button';
import Card from '../src/components/ui/Card.astro';
import Container from '../src/components/ui/Container.astro';
import Link from '../src/components/ui/Link.astro';
import SectionHeading from '../src/components/ui/SectionHeading.astro';
import Tag from '../src/components/ui/Tag.astro';

describe('UI primitives', () => {
  it('uses native actions and navigation', async () => {
    const container = await AstroContainer.create();
    const link = await container.renderToString(Link, {
      props: { href: '/work/', 'aria-current': 'page' },
      slots: { default: 'Selected work' },
    });
    const button = renderToStaticMarkup(
      createElement(Button, { variant: 'outline', disabled: true }, 'Continue'),
    );

    expect(link).toContain('href="/work/"');
    expect(link).toContain('aria-current="page"');
    expect(link).toMatch(/>\s*Selected work\s*<\/a>/);
    expect(button).toMatch(/^<button\b/);
    expect(button).toContain('type="button"');
    expect(button).toContain('disabled=""');
  });

  it('renders landmarks, heading levels, and passive labels', async () => {
    const container = await AstroContainer.create();
    const heading = await container.renderToString(SectionHeading, {
      props: { level: 3, id: 'work-heading', description: 'Selected projects' },
      slots: { default: 'Work' },
    });
    const tag = await container.renderToString(Tag, {
      slots: { default: 'Architecture' },
    });
    const card = await container.renderToString(Card, {
      props: { 'aria-labelledby': 'work-heading' },
      slots: { default: heading + tag },
    });
    const section = await container.renderToString(Container, {
      props: { as: 'section', 'aria-labelledby': 'work-heading' },
      slots: { default: card },
    });

    expect(section).toContain('<section aria-labelledby="work-heading"');
    expect(section).toContain('<article aria-labelledby="work-heading"');
    expect(section).toMatch(
      /<h3\b[^>]*id="work-heading"[^>]*>\s*Work\s*<\/h3>/,
    );
    expect(section).toContain('>Selected projects</p>');
    expect(section).toMatch(/<span\b[^>]*>\s*Architecture\s*<\/span>/);
  });
});
