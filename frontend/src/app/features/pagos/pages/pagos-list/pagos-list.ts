import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Pago,
  PagoService,
  CrearPago,
} from '../../../../core/services/pago.service';

@Component({
  selector: 'app-pagos-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagos-list.html',
  styleUrl: './pagos-list.scss',
})
export class PagosList implements OnInit {
  private readonly pagoService = inject(PagoService);

  pagos: Pago[] = [];

  cargando = true;
  guardando = false;

  error = '';
  mensajeExito = '';
  mensajeFormulario = '';

  mostrarFormulario = false;

  nuevoPago: CrearPago = {
    cuotaId: 0,
    fechaPago: this.obtenerFechaActual(),
    montoPagado: 0,
    metodoPago: 'EFECTIVO',
  };

  ngOnInit(): void {
    this.cargarPagos();
  }

  cargarPagos(): void {
    this.cargando = true;
    this.error = '';

    this.pagoService.listar().subscribe({
      next: (respuesta: any) => {
        /*
         * El backend devuelve:
         * {
         *   success: true,
         *   message: '...',
         *   pagos: [...]
         * }
         */
        this.pagos = respuesta.pagos ?? [];

        this.cargando = false;
      },

      error: (err) => {
        console.error('Error al cargar pagos:', err);

        this.error = 'No se pudieron cargar los pagos.';
        this.cargando = false;
      },
    });
  }

  abrirFormulario(): void {
    this.mostrarFormulario = true;
    this.mensajeFormulario = '';
    this.mensajeExito = '';
    this.error = '';

    this.nuevoPago = {
      cuotaId: 0,
      fechaPago: this.obtenerFechaActual(),
      montoPagado: 0,
      metodoPago: 'EFECTIVO',
    };
  }

  cerrarFormulario(): void {
    if (this.guardando) {
      return;
    }

    this.mostrarFormulario = false;
    this.mensajeFormulario = '';
  }

  registrarPago(): void {
    this.mensajeFormulario = '';
    this.mensajeExito = '';

    if (!this.nuevoPago.cuotaId || this.nuevoPago.cuotaId <= 0) {
      this.mensajeFormulario = 'Ingrese un ID de cuota válido.';
      return;
    }

    if (!this.nuevoPago.fechaPago) {
      this.mensajeFormulario = 'Seleccione la fecha del pago.';
      return;
    }

    if (
      !this.nuevoPago.montoPagado ||
      this.nuevoPago.montoPagado <= 0
    ) {
      this.mensajeFormulario = 'Ingrese un monto de pago válido.';
      return;
    }

    if (!this.nuevoPago.metodoPago) {
      this.mensajeFormulario = 'Seleccione un método de pago.';
      return;
    }

    this.guardando = true;

    this.pagoService.crear(this.nuevoPago).subscribe({
      next: (respuesta: any) => {
        console.log('Pago registrado:', respuesta);

        this.guardando = false;
        this.mostrarFormulario = false;

        this.mensajeExito =
          respuesta.message ?? 'Pago registrado correctamente.';

        this.cargarPagos();

        setTimeout(() => {
          this.mensajeExito = '';
        }, 4000);
      },

      error: (err) => {
        console.error('Error al registrar pago:', err);

        this.guardando = false;

        if (err?.error?.message) {
          if (Array.isArray(err.error.message)) {
            this.mensajeFormulario = err.error.message.join(', ');
          } else {
            this.mensajeFormulario = err.error.message;
          }
        } else {
          this.mensajeFormulario =
            'No se pudo registrar el pago. Verifique los datos e intente nuevamente.';
        }
      },
    });
  }

  obtenerNombreCliente(pago: Pago): string {
    const cliente = pago.cuota?.prestamo?.cliente;

    if (!cliente) {
      return 'Sin cliente';
    }

    if (cliente.nombres || cliente.apellidos) {
      return `${cliente.nombres ?? ''} ${cliente.apellidos ?? ''}`.trim();
    }

    return cliente.nombre ?? 'Sin nombre';
  }

  private obtenerFechaActual(): string {
    const fecha = new Date();

    const year = fecha.getFullYear();
    const month = String(fecha.getMonth() + 1).padStart(2, '0');
    const day = String(fecha.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}