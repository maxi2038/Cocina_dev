"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InversionesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const inversion_entity_1 = require("./entities/inversion.entity");
const inversiones_service_1 = require("./inversiones.service");
const inversiones_controller_1 = require("./inversiones.controller");
let InversionesModule = class InversionesModule {
};
exports.InversionesModule = InversionesModule;
exports.InversionesModule = InversionesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([inversion_entity_1.Inversion])],
        controllers: [inversiones_controller_1.InversionesController],
        providers: [inversiones_service_1.InversionesService],
        exports: [inversiones_service_1.InversionesService],
    })
], InversionesModule);
//# sourceMappingURL=inversiones.module.js.map