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
exports.CreateMovimientoDto = void 0;
const class_validator_1 = require("class-validator");
class CreateMovimientoDto {
}
exports.CreateMovimientoDto = CreateMovimientoDto;
__decorate([
    (0, class_validator_1.IsIn)(['entrada', 'salida'], { message: 'El tipo debe ser "entrada" o "salida"' }),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "tipo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'El concepto no puede estar vacío' }),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "concepto", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'La categoría no puede estar vacía' }),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "categoria", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'El monto debe ser un número válido' }),
    (0, class_validator_1.IsPositive)({ message: 'El monto debe ser mayor a 0' }),
    __metadata("design:type", Number)
], CreateMovimientoDto.prototype, "monto", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "fecha", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "notas", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "descripcion", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "hora", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMovimientoDto.prototype, "tipoPago", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateMovimientoDto.prototype, "descuentos", void 0);
//# sourceMappingURL=create-movimiento.dto.js.map