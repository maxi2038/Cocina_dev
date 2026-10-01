export declare class CreateEmpleadoDto {
    nombre: string;
    email: string;
    password: string;
    rol?: 'admin' | 'empleado';
    diasTurno?: string[];
    horaInicio?: string;
    horaFin?: string;
    modulosPermitidos?: string[];
}
export declare class UpdateEmpleadoDto {
    nombre?: string;
    email?: string;
    password?: string;
    rol?: 'admin' | 'empleado';
    activo?: boolean;
    diasTurno?: string[];
    horaInicio?: string;
    horaFin?: string;
    modulosPermitidos?: string[];
}
