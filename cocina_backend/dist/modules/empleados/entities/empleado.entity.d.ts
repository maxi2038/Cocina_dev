export type RolEmpleado = 'admin' | 'empleado';
export declare class Empleado {
    id: number;
    nombre: string;
    email: string;
    password: string;
    rol: RolEmpleado;
    activo: boolean;
    diasTurno: string[];
    horaInicio: string;
    horaFin: string;
    modulosPermitidos: string[];
    createdAt: Date;
    updatedAt: Date;
}
