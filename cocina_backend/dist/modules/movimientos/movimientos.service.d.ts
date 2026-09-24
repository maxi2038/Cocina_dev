import { Repository } from 'typeorm';
import { Movimiento } from './entities/movimiento.entity';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
export declare class MovimientosService {
    private readonly movimientoRepo;
    constructor(movimientoRepo: Repository<Movimiento>);
    findAll(tipo?: 'entrada' | 'salida', fecha?: string): Promise<Movimiento[]>;
    findOne(id: number): Promise<Movimiento>;
    create(dto: CreateMovimientoDto): Promise<Movimiento>;
    remove(id: number): Promise<{
        message: string;
    }>;
    getTotales(): Promise<{
        totalEntradas: number;
        totalSalidas: number;
        balanceNeto: number;
        cantidadRegistros: number;
    }>;
}
