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
exports.PlatillosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const platillo_entity_1 = require("./entities/platillo.entity");
const movimiento_entity_1 = require("../movimientos/entities/movimiento.entity");
const date_helper_1 = require("../../config/date.helper");
let PlatillosService = class PlatillosService {
    constructor(platilloRepo, movimientoRepo) {
        this.platilloRepo = platilloRepo;
        this.movimientoRepo = movimientoRepo;
    }
    async findAll(soloDisponibles = false) {
        const where = { activo: true };
        if (soloDisponibles) {
            where.disponibleHoy = true;
        }
        return this.platilloRepo.find({
            where,
            order: { categoria: 'ASC', nombre: 'ASC' },
        });
    }
    async findOne(id) {
        const platillo = await this.platilloRepo.findOne({ where: { id, activo: true } });
        if (!platillo) {
            throw new common_1.NotFoundException(`Platillo con ID ${id} no encontrado`);
        }
        return platillo;
    }
    async create(dto) {
        const nuevo = this.platilloRepo.create({
            ...dto,
            disponibleHoy: dto.disponibleHoy ?? true,
            esPermanente: dto.esPermanente ?? false,
        });
        return this.platilloRepo.save(nuevo);
    }
    async update(id, dto) {
        const platillo = await this.findOne(id);
        Object.assign(platillo, dto);
        return this.platilloRepo.save(platillo);
    }
    async toggleDisponible(id) {
        const platillo = await this.findOne(id);
        platillo.disponibleHoy = !platillo.disponibleHoy;
        return this.platilloRepo.save(platillo);
    }
    async remove(id) {
        const platillo = await this.findOne(id);
        await this.platilloRepo.remove(platillo);
        return { message: `Platillo #${id} eliminado correctamente` };
    }
    async registrarVenta(dto) {
        for (const item of dto.descuentos) {
            const platillo = await this.platilloRepo.findOne({ where: { id: item.id } });
            if (platillo) {
                platillo.cantidadDisponible = Math.max(0, platillo.cantidadDisponible - item.cantidad);
                await this.platilloRepo.save(platillo);
            }
        }
        const metaStr = `__meta__:${JSON.stringify({ hora: (0, date_helper_1.getHoraMX)(), descuentos: dto.descuentos || [] })}`;
        const nuevoMov = this.movimientoRepo.create({
            tipo: 'entrada',
            concepto: dto.concepto,
            categoria: dto.categoria || 'Ventas',
            monto: dto.monto,
            fecha: (0, date_helper_1.getTodayMX)(),
            notas: `${metaStr} | Venta registrada desde módulo de comidas (${dto.tipoVenta})`,
        });
        const movimientoGuardado = await this.movimientoRepo.save(nuevoMov);
        return {
            message: 'Venta registrada con éxito y porciones descontadas',
            movimiento: movimientoGuardado,
        };
    }
};
exports.PlatillosService = PlatillosService;
exports.PlatillosService = PlatillosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(platillo_entity_1.Platillo)),
    __param(1, (0, typeorm_1.InjectRepository)(movimiento_entity_1.Movimiento)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PlatillosService);
//# sourceMappingURL=platillos.service.js.map