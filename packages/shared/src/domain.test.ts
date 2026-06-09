import { describe, expect, it } from 'vitest';
import { canTransitionOrderStatus, formatMoney } from './domain';

describe('domain helpers', () => {
  it('formats cents as yuan', () => {
    expect(formatMoney(6800)).toBe('¥68.00');
  });

  it('allows valid order status transitions', () => {
    expect(canTransitionOrderStatus('pending_confirmation', 'confirmed')).toBe(
      true,
    );
    expect(canTransitionOrderStatus('completed', 'delivering')).toBe(false);
  });
});
