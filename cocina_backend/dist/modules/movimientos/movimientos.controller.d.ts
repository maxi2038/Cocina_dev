import { MovimientosService } from './movimientos.service';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
import { UpdateMovimientoDto } from './dto/update-movimiento.dto';
export declare class MovimientosController {
    private readonly movimientosService;
    constructor(movimientosService: MovimientosService);
    findAll(tipo?: 'entrada' | 'salida', fecha?: string): Promise<any[]>;
    getTotales(): Promise<{
        totalEntradas: number;
        totalSalidas: number;
        balanceNeto: number;
        cantidadRegistros: number;
    }>;
    findOne(id: number): Promise<any>;
    create(dto: CreateMovimientoDto): Promise<any>;
    update(id: number, dto: UpdateMovimientoDto): Promise<any>;
    partialUpdate(id: number, dto: UpdateMovimientoDto): Promise<any>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
