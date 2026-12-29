import { describe, expect, it } from 'vitest';
import { saleState } from './sale.ts';

describe('saleState', () => {
  const window = { from: '2026-12-17', to: '2027-01-10' };
  it.each([
    [new Date(2027, 0, 10, 23, 59), true, 'Until Jan 10'],
    [new Date(2027, 0, 11), false, 'Off sale'],
    [new Date(2026, 11, 17), true, 'Until Jan 10'],
    [new Date(2026, 11, 16, 23), false, 'From Dec 17'],
  ])('%s', (today, onSale, label) => expect(saleState(window, today)).toEqual({ onSale, label }));
  it('is off sale without a known window', () => expect(saleState(undefined, new Date())).toEqual({ onSale: false, label: 'Off sale' }));
});
