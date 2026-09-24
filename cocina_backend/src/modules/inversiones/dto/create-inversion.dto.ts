import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateInversionDto {
  @IsString()
  @IsNotEmpty({ message: 'El concepto de la inversión es obligatorio' })
  concepto: string;

  @IsString()
  @IsNotEmpty({ message: 'La categoría es obligatoria' })
  categoria: string;

  @IsNumber({}, { message: 'El monto debe ser un número' })
  @IsPositive({ message: 'El monto debe ser mayor a 0' })
  monto: number;

  @IsString()
  @IsOptional()
  fecha?: string;

  @IsString()
  @IsOptional()
  proveedor?: string;

  @IsString()
  @IsOptional()
  notas?: string;
}

export class UpdateInversionDto {
  @IsString()
  @IsOptional()
  concepto?: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  monto?: number;

  @IsString()
  @IsOptional()
  fecha?: string;

  @IsString()
  @IsOptional()
  proveedor?: string;

  @IsString()
  @IsOptional()
  notas?: string;
}
