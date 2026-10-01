import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { Platillo } from '../platillos/entities/platillo.entity';
import { getTodayMX } from '../../config/date.helper';

@Injectable()
export class ResumenService {
  constructor(
    @InjectRepository(Movimiento)
    private readonly movRepo: Repository<Movimiento>,
    @InjectRepository(Platillo)
    private readonly platilloRepo: Repository<Platillo>,
  ) {}

  async getDashboardData() {
    const hoy = getTodayMX();

    // Todos los movimientos
    const todosMovimientos = await this.movRepo.find({
      order: { fecha: 'DESC', id: 'DESC' },
    });

    // Movimientos de hoy
    const movHoy = todosMovimientos.filter((m) => m.fecha === hoy);
    const entradasHoy = movHoy
      .filter((m) => m.tipo === 'entrada')
      .reduce((s, m) => s + Number(m.monto), 0);
    const salidasHoy = movHoy
      .filter((m) => m.tipo === 'salida')
      .reduce((s, m) => s + Number(m.monto), 0);
    const balanceHoy = entradasHoy - salidasHoy;

    // Totales acumulados
    const totalEntradas = todosMovimientos
      .filter((m) => m.tipo === 'entrada')
      .reduce((s, m) => s + Number(m.monto), 0);
    const totalSalidas = todosMovimientos
      .filter((m) => m.tipo === 'salida')
      .reduce((s, m) => s + Number(m.monto), 0);
    const balanceTotal = totalEntradas - totalSalidas;

    // Platillos disponibles hoy
    const platillosHoy = await this.platilloRepo.find({
      where: { disponibleHoy: true, activo: true },
      order: { categoria: 'ASC', nombre: 'ASC' },
    });

    return {
      fecha: hoy,
      hoy: {
        entradas: entradasHoy,
        salidas: salidasHoy,
        balance: balanceHoy,
        cantidadMovimientos: movHoy.length,
      },
      acumulado: {
        entradas: totalEntradas,
        salidas: totalSalidas,
        balance: balanceTotal,
        cantidadMovimientos: todosMovimientos.length,
      },
      ultimosMovimientos: todosMovimientos.slice(0, 8),
      menuHoy: platillosHoy,
    };
  }
}
