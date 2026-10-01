import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movimiento } from './entities/movimiento.entity';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
import { getTodayMX, getHoraMX } from '../../config/date.helper';

@Injectable()
export class MovimientosService {
  constructor(
    @InjectRepository(Movimiento)
    private readonly movimientoRepo: Repository<Movimiento>,
  ) {}

  async findAll(tipo?: 'entrada' | 'salida', fecha?: string): Promise<Movimiento[]> {
    const query = this.movimientoRepo.createQueryBuilder('m');

    if (tipo) {
      query.andWhere('m.tipo = :tipo', { tipo });
    }

    if (fecha) {
      query.andWhere('m.fecha = :fecha', { fecha });
    }

    return query.orderBy('m.fecha', 'DESC').addOrderBy('m.id', 'DESC').getMany();
  }

  async findOne(id: number): Promise<Movimiento> {
    const mov = await this.movimientoRepo.findOne({ where: { id } });
    if (!mov) {
      throw new NotFoundException(`Movimiento con ID ${id} no encontrado`);
    }
    return mov;
  }

  async create(dto: CreateMovimientoDto): Promise<Movimiento> {
    const nuevo = this.movimientoRepo.create({
      ...dto,
      fecha: dto.fecha || getTodayMX(),
      hora: dto.hora || getHoraMX(),
    });
    return this.movimientoRepo.save(nuevo);
  }

  async remove(id: number): Promise<{ message: string }> {
    const mov = await this.findOne(id);
    await this.movimientoRepo.remove(mov);
    return { message: `Movimiento #${id} eliminado correctamente` };
  }

  async getTotales() {
    const movimientos = await this.movimientoRepo.find();
    const entradas = movimientos
      .filter((m) => m.tipo === 'entrada')
      .reduce((acc, m) => acc + Number(m.monto), 0);
    const salidas = movimientos
      .filter((m) => m.tipo === 'salida')
      .reduce((acc, m) => acc + Number(m.monto), 0);
    const balance = entradas - salidas;

    return {
      totalEntradas: entradas,
      totalSalidas: salidas,
      balanceNeto: balance,
      cantidadRegistros: movimientos.length,
    };
  }
}
