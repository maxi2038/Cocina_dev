import { EmpleadosService } from './empleados.service';
import { CreateEmpleadoDto, UpdateEmpleadoDto } from './dto/empleado.dto';
export declare class EmpleadosController {
    private readonly empleadosService;
    constructor(empleadosService: EmpleadosService);
    findAll(): Promise<Omit<import("./entities/empleado.entity").Empleado, "password">[]>;
    findOne(id: number): Promise<import("./entities/empleado.entity").Empleado>;
    create(dto: CreateEmpleadoDto): Promise<Omit<import("./entities/empleado.entity").Empleado, "password">>;
    update(id: number, dto: UpdateEmpleadoDto): Promise<Omit<import("./entities/empleado.entity").Empleado, "password">>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
