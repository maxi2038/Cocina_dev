import { Repository } from 'typeorm';
import { Empleado } from './entities/empleado.entity';
import { CreateEmpleadoDto, UpdateEmpleadoDto } from './dto/empleado.dto';
export declare class EmpleadosService {
    private readonly empleadoRepo;
    constructor(empleadoRepo: Repository<Empleado>);
    findAll(): Promise<Omit<Empleado, 'password'>[]>;
    findOne(id: number): Promise<Empleado>;
    findByEmail(email: string): Promise<Empleado | null>;
    create(dto: CreateEmpleadoDto): Promise<Omit<Empleado, 'password'>>;
    update(id: number, dto: UpdateEmpleadoDto): Promise<Omit<Empleado, 'password'>>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
