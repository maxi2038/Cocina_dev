import { Repository } from 'typeorm';
import { Movimiento } from '../movimientos/entities/movimiento.entity';
import { Platillo } from '../platillos/entities/platillo.entity';
export declare class ResumenService {
    private readonly movRepo;
    private readonly platilloRepo;
    constructor(movRepo: Repository<Movimiento>, platilloRepo: Repository<Platillo>);
    getDashboardData(): Promise<{
        fecha: string;
        hoy: {
            entradas: number;
            salidas: number;
            balance: number;
            cantidadMovimientos: number;
        };
        acumulado: {
            entradas: number;
            salidas: number;
            balance: number;
            cantidadMovimientos: number;
        };
        ultimosMovimientos: Movimiento[];
        menuHoy: Platillo[];
    }>;
    getEstadisticasSemanales(fechaReferencia?: string): Promise<{
        semana: {
            lunes: string;
            domingo: string;
            esActual: boolean;
            totalEntradas: any;
            totalSalidas: any;
            balance: number;
            margen: number;
        };
        dias: any[];
        semanasDisponibles: string[];
    }>;
}
