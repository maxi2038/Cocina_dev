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
    serializeNotas(notas, tipoPago, descuentos, descripcion, hora) {
        const meta = {};
        if (hora)
            meta.hora = hora;
        if (descripcion)
            meta.descripcion = descripcion;
        if (tipoPago)
            meta.tipoPago = tipoPago;
        if (Array.isArray(descuentos) && descuentos.length > 0)
            meta.descuentos = descuentos;
        if (Object.keys(meta).length === 0)
            return notas || null;
        const metaStr = `__meta__:${JSON.stringify(meta)}`;
        return notas ? `${metaStr} | ${notas}` : metaStr;
    }
    formatMovimiento(mov) {
        let tipoPago = null;
        let descuentos = [];
        let descripcion = null;
        let hora = null;
        let notas = mov.notas || null;
        if (notas && notas.startsWith('__meta__:')) {
            try {
                const sepIdx = notas.indexOf(' | ');
                const jsonPart = sepIdx !== -1
                    ? notas.slice('__meta__:'.length, sepIdx)
                    : notas.slice('__meta__:'.length);
                const meta = JSON.parse(jsonPart);
                tipoPago = meta.tipoPago || null;
                descuentos = meta.descuentos || [];
                descripcion = meta.descripcion || null;
                hora = meta.hora || null;
                notas = sepIdx !== -1 ? notas.slice(sepIdx + 3) : null;
            }
            catch (_) {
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
    async findAll(tipo, fecha) {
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
    async findOne(id) {
        const mov = await this.movimientoRepo.findOne({ where: { id } });
        if (!mov) {
            throw new common_1.NotFoundException(`Movimiento con ID ${id} no encontrado`);
        }
        return this.formatMovimiento(mov);
    }
    async create(dto) {
        const { tipoPago, descuentos, notas, descripcion, hora, ...rest } = dto;
        const finalHora = hora || (0, date_helper_1.getHoraMX)();
        const nuevo = this.movimientoRepo.create({
            ...rest,
            fecha: dto.fecha || (0, date_helper_1.getTodayMX)(),
            notas: this.serializeNotas(notas, tipoPago, descuentos, descripcion, finalHora) ??
                undefined,
        });
        const saved = await this.movimientoRepo.save(nuevo);
        return this.formatMovimiento(saved);
    }
    async update(id, dto) {
        const existing = await this.movimientoRepo.findOne({ where: { id } });
        if (!existing) {
            throw new common_1.NotFoundException(`Movimiento con ID ${id} no encontrado`);
        }
        const formattedExisting = this.formatMovimiento(existing);
        const { tipoPago, descuentos, notas, descripcion, hora, ...rest } = dto;
        const finalTipoPago = tipoPago !== undefined ? tipoPago : formattedExisting.tipoPago;
        const finalDescuentos = descuentos !== undefined ? descuentos : formattedExisting.descuentos;
        const finalNotas = notas !== undefined ? notas : formattedExisting.notas;
        const finalDescripcion = descripcion !== undefined ? (descripcion || null) : formattedExisting.descripcion;
        const finalHora = hora !== undefined ? hora : formattedExisting.hora;
        Object.assign(existing, rest);
        existing.notas = this.serializeNotas(finalNotas, finalTipoPago, finalDescuentos, finalDescripcion, finalHora);
        const updated = await this.movimientoRepo.save(existing);
        return this.formatMovimiento(updated);
    }
    async remove(id) {
        const mov = await this.movimientoRepo.findOne({ where: { id } });
        if (!mov) {
            throw new common_1.NotFoundException(`Movimiento con ID ${id} no encontrado`);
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
};
exports.MovimientosService = MovimientosService;
exports.MovimientosService = MovimientosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(movimiento_entity_1.Movimiento)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MovimientosService);
//# sourceMappingURL=movimientos.service.js.map