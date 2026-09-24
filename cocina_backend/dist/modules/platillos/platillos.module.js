"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatillosModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const platillo_entity_1 = require("./entities/platillo.entity");
const movimiento_entity_1 = require("../movimientos/entities/movimiento.entity");
const platillos_service_1 = require("./platillos.service");
const platillos_controller_1 = require("./platillos.controller");
let PlatillosModule = class PlatillosModule {
};
exports.PlatillosModule = PlatillosModule;
exports.PlatillosModule = PlatillosModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([platillo_entity_1.Platillo, movimiento_entity_1.Movimiento])],
        controllers: [platillos_controller_1.PlatillosController],
        providers: [platillos_service_1.PlatillosService],
        exports: [platillos_service_1.PlatillosService],
    })
], PlatillosModule);
//# sourceMappingURL=platillos.module.js.map