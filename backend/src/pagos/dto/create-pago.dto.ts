import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreatePagoDto {
  @IsInt()
  @IsPositive()
  cuotaId!: number;

  @IsDateString()
  fechaPago!: string;

  @IsNumber()
  @IsPositive()
  montoPagado!: number;

  @IsString()
  @IsNotEmpty()
  metodoPago!: string;
}