export type TipoMovimiento = 'entrada' | 'salida';
export declare class Movimiento {
    id: number;
    tipo: TipoMovimiento;
    concepto: string;
    categoria: string;
    monto: number;
    fecha: string;
    comprobante_url: string;
    notas: string;
    descripcion: string;
    hora: string;
    createdAt: Date;
    updatedAt: Date;
}
