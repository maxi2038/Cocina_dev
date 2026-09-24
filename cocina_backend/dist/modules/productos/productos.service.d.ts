import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto, UpdateProductoDto } from './dto/create-producto.dto';
export declare class ProductosService {
    private readonly productoRepo;
    constructor(productoRepo: Repository<Producto>);
    findAll(categoria?: string): Promise<Producto[]>;
    findOne(id: number): Promise<Producto>;
    create(dto: CreateProductoDto): Promise<Producto>;
    update(id: number, dto: UpdateProductoDto): Promise<Producto>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
