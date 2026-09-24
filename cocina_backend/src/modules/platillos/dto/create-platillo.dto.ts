import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min } from 'class-validator';

export class CreatePlatilloDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del platillo no puede estar vacío' })
  nombre: string;

  @IsString()
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  categoria: string;

  @IsNumber({}, { message: 'El precio debe ser un número válido' })
  @Min(0, { message: 'El precio debe ser mayor o igual a 0' })
  precio: number;

  @IsNumber({}, { message: 'La cantidad disponible debe ser un número entero' })
  @Min(0, { message: 'La cantidad no puede ser negativa' })
  cantidadDisponible: number;

  @IsBoolean()
  @IsOptional()
  disponibleHoy?: boolean;

  @IsBoolean()
  @IsOptional()
  esPermanente?: boolean;
}
