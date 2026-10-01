import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDatabaseConfig } from './config/database.config';
import { HealthController } from './health.controller';

import { MovimientosModule } from './modules/movimientos/movimientos.module';
import { PlatillosModule } from './modules/platillos/platillos.module';
import { InventarioModule } from './modules/inventario/inventario.module';
import { ProductosModule } from './modules/productos/productos.module';
import { InversionesModule } from './modules/inversiones/inversiones.module';
import { ResumenModule } from './modules/resumen/resumen.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      useFactory: () => getDatabaseConfig(),
    }),
    MovimientosModule,
    PlatillosModule,
    InventarioModule,
    ProductosModule,
    InversionesModule,
    ResumenModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
