import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { Platillo } from '../platillos/entities/platillo.entity';
import {
  getTodayMX,
  getMondayOfWeekMX,
  getSundayOfWeekMX,
  parseDateLocalMX,
  formatDateISOMX,
} from '../../config/date.helper';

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

  async getEstadisticasSemanales(fechaReferencia?: string) {
    const hoy = getTodayMX();
    const lunes = getMondayOfWeekMX(fechaReferencia || hoy);
    const domingo = getSundayOfWeekMX(lunes);

    // Todos los movimientos ordenados
    const todosMovimientos = await this.movRepo.find({
      order: { fecha: 'DESC', id: 'DESC' },
    });

    // Generar los 7 días de la semana seleccionada
    const nombresDias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const nombresCortos = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const dtLunes = parseDateLocalMX(lunes);

    const diasSemana = [];
    for (let i = 0; i < 7; i++) {
      const cur = new Date(dtLunes.getFullYear(), dtLunes.getMonth(), dtLunes.getDate() + i, 12, 0, 0);
      const dateStr = formatDateISOMX(cur);

      const movsDia = todosMovimientos.filter((m) => m.fecha === dateStr);
      const entradas = movsDia
        .filter((m) => m.tipo === 'entrada')
        .reduce((s, m) => s + Number(m.monto), 0);
      const salidas = movsDia
        .filter((m) => m.tipo === 'salida')
        .reduce((s, m) => s + Number(m.monto), 0);
      const balance = entradas - salidas;

      diasSemana.push({
        fecha: dateStr,
        nombreDia: nombresDias[i],
        nombreCorto: nombresCortos[i],
        esHoy: dateStr === hoy,
        entradas,
        salidas,
        balance,
        cantidadMovimientos: movsDia.length,
        movimientos: movsDia,
      });
    }

    const totalEntradasSemana = diasSemana.reduce((s, d) => s + d.entradas, 0);
    const totalSalidasSemana = diasSemana.reduce((s, d) => s + d.salidas, 0);
    const balanceSemana = totalEntradasSemana - totalSalidasSemana;
    const margenSemana = totalEntradasSemana > 0 ? (balanceSemana / totalEntradasSemana) * 100 : 0;

    // Obtener lista de todas las semanas con registros
    const setLunes = new Set<string>();
    setLunes.add(getMondayOfWeekMX(hoy));
    todosMovimientos.forEach((m) => {
      if (m.fecha) setLunes.add(getMondayOfWeekMX(m.fecha));
    });
    const semanasDisponibles = Array.from(setLunes).sort((a, b) => b.localeCompare(a));

    return {
      semana: {
        lunes,
        domingo,
        esActual: lunes === getMondayOfWeekMX(hoy),
        totalEntradas: totalEntradasSemana,
        totalSalidas: totalSalidasSemana,
        balance: balanceSemana,
        margen: margenSemana,
      },
      dias: diasSemana,
      semanasDisponibles,
    };
  }
}
