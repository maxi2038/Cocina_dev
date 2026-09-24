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
exports.ProductosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const producto_entity_1 = require("./entities/producto.entity");
let ProductosService = class ProductosService {
    constructor(productoRepo) {
        this.productoRepo = productoRepo;
    }
    async findAll(categoria) {
        const where = { activo: true };
        if (categoria && categoria !== 'Todas') {
            where.categoria = categoria;
        }
        return this.productoRepo.find({
            where,
            order: { categoria: 'ASC', nombre: 'ASC' },
        });
    }
    async findOne(id) {
        const prod = await this.productoRepo.findOne({ where: { id, activo: true } });
        if (!prod) {
            throw new common_1.NotFoundException(`Producto con ID ${id} no encontrado`);
        }
        return prod;
    }
    async create(dto) {
        const nuevo = this.productoRepo.create(dto);
        return this.productoRepo.save(nuevo);
    }
    async update(id, dto) {
        const prod = await this.findOne(id);
        Object.assign(prod, dto);
        return this.productoRepo.save(prod);
    }
    async remove(id) {
        const prod = await this.findOne(id);
        await this.productoRepo.remove(prod);
        return { message: `Producto #${id} eliminado correctamente` };
    }
};
exports.ProductosService = ProductosService;
exports.ProductosService = ProductosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(producto_entity_1.Producto)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProductosService);
//# sourceMappingURL=productos.service.js.map