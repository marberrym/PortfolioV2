import { describe, expect, it } from 'vitest';
import { getVisibleSocialLinks, type SocialLink } from '../src/config/socials';

describe('professional links', () => {
  it('selects configured destinations and preserves the configured display order', () => {
    const links: SocialLink[] = [
      {
        label: 'LinkedIn',
        icon: 'linkedin',
        href: 'https://example.com/linkedin',
        visible: true,
        order: 20,
      },
      { label: 'Email', icon: 'email', href: null, visible: true, order: 5 },
      {
        label: 'GitHub',
        icon: 'github',
        href: 'https://example.com/github',
        visible: true,
        order: 10,
      },
      {
        label: 'Hidden',
        icon: 'email',
        href: 'mailto:hidden@example.com',
        visible: false,
        order: 1,
      },
    ];

    expect(getVisibleSocialLinks(links).map(({ label }) => label)).toEqual([
      'GitHub',
      'LinkedIn',
    ]);
    expect(links.map(({ label }) => label)).toEqual([
      'LinkedIn',
      'Email',
      'GitHub',
      'Hidden',
    ]);
  });

  it('supports a visible configured email destination', () => {
    const email = {
      label: 'Email',
      icon: 'email',
      href: 'mailto:hello@example.com',
      order: 30,
      visible: true,
    } satisfies SocialLink;
    expect(getVisibleSocialLinks([email])).toEqual([email]);
  });
});
