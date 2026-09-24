import { Repository } from 'typeorm';
import { Inversion } from './entities/inversion.entity';
import { CreateInversionDto, UpdateInversionDto } from './dto/create-inversion.dto';
export declare class InversionesService {
    private readonly inversionRepo;
    constructor(inversionRepo: Repository<Inversion>);
    findAll(): Promise<Inversion[]>;
    findOne(id: number): Promise<Inversion>;
    create(dto: CreateInversionDto): Promise<Inversion>;
    update(id: number, dto: UpdateInversionDto): Promise<Inversion>;
    remove(id: number): Promise<{
        message: string;
    }>;
    getTotales(): Promise<{
        totalInvertido: number;
        distribucion: {
            categoria: string;
            total: number;
            porcentaje: number;
        }[];
        cantidadRegistros: number;
    }>;
}
