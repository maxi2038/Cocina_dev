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
exports.InversionesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const inversion_entity_1 = require("./entities/inversion.entity");
const date_helper_1 = require("../../config/date.helper");
let InversionesService = class InversionesService {
    constructor(inversionRepo) {
        this.inversionRepo = inversionRepo;
    }
    async findAll() {
        return this.inversionRepo.find({
            order: { fecha: 'DESC', id: 'DESC' },
        });
    }
    async findOne(id) {
        const inv = await this.inversionRepo.findOne({ where: { id } });
        if (!inv) {
            throw new common_1.NotFoundException(`Inversión con ID ${id} no encontrada`);
        }
        return inv;
    }
    async create(dto) {
        const nuevo = this.inversionRepo.create({
            ...dto,
            fecha: dto.fecha || (0, date_helper_1.getTodayMX)(),
        });
        return this.inversionRepo.save(nuevo);
    }
    async update(id, dto) {
        const inv = await this.findOne(id);
        Object.assign(inv, dto);
        return this.inversionRepo.save(inv);
    }
    async remove(id) {
        const inv = await this.findOne(id);
        await this.inversionRepo.remove(inv);
        return { message: `Inversión #${id} eliminada correctamente` };
    }
    async getTotales() {
        const inversiones = await this.inversionRepo.find();
        const totalInvertido = inversiones.reduce((acc, i) => acc + Number(i.monto), 0);
        const categorias = [...new Set(inversiones.map((i) => i.categoria))];
        const distribucion = categorias.map((cat) => {
            const totalCat = inversiones
                .filter((i) => i.categoria === cat)
                .reduce((acc, i) => acc + Number(i.monto), 0);
            const porcentaje = totalInvertido > 0
                ? Math.round((totalCat / totalInvertido) * 100)
                : 0;
            return { categoria: cat, total: totalCat, porcentaje };
        });
        return {
            totalInvertido,
            distribucion,
            cantidadRegistros: inversiones.length,
        };
    }
};
exports.InversionesService = InversionesService;
exports.InversionesService = InversionesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(inversion_entity_1.Inversion)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], InversionesService);
//# sourceMappingURL=inversiones.service.js.map