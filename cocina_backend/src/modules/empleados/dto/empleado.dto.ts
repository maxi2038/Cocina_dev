import {
  IsString, IsEmail, IsNotEmpty, IsOptional,
  IsIn, IsBoolean, IsArray,
} from 'class-validator';

export class CreateEmpleadoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsIn(['admin', 'empleado'])
  @IsOptional()
  rol?: 'admin' | 'empleado';

  @IsArray()
  @IsOptional()
  diasTurno?: string[];

  @IsString()
  @IsOptional()
  horaInicio?: string;

  @IsString()
  @IsOptional()
  horaFin?: string;

  @IsArray()
  @IsOptional()
  modulosPermitidos?: string[];
}

export class UpdateEmpleadoDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  password?: string;

  @IsIn(['admin', 'empleado'])
  @IsOptional()
  rol?: 'admin' | 'empleado';

  @IsBoolean()
  @IsOptional()
  activo?: boolean;

  @IsArray()
  @IsOptional()
  diasTurno?: string[];

  @IsString()
  @IsOptional()
  horaInicio?: string;

  @IsString()
  @IsOptional()
  horaFin?: string;

  @IsArray()
  @IsOptional()
  modulosPermitidos?: string[];
}
