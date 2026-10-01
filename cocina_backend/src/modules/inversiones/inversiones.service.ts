import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inversion } from './entities/inversion.entity';
import { CreateInversionDto, UpdateInversionDto } from './dto/create-inversion.dto';
import { getTodayMX } from '../../config/date.helper';

@Injectable()
export class InversionesService {
  constructor(
    @InjectRepository(Inversion)
    private readonly inversionRepo: Repository<Inversion>,
  ) {}

  async findAll(): Promise<Inversion[]> {
    return this.inversionRepo.find({
      order: { fecha: 'DESC', id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Inversion> {
    const inv = await this.inversionRepo.findOne({ where: { id } });
    if (!inv) {
      throw new NotFoundException(`Inversión con ID ${id} no encontrada`);
    }
    return inv;
  }

  async create(dto: CreateInversionDto): Promise<Inversion> {
    const nuevo = this.inversionRepo.create({
      ...dto,
      fecha: dto.fecha || getTodayMX(),
    });
    return this.inversionRepo.save(nuevo);
  }

  async update(id: number, dto: UpdateInversionDto): Promise<Inversion> {
    const inv = await this.findOne(id);
    Object.assign(inv, dto);
    return this.inversionRepo.save(inv);
  }

  async remove(id: number): Promise<{ message: string }> {
    const inv = await this.findOne(id);
    await this.inversionRepo.remove(inv);
    return { message: `Inversión #${id} eliminada correctamente` };
  }

  async getTotales() {
    const inversiones = await this.inversionRepo.find();
    const totalInvertido = inversiones.reduce(
      (acc, i) => acc + Number(i.monto),
      0,
    );

    // Agrupar por categoría
    const categorias = [...new Set(inversiones.map((i) => i.categoria))];
    const distribucion = categorias.map((cat) => {
      const totalCat = inversiones
        .filter((i) => i.categoria === cat)
        .reduce((acc, i) => acc + Number(i.monto), 0);
      const porcentaje =
        totalInvertido > 0
          ? Math.round((totalCat / totalInvertido) * 100)
          : 0;
      return { categoria: cat, total: totalCat, porcentaje };
    });

    return {
      totalInvertido,
      distribucion,
      cantidadRegistros: inversiones.length,
    };
  }
}
