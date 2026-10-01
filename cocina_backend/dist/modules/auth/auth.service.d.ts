import { JwtService } from '@nestjs/jwt';
import { EmpleadosService } from '../empleados/empleados.service';
export declare class AuthService {
    private readonly empleadosService;
    private readonly jwtService;
    constructor(empleadosService: EmpleadosService, jwtService: JwtService);
    login(email: string, password: string): Promise<{
        access_token: string;
        empleado: {
            id: any;
            nombre: any;
            email: any;
            rol: any;
            modulosPermitidos: any;
        };
    }>;
    private verificarTurno;
    private generarToken;
}
