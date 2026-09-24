import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { Platillo } from '../platillos/entities/platillo.entity';
import { ResumenService } from './resumen.service';
import { ResumenController } from './resumen.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Movimiento, Platillo])],
  controllers: [ResumenController],
  providers: [ResumenService],
  exports: [ResumenService],
})
export class ResumenModule {}
