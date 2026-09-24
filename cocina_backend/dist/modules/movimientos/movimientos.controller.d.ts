import { MovimientosService } from './movimientos.service';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
export declare class MovimientosController {
    private readonly movimientosService;
    constructor(movimientosService: MovimientosService);
    findAll(tipo?: 'entrada' | 'salida', fecha?: string): Promise<import("./entities/movimiento.entity").Movimiento[]>;
    getTotales(): Promise<{
        totalEntradas: number;
        totalSalidas: number;
        balanceNeto: number;
        cantidadRegistros: number;
    }>;
    findOne(id: number): Promise<import("./entities/movimiento.entity").Movimiento>;
    create(dto: CreateMovimientoDto): Promise<import("./entities/movimiento.entity").Movimiento>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
