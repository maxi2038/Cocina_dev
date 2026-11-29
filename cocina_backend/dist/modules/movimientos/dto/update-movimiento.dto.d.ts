import { TipoMovimiento } from '../entities/movimiento.entity';
export declare class UpdateMovimientoDto {
    tipo?: TipoMovimiento;
    concepto?: string;
    categoria?: string;
    monto?: number;
    fecha?: string;
    notas?: string;
    descripcion?: string;
    hora?: string;
    tipoPago?: string;
    descuentos?: any[];
}
