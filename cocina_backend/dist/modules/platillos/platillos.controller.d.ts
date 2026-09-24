import { PlatillosService } from './platillos.service';
import { CreatePlatilloDto } from './dto/create-platillo.dto';
import { UpdatePlatilloDto } from './dto/update-platillo.dto';
import { RegistrarVentaDto } from './dto/registrar-venta.dto';
export declare class PlatillosController {
    private readonly platillosService;
    constructor(platillosService: PlatillosService);
    findAll(disponibleHoy?: string): Promise<import("./entities/platillo.entity").Platillo[]>;
    findOne(id: number): Promise<import("./entities/platillo.entity").Platillo>;
    create(dto: CreatePlatilloDto): Promise<import("./entities/platillo.entity").Platillo>;
    registrarVenta(dto: RegistrarVentaDto): Promise<{
        message: string;
        movimiento: import("../movimientos/entities/movimiento.entity").Movimiento;
    }>;
    update(id: number, dto: UpdatePlatilloDto): Promise<import("./entities/platillo.entity").Platillo>;
    toggleDisponible(id: number): Promise<import("./entities/platillo.entity").Platillo>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
