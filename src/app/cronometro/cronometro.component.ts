import { Component } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common'; // Asegúrate de esto si usas standalone

@Component({
  selector: 'app-cronometro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cronometro.component.html',
  styleUrls: ['./cronometro.component.css']
})
export class CronometroComponent {
  segundos: number = 0;
  estaCorriendo: boolean = false;
  private cronoSub?: Subscription;

  // 1. Función para empezar
  empezar() {
    if (!this.estaCorriendo) {
      this.estaCorriendo = true;
      // Aquí creamos el Observable Frío
      this.cronoSub = interval(1000).subscribe(() => {
        this.segundos++;
      });
    }
  }

  // 2. Función para pausar
  pausar() {
    this.estaCorriendo = false;
    this.cronoSub?.unsubscribe();
  }

  // 3. Función para REINICIAR
  reiniciar() {
    this.pausar();
    this.segundos = 0;
  }
}