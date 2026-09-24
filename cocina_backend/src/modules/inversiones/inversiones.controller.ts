import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { InversionesService } from './inversiones.service';
import { CreateInversionDto, UpdateInversionDto } from './dto/create-inversion.dto';

@Controller('inversiones')
export class InversionesController {
  constructor(private readonly inversionesService: InversionesService) {}

  @Get()
  findAll() {
    return this.inversionesService.findAll();
  }

  @Get('totales')
  getTotales() {
    return this.inversionesService.getTotales();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inversionesService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateInversionDto) {
    return this.inversionesService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInversionDto,
  ) {
    return this.inversionesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inversionesService.remove(id);
  }
}
