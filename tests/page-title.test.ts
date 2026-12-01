import { describe, expect, it } from 'vitest';
import { pageTitle } from '../src/lib/page-title';

describe('pageTitle', () => {
  it('uses the site title for the home page', () => {
    expect(pageTitle()).toBe('Matthew Marberry | Portfolio V2');
  });

  it('places the section first on interior pages', () => {
    expect(pageTitle('Experience')).toBe(
      'Experience | Matthew Marberry | Portfolio V2',
    );
  });
});
