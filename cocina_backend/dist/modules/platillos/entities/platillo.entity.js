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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Platillo = void 0;
const typeorm_1 = require("typeorm");
let Platillo = class Platillo {
};
exports.Platillo = Platillo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Platillo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], Platillo.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], Platillo.prototype, "categoria", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], Platillo.prototype, "precio", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'cantidad_disponible', default: 0 }),
    __metadata("design:type", Number)
], Platillo.prototype, "cantidadDisponible", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', name: 'disponible_hoy', default: true }),
    (0, typeorm_1.Index)('idx_platillos_disponible'),
    __metadata("design:type", Boolean)
], Platillo.prototype, "disponibleHoy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', name: 'es_permanente', default: false }),
    __metadata("design:type", Boolean)
], Platillo.prototype, "esPermanente", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Platillo.prototype, "activo", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp', name: 'created_at' }),
    __metadata("design:type", Date)
], Platillo.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp', name: 'updated_at' }),
    __metadata("design:type", Date)
], Platillo.prototype, "updatedAt", void 0);
exports.Platillo = Platillo = __decorate([
    (0, typeorm_1.Entity)('platillos')
], Platillo);
//# sourceMappingURL=platillo.entity.js.map