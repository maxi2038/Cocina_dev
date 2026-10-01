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