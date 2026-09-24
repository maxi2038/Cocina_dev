import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateInventarioDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  cantidad?: number;

  @IsString()
  @IsOptional()
  unidad?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  stockMinimo?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  precioUnitario?: number;

  @IsString()
  @IsOptional()
  proveedor?: string;

  @IsString()
  @IsOptional()
  notas?: string;
}

export class AjustarStockDto {
  @IsNumber({}, { message: 'El delta debe ser un número (+/-)' })
  delta: number;
}
