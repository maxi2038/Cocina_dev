export type TipoMovimiento = 'entrada' | 'salida';
export declare class Movimiento {
    id: number;
    tipo: TipoMovimiento;
    concepto: string;
    categoria: string;
    monto: number;
    fecha: string;
    notas: string;
    createdAt: Date;
    updatedAt: Date;
}
