import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { PlatillosService } from './platillos.service';
import { CreatePlatilloDto } from './dto/create-platillo.dto';
import { UpdatePlatilloDto } from './dto/update-platillo.dto';
import { RegistrarVentaDto } from './dto/registrar-venta.dto';

@Controller('platillos')
export class PlatillosController {
  constructor(private readonly platillosService: PlatillosService) {}

  @Get()
  findAll(@Query('disponibleHoy') disponibleHoy?: string) {
    const soloDisponibles = disponibleHoy === 'true';
    return this.platillosService.findAll(soloDisponibles);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.platillosService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreatePlatilloDto) {
    return this.platillosService.create(dto);
  }

  @Post('venta')
  registrarVenta(@Body() dto: RegistrarVentaDto) {
    return this.platillosService.registrarVenta(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePlatilloDto,
  ) {
    return this.platillosService.update(id, dto);
  }

  @Patch(':id/toggle')
  toggleDisponible(@Param('id', ParseIntPipe) id: number) {
    return this.platillosService.toggleDisponible(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.platillosService.remove(id);
  }
}
