import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Platillo } from './entities/platillo.entity';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { PlatillosService } from './platillos.service';
import { PlatillosController } from './platillos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Platillo, Movimiento])],
  controllers: [PlatillosController],
  providers: [PlatillosService],
  exports: [PlatillosService],
})
export class PlatillosModule {}
