import { getNextPage } from '../src/server/engine/branchingEngine.js';

describe('Branching engine', () => {
  test('returns default next when no branching', () => {
    const page = { next: 'page-b' };
    const result = getNextPage(page, {});
    expect(result).toBe('page-b');
  });

  test('returns branching next when condition matches', () => {
    const page = {
      branching: [{ condition: { field: 'level', operator: 'equals', value: 'professional' }, next: 'pro-page' }],
      next: 'default-page'
    };
    const answers = { 'page-a': { level: 'professional' } };
    expect(getNextPage(page, answers)).toBe('pro-page');
  });

  test('returns default next when condition does not match', () => {
    const page = {
      branching: [{ condition: { field: 'level', operator: 'equals', value: 'professional' }, next: 'pro-page' }],
      next: 'default-page'
    };
    const answers = { 'page-a': { level: 'beginner' } };
    expect(getNextPage(page, answers)).toBe('default-page');
  });

  test('notEquals operator', () => {
    const page = {
      branching: [{ condition: { field: 'type', operator: 'notEquals', value: 'standard' }, next: 'other' }],
      next: 'default'
    };
    expect(getNextPage(page, { p: { type: 'advanced' } })).toBe('other');
    expect(getNextPage(page, { p: { type: 'standard' } })).toBe('default');
  });

  test('greaterThan operator', () => {
    const page = {
      branching: [{ condition: { field: 'score', operator: 'greaterThan', value: '50' }, next: 'pass' }],
      next: 'fail'
    };
    expect(getNextPage(page, { p: { score: '80' } })).toBe('pass');
    expect(getNextPage(page, { p: { score: '30' } })).toBe('fail');
  });

  test('in operator', () => {
    const page = {
      branching: [{ condition: { field: 'type', operator: 'in', value: ['a', 'b'] }, next: 'yes' }],
      next: 'no'
    };
    expect(getNextPage(page, { p: { type: 'a' } })).toBe('yes');
    expect(getNextPage(page, { p: { type: 'c' } })).toBe('no');
  });
});
