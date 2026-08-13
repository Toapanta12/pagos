import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CuotasModule } from '../cuotas/cuotas.module';
import { Cuota } from '../cuotas/entities/cuota.entity';
import { Pago } from './entities/pago.entity';
import { PagosController } from './pagos.controller';
import { PagosService } from './pagos.service';
import { PagoRepository } from './repositories/pago.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Pago, Cuota]),
    CuotasModule,
  ],
  controllers: [PagosController],
  providers: [PagosService, PagoRepository],
  exports: [PagosService],
})
export class PagosModule {}