import { ProductosService } from './productos.service';
import { CreateProductoDto, UpdateProductoDto } from './dto/create-producto.dto';
export declare class ProductosController {
    private readonly productosService;
    constructor(productosService: ProductosService);
    findAll(categoria?: string): Promise<import("./entities/producto.entity").Producto[]>;
    findOne(id: number): Promise<import("./entities/producto.entity").Producto>;
    create(dto: CreateProductoDto): Promise<import("./entities/producto.entity").Producto>;
    update(id: number, dto: UpdateProductoDto): Promise<import("./entities/producto.entity").Producto>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
