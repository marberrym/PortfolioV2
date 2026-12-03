import { profile } from '../data/profile';

export function pageTitle(section?: string) {
  return section
    ? `${section} | ${profile.name}`
    : `${profile.name} | ${profile.jobTitle}`;
}
