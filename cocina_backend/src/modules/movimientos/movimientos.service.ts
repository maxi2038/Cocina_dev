import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movimiento } from './entities/movimiento.entity';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
import { UpdateMovimientoDto } from './dto/update-movimiento.dto';
import { getTodayMX, getHoraMX } from '../../config/date.helper';

@Injectable()
export class MovimientosService {
  constructor(
    @InjectRepository(Movimiento)
    private readonly movimientoRepo: Repository<Movimiento>,
  ) {}

  private serializeNotas(
    notas?: string | null,
    tipoPago?: string | null,
    descuentos?: any[],
    descripcion?: string | null,
    hora?: string | null,
  ): string | null {
    const meta: Record<string, any> = {};
    if (hora) meta.hora = hora;
    if (descripcion) meta.descripcion = descripcion;
    if (tipoPago) meta.tipoPago = tipoPago;
    if (Array.isArray(descuentos) && descuentos.length > 0) meta.descuentos = descuentos;

    if (Object.keys(meta).length === 0) return notas || null;

    const metaStr = `__meta__:${JSON.stringify(meta)}`;
    return notas ? `${metaStr} | ${notas}` : metaStr;
  }

  private formatMovimiento(mov: Movimiento): any {
    let tipoPago: string | null = null;
    let descuentos: any[] = [];
    let descripcion: string | null = null;
    let hora: string | null = null;
    let notas = mov.notas || null;

    if (notas && notas.startsWith('__meta__:')) {
      try {
        const sepIdx = notas.indexOf(' | ');
        const jsonPart =
          sepIdx !== -1
            ? notas.slice('__meta__:'.length, sepIdx)
            : notas.slice('__meta__:'.length);
        const meta = JSON.parse(jsonPart);
        tipoPago = meta.tipoPago || null;
        descuentos = meta.descuentos || [];
        descripcion = meta.descripcion || null;
        hora = meta.hora || null;
        notas = sepIdx !== -1 ? notas.slice(sepIdx + 3) : null;
      } catch (_) {
        /* ignorar si falla el parse */
      }
    }

    return {
      ...mov,
      monto: Number(mov.monto),
      notas,
      tipoPago,
      descuentos,
      descripcion,
      hora,
    };
  }

  async findAll(tipo?: 'entrada' | 'salida', fecha?: string): Promise<any[]> {
    const query = this.movimientoRepo.createQueryBuilder('m');

    if (tipo) {
      query.andWhere('m.tipo = :tipo', { tipo });
    }

    if (fecha) {
      query.andWhere('m.fecha = :fecha', { fecha });
    }

    const rows = await query.orderBy('m.fecha', 'DESC').addOrderBy('m.id', 'DESC').getMany();
    return rows.map((m) => this.formatMovimiento(m));
  }

  async findOne(id: number): Promise<any> {
    const mov = await this.movimientoRepo.findOne({ where: { id } });
    if (!mov) {
      throw new NotFoundException(`Movimiento con ID ${id} no encontrado`);
    }
    return this.formatMovimiento(mov);
  }

  async create(dto: CreateMovimientoDto): Promise<any> {
    const { tipoPago, descuentos, notas, descripcion, hora, ...rest } = dto;
    const finalHora = hora || getHoraMX();
    const nuevo = this.movimientoRepo.create({
      ...rest,
      fecha: dto.fecha || getTodayMX(),
      notas:
        this.serializeNotas(notas, tipoPago, descuentos, descripcion, finalHora) ??
        undefined,
    });
    const saved = await this.movimientoRepo.save(nuevo);
    return this.formatMovimiento(saved);
  }

  async update(id: number, dto: UpdateMovimientoDto): Promise<any> {
    const existing = await this.movimientoRepo.findOne({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Movimiento con ID ${id} no encontrado`);
    }

    const formattedExisting = this.formatMovimiento(existing);
    const { tipoPago, descuentos, notas, descripcion, hora, ...rest } = dto;

    const finalTipoPago = tipoPago !== undefined ? tipoPago : formattedExisting.tipoPago;
    const finalDescuentos = descuentos !== undefined ? descuentos : formattedExisting.descuentos;
    const finalNotas = notas !== undefined ? notas : formattedExisting.notas;
    const finalDescripcion =
      descripcion !== undefined ? (descripcion || null) : formattedExisting.descripcion;
    const finalHora = hora !== undefined ? hora : formattedExisting.hora;

    Object.assign(existing, rest);
    existing.notas = this.serializeNotas(
      finalNotas,
      finalTipoPago,
      finalDescuentos,
      finalDescripcion,
      finalHora,
    ) as any;

    const updated = await this.movimientoRepo.save(existing);
    return this.formatMovimiento(updated);
  }

  async remove(id: number): Promise<{ message: string }> {
    const mov = await this.movimientoRepo.findOne({ where: { id } });
    if (!mov) {
      throw new NotFoundException(`Movimiento con ID ${id} no encontrado`);
    }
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
