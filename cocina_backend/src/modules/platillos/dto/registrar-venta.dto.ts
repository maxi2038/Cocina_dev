import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class DescuentoPorcionDto {
  @IsNumber()
  id: number;

  @IsNumber()
  @IsPositive()
  cantidad: number;
}

export class RegistrarVentaDto {
  @IsString()
  @IsNotEmpty({ message: 'El tipo de venta es obligatorio' })
  tipoVenta: string; // 'completa', 'llevar', 'guisado', 'porcion'

  @IsString()
  @IsNotEmpty({ message: 'El concepto de venta es obligatorio' })
  concepto: string;

  @IsNumber()
  @IsPositive({ message: 'El monto total debe ser mayor a 0' })
  monto: number;

  @IsString()
  @IsOptional()
  categoria?: string; // 'Ventas' | 'Pedidos'

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DescuentoPorcionDto)
  descuentos: DescuentoPorcionDto[];
}
