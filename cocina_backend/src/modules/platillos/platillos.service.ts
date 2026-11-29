import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Platillo } from './entities/platillo.entity';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { CreatePlatilloDto } from './dto/create-platillo.dto';
import { UpdatePlatilloDto } from './dto/update-platillo.dto';
import { RegistrarVentaDto } from './dto/registrar-venta.dto';
import { getTodayMX, getHoraMX } from '../../config/date.helper';


@Injectable()
export class PlatillosService {
  constructor(
    @InjectRepository(Platillo)
    private readonly platilloRepo: Repository<Platillo>,
    @InjectRepository(Movimiento)
    private readonly movimientoRepo: Repository<Movimiento>,
  ) {}

  async findAll(soloDisponibles = false): Promise<Platillo[]> {
    const where: any = { activo: true };
    if (soloDisponibles) {
      where.disponibleHoy = true;
    }
    return this.platilloRepo.find({
      where,
      order: { categoria: 'ASC', nombre: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Platillo> {
    const platillo = await this.platilloRepo.findOne({ where: { id, activo: true } });
    if (!platillo) {
      throw new NotFoundException(`Platillo con ID ${id} no encontrado`);
    }
    return platillo;
  }

  async create(dto: CreatePlatilloDto): Promise<Platillo> {
    const nuevo = this.platilloRepo.create({
      ...dto,
      disponibleHoy: dto.disponibleHoy ?? true,
      esPermanente: dto.esPermanente ?? false,
    });
    return this.platilloRepo.save(nuevo);
  }

  async update(id: number, dto: UpdatePlatilloDto): Promise<Platillo> {
    const platillo = await this.findOne(id);
    Object.assign(platillo, dto);
    return this.platilloRepo.save(platillo);
  }

  async toggleDisponible(id: number): Promise<Platillo> {
    const platillo = await this.findOne(id);
    platillo.disponibleHoy = !platillo.disponibleHoy;
    return this.platilloRepo.save(platillo);
  }

  async remove(id: number): Promise<{ message: string }> {
    const platillo = await this.findOne(id);
    await this.platilloRepo.remove(platillo);
    return { message: `Platillo #${id} eliminado correctamente` };
  }

  async registrarVenta(dto: RegistrarVentaDto) {
    // 1. Descontar las porciones de los platillos involucrados
    for (const item of dto.descuentos) {
      const platillo = await this.platilloRepo.findOne({ where: { id: item.id } });
      if (platillo) {
        platillo.cantidadDisponible = Math.max(0, platillo.cantidadDisponible - item.cantidad);
        await this.platilloRepo.save(platillo);
      }
    }

    // 2. Registrar el movimiento de entrada en caja
    const metaStr = `__meta__:${JSON.stringify({ hora: getHoraMX(), descuentos: dto.descuentos || [] })}`;
    const nuevoMov = this.movimientoRepo.create({
      tipo: 'entrada',
      concepto: dto.concepto,
      categoria: dto.categoria || 'Ventas',
      monto: dto.monto,
      fecha: getTodayMX(),
      notas: `${metaStr} | Venta registrada desde módulo de comidas (${dto.tipoVenta})`,
    });
    const movimientoGuardado = await this.movimientoRepo.save(nuevoMov);

    return {
      message: 'Venta registrada con éxito y porciones descontadas',
      movimiento: movimientoGuardado,
    };
  }
}
