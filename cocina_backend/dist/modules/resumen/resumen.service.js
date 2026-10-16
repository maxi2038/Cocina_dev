"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResumenService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const movimiento_entity_1 = require("../movimientos/entities/movimiento.entity");
const platillo_entity_1 = require("../platillos/entities/platillo.entity");
const date_helper_1 = require("../../config/date.helper");
let ResumenService = class ResumenService {
    constructor(movRepo, platilloRepo) {
        this.movRepo = movRepo;
        this.platilloRepo = platilloRepo;
    }
    async getDashboardData() {
        const hoy = (0, date_helper_1.getTodayMX)();
        const todosMovimientos = await this.movRepo.find({
            order: { fecha: 'DESC', id: 'DESC' },
        });
        const movHoy = todosMovimientos.filter((m) => m.fecha === hoy);
        const entradasHoy = movHoy
            .filter((m) => m.tipo === 'entrada')
            .reduce((s, m) => s + Number(m.monto), 0);
        const salidasHoy = movHoy
            .filter((m) => m.tipo === 'salida')
            .reduce((s, m) => s + Number(m.monto), 0);
        const balanceHoy = entradasHoy - salidasHoy;
        const totalEntradas = todosMovimientos
            .filter((m) => m.tipo === 'entrada')
            .reduce((s, m) => s + Number(m.monto), 0);
        const totalSalidas = todosMovimientos
            .filter((m) => m.tipo === 'salida')
            .reduce((s, m) => s + Number(m.monto), 0);
        const balanceTotal = totalEntradas - totalSalidas;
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
    async getEstadisticasSemanales(fechaReferencia) {
        const hoy = (0, date_helper_1.getTodayMX)();
        const lunes = (0, date_helper_1.getMondayOfWeekMX)(fechaReferencia || hoy);
        const domingo = (0, date_helper_1.getSundayOfWeekMX)(lunes);
        const todosMovimientos = await this.movRepo.find({
            order: { fecha: 'DESC', id: 'DESC' },
        });
        const nombresDias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const nombresCortos = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
        const dtLunes = (0, date_helper_1.parseDateLocalMX)(lunes);
        const diasSemana = [];
        for (let i = 0; i < 7; i++) {
            const cur = new Date(dtLunes.getFullYear(), dtLunes.getMonth(), dtLunes.getDate() + i, 12, 0, 0);
            const dateStr = (0, date_helper_1.formatDateISOMX)(cur);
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
        const setLunes = new Set();
        setLunes.add((0, date_helper_1.getMondayOfWeekMX)(hoy));
        todosMovimientos.forEach((m) => {
            if (m.fecha)
                setLunes.add((0, date_helper_1.getMondayOfWeekMX)(m.fecha));
        });
        const semanasDisponibles = Array.from(setLunes).sort((a, b) => b.localeCompare(a));
        return {
            semana: {
                lunes,
                domingo,
                esActual: lunes === (0, date_helper_1.getMondayOfWeekMX)(hoy),
                totalEntradas: totalEntradasSemana,
                totalSalidas: totalSalidasSemana,
                balance: balanceSemana,
                margen: margenSemana,
            },
            dias: diasSemana,
            semanasDisponibles,
        };
    }
};
exports.ResumenService = ResumenService;
exports.ResumenService = ResumenService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(movimiento_entity_1.Movimiento)),
    __param(1, (0, typeorm_1.InjectRepository)(platillo_entity_1.Platillo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ResumenService);
//# sourceMappingURL=resumen.service.js.map