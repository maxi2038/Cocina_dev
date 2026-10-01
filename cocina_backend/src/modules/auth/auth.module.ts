import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { EmpleadosModule } from '../empleados/empleados.module';

@Module({
  imports: [
    EmpleadosModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'cocina_secret_key',
      signOptions: { expiresIn: '10h' },
    }),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
