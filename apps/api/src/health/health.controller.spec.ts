import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns a health payload', () => {
    const result = new HealthController().getHealth();
    expect(result.ok).toBe(true);
    expect(result.service).toBe('home-meal-order-api');
  });
});
