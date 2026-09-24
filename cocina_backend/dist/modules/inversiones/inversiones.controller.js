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
exports.InversionesController = void 0;
const common_1 = require("@nestjs/common");
const inversiones_service_1 = require("./inversiones.service");
const create_inversion_dto_1 = require("./dto/create-inversion.dto");
let InversionesController = class InversionesController {
    constructor(inversionesService) {
        this.inversionesService = inversionesService;
    }
    findAll() {
        return this.inversionesService.findAll();
    }
    getTotales() {
        return this.inversionesService.getTotales();
    }
    findOne(id) {
        return this.inversionesService.findOne(id);
    }
    create(dto) {
        return this.inversionesService.create(dto);
    }
    update(id, dto) {
        return this.inversionesService.update(id, dto);
    }
    remove(id) {
        return this.inversionesService.remove(id);
    }
};
exports.InversionesController = InversionesController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InversionesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('totales'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], InversionesController.prototype, "getTotales", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], InversionesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_inversion_dto_1.CreateInversionDto]),
    __metadata("design:returntype", void 0)
], InversionesController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_inversion_dto_1.UpdateInversionDto]),
    __metadata("design:returntype", void 0)
], InversionesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], InversionesController.prototype, "remove", null);
exports.InversionesController = InversionesController = __decorate([
    (0, common_1.Controller)('inversiones'),
    __metadata("design:paramtypes", [inversiones_service_1.InversionesService])
], InversionesController);
//# sourceMappingURL=inversiones.controller.js.map