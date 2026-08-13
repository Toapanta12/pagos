import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Cliente {
  id: number;
  nombres?: string;
  apellidos?: string;
  nombre?: string;
}

export interface Prestamo {
  id: number;
  cliente?: Cliente;
}

export interface Cuota {
  id: number;
  numeroCuota: number;
  fechaVencimiento: string;
  monto: number;
  saldoPendiente: number;
  estado: string;
  prestamo?: Prestamo;
}

export interface Pago {
  id: number;
  cuotaId: number;
  fechaPago: string;
  montoPagado: number;
  metodoPago: string;
  createdAt?: string;
  updatedAt?: string;
  cuota?: Cuota;
}

export interface CrearPago {
  cuotaId: number;
  fechaPago: string;
  montoPagado: number;
  metodoPago: string;
}

interface PagosResponse {
  success: boolean;
  message: string;
  pagos: Pago[];
}

interface PagoResponse {
  success: boolean;
  message: string;
  pago: Pago;
}

@Injectable({
  providedIn: 'root',
})
export class PagoService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://backsistemacobros.byronrm.com/pagos';

  listar(): Observable<Pago[]> {
    return this.http
      .get<PagosResponse>(this.apiUrl)
      .pipe(
        map((response) => response.pagos)
      );
  }

  obtenerPorId(id: number): Observable<Pago> {
    return this.http
      .get<PagoResponse>(`${this.apiUrl}/${id}`)
      .pipe(
        map((response) => response.pago)
      );
  }

  crear(data: CrearPago): Observable<Pago> {
    return this.http
      .post<PagoResponse>(this.apiUrl, data)
      .pipe(
        map((response) => response.pago)
      );
  }
}