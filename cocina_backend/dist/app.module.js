"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const database_config_1 = require("./config/database.config");
const health_controller_1 = require("./health.controller");
const movimientos_module_1 = require("./modules/movimientos/movimientos.module");
const platillos_module_1 = require("./modules/platillos/platillos.module");
const inventario_module_1 = require("./modules/inventario/inventario.module");
const productos_module_1 = require("./modules/productos/productos.module");
const inversiones_module_1 = require("./modules/inversiones/inversiones.module");
const resumen_module_1 = require("./modules/resumen/resumen.module");
const empleados_module_1 = require("./modules/empleados/empleados.module");
const auth_module_1 = require("./modules/auth/auth.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                useFactory: () => (0, database_config_1.getDatabaseConfig)(),
            }),
            movimientos_module_1.MovimientosModule,
            platillos_module_1.PlatillosModule,
            inventario_module_1.InventarioModule,
            productos_module_1.ProductosModule,
            inversiones_module_1.InversionesModule,
            resumen_module_1.ResumenModule,
            empleados_module_1.EmpleadosModule,
            auth_module_1.AuthModule,
        ],
        controllers: [health_controller_1.HealthController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map