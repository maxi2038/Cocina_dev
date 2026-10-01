import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  // Este endpoint queda en /api/health (con el prefijo global)
  @Get('health')
  check() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
