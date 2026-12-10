import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navegacion } from '../../core/navegacion';

@Component({
  selector: 'app-atras-siguiente',
  imports: [RouterLink],
  templateUrl: './atras-siguiente.html',
  host: { class: 'atras-siguiente', role: 'navigation', 'aria-label': 'Paginación' }
})
export class PrevNext {
  protected readonly navegacion = inject(Navegacion);
}