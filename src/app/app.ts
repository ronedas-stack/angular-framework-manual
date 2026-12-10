import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//Importamos la cabecera y el pie de página para que estén disponibles en la plantilla del componente raíz
import { Cabecera } from './paginas/cabecera/cabecera';
import { Pie } from './paginas/pie/pie';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecera, Pie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}