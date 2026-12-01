export type SocialIcon = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  label: string;
  href: `https://${string}` | `mailto:${string}` | null;
  icon: SocialIcon;
  order: number;
  visible: boolean;
}

export const socials: readonly SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/marberrym',
    icon: 'github',
    order: 10,
    visible: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/matthewmarberry/',
    icon: 'linkedin',
    order: 20,
    visible: true,
  },
  {
    label: 'Email',
    href: 'mailto:marberrym@gmail.com',
    icon: 'email',
    order: 30,
    visible: true,
  },
];

export function getVisibleSocialLinks(links: readonly SocialLink[] = socials) {
  return links
    .flatMap((link) =>
      link.visible && link.href ? [{ ...link, href: link.href }] : [],
    )
    .sort((a, b) => a.order - b.order);
}
