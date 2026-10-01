import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
// TODO: re-habilitar bcrypt cuando passwords estén hasheados
// import * as bcrypt from 'bcrypt';
import { Empleado } from './entities/empleado.entity';
import { CreateEmpleadoDto, UpdateEmpleadoDto } from './dto/empleado.dto';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepo: Repository<Empleado>,
  ) {}

  async findAll(): Promise<Omit<Empleado, 'password'>[]> {
    const empleados = await this.empleadoRepo.find({
      order: { createdAt: 'DESC' },
    });
    return empleados.map(({ password, ...rest }) => rest as Omit<Empleado, 'password'>);
  }

  async findOne(id: number): Promise<Empleado> {
    const emp = await this.empleadoRepo.findOne({ where: { id } });
    if (!emp) throw new NotFoundException(`Empleado #${id} no encontrado`);
    return emp;
  }

  async findByEmail(email: string): Promise<Empleado | null> {
    return this.empleadoRepo.findOne({ where: { email } });
  }

  async create(dto: CreateEmpleadoDto): Promise<Omit<Empleado, 'password'>> {
    const existe = await this.findByEmail(dto.email);
    if (existe) throw new ConflictException('Ya existe un empleado con ese email');

    // TODO: revertir a bcrypt cuando passwords estén hasheados
    // const hash = await bcrypt.hash(dto.password, 10);
    const nuevo = this.empleadoRepo.create({
      ...dto,
      password: dto.password, // texto plano temporal
      rol: dto.rol || 'empleado',
      modulosPermitidos: dto.modulosPermitidos || ['comidas-del-dia', 'entradas-salidas'],
    });
    const guardado = await this.empleadoRepo.save(nuevo);
    const { password, ...rest } = guardado;
    return rest as Omit<Empleado, 'password'>;
  }

  async update(id: number, dto: UpdateEmpleadoDto): Promise<Omit<Empleado, 'password'>> {
    const emp = await this.findOne(id);
    if (dto.password) {
      // TODO: revertir a bcrypt cuando passwords estén hasheados
      // dto.password = await bcrypt.hash(dto.password, 10);
    }
    Object.assign(emp, dto);
    const guardado = await this.empleadoRepo.save(emp);
    const { password, ...rest } = guardado;
    return rest as Omit<Empleado, 'password'>;
  }

  async remove(id: number): Promise<{ message: string }> {
    const emp = await this.findOne(id);
    await this.empleadoRepo.remove(emp);
    return { message: `Empleado #${id} eliminado` };
  }
}
