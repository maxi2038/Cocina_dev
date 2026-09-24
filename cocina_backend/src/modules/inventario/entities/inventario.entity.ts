import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('inventario')
export class Inventario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 50 })
  @Index('idx_inventario_categoria')
  categoria: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  cantidad: number;

  @Column({ type: 'varchar', length: 30 })
  unidad: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'stock_minimo', default: 0 })
  stockMinimo: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'precio_unitario', default: 0 })
  precioUnitario: number;

  @Column({ type: 'varchar', length: 150, nullable: true })
  proveedor: string;

  @Column({ type: 'text', nullable: true })
  notas: string;

  @CreateDateColumn({ type: 'timestamp', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;
}
