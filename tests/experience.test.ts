import { describe, expect, it } from 'vitest';
import { experience } from '../src/data/experience';

describe('public experience timeline', () => {
  it('orders valid month ranges newest first with one current role', () => {
    const month = /^\d{4}-(0[1-9]|1[0-2])$/;
    expect(experience.filter(({ end }) => end === null)).toEqual([
      experience[0],
    ]);

    for (const [index, entry] of experience.entries()) {
      expect(entry.start).toMatch(month);
      if (entry.end !== null) {
        expect(entry.end).toMatch(month);
        expect(entry.start <= entry.end).toBe(true);
        expect(entry.end <= experience[index - 1].start).toBe(true);
      }
    }
  });

  it('preserves the Tensure promotion within the overall employment range', () => {
    expect(
      experience.find(({ employer }) => employer === 'Tensure Consulting'),
    ).toMatchObject({
      employer: 'Tensure Consulting',
      roles: ['Software Engineer', 'Lead Software Engineer'],
      start: '2020-06',
      end: '2024-08',
    });
  });
});
