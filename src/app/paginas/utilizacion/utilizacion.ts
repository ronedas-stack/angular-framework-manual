import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CopiarCodigo } from '../../compartido/copiar-codigo';
import { GestorDemo } from '../../demo/gestor-demo/gestor-demo';

@Component({
  selector: 'app-utilizacion',
  imports: [RouterLink, CopiarCodigo, GestorDemo],
  templateUrl: './utilizacion.html'
})
export class Utilizacion {}