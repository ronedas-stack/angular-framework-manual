import { Component, computed, effect, signal } from '@angular/core';

interface Tarea {
  id: number;
  titulo: string;
  hecha: boolean;
}

const CLAVE = 'angular-framework-manual-demo';
const EJEMPLO: Tarea[] = [
  { id: 1, titulo: 'Instalar Node.js y Angular CLI', hecha: true },
  { id: 2, titulo: 'Crear el proyecto con ng new', hecha: false },
  { id: 3, titulo: 'Publicar en GitHub Pages', hecha: false }
];

/** Versión reducida del «Gestor de tareas» del apartado 4 */
@Component({
  selector: 'app-gestor-demo',
  templateUrl: './gestor-demo.html',
  styleUrl: './gestor-demo.css'
})
export class GestorDemo {
  // Estado: una señal con la lista de tareas
  protected readonly tareas = signal<Tarea[]>(cargar());

  // Valor derivado: se recalcula solo cuando cambian las tareas
  protected readonly pendientes = computed(() => this.tareas().filter((t) => !t.hecha).length);

  constructor() {
    // Efecto: cada vez que cambian las tareas, se guardan en el navegador
    effect(() => {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(this.tareas()));
      } catch {
        // Navegación privada: la demo funciona, pero no se guarda
      }
    });
  }

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;
    this.tareas.update((lista) => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
    campo.value = '';
    campo.focus();
  }

  protected alternar(id: number): void {
    this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  protected eliminar(id: number): void {
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  protected restaurar(): void {
    this.tareas.set(EJEMPLO);
  }
}

function cargar(): Tarea[] {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? (JSON.parse(guardado) as Tarea[]) : EJEMPLO;
  } catch {
    return EJEMPLO;
  }
}