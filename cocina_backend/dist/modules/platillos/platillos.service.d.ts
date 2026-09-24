import { Repository } from 'typeorm';
import { Platillo } from './entities/platillo.entity';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { CreatePlatilloDto } from './dto/create-platillo.dto';
import { UpdatePlatilloDto } from './dto/update-platillo.dto';
import { RegistrarVentaDto } from './dto/registrar-venta.dto';
export declare class PlatillosService {
    private readonly platilloRepo;
    private readonly movimientoRepo;
    constructor(platilloRepo: Repository<Platillo>, movimientoRepo: Repository<Movimiento>);
    findAll(soloDisponibles?: boolean): Promise<Platillo[]>;
    findOne(id: number): Promise<Platillo>;
    create(dto: CreatePlatilloDto): Promise<Platillo>;
    update(id: number, dto: UpdatePlatilloDto): Promise<Platillo>;
    toggleDisponible(id: number): Promise<Platillo>;
    remove(id: number): Promise<{
        message: string;
    }>;
    registrarVenta(dto: RegistrarVentaDto): Promise<{
        message: string;
        movimiento: Movimiento;
    }>;
}
