import { IsArray, IsIn, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { TipoMovimiento } from '../entities/movimiento.entity';

export class UpdateMovimientoDto {
  @IsIn(['entrada', 'salida'], { message: 'El tipo debe ser "entrada" o "salida"' })
  @IsOptional()
  tipo?: TipoMovimiento;

  @IsString()
  @IsOptional()
  concepto?: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @IsNumber({}, { message: 'El monto debe ser un número válido' })
  @IsPositive({ message: 'El monto debe ser mayor a 0' })
  @IsOptional()
  monto?: number;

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

