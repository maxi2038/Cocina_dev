import { Repository } from 'typeorm';
import { Inventario } from './entities/inventario.entity';
import { CreateInventarioDto } from './dto/create-inventario.dto';
import { UpdateInventarioDto } from './dto/update-inventario.dto';
export declare class InventarioService {
    private readonly inventarioRepo;
    constructor(inventarioRepo: Repository<Inventario>);
    findAll(categoria?: string): Promise<Inventario[]>;
    findOne(id: number): Promise<Inventario>;
    create(dto: CreateInventarioDto): Promise<Inventario>;
    update(id: number, dto: UpdateInventarioDto): Promise<Inventario>;
    ajustarStock(id: number, delta: number): Promise<Inventario>;
    remove(id: number): Promise<{
        message: string;
    }>;
    getStats(): Promise<{
        totalArticulos: number;
        articulosBajoStock: number;
        valorTotalEstimado: number;
        insumosCriticos: {
            id: number;
            nombre: string;
            cantidad: number;
            stockMinimo: number;
            unidad: string;
        }[];
    }>;
}
