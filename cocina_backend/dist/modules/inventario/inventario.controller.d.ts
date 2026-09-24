import { InventarioService } from './inventario.service';
import { CreateInventarioDto } from './dto/create-inventario.dto';
import { UpdateInventarioDto, AjustarStockDto } from './dto/update-inventario.dto';
export declare class InventarioController {
    private readonly inventarioService;
    constructor(inventarioService: InventarioService);
    findAll(categoria?: string): Promise<import("./entities/inventario.entity").Inventario[]>;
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
    findOne(id: number): Promise<import("./entities/inventario.entity").Inventario>;
    create(dto: CreateInventarioDto): Promise<import("./entities/inventario.entity").Inventario>;
    update(id: number, dto: UpdateInventarioDto): Promise<import("./entities/inventario.entity").Inventario>;
    ajustarStock(id: number, dto: AjustarStockDto): Promise<import("./entities/inventario.entity").Inventario>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
