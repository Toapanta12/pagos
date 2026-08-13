import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CreatePagoDto } from './dto/create-pago.dto';
import { Pago } from './entities/pago.entity';
import { PagoRepository } from './repositories/pago.repository';
import { CuotaRepository } from '../cuotas/repositories/cuota.repository';

export interface PagosResponse {
  success: boolean;
  message: string;
  pagos: Pago[];
}

export interface PagoResponse {
  success: boolean;
  message: string;
  pago: Pago;
}

@Injectable()
export class PagosService {
  constructor(
    private readonly pagoRepository: PagoRepository,
    private readonly cuotaRepository: CuotaRepository,
  ) {}

  async findAll(): Promise<PagosResponse> {
    const pagos = await this.pagoRepository.findAll();

    return {
      success: true,
      message: 'Pagos obtenidos correctamente',
      pagos,
    };
  }

  async findOne(id: number): Promise<PagoResponse> {
    const pago = await this.pagoRepository.findById(id);

    if (!pago) {
      throw new NotFoundException('Pago no encontrado');
    }

    return {
      success: true,
      message: 'Pago obtenido correctamente',
      pago,
    };
  }

  async create(data: CreatePagoDto): Promise<PagoResponse> {
    const cuota = await this.cuotaRepository.findById(data.cuotaId);

    if (!cuota) {
      throw new NotFoundException('Cuota no encontrada');
    }

    const saldoPendiente = Number(cuota.saldoPendiente);
    const montoPagado = Number(data.montoPagado);

    if (cuota.estado === 'PAGADA' || saldoPendiente <= 0) {
      throw new BadRequestException(
        'La cuota seleccionada ya se encuentra pagada',
      );
    }

    if (montoPagado > saldoPendiente) {
      throw new BadRequestException(
        `El monto del pago no puede superar el saldo pendiente de ${saldoPendiente.toFixed(2)}`,
      );
    }

    const pago = this.pagoRepository.create(data, cuota);

    const savedPago = await this.pagoRepository.save(pago);

    const nuevoSaldo = saldoPendiente - montoPagado;

    cuota.saldoPendiente = Number(nuevoSaldo.toFixed(2));

    if (cuota.saldoPendiente === 0) {
      cuota.estado = 'PAGADA';
    } else if (cuota.estado !== 'VENCIDA') {
      cuota.estado = 'PENDIENTE';
    }

    await this.cuotaRepository.save(cuota);

    return {
      success: true,
      message: 'Pago registrado correctamente',
      pago: savedPago,
    };
  }
}