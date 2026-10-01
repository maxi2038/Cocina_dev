"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const empleados_service_1 = require("../empleados/empleados.service");
const date_helper_1 = require("../../config/date.helper");
const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
let AuthService = class AuthService {
    constructor(empleadosService, jwtService) {
        this.empleadosService = empleadosService;
        this.jwtService = jwtService;
    }
    async login(email, password) {
        const empleado = await this.empleadosService.findByEmail(email);
        if (!empleado || !empleado.activo) {
            throw new common_1.UnauthorizedException('Credenciales incorrectas');
        }
        const passOk = await bcrypt.compare(password, empleado.password);
        if (!passOk) {
            throw new common_1.UnauthorizedException('Credenciales incorrectas');
        }
        if (empleado.rol === 'admin') {
            return this.generarToken(empleado);
        }
        this.verificarTurno(empleado);
        return this.generarToken(empleado);
    }
    verificarTurno(empleado) {
        if (!empleado.diasTurno || !empleado.horaInicio || !empleado.horaFin) {
            throw new common_1.UnauthorizedException('No tienes un turno asignado. Contacta al administrador.');
        }
        const ahora = new Date();
        const diaActual = new Intl.DateTimeFormat('es-MX', {
            timeZone: 'America/Mexico_City',
            weekday: 'long',
        }).format(ahora).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (!empleado.diasTurno.includes(diaActual)) {
            throw new common_1.UnauthorizedException(`Hoy (${diaActual}) no está en tu turno. Tus días son: ${empleado.diasTurno.join(', ')}.`);
        }
        const horaMX = (0, date_helper_1.getHoraMX)();
        if (horaMX < empleado.horaInicio || horaMX >= empleado.horaFin) {
            throw new common_1.UnauthorizedException(`Fuera de tu horario. Tu turno es de ${empleado.horaInicio} a ${empleado.horaFin}.`);
        }
    }
    generarToken(empleado) {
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
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [empleados_service_1.EmpleadosService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map