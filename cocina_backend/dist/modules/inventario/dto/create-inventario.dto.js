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
exports.CreateInventarioDto = void 0;
const class_validator_1 = require("class-validator");
class CreateInventarioDto {
}
exports.CreateInventarioDto = CreateInventarioDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'El nombre del insumo no puede estar vacío' }),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "nombre", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'La categoría no puede estar vacía' }),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "categoria", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'La cantidad debe ser un número' }),
    (0, class_validator_1.Min)(0, { message: 'La cantidad no puede ser negativa' }),
    __metadata("design:type", Number)
], CreateInventarioDto.prototype, "cantidad", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'La unidad de medida es obligatoria' }),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "unidad", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'El stock mínimo debe ser un número' }),
    (0, class_validator_1.Min)(0, { message: 'El stock mínimo no puede ser negativo' }),
    __metadata("design:type", Number)
], CreateInventarioDto.prototype, "stockMinimo", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'El precio unitario debe ser un número' }),
    (0, class_validator_1.Min)(0, { message: 'El precio unitario no puede ser negativo' }),
    __metadata("design:type", Number)
], CreateInventarioDto.prototype, "precioUnitario", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "proveedor", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateInventarioDto.prototype, "notas", void 0);
//# sourceMappingURL=create-inventario.dto.js.map