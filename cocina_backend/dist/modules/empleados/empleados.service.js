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
exports.EmpleadosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcrypt");
const empleado_entity_1 = require("./entities/empleado.entity");
let EmpleadosService = class EmpleadosService {
    constructor(empleadoRepo) {
        this.empleadoRepo = empleadoRepo;
    }
    async findAll() {
        const empleados = await this.empleadoRepo.find({
            order: { createdAt: 'DESC' },
        });
        return empleados.map(({ password, ...rest }) => rest);
    }
    async findOne(id) {
        const emp = await this.empleadoRepo.findOne({ where: { id } });
        if (!emp)
            throw new common_1.NotFoundException(`Empleado #${id} no encontrado`);
        return emp;
    }
    async findByEmail(email) {
        return this.empleadoRepo.findOne({ where: { email } });
    }
    async create(dto) {
        const existe = await this.findByEmail(dto.email);
        if (existe)
            throw new common_1.ConflictException('Ya existe un empleado con ese email');
        const hash = await bcrypt.hash(dto.password, 10);
        const nuevo = this.empleadoRepo.create({
            ...dto,
            password: hash,
            rol: dto.rol || 'empleado',
            modulosPermitidos: dto.modulosPermitidos || ['comidas-del-dia', 'entradas-salidas'],
        });
        const guardado = await this.empleadoRepo.save(nuevo);
        const { password, ...rest } = guardado;
        return rest;
    }
    async update(id, dto) {
        const emp = await this.findOne(id);
        if (dto.password) {
            dto.password = await bcrypt.hash(dto.password, 10);
        }
        Object.assign(emp, dto);
        const guardado = await this.empleadoRepo.save(emp);
        const { password, ...rest } = guardado;
        return rest;
    }
    async remove(id) {
        const emp = await this.findOne(id);
        await this.empleadoRepo.remove(emp);
        return { message: `Empleado #${id} eliminado` };
    }
};
exports.EmpleadosService = EmpleadosService;
exports.EmpleadosService = EmpleadosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(empleado_entity_1.Empleado)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmpleadosService);
//# sourceMappingURL=empleados.service.js.map