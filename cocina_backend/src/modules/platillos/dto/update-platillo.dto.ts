import { IsBoolean, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdatePlatilloDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  categoria?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  precio?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  cantidadDisponible?: number;

  @IsBoolean()
  @IsOptional()
  disponibleHoy?: boolean;

  @IsBoolean()
  @IsOptional()
  esPermanente?: boolean;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
