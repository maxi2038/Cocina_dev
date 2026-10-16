import { ResumenService } from './resumen.service';
export declare class ResumenController {
    private readonly resumenService;
    constructor(resumenService: ResumenService);
    getDashboard(): Promise<{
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
        ultimosMovimientos: import("../movimientos/entities/movimiento.entity").Movimiento[];
        menuHoy: import("../platillos/entities/platillo.entity").Platillo[];
    }>;
    getEstadisticas(fecha?: string): Promise<{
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
