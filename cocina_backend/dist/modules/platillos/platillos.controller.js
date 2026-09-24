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
exports.PlatillosController = void 0;
const common_1 = require("@nestjs/common");
const platillos_service_1 = require("./platillos.service");
const create_platillo_dto_1 = require("./dto/create-platillo.dto");
const update_platillo_dto_1 = require("./dto/update-platillo.dto");
const registrar_venta_dto_1 = require("./dto/registrar-venta.dto");
let PlatillosController = class PlatillosController {
    constructor(platillosService) {
        this.platillosService = platillosService;
    }
    findAll(disponibleHoy) {
        const soloDisponibles = disponibleHoy === 'true';
        return this.platillosService.findAll(soloDisponibles);
    }
    findOne(id) {
        return this.platillosService.findOne(id);
    }
    create(dto) {
        return this.platillosService.create(dto);
    }
    registrarVenta(dto) {
        return this.platillosService.registrarVenta(dto);
    }
    update(id, dto) {
        return this.platillosService.update(id, dto);
    }
    toggleDisponible(id) {
        return this.platillosService.toggleDisponible(id);
    }
    remove(id) {
        return this.platillosService.remove(id);
    }
};
exports.PlatillosController = PlatillosController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('disponibleHoy')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_platillo_dto_1.CreatePlatilloDto]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('venta'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [registrar_venta_dto_1.RegistrarVentaDto]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "registrarVenta", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_platillo_dto_1.UpdatePlatilloDto]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/toggle'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "toggleDisponible", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PlatillosController.prototype, "remove", null);
exports.PlatillosController = PlatillosController = __decorate([
    (0, common_1.Controller)('platillos'),
    __metadata("design:paramtypes", [platillos_service_1.PlatillosService])
], PlatillosController);
//# sourceMappingURL=platillos.controller.js.map