import { Repository } from 'typeorm';
import { Movimiento } from './entities/movimiento.entity';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
import { UpdateMovimientoDto } from './dto/update-movimiento.dto';
export declare class MovimientosService {
    private readonly movimientoRepo;
    constructor(movimientoRepo: Repository<Movimiento>);
    private serializeNotas;
    private formatMovimiento;
    findAll(tipo?: 'entrada' | 'salida', fecha?: string): Promise<any[]>;
    findOne(id: number): Promise<any>;
    create(dto: CreateMovimientoDto): Promise<any>;
    update(id: number, dto: UpdateMovimientoDto): Promise<any>;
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
