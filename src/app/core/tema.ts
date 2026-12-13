import { Injectable, effect, signal } from '@angular/core';

const CLAVE = 'tema';

/** Modo claro u oscuro, recordado entre visitas */
@Injectable({ providedIn: 'root' })
export class Tema {
  readonly oscuro = signal(leerPreferencia());

  constructor() {
    // Cada vez que cambia la señal: se aplica la clase y se guarda la preferencia
    effect(() => {
      const oscuro = this.oscuro();
      document.documentElement.classList.toggle('oscuro', oscuro);
      try {
        localStorage.setItem(CLAVE, oscuro ? 'oscuro' : 'claro');
      } catch {
        // Navegación privada: no se puede guardar, pero el tema funciona igual
      }
    });
  }

  alternar(): void {
    this.oscuro.update((valor) => !valor);
  }
}

function leerPreferencia(): boolean {
  try {
    return localStorage.getItem(CLAVE) === 'oscuro';
  } catch {
    return false;
  }
}