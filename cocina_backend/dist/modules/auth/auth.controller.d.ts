import { AuthService } from './auth.service';
declare class LoginDto {
    email: string;
    password: string;
}
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<{
        access_token: string;
        empleado: {
            id: any;
            nombre: any;
            email: any;
            rol: any;
            modulosPermitidos: any;
        };
    }>;
    me(req: any): {
        empleado: any;
    };
}
export {};
