import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateInventarioDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del insumo no puede estar vacío' })
  nombre: string;

  @IsString()
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  categoria: string;

  @IsNumber({}, { message: 'La cantidad debe ser un número' })
  @Min(0, { message: 'La cantidad no puede ser negativa' })
  cantidad: number;

  @IsString()
  @IsNotEmpty({ message: 'La unidad de medida es obligatoria' })
  unidad: string;

  @IsNumber({}, { message: 'El stock mínimo debe ser un número' })
  @Min(0, { message: 'El stock mínimo no puede ser negativo' })
  stockMinimo: number;

  @IsNumber({}, { message: 'El precio unitario debe ser un número' })
  @Min(0, { message: 'El precio unitario no puede ser negativo' })
  precioUnitario: number;

  @IsString()
  @IsOptional()
  proveedor?: string;

  @IsString()
  @IsOptional()
  notas?: string;
}
