import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventario } from './entities/inventario.entity';
import { CreateInventarioDto } from './dto/create-inventario.dto';
import { UpdateInventarioDto } from './dto/update-inventario.dto';

@Injectable()
export class InventarioService {
  constructor(
    @InjectRepository(Inventario)
    private readonly inventarioRepo: Repository<Inventario>,
  ) {}

  async findAll(categoria?: string): Promise<Inventario[]> {
    const where: any = {};
    if (categoria && categoria !== 'Todas') {
      where.categoria = categoria;
    }
    return this.inventarioRepo.find({
      where,
      order: { categoria: 'ASC', nombre: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Inventario> {
    const item = await this.inventarioRepo.findOne({ where: { id } });
    if (!item) {
      throw new NotFoundException(`Insumo con ID ${id} no encontrado`);
    }
    return item;
  }

  async create(dto: CreateInventarioDto): Promise<Inventario> {
    const nuevo = this.inventarioRepo.create(dto);
    return this.inventarioRepo.save(nuevo);
  }

  async update(id: number, dto: UpdateInventarioDto): Promise<Inventario> {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    return this.inventarioRepo.save(item);
  }

  async ajustarStock(id: number, delta: number): Promise<Inventario> {
    const item = await this.findOne(id);
    const nuevaCant = Math.max(0, +(Number(item.cantidad) + delta).toFixed(2));
    item.cantidad = nuevaCant;
    return this.inventarioRepo.save(item);
  }

  async remove(id: number): Promise<{ message: string }> {
    const item = await this.findOne(id);
    await this.inventarioRepo.remove(item);
    return { message: `Insumo #${id} eliminado del inventario` };
  }

  async getStats() {
    const items = await this.inventarioRepo.find();
    const totalArticulos = items.length;
    const bajoStock = items.filter(
      (i) => Number(i.cantidad) <= Number(i.stockMinimo),
    );
    const valorTotal = items.reduce(
      (acc, i) => acc + Number(i.cantidad) * Number(i.precioUnitario),
      0,
    );

    return {
      totalArticulos,
      articulosBajoStock: bajoStock.length,
      valorTotalEstimado: valorTotal,
      insumosCriticos: bajoStock.map((i) => ({
        id: i.id,
        nombre: i.nombre,
        cantidad: i.cantidad,
        stockMinimo: i.stockMinimo,
        unidad: i.unidad,
      })),
    };
  }
}
