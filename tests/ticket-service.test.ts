import { describe, it, expect } from 'vitest';
import { buildTicketWhere, getPagination } from '../lib/ticket-service';

describe('buildTicketWhere', () => {
  it('builds filters only for provided values', () => {
    expect(buildTicketWhere({ projectId: 'p1', status: 'OPEN' })).toEqual({ projectId: 'p1', status: 'OPEN' });
  });

  it('returns empty object when no filters', () => {
    expect(buildTicketWhere({})).toEqual({});
  });
});

describe('getPagination', () => {
  it('returns defaults and computes skip', () => {
    expect(getPagination(2, 10)).toEqual({ skip: 10, take: 10, page: 2, limit: 10 });
  });

  it('caps limit and normalizes invalid page', () => {
    expect(getPagination(0, 500)).toEqual({ skip: 0, take: 100, page: 1, limit: 100 });
  });
});
