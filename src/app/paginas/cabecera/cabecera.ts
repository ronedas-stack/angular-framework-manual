import { Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PAGINAS } from '../../core/paginas';
import { Tema } from '../../core/tema';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera.html',
  host: {
    class: 'cabecera',
    role: 'banner',
    '(document:click)': 'alHacerClic($event)',
    '(document:keydown.escape)': 'cerrar()'
  }
})
export class Cabecera {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly tema = inject(Tema);

  /** ¿Está desplegado el menú hamburguesa? */
  protected readonly abierto = signal(false);

  /** Páginas del menú */
  protected readonly paginas = PAGINAS;

  protected alternar(): void {
    this.abierto.update((valor) => !valor);
  }

  protected cerrar(): void {
    this.abierto.set(false);
  }

  /** Si se pulsa fuera de la cabecera, el menú se cierra */
  protected alHacerClic(evento: MouseEvent): void {
    if (!this.elemento.nativeElement.contains(evento.target as Node)) {
      this.cerrar();
    }
  }
}