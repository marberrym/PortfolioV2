type MonthNumber =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12';

type CareerMonth = `${number}-${MonthNumber}`;

export interface ExperienceEntry {
  employer: string;
  roles: readonly [string, ...string[]];
  description: string;
  start: CareerMonth;
  end: CareerMonth | null;
}

// Most recent employer first. Roles within each entry run from first to last.
export const experience = [
  {
    employer: 'Intuit Mailchimp',
    roles: ['Senior Software Engineer'],
    description:
      'I help modernize legacy platform workflows, with a focus on data integrity and reliability. I take changes from technical planning through implementation, testing, and staged rollout.',
    start: '2024-08',
    end: null,
  },
  {
    employer: 'Tensure Consulting',
    roles: ['Software Engineer', 'Lead Software Engineer'],
    description:
      'I started by building and maintaining enterprise features. As Lead, I helped shape the roadmap and coordinated staged releases. I also helped design the technical interview process for engineering hires in India and conducted interviews.',
    start: '2020-06',
    end: '2024-08',
  },
  {
    employer: 'Cox Automotive',
    roles: ['Software Engineer'],
    description:
      'I helped roll out a replacement website by keeping data synchronized between the legacy and new versions during the transition.',
    start: '2019-09',
    end: '2020-06',
  },
  {
    employer: 'GRYYT',
    roles: ['Software Engineer'],
    description:
      'As the startup’s sole engineer, I designed databases, built frontend and backend features, and deployed applications to AWS.',
    start: '2018-02',
    end: '2019-09',
  },
] as const satisfies readonly ExperienceEntry[];
