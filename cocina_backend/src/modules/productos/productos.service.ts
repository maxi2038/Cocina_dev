import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto, UpdateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>,
  ) {}

  async findAll(categoria?: string): Promise<Producto[]> {
    const where: any = { activo: true };
    if (categoria && categoria !== 'Todas') {
      where.categoria = categoria;
    }
    return this.productoRepo.find({
      where,
      order: { categoria: 'ASC', nombre: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Producto> {
    const prod = await this.productoRepo.findOne({ where: { id, activo: true } });
    if (!prod) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return prod;
  }

  async create(dto: CreateProductoDto): Promise<Producto> {
    const nuevo = this.productoRepo.create(dto);
    return this.productoRepo.save(nuevo);
  }

  async update(id: number, dto: UpdateProductoDto): Promise<Producto> {
    const prod = await this.findOne(id);
    Object.assign(prod, dto);
    return this.productoRepo.save(prod);
  }

  async remove(id: number): Promise<{ message: string }> {
    const prod = await this.findOne(id);
    await this.productoRepo.remove(prod);
    return { message: `Producto #${id} eliminado correctamente` };
  }
}
