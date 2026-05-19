import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  estado: string = 'Pendiente'; 
  elementos: string[] = [];

  manejarBoton() {
    if (this.elementos.length > 0) {
      this.borrarDatos();
    } else {
      this.cargarDatos();
    }
  }

  cargarDatos() {
    this.estado = 'Cargando';
    this.elementos = [];  

    setTimeout(() => {
      this.elementos = [
        'Jirafa',
        'Elefante',
        'Leon',
        'Tigre',
        'Cebra',
        'Hipopótamo',
        'Rinoceronte',
        'Gorila',
        'Chimpancé',
        'Panda'
      ];
      this.estado = 'Éxito';
    }, 2000);
  }

  borrarDatos() {
    this.elementos = [];
    this.estado = 'Pendiente';

}
}