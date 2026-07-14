import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TipoCambioService } from '../../services/tipo-cambio.service';

/**
 * @description Footer de la aplicación. Semana 7: consume API real de dólar observado.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent implements OnInit {
  valorDolar: number | null = null;
  fechaDolar = '';
  mensajeDolar = '';

  constructor(private readonly tipoCambioService: TipoCambioService) {}

  ngOnInit(): void {
    this.cargarDolar();
  }

  /** @description Consume la API real mindicador.cl/api/dolar y guarda el valor más reciente. */
  cargarDolar(): void {
    this.tipoCambioService.obtenerDolar().subscribe({
      next: (data) => {
        if (data.serie && data.serie.length > 0) {
          this.valorDolar = data.serie[0].valor;
          this.fechaDolar = data.serie[0].fecha.substring(0, 10);
        }
      },
      error: () => {
        this.mensajeDolar = 'No se pudo cargar el dólar observado.';
      }
    });
  }
}
