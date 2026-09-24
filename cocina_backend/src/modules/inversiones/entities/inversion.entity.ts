import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('inversiones')
export class Inversion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  concepto: string;

  @Column({ type: 'varchar', length: 50 })
  categoria: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  monto: number;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  @Index('idx_inversiones_fecha')
  fecha: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  proveedor: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  comprobante_url: string;

  @Column({ type: 'text', nullable: true })
  notas: string;

  @CreateDateColumn({ type: 'timestamp', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at' })
  updatedAt: Date;
}
