import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
// TODO: re-habilitar bcrypt cuando la BD tenga passwords hasheados
// import * as bcrypt from 'bcrypt';
import { EmpleadosService } from '../empleados/empleados.service';
import { getHoraMX, getTodayMX } from '../../config/date.helper';

const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

@Injectable()
export class AuthService {
  constructor(
    private readonly empleadosService: EmpleadosService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    // 1. Verificar que el empleado existe
    const empleado = await this.empleadosService.findByEmail(email);
    if (!empleado || !empleado.activo) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    // 2. Verificar contraseña (temporalmente en texto plano)
    // TODO: revertir a bcrypt.compare cuando passwords estén hasheados
    const passOk = password === empleado.password;
    if (!passOk) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    // 3. Si es admin, acceso siempre
    if (empleado.rol === 'admin') {
      return this.generarToken(empleado);
    }

    // 4. Si es empleado, verificar turno
    this.verificarTurno(empleado);

    return this.generarToken(empleado);
  }

  private verificarTurno(empleado: any) {
    if (!empleado.diasTurno || !empleado.horaInicio || !empleado.horaFin) {
      throw new UnauthorizedException('No tienes un turno asignado. Contacta al administrador.');
    }

    // Día actual en México
    const ahora = new Date();
    const diaActual = new Intl.DateTimeFormat('es-MX', {
      timeZone: 'America/Mexico_City',
      weekday: 'long',
    }).format(ahora).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (!empleado.diasTurno.includes(diaActual)) {
      throw new UnauthorizedException(
        `Hoy (${diaActual}) no está en tu turno. Tus días son: ${empleado.diasTurno.join(', ')}.`,
      );
    }

    // Hora actual en México
    const horaMX = getHoraMX(); // "HH:MM"
    if (horaMX < empleado.horaInicio || horaMX >= empleado.horaFin) {
      throw new UnauthorizedException(
        `Fuera de tu horario. Tu turno es de ${empleado.horaInicio} a ${empleado.horaFin}.`,
      );
    }
  }

  private generarToken(empleado: any) {
    const payload = {
      sub: empleado.id,
      email: empleado.email,
      rol: empleado.rol,
      nombre: empleado.nombre,
      modulosPermitidos: empleado.modulosPermitidos,
    };
    return {
      access_token: this.jwtService.sign(payload),
      empleado: {
        id: empleado.id,
        nombre: empleado.nombre,
        email: empleado.email,
        rol: empleado.rol,
        modulosPermitidos: empleado.modulosPermitidos,
      },
    };
  }
}
