import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      ok: true,
      service: 'home-meal-order-api',
      timestamp: new Date().toISOString(),
    };
  }
}
