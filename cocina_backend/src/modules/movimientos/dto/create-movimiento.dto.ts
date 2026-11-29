import { IsArray, IsIn, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { TipoMovimiento } from '../entities/movimiento.entity';

export class CreateMovimientoDto {
  @IsIn(['entrada', 'salida'], { message: 'El tipo debe ser "entrada" o "salida"' })
  tipo: TipoMovimiento;

  @IsString()
  @IsNotEmpty({ message: 'El concepto no puede estar vacío' })
  concepto: string;

  @IsString()
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  categoria: string;

  @IsNumber({}, { message: 'El monto debe ser un número válido' })
  @IsPositive({ message: 'El monto debe ser mayor a 0' })
  monto: number;

  @IsString()
  @IsOptional()
  fecha?: string;

  @IsString()
  @IsOptional()
  notas?: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsString()
  @IsOptional()
  hora?: string;

  @IsString()
  @IsOptional()
  tipoPago?: string;

  @IsArray()
  @IsOptional()
  descuentos?: any[];
}
