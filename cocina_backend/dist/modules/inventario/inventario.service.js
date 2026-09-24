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
exports.InventarioService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const inventario_entity_1 = require("./entities/inventario.entity");
let InventarioService = class InventarioService {
    constructor(inventarioRepo) {
        this.inventarioRepo = inventarioRepo;
    }
    async findAll(categoria) {
        const where = {};
        if (categoria && categoria !== 'Todas') {
            where.categoria = categoria;
        }
        return this.inventarioRepo.find({
            where,
            order: { categoria: 'ASC', nombre: 'ASC' },
        });
    }
    async findOne(id) {
        const item = await this.inventarioRepo.findOne({ where: { id } });
        if (!item) {
            throw new common_1.NotFoundException(`Insumo con ID ${id} no encontrado`);
        }
        return item;
    }
    async create(dto) {
        const nuevo = this.inventarioRepo.create(dto);
        return this.inventarioRepo.save(nuevo);
    }
    async update(id, dto) {
        const item = await this.findOne(id);
        Object.assign(item, dto);
        return this.inventarioRepo.save(item);
    }
    async ajustarStock(id, delta) {
        const item = await this.findOne(id);
        const nuevaCant = Math.max(0, +(Number(item.cantidad) + delta).toFixed(2));
        item.cantidad = nuevaCant;
        return this.inventarioRepo.save(item);
    }
    async remove(id) {
        const item = await this.findOne(id);
        await this.inventarioRepo.remove(item);
        return { message: `Insumo #${id} eliminado del inventario` };
    }
    async getStats() {
        const items = await this.inventarioRepo.find();
        const totalArticulos = items.length;
        const bajoStock = items.filter((i) => Number(i.cantidad) <= Number(i.stockMinimo));
        const valorTotal = items.reduce((acc, i) => acc + Number(i.cantidad) * Number(i.precioUnitario), 0);
        return {
            totalArticulos,
            articulosBajoStock: bajoStock.length,
            valorTotalEstimado: valorTotal,
            insumosCriticos: bajoStock.map((i) => ({
                id: i.id,
                nombre: i.nombre,
                cantidad: i.cantidad,
                stockMinimo: i.stockMinimo,
                unidad: i.unidad,
            })),
        };
    }
};
exports.InventarioService = InventarioService;
exports.InventarioService = InventarioService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(inventario_entity_1.Inventario)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], InventarioService);
//# sourceMappingURL=inventario.service.js.map