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
  start: CareerMonth;
  end: CareerMonth | null;
}

// Most recent employer first. Roles within each entry run from first to last.
export const experience = [
  {
    employer: 'Intuit Mailchimp',
    roles: ['Senior Software Engineer'],
    start: '2024-08',
    end: null,
  },
  {
    employer: 'Tensure Consulting',
    roles: ['Software Engineer', 'Lead Software Engineer'],
    start: '2020-06',
    end: '2024-08',
  },
  {
    employer: 'Cox Automotive',
    roles: ['Software Engineer'],
    start: '2019-09',
    end: '2020-06',
  },
  {
    employer: 'GRYYT',
    roles: ['Software Engineer'],
    start: '2018-02',
    end: '2019-09',
  },
] as const satisfies readonly ExperienceEntry[];
