import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cuota } from '../../cuotas/entities/cuota.entity';
import { CreatePagoDto } from '../dto/create-pago.dto';
import { Pago } from '../entities/pago.entity';

@Injectable()
export class PagoRepository {
  constructor(
    @InjectRepository(Pago)
    private readonly repository: Repository<Pago>,
  ) {}

  findAll(): Promise<Pago[]> {
    return this.repository.find({
      relations: {
        cuota: {
          prestamo: {
            cliente: true,
          },
        },
      },
      order: {
        id: 'DESC',
      },
    });
  }

  findById(id: number): Promise<Pago | null> {
    return this.repository.findOne({
      where: { id },
      relations: {
        cuota: {
          prestamo: {
            cliente: true,
          },
        },
      },
    });
  }

  create(data: CreatePagoDto, cuota: Cuota): Pago {
    return this.repository.create({
      ...data,
      cuota,
      cuotaId: cuota.id,
    });
  }

  save(pago: Pago): Promise<Pago> {
    return this.repository.save(pago);
  }

  async delete(pago: Pago): Promise<void> {
    await this.repository.remove(pago);
  }
}