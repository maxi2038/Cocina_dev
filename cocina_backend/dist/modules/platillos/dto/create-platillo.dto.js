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
exports.CreatePlatilloDto = void 0;
const class_validator_1 = require("class-validator");
class CreatePlatilloDto {
}
exports.CreatePlatilloDto = CreatePlatilloDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'El nombre del platillo no puede estar vacío' }),
    __metadata("design:type", String)
], CreatePlatilloDto.prototype, "nombre", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'La categoría no puede estar vacía' }),
    __metadata("design:type", String)
], CreatePlatilloDto.prototype, "categoria", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'El precio debe ser un número válido' }),
    (0, class_validator_1.Min)(0, { message: 'El precio debe ser mayor o igual a 0' }),
    __metadata("design:type", Number)
], CreatePlatilloDto.prototype, "precio", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'La cantidad disponible debe ser un número entero' }),
    (0, class_validator_1.Min)(0, { message: 'La cantidad no puede ser negativa' }),
    __metadata("design:type", Number)
], CreatePlatilloDto.prototype, "cantidadDisponible", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePlatilloDto.prototype, "disponibleHoy", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreatePlatilloDto.prototype, "esPermanente", void 0);
//# sourceMappingURL=create-platillo.dto.js.map