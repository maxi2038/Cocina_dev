import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export type TipoMovimiento = 'entrada' | 'salida';

@Entity('movimientos')
export class Movimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 20,
  })
  @Index('idx_movimientos_tipo')
  tipo: TipoMovimiento;

  @Column({ type: 'varchar', length: 255 })
  concepto: string;

  @Column({ type: 'varchar', length: 100 })
  categoria: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  monto: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  @Index('idx_movimientos_fecha')
  fecha: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  comprobante_url: string;

  @Column({ type: 'text', nullable: true })
  notas: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  descripcion: string;

  @Column({ type: 'varchar', length: 8, nullable: true })
  hora: string;

  @CreateDateColumn({ type: 'timestamp', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;
}
