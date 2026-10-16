import { Controller, Get, Query } from '@nestjs/common';
import { ResumenService } from './resumen.service';

@Controller('resumen')
export class ResumenController {
  constructor(private readonly resumenService: ResumenService) {}

  @Get()
  getDashboard() {
    return this.resumenService.getDashboardData();
  }

  @Get('estadisticas')
  getEstadisticas(@Query('fecha') fecha?: string) {
    return this.resumenService.getEstadisticasSemanales(fecha);
  }
}
