import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Inversion } from './entities/inversion.entity';
import { InversionesService } from './inversiones.service';
import { InversionesController } from './inversiones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Inversion])],
  controllers: [InversionesController],
  providers: [InversionesService],
  exports: [InversionesService],
})
export class InversionesModule {}
