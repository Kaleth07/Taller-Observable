import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CronometroComponent } from './cronometro/cronometro.component'; // Importante

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CronometroComponent], // Debe estar aquí
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Taller-Observable';
}