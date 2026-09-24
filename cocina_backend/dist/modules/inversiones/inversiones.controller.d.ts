import { InversionesService } from './inversiones.service';
import { CreateInversionDto, UpdateInversionDto } from './dto/create-inversion.dto';
export declare class InversionesController {
    private readonly inversionesService;
    constructor(inversionesService: InversionesService);
    findAll(): Promise<import("./entities/inversion.entity").Inversion[]>;
    getTotales(): Promise<{
        totalInvertido: number;
        distribucion: {
            categoria: string;
            total: number;
            porcentaje: number;
        }[];
        cantidadRegistros: number;
    }>;
    findOne(id: number): Promise<import("./entities/inversion.entity").Inversion>;
    create(dto: CreateInversionDto): Promise<import("./entities/inversion.entity").Inversion>;
    update(id: number, dto: UpdateInversionDto): Promise<import("./entities/inversion.entity").Inversion>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
