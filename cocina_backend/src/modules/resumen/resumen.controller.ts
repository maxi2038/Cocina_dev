import { Controller, Get } from '@nestjs/common';
import { ResumenService } from './resumen.service';

@Controller('resumen')
export class ResumenController {
  constructor(private readonly resumenService: ResumenService) {}

  @Get()
  getDashboard() {
    return this.resumenService.getDashboardData();
  }
}
