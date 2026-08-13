import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Cuota } from '../../cuotas/entities/cuota.entity';

@Entity('pagos')
export class Pago {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'cuota_id' })
  cuotaId!: number;

  @ManyToOne(() => Cuota, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'cuota_id' })
  cuota!: Cuota;

  @Column({ name: 'fecha_pago', type: 'date' })
  fechaPago!: string;

  @Column({
    name: 'monto_pagado',
    type: 'numeric',
    precision: 12,
    scale: 2,
  })
  montoPagado!: number;

  @Column({ name: 'metodo_pago', length: 50 })
  metodoPago!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}