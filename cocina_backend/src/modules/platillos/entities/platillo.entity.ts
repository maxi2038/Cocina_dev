import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('platillos')
export class Platillo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 50 })
  categoria: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  precio: number;

  @Column({ type: 'int', name: 'cantidad_disponible', default: 0 })
  cantidadDisponible: number;

  @Column({ type: 'boolean', name: 'disponible_hoy', default: true })
  @Index('idx_platillos_disponible')
  disponibleHoy: boolean;

  @Column({ type: 'boolean', name: 'es_permanente', default: false })
  esPermanente: boolean;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @CreateDateColumn({ type: 'timestamp', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;
}
