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
exports.MovimientosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const movimiento_entity_1 = require("./entities/movimiento.entity");
const date_helper_1 = require("../../config/date.helper");
let MovimientosService = class MovimientosService {
    constructor(movimientoRepo) {
        this.movimientoRepo = movimientoRepo;
    }
    async findAll(tipo, fecha) {
        const query = this.movimientoRepo.createQueryBuilder('m');
        if (tipo) {
            query.andWhere('m.tipo = :tipo', { tipo });
        }
        if (fecha) {
            query.andWhere('m.fecha = :fecha', { fecha });
        }
        return query.orderBy('m.fecha', 'DESC').addOrderBy('m.id', 'DESC').getMany();
    }
    async findOne(id) {
        const mov = await this.movimientoRepo.findOne({ where: { id } });
        if (!mov) {
            throw new common_1.NotFoundException(`Movimiento con ID ${id} no encontrado`);
        }
        return mov;
    }
    async create(dto) {
        const nuevo = this.movimientoRepo.create({
            ...dto,
            fecha: dto.fecha || (0, date_helper_1.getTodayMX)(),
            hora: dto.hora || (0, date_helper_1.getHoraMX)(),
        });
        return this.movimientoRepo.save(nuevo);
    }
    async remove(id) {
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
};
exports.MovimientosService = MovimientosService;
exports.MovimientosService = MovimientosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(movimiento_entity_1.Movimiento)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MovimientosService);
//# sourceMappingURL=movimientos.service.js.map