import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export type RolEmpleado = 'admin' | 'empleado';

@Entity('empleados')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120 })
  nombre: string;

  @Column({ type: 'varchar', length: 200, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ type: 'varchar', length: 20, default: 'empleado' })
  rol: RolEmpleado;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  // Turno: días de la semana (ej: ["lunes","martes","miercoles"])
  @Column({ type: 'jsonb', nullable: true, name: 'dias_turno' })
  diasTurno: string[];

  // Hora inicio del turno (ej: "08:00")
  @Column({ type: 'varchar', length: 5, nullable: true, name: 'hora_inicio' })
  horaInicio: string;

  // Hora fin del turno (ej: "16:00")
  @Column({ type: 'varchar', length: 5, nullable: true, name: 'hora_fin' })
  horaFin: string;

  // Módulos a los que tiene acceso (ej: ["comidas-del-dia","inventario"])
  @Column({ type: 'jsonb', nullable: true, name: 'modulos_permitidos' })
  modulosPermitidos: string[];

  @CreateDateColumn({ type: 'timestamp', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;
}
