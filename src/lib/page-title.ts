const siteTitle = 'Matthew Marberry | Portfolio V2';

export function pageTitle(section?: string): string {
  return section ? `${section} | ${siteTitle}` : siteTitle;
}
